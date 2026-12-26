import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Download,
  FolderDown,
  Loader2,
  X,
} from 'lucide-react';
import { triggerDirectMp3Download } from '../lib/audioSpeedExport';
import {
  downloadCourseAudioBundle,
  formatDurationCompact,
  sanitizeZipSegment,
  type BundleProgress,
  type CourseAudioBundleItem,
} from '../lib/courseAudioBundle';

interface CourseAudioBundleButtonProps {
  /** Exact folder name used inside the downloaded ZIP and as the .zip filename */
  folderName: string;
  /** Dynamically derived list of existing compiled MP3 files for the course */
  items: CourseAudioBundleItem[];
  /** Optional custom button label */
  buttonLabel?: string;
  /** Optional analytics click tracker */
  onTrackClick?: (itemId: string) => void;
  /** Optional extra classes on the outer wrapper */
  className?: string;
}

export const CourseAudioBundleButton: React.FC<CourseAudioBundleButtonProps> = ({
  folderName,
  items,
  buttonLabel,
  onTrackClick,
  className = '',
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set(items.map((i) => i.id)));
  const [isBundling, setIsBundling] = useState(false);
  const [progress, setProgress] = useState<BundleProgress | null>(null);
  const [doneCount, setDoneCount] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Keep selection automatically synced when new units/items are added to the course
  const itemIdsKey = useMemo(() => items.map((i) => i.id).join('|'), [items]);
  useEffect(() => {
    setSelectedIds(new Set(items.map((i) => i.id)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemIdsKey]);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Preserve visual grouping order (must run before any early return)
  const grouped = useMemo(() => {
    const groups: Array<{ title: string | null; list: CourseAudioBundleItem[] }> = [];
    for (const item of items) {
      const key = item.groupLabel || null;
      const last = groups[groups.length - 1];
      if (!last || last.title !== key) {
        groups.push({ title: key, list: [item] });
      } else {
        last.list.push(item);
      }
    }
    return groups;
  }, [items]);

  if (items.length === 0) return null;

  const totalDurationSec = items.reduce((sum, item) => sum + (item.durationSec || 0), 0);
  const selectedItems = items.filter((item) => selectedIds.has(item.id));
  const allSelected = selectedItems.length === items.length;

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(items.map((i) => i.id)));
    }
  };

  const startBundleDownload = async (targetItems: CourseAudioBundleItem[], trackKey: string) => {
    if (isBundling || targetItems.length === 0) return;
    setErrorMsg(null);
    setDoneCount(null);
    setIsBundling(true);
    setMenuOpen(false);
    setProgress({
      phase: 'fetching',
      current: 1,
      total: targetItems.length,
      currentLabel: targetItems[0].label,
      percent: 2,
    });

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const count = await downloadCourseAudioBundle({
        folderName,
        items: targetItems,
        onProgress: (p) => setProgress(p),
        signal: controller.signal,
      });
      setDoneCount(count);
      onTrackClick?.(trackKey);
      window.setTimeout(() => {
        setDoneCount((prev) => (prev === count ? null : prev));
      }, 4500);
    } catch (err) {
      if ((err as DOMException)?.name !== 'AbortError') {
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'تعذر تجميع الملفات الصوتية حالياً. حاول مرة أخرى.';
        setErrorMsg(message);
      }
    } finally {
      abortRef.current = null;
      setIsBundling(false);
      setProgress(null);
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleSingleDownload = (item: CourseAudioBundleItem) => {
    const cleanFile = sanitizeZipSegment(item.fileName);
    triggerDirectMp3Download(
      item.audioPath,
      cleanFile.toLowerCase().endsWith('.mp3') ? cleanFile : `${cleanFile}.mp3`
    );
    onTrackClick?.(`bundle-single-${item.id}`);
  };

  const displayLabel = buttonLabel || `تنزيل كل الصوتيات المجمّعة (${items.length} ملفات)`;

  return (
    <div ref={wrapperRef} className={`relative inline-flex flex-col items-start gap-2 ${className}`}>
      <div className="inline-flex items-stretch rounded-xl overflow-hidden border border-teal-800 bg-teal-700 shadow-xs">
        <button
          type="button"
          disabled={isBundling}
          onClick={() => startBundleDownload(items, `download-bundle-all-${sanitizeZipSegment(folderName)}`)}
          className="inline-flex items-center gap-2 h-10 px-4 text-xs sm:text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-90 disabled:cursor-wait transition-colors cursor-pointer whitespace-nowrap"
          title={`تجميع وتنزيل جميع الملفات الصوتية الموجودة في فولدر باسم: ${folderName}`}
        >
          {isBundling ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : doneCount !== null ? (
            <Check className="w-4 h-4 shrink-0" />
          ) : (
            <FolderDown className="w-4 h-4 shrink-0" />
          )}
          <span>
            {isBundling
              ? `جاري التجميع (${progress?.current ?? 1}/${progress?.total ?? items.length})…`
              : doneCount !== null
                ? `تم تنزيل المجلد (${doneCount} ملفات)`
                : displayLabel}
          </span>
        </button>

        <button
          type="button"
          disabled={isBundling}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          aria-label="اختيار الوحدات والملفات الصوتية"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center w-9 h-10 text-teal-50 hover:bg-teal-800 border-r border-teal-600/80 disabled:opacity-60 transition-colors cursor-pointer"
        >
          <ChevronDown className={`w-4 h-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Live non-blocking progress bar */}
      {isBundling && progress && (
        <div
          role="status"
          aria-live="polite"
          className="w-full min-w-[260px] max-w-sm bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2.5 text-xs text-teal-950"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-bold truncate">
              {progress.phase === 'fetching' ? 'جاري جلب' : 'جاري ضم'}: {progress.currentLabel}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono-num font-bold text-teal-800">{progress.percent}%</span>
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-rose-700 hover:text-rose-900 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                إلغاء
              </button>
            </div>
          </div>
          <div className="w-full h-1.5 bg-teal-200/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-700 transition-[width] duration-150"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>
      )}

      {errorMsg && (
        <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">
          {errorMsg}
        </p>
      )}

      {/* Selection popover */}
      {menuOpen && !isBundling && (
        <div
          role="menu"
          className="absolute top-full right-0 mt-2 z-40 w-[min(92vw,360px)] bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden text-right"
        >
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-900 truncate">
                فولدر: {folderName}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {items.length} ملف صوتي جاهز أوفلاين
                {totalDurationSec > 0 ? ` · إجمالي ${formatDurationCompact(totalDurationSec)} د` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleSelectAll}
              className="text-[11px] font-bold text-teal-800 hover:text-teal-950 cursor-pointer whitespace-nowrap shrink-0"
            >
              {allSelected ? 'إلغاء الكل' : 'تحديد الكل'}
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
            {grouped.map((group, gi) => (
              <div key={group.title ?? `g-${gi}`}>
                {group.title && (
                  <div className="px-4 py-1.5 bg-slate-50/80 text-[11px] font-bold text-slate-500 border-b border-slate-100">
                    {group.title}
                  </div>
                )}
                {group.list.map((item) => {
                  const checked = selectedIds.has(item.id);
                  const durLabel = formatDurationCompact(item.durationSec);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 px-4 py-2.5 hover:bg-slate-50 transition-colors"
                    >
                      <label className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item.id)}
                          className="w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-800 truncate">{item.label}</p>
                          {durLabel && (
                            <p className="text-[11px] text-slate-500 font-mono-num">{durLabel} د</p>
                          )}
                        </div>
                      </label>

                      <button
                        type="button"
                        onClick={() => handleSingleDownload(item)}
                        title={`تنزيل مباشر: ${item.label}`}
                        aria-label={`تنزيل مباشر: ${item.label}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-teal-800 hover:bg-teal-50 transition-colors cursor-pointer shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500">
              ملف <span className="font-mono-num font-semibold">.zip</span> يحتوي الفولدر والملفات الأصلية بدون إعادة معالجة
            </span>
            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={() =>
                startBundleDownload(
                  selectedItems,
                  `download-bundle-selected-${selectedItems.length}`
                )
              }
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FolderDown className="w-3.5 h-3.5" />
              تنزيل ({selectedItems.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
