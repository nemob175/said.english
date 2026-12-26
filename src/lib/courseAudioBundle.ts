export interface CourseAudioBundleItem {
  id: string;
  /** Display title inside the checklist popover */
  label: string;
  /** Optional subtitle/group label (e.g., unit badge or practice model) */
  groupLabel?: string;
  /** Filename (without folder prefix) inside the ZIP folder, e.g. "01-unit1.mp3" */
  fileName: string;
  /** Existing static audio URL on the app (never regenerated or re-encoded) */
  audioPath: string;
  /** Optional duration in seconds for display */
  durationSec?: number;
}

export interface BundleProgress {
  phase: 'fetching' | 'packing' | 'done';
  current: number;
  total: number;
  currentLabel: string;
  percent: number;
}

export interface DownloadCourseAudioBundleOptions {
  /** Folder name inside the ZIP and base name of the downloaded .zip file */
  folderName: string;
  /** Existing MP3 items to collect as-is without re-encoding or API calls */
  items: CourseAudioBundleItem[];
  onProgress?: (progress: BundleProgress) => void;
  signal?: AbortSignal;
}

const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC32_TABLE[i] = c >>> 0;
}

function yieldToUI(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 0);
  });
}

/**
 * Computes IEEE 802.3 CRC-32 in small slices so packing large folders
 * never blocks or freezes the browser UI on mobile or older laptops.
 */
async function crc32Async(bytes: Uint8Array, signal?: AbortSignal): Promise<number> {
  let crc = 0xffffffff;
  let sliceStart = performance.now();
  const chunkSize = 128 * 1024;

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    if (signal?.aborted) {
      throw new DOMException('تم إلغاء التنزيل.', 'AbortError');
    }
    const end = Math.min(bytes.length, offset + chunkSize);
    for (let i = offset; i < end; i++) {
      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    if (performance.now() - sliceStart >= 12) {
      await yieldToUI();
      sliceStart = performance.now();
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function getDosDateTime(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  const dosTime = (hours << 11) | (minutes << 5) | seconds;
  const dosDate = ((year - 1980) << 9) | (month << 5) | day;
  return { dosTime, dosDate };
}

/**
 * Sanitizes Arabic/English file and folder segments for Windows, macOS,
 * Linux, Android, and iOS while keeping names human-readable.
 */
export function sanitizeZipSegment(raw: string): string {
  return raw
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\.+$/g, '')
    .trim();
}

function ensureMp3Extension(fileName: string): string {
  const clean = sanitizeZipSegment(fileName) || 'audio';
  return clean.toLowerCase().endsWith('.mp3') ? clean : `${clean}.mp3`;
}

interface ZipEntryMeta {
  nameBytes: Uint8Array;
  crc32: number;
  size: number;
  localHeaderOffset: number;
  isDirectory: boolean;
}

function buildLocalFileHeader(
  nameBytes: Uint8Array,
  crc: number,
  size: number,
  dosTime: number,
  dosDate: number
): Uint8Array<ArrayBuffer> {
  const header = new Uint8Array(new ArrayBuffer(30 + nameBytes.length));
  const view = new DataView(header.buffer);
  view.setUint32(0, 0x04034b50, true); // Local file header signature
  view.setUint16(4, 20, true); // Version needed to extract (2.0)
  view.setUint16(6, 0x0800, true); // General purpose flag: UTF-8 filename
  view.setUint16(8, 0, true); // Compression method: 0 (STORE — zero re-compression)
  view.setUint16(10, dosTime, true);
  view.setUint16(12, dosDate, true);
  view.setUint32(14, crc >>> 0, true);
  view.setUint32(18, size >>> 0, true); // Compressed size
  view.setUint32(22, size >>> 0, true); // Uncompressed size
  view.setUint16(26, nameBytes.length, true);
  view.setUint16(28, 0, true); // Extra field length
  header.set(nameBytes, 30);
  return header;
}

function buildCentralDirectoryHeader(
  entry: ZipEntryMeta,
  dosTime: number,
  dosDate: number
): Uint8Array<ArrayBuffer> {
  const header = new Uint8Array(new ArrayBuffer(46 + entry.nameBytes.length));
  const view = new DataView(header.buffer);
  view.setUint32(0, 0x02014b50, true); // Central directory file header signature
  view.setUint16(4, 20, true); // Version made by
  view.setUint16(6, 20, true); // Version needed to extract
  view.setUint16(8, 0x0800, true); // General purpose flag: UTF-8 filename
  view.setUint16(10, 0, true); // Compression method: 0 (STORE)
  view.setUint16(12, dosTime, true);
  view.setUint16(14, dosDate, true);
  view.setUint32(16, entry.crc32 >>> 0, true);
  view.setUint32(20, entry.size >>> 0, true);
  view.setUint32(24, entry.size >>> 0, true);
  view.setUint16(28, entry.nameBytes.length, true);
  view.setUint16(30, 0, true); // Extra field length
  view.setUint16(32, 0, true); // File comment length
  view.setUint16(34, 0, true); // Disk number start
  view.setUint16(36, 0, true); // Internal file attributes
  view.setUint32(38, entry.isDirectory ? 0x10 : 0x20, true); // DOS directory/archive attribute
  view.setUint32(42, entry.localHeaderOffset >>> 0, true);
  header.set(entry.nameBytes, 46);
  return header;
}

function buildEndOfCentralDirectory(
  entryCount: number,
  centralDirSize: number,
  centralDirOffset: number
): Uint8Array<ArrayBuffer> {
  const eocd = new Uint8Array(new ArrayBuffer(22));
  const view = new DataView(eocd.buffer);
  view.setUint32(0, 0x06054b50, true); // EOCD signature
  view.setUint16(4, 0, true); // Disk number
  view.setUint16(6, 0, true); // Central dir start disk
  view.setUint16(8, entryCount, true);
  view.setUint16(10, entryCount, true);
  view.setUint32(12, centralDirSize >>> 0, true);
  view.setUint32(16, centralDirOffset >>> 0, true);
  view.setUint16(20, 0, true); // Comment length
  return eocd;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/**
 * Fetches existing MP3 files as raw bytes (no TTS/API calls, no re-encoding)
 * and packs them into an uncompressed STORE-mode ZIP containing a top-level
 * folder named after the course.
 */
export async function downloadCourseAudioBundle({
  folderName,
  items,
  onProgress,
  signal,
}: DownloadCourseAudioBundleOptions): Promise<number> {
  if (items.length === 0) {
    throw new Error('لا توجد ملفات صوتية محددة للتنزيل.');
  }

  const safeFolder = sanitizeZipSegment(folderName) || 'course-audio';
  const encoder = new TextEncoder();
  const { dosTime, dosDate } = getDosDateTime(new Date());

  const parts: BlobPart[] = [];
  const entries: ZipEntryMeta[] = [];
  const usedPaths = new Set<string>();
  let offset = 0;

  // Explicit top-level folder entry so all extractors create the course folder
  const dirNameBytes = encoder.encode(`${safeFolder}/`);
  const dirHeader = buildLocalFileHeader(dirNameBytes, 0, 0, dosTime, dosDate);
  parts.push(dirHeader);
  entries.push({
    nameBytes: dirNameBytes,
    crc32: 0,
    size: 0,
    localHeaderOffset: offset,
    isDirectory: true,
  });
  offset += dirHeader.length;

  const total = items.length;
  for (let i = 0; i < total; i++) {
    if (signal?.aborted) {
      throw new DOMException('تم إلغاء التنزيل.', 'AbortError');
    }

    const item = items[i];
    const basePct = Math.round((i / total) * 90);
    onProgress?.({
      phase: 'fetching',
      current: i + 1,
      total,
      currentLabel: item.label,
      percent: Math.max(2, basePct),
    });

    const response = await fetch(item.audioPath, { signal });
    if (!response.ok) {
      throw new Error(`تعذر تحميل الملف: ${item.label}`);
    }

    const buffer: ArrayBuffer = await response.arrayBuffer();
    const bytes: Uint8Array<ArrayBuffer> = new Uint8Array(buffer);

    onProgress?.({
      phase: 'packing',
      current: i + 1,
      total,
      currentLabel: item.label,
      percent: Math.min(96, Math.round(((i + 0.65) / total) * 90)),
    });

    const crc = await crc32Async(bytes, signal);

    let fileName = ensureMp3Extension(item.fileName);
    let zipPath = `${safeFolder}/${fileName}`;
    let dup = 2;
    while (usedPaths.has(zipPath)) {
      const stem = fileName.replace(/\.mp3$/i, '');
      fileName = `${stem}-${dup}.mp3`;
      zipPath = `${safeFolder}/${fileName}`;
      dup++;
    }
    usedPaths.add(zipPath);

    const nameBytes = encoder.encode(zipPath);
    const localHeader = buildLocalFileHeader(nameBytes, crc, bytes.length, dosTime, dosDate);

    parts.push(localHeader);
    parts.push(bytes);

    entries.push({
      nameBytes,
      crc32: crc,
      size: bytes.length,
      localHeaderOffset: offset,
      isDirectory: false,
    });

    offset += localHeader.length + bytes.length;
    await yieldToUI();
  }

  const centralDirOffset = offset;
  let centralDirSize = 0;
  for (const entry of entries) {
    const cdHeader = buildCentralDirectoryHeader(entry, dosTime, dosDate);
    parts.push(cdHeader);
    centralDirSize += cdHeader.length;
  }

  parts.push(buildEndOfCentralDirectory(entries.length, centralDirSize, centralDirOffset));

  const zipBlob = new Blob(parts, { type: 'application/zip' });
  onProgress?.({
    phase: 'done',
    current: total,
    total,
    currentLabel: safeFolder,
    percent: 100,
  });

  triggerBlobDownload(zipBlob, `${safeFolder}.zip`);
  return total;
}

export function formatDurationCompact(sec?: number): string | null {
  if (!sec || !Number.isFinite(sec) || sec <= 0) return null;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}
