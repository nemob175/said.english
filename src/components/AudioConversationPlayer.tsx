import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import type { TimedScriptLine } from '../data/kitchenModuleData';
import { downloadAudioAtSpeed } from '../lib/audioSpeedExport';

interface AudioConversationPlayerProps {
  convId: string;
  convNum: string;
  audioPath: string;
  defaultSpeed: number;
  scriptLines: TimedScriptLine[];
  activeAudioId: string | null;
  onAudioPlay: (id: string) => void;
  onTrackDownload?: () => void;
}

const SPEED_OPTIONS = [0.65, 0.75, 0.85, 0.95, 1, 1.15];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const AudioConversationPlayer: React.FC<AudioConversationPlayerProps> = ({
  convId,
  convNum,
  audioPath,
  defaultSpeed,
  scriptLines,
  activeAudioId,
  onAudioPlay,
  onTrackDownload,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const [playbackRate, setPlaybackRate] = useState<number>(defaultSpeed);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    setPlaybackRate(defaultSpeed);
    if (audioRef.current) {
      audioRef.current.defaultPlaybackRate = defaultSpeed;
      audioRef.current.playbackRate = defaultSpeed;
    }
  }, [defaultSpeed, audioPath]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeAudioId && activeAudioId !== convNum && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    }
  }, [activeAudioId, convNum]);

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

  const scrollLineToCenter = useCallback((idx: number) => {
    const box = boxRef.current;
    const lineEl = lineRefs.current[idx];
    if (!box || !lineEl || box.clientHeight < 10) return;
    const boxRect = box.getBoundingClientRect();
    const lineRect = lineEl.getBoundingClientRect();
    const delta = lineRect.top - boxRect.top - (boxRect.height - lineRect.height) / 2;
    box.scrollTo({ top: Math.max(0, box.scrollTop + delta), behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    scrollLineToCenter(activeLineIdx);
    const timer = window.setTimeout(() => scrollLineToCenter(activeLineIdx), 330);
    return () => window.clearTimeout(timer);
  }, [activeLineIdx, isPlaying, scrollLineToCenter]);

  const syncHighlight = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || scriptLines.length === 0) return;
    const t = audio.currentTime + 0.08;
    setCurrentTime(audio.currentTime || 0);
    let matchedIdx = 0;
    for (let i = 0; i < scriptLines.length; i++) {
      const line = scriptLines[i];
      if (t >= line.start && (t < line.end || i === scriptLines.length - 1)) {
        matchedIdx = i;
        break;
      }
    }
    setActiveLineIdx((prev) => {
      if (prev !== matchedIdx) {
        scrollLineToCenter(matchedIdx);
      }
      return matchedIdx;
    });
  }, [scriptLines, scrollLineToCenter]);

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const startLoop = useCallback(() => {
    stopLoop();
    const tick = () => {
      syncHighlight();
      const audio = audioRef.current;
      if (audio && !audio.paused && !audio.ended) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [stopLoop, syncHighlight]);

  useEffect(() => {
    return () => stopLoop();
  }, [stopLoop]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      onAudioPlay(convNum);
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
      syncHighlight();
    },
    [duration, syncHighlight]
  );

  const handleLineClick = (idx: number, startSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    onAudioPlay(convNum);
    audio.currentTime = Math.max(0, startSec + 0.01);
    audio.playbackRate = playbackRate;
    setActiveLineIdx(idx);
    scrollLineToCenter(idx);
    audio.play().catch(() => {});
  };

  const handleJumpLine = (direction: -1 | 1) => {
    if (scriptLines.length === 0) {
      handleSeekBy(direction * 5);
      return;
    }
    const nextIdx = Math.max(0, Math.min(scriptLines.length - 1, activeLineIdx + direction));
    handleLineClick(nextIdx, scriptLines[nextIdx].start);
  };

  const handleSpeedSelect = (rate: number) => {
    setPlaybackRate(rate);
    const audio = audioRef.current;
    if (audio) {
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;
    }
  };

  const handleDownloadCurrentSpeed = async () => {
    if (isExporting) return;
    setExportError(null);
    setIsExporting(true);
    try {
      await downloadAudioAtSpeed(audioPath, playbackRate, convId);
      onTrackDownload?.();
      setMenuOpen(false);
    } catch {
      setExportError('تعذر تجهيز ملف الصوت بالسرعة المختارة.');
    } finally {
      setIsExporting(false);
    }
  };

  const speedPercent = Math.round(playbackRate * 100);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="my-5 border-y border-slate-200 py-3.5">
      <audio
        ref={audioRef}
        preload="none"
        src={audioPath}
        onPlay={() => {
          setIsPlaying(true);
          onAudioPlay(convNum);
          if (audioRef.current && Math.abs(audioRef.current.playbackRate - playbackRate) > 0.005) {
            audioRef.current.playbackRate = playbackRate;
          }
          startLoop();
        }}
        onPause={() => {
          setIsPlaying(false);
          stopLoop();
          syncHighlight();
        }}
        onEnded={() => {
          setIsPlaying(false);
          stopLoop();
          setCurrentTime(0);
          setActiveLineIdx(0);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          e.currentTarget.defaultPlaybackRate = playbackRate;
          e.currentTarget.playbackRate = playbackRate;
        }}
        onSeeked={syncHighlight}
        onTimeUpdate={syncHighlight}
      />

      {/* Compact single-row bar */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل المحادثة'}
          className="w-9 h-9 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 mr-[-2px]" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <Headphones className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <p className="text-xs font-bold text-slate-900 truncate">
                المشغل الصوتي ({convNum})
              </p>
            </div>
            {speedPercent !== 100 && (
              <span className="text-[11px] font-mono-num font-bold text-teal-800 shrink-0">
                {speedPercent}%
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
              aria-label="تقدم المحادثة"
              onChange={(e) => {
                const t = Number(e.target.value);
                if (audioRef.current) {
                  audioRef.current.currentTime = t;
                  setCurrentTime(t);
                  syncHighlight();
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
              <div>
                <p className="text-[11px] font-bold text-slate-500 mb-1.5">التحكم السريع</p>
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleJumpLine(-1)}
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold">السابق</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSeekBy(-5)}
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono-num font-bold">-5ث</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSeekBy(5)}
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono-num font-bold">+5ث</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleJumpLine(1)}
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold">التالي</span>
                  </button>
                </div>
              </div>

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

              <button
                type="button"
                onClick={handleDownloadCurrentSpeed}
                disabled={isExporting}
                className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {isExporting ? 'جاري التحضير...' : `تنزيل MP3 (${speedPercent}%)`}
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
          ref={boxRef}
          dir="ltr"
          className="relative h-full text-left overflow-y-auto px-3 py-8 border border-slate-200 rounded-xl bg-slate-50 scroll-smooth"
        >
          {scriptLines.map((line, idx) => {
            const isActive = idx === activeLineIdx;
            return (
              <button
                key={`${convNum}-${idx}`}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleLineClick(idx, line.start)}
                className={`w-full text-left block font-body-en text-xs leading-relaxed px-2.5 py-1.5 my-1 rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-teal-100 text-teal-950 font-semibold ring-1 ring-teal-300'
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                <span className="font-bold text-slate-900 mr-1.5">{line.speaker}</span>
                <span>{line.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
