export interface TimedLineLike {
  startSec: number;
  endSec: number;
}

export interface WordRange {
  start: number;
  end: number;
}

/**
 * Finds the active line index for the current audio timestamp.
 * During natural pauses between lines (e.g. reading -> dialogue gap),
 * holds the most recently completed line instead of jumping back to line 0.
 */
export function findActiveLineIndex<T extends TimedLineLike>(
  lines: T[],
  currentTime: number,
  leadInSec = 0.08
): number {
  if (lines.length === 0) return -1;

  for (let i = 0; i < lines.length; i++) {
    const start = lines[i].startSec - leadInSec;
    const end = lines[i].endSec;
    if (currentTime >= start && currentTime < end) {
      return i;
    }
  }

  // Before first line starts
  if (currentTime < lines[0].startSec) return 0;

  // Between two lines or after the last line: hold the most recent started line
  for (let i = lines.length - 1; i >= 0; i--) {
    if (currentTime >= lines[i].startSec - leadInSec) {
      return i;
    }
  }

  return 0;
}

/**
 * Estimates per-word progress windows [0..1] weighted by spoken character
 * length and natural punctuation pauses so karaoke highlights match speech cadence.
 */
export function computeWordRanges(words: string[]): WordRange[] {
  if (words.length === 0) return [];

  const weights = words.map((raw) => {
    // Strip diacritics (tashkeel) and punctuation for base length
    const stripped = raw.replace(/[\u064B-\u065F\u0670.,!?;:،؛؟"'"()—–\-]/g, '');
    let w = Math.max(2, stripped.length);

    // Extra weight for hyphenated multi-syllable stress words or English terms
    if (/[A-Za-z]{7,}/.test(raw)) w += 1.5;

    // Natural spoken pauses on punctuation
    if (/[.!?؟]$/.test(raw)) w += 3.2;
    else if (/[,،:;؛—–]$/.test(raw)) w += 1.9;

    return w;
  });

  const total = weights.reduce((sum, v) => sum + v, 0) || 1;
  let acc = 0;
  return weights.map((w) => {
    const start = acc / total;
    acc += w;
    const end = acc / total;
    return { start, end };
  });
}
