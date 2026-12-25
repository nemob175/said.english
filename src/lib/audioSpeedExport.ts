import { Mp3Encoder } from '@breezystack/lamejs';

function yieldToUI(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 0);
  });
}

function floatToInt16Chunk(
  channel: Float32Array,
  start: number,
  end: number,
  out: Int16Array
): void {
  const len = end - start;
  for (let i = 0; i < len; i++) {
    const s = channel[start + i];
    const clamped = s < -1 ? -1 : s > 1 ? 1 : s;
    out[i] = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
  }
}

/**
 * Non-blocking chunked MP3 encoder that yields every ~12ms so the browser UI
 * stays completely responsive even for 8–10 minute audio files.
 */
async function encodeMp3FromChannelsAsync(
  channels: Float32Array[],
  sampleRate: number,
  onProgress?: (pct: number) => void,
  signal?: AbortSignal
): Promise<Blob> {
  const numChannels = channels.length >= 2 ? 2 : 1;
  const bitrate = numChannels === 1 ? 64 : 96;
  const encoder = new Mp3Encoder(numChannels, sampleRate, bitrate);
  const totalLen = channels[0].length;
  const mp3Parts: BlobPart[] = [];
  const blockSize = 1152;
  const leftBuf = new Int16Array(blockSize);
  const rightBuf = numChannels === 2 ? new Int16Array(blockSize) : null;

  let sliceStart = performance.now();
  let lastPct = -1;

  for (let i = 0; i < totalLen; i += blockSize) {
    if (signal?.aborted) {
      throw new DOMException('تم إلغاء التنزيل.', 'AbortError');
    }

    const end = Math.min(totalLen, i + blockSize);
    const len = end - i;
    floatToInt16Chunk(channels[0], i, end, leftBuf);
    const leftView = len === blockSize ? leftBuf : leftBuf.subarray(0, len);

    let encoded: Uint8Array;
    if (numChannels === 2 && rightBuf) {
      floatToInt16Chunk(channels[1], i, end, rightBuf);
      const rightView = len === blockSize ? rightBuf : rightBuf.subarray(0, len);
      encoded = encoder.encodeBuffer(leftView, rightView);
    } else {
      encoded = encoder.encodeBuffer(leftView);
    }

    if (encoded.length > 0) {
      mp3Parts.push(new Uint8Array(encoded));
    }

    if (performance.now() - sliceStart >= 12) {
      const pct = Math.min(99, 50 + Math.round((i / totalLen) * 49));
      if (pct !== lastPct) {
        lastPct = pct;
        onProgress?.(pct);
      }
      await yieldToUI();
      sliceStart = performance.now();
    }
  }

  const tail = encoder.flush();
  if (tail.length > 0) {
    mp3Parts.push(new Uint8Array(tail));
  }

  onProgress?.(100);
  return new Blob(mp3Parts, { type: 'audio/mpeg' });
}

/**
 * Non-blocking pitch-preserving WSOLA time-stretcher.
 * Yields to the UI loop every ~12ms to prevent freezing on phones & laptops.
 */
async function wsolaTimeStretchAsync(
  channels: Float32Array[],
  sampleRate: number,
  rate: number,
  onProgress?: (pct: number) => void,
  signal?: AbortSignal
): Promise<Float32Array[]> {
  const inLen = channels[0].length;
  const halfWin = Math.max(128, Math.round(sampleRate * 0.02));
  const winLen = halfWin * 2;
  const searchRadius = Math.max(32, Math.round(sampleRate * 0.01));

  if (inLen <= winLen) {
    return channels;
  }

  const hann = new Float32Array(winLen);
  for (let n = 0; n < winLen; n++) {
    hann[n] = 0.5 * (1 - Math.cos((2 * Math.PI * n) / (winLen - 1)));
  }

  const outLen = Math.max(winLen, Math.round(inLen / rate));
  const outputs = channels.map(() => new Float32Array(outLen));
  const refChannel = channels[0];

  let outPos = 0;
  let prevBestIn = 0;
  let frameIdx = 0;
  let sliceStart = performance.now();
  let lastPct = -1;

  while (outPos + winLen <= outLen) {
    if (signal?.aborted) {
      throw new DOMException('تم إلغاء التنزيل.', 'AbortError');
    }

    const nomIn = Math.round(outPos * rate);
    let bestIn = Math.max(0, Math.min(inLen - winLen, nomIn));

    if (frameIdx > 0) {
      const natIn = Math.min(inLen - winLen, prevBestIn + halfWin);
      const minCand = Math.max(0, nomIn - searchRadius);
      const maxCand = Math.min(inLen - winLen, nomIn + searchRadius);

      let bestScore = -Infinity;
      let coarseBest = bestIn;

      for (let cand = minCand; cand <= maxCand; cand += 8) {
        let dot = 0;
        let normA = 0;
        let normB = 0;
        for (let k = 0; k < halfWin; k += 6) {
          const a = refChannel[natIn + k];
          const b = refChannel[cand + k];
          dot += a * b;
          normA += a * a;
          normB += b * b;
        }
        const denom = Math.sqrt(normA * normB) + 1e-8;
        const score = dot / denom;
        if (score > bestScore) {
          bestScore = score;
          coarseBest = cand;
        }
      }

      const fineMin = Math.max(minCand, coarseBest - 6);
      const fineMax = Math.min(maxCand, coarseBest + 6);
      let fineBestScore = -Infinity;
      for (let cand = fineMin; cand <= fineMax; cand += 2) {
        let dot = 0;
        let normA = 0;
        let normB = 0;
        for (let k = 0; k < halfWin; k += 4) {
          const a = refChannel[natIn + k];
          const b = refChannel[cand + k];
          dot += a * b;
          normA += a * a;
          normB += b * b;
        }
        const denom = Math.sqrt(normA * normB) + 1e-8;
        const score = dot / denom;
        if (score > fineBestScore) {
          fineBestScore = score;
          bestIn = cand;
        }
      }
    }

    for (let ch = 0; ch < channels.length; ch++) {
      const inp = channels[ch];
      const out = outputs[ch];
      for (let n = 0; n < winLen; n++) {
        out[outPos + n] += inp[bestIn + n] * hann[n];
      }
    }

    prevBestIn = bestIn;
    outPos += halfWin;
    frameIdx++;

    if (performance.now() - sliceStart >= 12) {
      const pct = Math.min(49, 10 + Math.round((outPos / outLen) * 39));
      if (pct !== lastPct) {
        lastPct = pct;
        onProgress?.(pct);
      }
      await yieldToUI();
      sliceStart = performance.now();
    }
  }

  onProgress?.(50);
  return outputs;
}

/**
 * Triggers an immediate native browser file download without loading the MP3
 * into JS memory or blocking the UI thread.
 */
export function triggerDirectMp3Download(audioUrl: string, filename: string): void {
  const a = document.createElement('a');
  a.href = audioUrl;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export async function downloadAudioAtSpeed(
  audioUrl: string,
  rate: number,
  fileBaseName: string,
  onProgress?: (pct: number) => void,
  signal?: AbortSignal
): Promise<void> {
  const cleanRate = Number(rate.toFixed(2));
  const ratePct = Math.round(cleanRate * 100);

  // Instant native stream download at 1.0x — zero memory buffering, zero CPU freeze!
  if (Math.abs(cleanRate - 1.0) < 0.005) {
    triggerDirectMp3Download(audioUrl, `${fileBaseName}-100pct.mp3`);
    onProgress?.(100);
    return;
  }

  onProgress?.(2);
  const response = await fetch(audioUrl, { signal });
  if (!response.ok) {
    throw new Error('تعذر تحميل ملف الصوت.');
  }

  const arrayBuffer = await response.arrayBuffer();
  onProgress?.(8);

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();

  try {
    const decoded = await ctx.decodeAudioData(arrayBuffer);
    const channels: Float32Array[] = [];
    for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
      channels.push(decoded.getChannelData(ch));
    }

    onProgress?.(10);
    const stretched = await wsolaTimeStretchAsync(
      channels,
      decoded.sampleRate,
      cleanRate,
      onProgress,
      signal
    );
    const mp3Blob = await encodeMp3FromChannelsAsync(
      stretched,
      decoded.sampleRate,
      onProgress,
      signal
    );
    triggerBlobDownload(mp3Blob, `${fileBaseName}-${ratePct}pct.mp3`);
  } finally {
    await ctx.close().catch(() => {});
  }
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
