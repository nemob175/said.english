import { Mp3Encoder } from '@breezystack/lamejs';

function floatToInt16(channel: Float32Array): Int16Array {
  const out = new Int16Array(channel.length);
  for (let i = 0; i < channel.length; i++) {
    const s = Math.max(-1, Math.min(1, channel[i]));
    out[i] = s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff);
  }
  return out;
}

function encodeMp3FromChannels(channels: Float32Array[], sampleRate: number): Blob {
  const numChannels = channels.length >= 2 ? 2 : 1;
  const encoder = new Mp3Encoder(numChannels, sampleRate, 96);
  const left = floatToInt16(channels[0]);
  const right = numChannels === 2 ? floatToInt16(channels[1]) : undefined;

  const mp3Parts: BlobPart[] = [];
  const blockSize = 1152;

  for (let i = 0; i < left.length; i += blockSize) {
    const leftChunk = left.subarray(i, i + blockSize);
    const encoded =
      numChannels === 2 && right
        ? encoder.encodeBuffer(leftChunk, right.subarray(i, i + blockSize))
        : encoder.encodeBuffer(leftChunk);
    if (encoded.length > 0) {
      mp3Parts.push(new Uint8Array(encoded));
    }
  }

  const tail = encoder.flush();
  if (tail.length > 0) {
    mp3Parts.push(new Uint8Array(tail));
  }

  return new Blob(mp3Parts, { type: 'audio/mpeg' });
}

/**
 * Pitch-preserving WSOLA (Waveform Similarity Overlap-Add) time-stretcher.
 * rate = 0.65 slows playback to 65% speed while keeping original voice pitch.
 */
function wsolaTimeStretch(channels: Float32Array[], sampleRate: number, rate: number): Float32Array[] {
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

  while (outPos + winLen <= outLen) {
    const nomIn = Math.round(outPos * rate);
    let bestIn = Math.max(0, Math.min(inLen - winLen, nomIn));

    if (frameIdx > 0) {
      const natIn = Math.min(inLen - winLen, prevBestIn + halfWin);
      const minCand = Math.max(0, nomIn - searchRadius);
      const maxCand = Math.min(inLen - winLen, nomIn + searchRadius);

      let bestScore = -Infinity;
      let coarseBest = bestIn;

      for (let cand = minCand; cand <= maxCand; cand += 4) {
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
        if (score > bestScore) {
          bestScore = score;
          coarseBest = cand;
        }
      }

      const fineMin = Math.max(minCand, coarseBest - 4);
      const fineMax = Math.min(maxCand, coarseBest + 4);
      let fineBestScore = -Infinity;
      for (let cand = fineMin; cand <= fineMax; cand++) {
        let dot = 0;
        let normA = 0;
        let normB = 0;
        for (let k = 0; k < halfWin; k += 2) {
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
  }

  return outputs;
}

export async function downloadAudioAtSpeed(
  audioUrl: string,
  rate: number,
  fileBaseName: string
): Promise<void> {
  const cleanRate = Number(rate.toFixed(2));
  const ratePct = Math.round(cleanRate * 100);
  const response = await fetch(audioUrl);
  if (!response.ok) {
    throw new Error('تعذر تحميل ملف الصوت.');
  }

  // If 1.0x speed, download the original MP3 directly
  if (Math.abs(cleanRate - 1.0) < 0.005) {
    const mp3Blob = await response.blob();
    triggerBlobDownload(mp3Blob, `${fileBaseName}-100pct.mp3`);
    return;
  }

  const arrayBuffer = await response.arrayBuffer();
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

    const stretched = wsolaTimeStretch(channels, decoded.sampleRate, cleanRate);
    const mp3Blob = encodeMp3FromChannels(stretched, decoded.sampleRate);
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
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
