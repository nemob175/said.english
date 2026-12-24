import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Download,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import type { ElementPodcast } from '../data/quranTeachersCourseData';
import { downloadAudioAtSpeed } from '../lib/audioSpeedExport';

interface PodcastSnippetPlayerProps {
  podcast: ElementPodcast;
  activeAudioId: string | null;
  onAudioPlay: (id: string | null) => void;
  variant?: 'element' | 'full-module';
  onTrackClick?: (itemId: string) => void;
}

const SPEED_OPTIONS = [0.65, 0.75, 0.85, 0.95, 1, 1.15];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const PodcastSnippetPlayer: React.FC<PodcastSnippetPlayerProps> = ({
  podcast,
  activeAudioId,
  onAudioPlay,
  variant = 'element',
  onTrackClick,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scriptBoxRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeAudioId && activeAudioId !== podcast.id && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    }
  }, [activeAudioId, podcast.id]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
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

  const lineBounds = useMemo(() => {
    const weights = podcast.lines.map((l) => Math.max(16, l.text.trim().length) + 8);
    const total = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    return weights.map((w) => {
      const start = acc / total;
      acc += w;
      const end = acc / total;
      return { start, end };
    });
  }, [podcast.lines]);

  const activeLineIdx = useMemo(() => {
    if (!isPlaying || duration <= 0) return -1;
    const leadTime = Math.min(duration, currentTime + 0.12);
    const progress = Math.min(0.999, Math.max(0, leadTime / duration));
    return lineBounds.findIndex((b) => progress >= b.start && progress < b.end);
  }, [isPlaying, currentTime, duration, lineBounds]);

  const centerLineInBox = useCallback((idx: number, instant = false) => {
    const box = scriptBoxRef.current;
    const lineEl = lineRefs.current[idx];
    if (!box || !lineEl || box.clientHeight < 10) return;
    const boxRect = box.getBoundingClientRect();
    const lineRect = lineEl.getBoundingClientRect();
    const delta = lineRect.top - boxRect.top - (boxRect.height - lineRect.height) / 2;
    box.scrollTo({
      top: Math.max(0, box.scrollTop + delta),
      behavior: instant ? 'auto' : 'smooth',
    });
  }, []);

  // Smoothly auto-scroll only the internal 2.5cm script strip — never the page
  useEffect(() => {
    if (!isPlaying || activeLineIdx < 0) return;
    centerLineInBox(activeLineIdx);
    const timer = window.setTimeout(() => centerLineInBox(activeLineIdx), 330);
    return () => window.clearTimeout(timer);
  }, [activeLineIdx, centerLineInBox, isPlaying]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      onAudioPlay(podcast.id);
      audio.defaultPlaybackRate = playbackRate;
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
    }
  };

  const handleSeekBy = useCallback(
    (deltaSec: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const maxTime = duration > 0 ? duration : audio.duration || 0;
      const nextTime = Math.max(0, Math.min(maxTime || Infinity, audio.currentTime + deltaSec));
      audio.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    [duration]
  );

  const handleJumpLine = (direction: -1 | 1) => {
    const audio = audioRef.current;
    if (!audio || duration <= 0 || lineBounds.length === 0) {
      handleSeekBy(direction * 5);
      return;
    }
    const baseIdx = activeLineIdx >= 0 ? activeLineIdx : 0;
    const nextIdx = Math.max(0, Math.min(lineBounds.length - 1, baseIdx + direction));
    const targetTime = Math.max(0, (lineBounds[nextIdx]?.start ?? 0) * duration);
    audio.currentTime = targetTime;
    setCurrentTime(targetTime);
    onAudioPlay(podcast.id);
    audio.playbackRate = playbackRate;
    audio.play().catch(() => {});
  };

  const handleSpeedSelect = (rate: number) => {
    setPlaybackRate(rate);
    const audio = audioRef.current;
    if (audio) {
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;
    }
  };

  const handleLineJump = (startRatio: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    onAudioPlay(podcast.id);
    if (duration > 0) {
      audio.currentTime = Math.max(0, startRatio * duration);
    }
    audio.playbackRate = playbackRate;
    audio.play().catch(() => {});
  };

  const handleDownloadMp3 = async () => {
    if (isExporting) return;
    setExportError(null);
    setIsExporting(true);
    try {
      await downloadAudioAtSpeed(podcast.audioPath, playbackRate, podcast.id);
      onTrackClick?.(`download-${podcast.id}`);
      setMenuOpen(false);
    } catch {
      setExportError('تعذر تجهيز ملف MP3 بالسرعة المختارة.');
    } finally {
      setIsExporting(false);
    }
  };

  const speedPct = Math.round(playbackRate * 100);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className={
        variant === 'full-module'
          ? 'bg-white border border-teal-200 rounded-2xl p-4 sm:p-5 mb-8'
          : 'mt-5 pt-4 border-t border-slate-200'
      }
    >
      {/* Hidden native audio element */}
      <audio
        ref={audioRef}
        preload="metadata"
        src={podcast.audioPath}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          e.currentTarget.defaultPlaybackRate = playbackRate;
          e.currentTarget.playbackRate = playbackRate;
        }}
        onPlay={() => {
          setIsPlaying(true);
          onAudioPlay(podcast.id);
          onTrackClick?.(`play-${podcast.id}`);
          if (audioRef.current && Math.abs(audioRef.current.playbackRate - playbackRate) > 0.005) {
            audioRef.current.playbackRate = playbackRate;
          }
        }}
        onPause={() => setIsPlaying(false)}
        onSeeked={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          onAudioPlay(null);
        }}
      />

      {/* Compact single-row bar */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل البودكاست'}
          className="w-9 h-9 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 mr-[-2px]" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <Headphones className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <p className="text-xs font-bold text-slate-900 truncate">{podcast.title}</p>
            </div>
            {speedPct !== 100 && (
              <span className="text-[11px] font-mono-num font-bold text-teal-800 shrink-0">
                {speedPct}%
              </span>
            )}
          </div>

          <div className="flex items-center gap-2" dir="ltr">
            <span className="text-[11px] font-mono-num text-slate-500 w-8 text-right shrink-0">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration || 1)}
              aria-label="تقدم البودكاست"
              onChange={(e) => {
                const t = Number(e.target.value);
                if (audioRef.current) {
                  audioRef.current.currentTime = t;
                  setCurrentTime(t);
                }
              }}
              style={{
                background: `linear-gradient(to right, #0f766e ${progressPct}%, #cbd5e1 ${progressPct}%)`,
              }}
              className="flex-1 min-w-0 h-1.5 rounded-full appearance-none cursor-pointer accent-teal-700"
            />
            <span className="text-[11px] font-mono-num text-slate-500 w-8 shrink-0">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Small arrow opening floating options popover */}
        <div ref={menuRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="خيارات المشغل"
            title="خيارات المشغل"
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              menuOpen
                ? 'bg-teal-50 border-teal-300 text-teal-800'
                : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {menuOpen && (
            <div className="absolute left-0 top-full mt-2 z-30 w-64 max-w-[calc(100vw-2.5rem)] bg-white border border-slate-200 rounded-xl shadow-xl p-3 space-y-3 text-xs">
              {/* Skip / Prev / Next */}
              <div>
                <p className="text-[11px] font-bold text-slate-500 mb-1.5">التحكم السريع</p>
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleJumpLine(-1)}
                    title="الجملة السابقة"
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold">السابق</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSeekBy(-5)}
                    title="تأخير 5 ثوانٍ"
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono-num font-bold">-5ث</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSeekBy(5)}
                    title="تسريع 5 ثوانٍ"
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono-num font-bold">+5ث</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleJumpLine(1)}
                    title="الجملة التالية"
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold">التالي</span>
                  </button>
                </div>
              </div>

              {/* Speed Options */}
              <div>
                <p className="text-[11px] font-bold text-slate-500 mb-1.5">سرعة التشغيل</p>
                <div className="grid grid-cols-3 gap-1.5" dir="ltr">
                  {SPEED_OPTIONS.map((rate) => {
                    const isSelected = Math.abs(playbackRate - rate) < 0.005;
                    return (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => handleSpeedSelect(rate)}
                        className={`py-1.5 text-xs font-mono-num rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-teal-700 border-teal-700 text-white font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {Math.round(rate * 100)}%
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Download MP3 */}
              <button
                type="button"
                onClick={handleDownloadMp3}
                disabled={isExporting}
                className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {isExporting ? 'جارٍ التجهيز...' : `تنزيل MP3 (${speedPct}%)`}
              </button>

              {exportError && <p className="text-[11px] text-red-700">{exportError}</p>}
            </div>
          )}
        </div>
      </div>

      {/* Auto-appearing synced script strip (~2.5cm height) only while playing */}
      <div
        aria-hidden={!isPlaying}
        className={`transition-all duration-300 ease-out overflow-hidden ${
          isPlaying ? 'h-[2.5cm] mt-2.5 opacity-100' : 'h-0 mt-0 opacity-0 pointer-events-none'
        }`}
      >
        <div
          ref={scriptBoxRef}
          className="relative h-full overflow-y-auto bg-slate-50 border border-slate-200 rounded-xl px-3 py-8 space-y-1.5"
        >
          {podcast.lines.map((line, idx) => {
            const isCurrent = idx === activeLineIdx;
            const isMale = line.speaker === 'كريم';
            return (
              <button
                key={idx}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleLineJump(lineBounds[idx]?.start ?? 0)}
                className={`w-full text-right block px-2.5 py-1.5 rounded-lg text-xs leading-relaxed transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-teal-100/90 border border-teal-300 text-slate-900 font-semibold'
                    : 'bg-white border border-slate-200/70 text-slate-700 hover:bg-slate-100/70'
                }`}
              >
                <span className={`font-bold ml-1.5 ${isMale ? 'text-teal-800' : 'text-slate-900'}`}>
                  {line.speaker}:
                </span>
                <span>{line.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
