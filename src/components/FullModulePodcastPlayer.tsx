import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Download,
  Headphones,
  ListMusic,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import type { ModulePodcastPlaylist, QuranModuleId } from '../data/quranTeachersCourseData';
import { downloadAudioAtSpeed } from '../lib/audioSpeedExport';

interface FullModulePodcastPlayerProps {
  playlist: ModulePodcastPlaylist;
  activeAudioId: string | null;
  autoPlayOnMount?: boolean;
  onAudioPlay: (id: string | null) => void;
  onTransitionToModule?: (moduleId: QuranModuleId) => void;
  onSelectSectionHash?: (sectionId: string) => void;
  onTrackClick?: (itemId: string) => void;
}

const SPEED_OPTIONS = [0.65, 0.75, 0.85, 0.95, 1, 1.15];
const ELEMENT_CHIME_PATH = '/media/quran-podcasts/transition-chime.mp3';
const MODULE_CHIME_PATH = '/media/quran-podcasts/transition-module.mp3';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const FullModulePodcastPlayer: React.FC<FullModulePodcastPlayerProps> = ({
  playlist,
  activeAudioId,
  autoPlayOnMount = false,
  onAudioPlay,
  onTransitionToModule,
  onSelectSectionHash,
  onTrackClick,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chimeRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const scriptBoxRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const isTransitioningRef = useRef(false);
  const mountedAutoPlayRef = useRef(false);

  const [chapterIndex, setChapterIndex] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showChapters, setShowChapters] = useState(false);
  const [autoAdvanceModules, setAutoAdvanceModules] = useState(true);
  const [transitionBanner, setTransitionBanner] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const currentChapter = playlist.chapters[chapterIndex] ?? playlist.chapters[0];

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const stopChime = useCallback(() => {
    if (chimeRef.current) {
      chimeRef.current.pause();
      chimeRef.current.currentTime = 0;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (audio: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void) => {
      clearFadeTimer();
      const start = audio.volume;
      const steps = Math.max(4, Math.floor(durationMs / 25));
      let step = 0;
      fadeTimerRef.current = window.setInterval(() => {
        step += 1;
        const t = Math.min(1, step / steps);
        audio.volume = Math.max(0, Math.min(1, start + (target - start) * t));
        if (t >= 1) {
          clearFadeTimer();
          onDone?.();
        }
      }, 25);
    },
    [clearFadeTimer]
  );

  const playChimeAndThen = useCallback((src: string, then: () => void) => {
    if (!chimeRef.current) {
      chimeRef.current = new Audio();
    }
    const chime = chimeRef.current;
    chime.src = src;
    chime.volume = 0.85;
    chime.currentTime = 0;
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      chime.onended = null;
      chime.onerror = null;
      then();
    };
    chime.onended = done;
    chime.onerror = done;
    chime.play().catch(done);
    window.setTimeout(done, 1900);
  }, []);

  const startChapterSmooth = useCallback(
    (idx: number, shouldPlay: boolean, withChime: boolean, bannerText?: string) => {
      const targetChapter = playlist.chapters[idx];
      if (!targetChapter) return;
      const audio = audioRef.current;
      if (!audio) return;

      isTransitioningRef.current = true;
      if (bannerText) setTransitionBanner(bannerText);

      const loadAndMaybePlay = () => {
        setChapterIndex(idx);
        setCurrentTime(0);
        audio.src = targetChapter.audioPath;
        audio.defaultPlaybackRate = playbackRate;
        audio.playbackRate = playbackRate;
        audio.currentTime = 0;

        if (shouldPlay) {
          audio.volume = 0.05;
          onAudioPlay(playlist.id);
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              fadeVolumeTo(audio, 1, 320, () => {
                isTransitioningRef.current = false;
                setTransitionBanner(null);
              });
            })
            .catch(() => {
              audio.volume = 1;
              setIsPlaying(false);
              isTransitioningRef.current = false;
              setTransitionBanner(null);
            });
        } else {
          audio.volume = 1;
          setIsPlaying(false);
          isTransitioningRef.current = false;
          setTransitionBanner(null);
        }
      };

      const finishOld = () => {
        audio.pause();
        if (withChime) {
          playChimeAndThen(ELEMENT_CHIME_PATH, loadAndMaybePlay);
        } else {
          loadAndMaybePlay();
        }
      };

      if (!audio.paused && audio.currentTime > 0) {
        fadeVolumeTo(audio, 0.02, 260, finishOld);
      } else {
        finishOld();
      }
    },
    [fadeVolumeTo, onAudioPlay, playChimeAndThen, playbackRate, playlist.chapters, playlist.id]
  );

  // Close options popover on outside click or Escape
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

  // Reset when switching module playlist
  useEffect(() => {
    clearFadeTimer();
    stopChime();
    isTransitioningRef.current = false;
    setChapterIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setTransitionBanner(null);
    setMenuOpen(false);
    setShowChapters(false);
    mountedAutoPlayRef.current = false;
  }, [clearFadeTimer, playlist.id, stopChime]);

  // Auto-start seamlessly when transitioned from previous module
  useEffect(() => {
    if (!autoPlayOnMount || mountedAutoPlayRef.current) return;
    mountedAutoPlayRef.current = true;
    const t = window.setTimeout(() => {
      startChapterSmooth(0, true, false);
    }, 250);
    return () => window.clearTimeout(t);
  }, [autoPlayOnMount, startChapterSmooth]);

  // Pause when another player starts
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeAudioId && activeAudioId !== playlist.id && !audio.paused) {
      clearFadeTimer();
      stopChime();
      audio.pause();
      setIsPlaying(false);
    }
  }, [activeAudioId, clearFadeTimer, playlist.id, stopChime]);

  useEffect(() => {
    return () => {
      clearFadeTimer();
      stopChime();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [clearFadeTimer, stopChime]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      fadeVolumeTo(audio, 0, 180, () => {
        audio.pause();
        audio.volume = 1;
        setIsPlaying(false);
      });
    } else {
      onAudioPlay(playlist.id);
      onTrackClick?.(`play-${playlist.id}`);
      audio.defaultPlaybackRate = playbackRate;
      audio.playbackRate = playbackRate;
      audio.volume = 0.25;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          fadeVolumeTo(audio, 1, 240);
        })
        .catch(() => {
          audio.volume = 1;
        });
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

  const handlePrevChapter = () => {
    if (chapterIndex > 0) {
      startChapterSmooth(chapterIndex - 1, true, true);
    } else if (playlist.prevModuleId && onTransitionToModule) {
      onTransitionToModule(playlist.prevModuleId);
    }
  };

  const handleNextChapter = () => {
    if (chapterIndex + 1 < playlist.chapters.length) {
      const nextCh = playlist.chapters[chapterIndex + 1];
      startChapterSmooth(
        chapterIndex + 1,
        true,
        true,
        `انتقال سلس إلى العنصر ${nextCh.num}: ${nextCh.title}`
      );
    } else if (playlist.nextModuleId && onTransitionToModule) {
      onTransitionToModule(playlist.nextModuleId);
    }
  };

  const handleChapterEnded = () => {
    if (isTransitioningRef.current) return;
    const nextIdx = chapterIndex + 1;
    if (nextIdx < playlist.chapters.length) {
      const nextCh = playlist.chapters[nextIdx];
      startChapterSmooth(
        nextIdx,
        true,
        true,
        `انتقال سلس إلى العنصر ${nextCh.num}: ${nextCh.title}`
      );
      return;
    }

    if (autoAdvanceModules && playlist.nextModuleId && onTransitionToModule) {
      isTransitioningRef.current = true;
      setTransitionBanner(
        `جارٍ الانتقال إلى ${playlist.nextModuleTitle ?? 'المحور التالي'}...`
      );
      playChimeAndThen(MODULE_CHIME_PATH, () => {
        isTransitioningRef.current = false;
        setTransitionBanner(null);
        onTransitionToModule(playlist.nextModuleId!);
      });
    } else {
      setIsPlaying(false);
      setCurrentTime(0);
      onAudioPlay(null);
    }
  };

  const handleSpeedSelect = (rate: number) => {
    setPlaybackRate(rate);
    const audio = audioRef.current;
    if (audio) {
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;
    }
  };

  const handleDownloadFullMp3 = async () => {
    if (isExporting) return;
    setExportError(null);
    setIsExporting(true);
    try {
      await downloadAudioAtSpeed(playlist.fullAudioPath, playbackRate, playlist.id);
      onTrackClick?.(`download-${playlist.id}`);
      setMenuOpen(false);
    } catch {
      setExportError('تعذر تجهيز ملف MP3 المجمع بالسرعة المختارة.');
    } finally {
      setIsExporting(false);
    }
  };

  const lineBounds = useMemo(() => {
    const weights = currentChapter.lines.map((l) => Math.max(16, l.text.trim().length) + 8);
    const total = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    return weights.map((w) => {
      const start = acc / total;
      acc += w;
      return { start, end: acc / total };
    });
  }, [currentChapter.lines]);

  const activeLineIdx = useMemo(() => {
    if (!isPlaying || duration <= 0) return -1;
    const leadTime = Math.min(duration, currentTime + 0.12);
    const progress = Math.min(0.999, Math.max(0, leadTime / duration));
    return lineBounds.findIndex((b) => progress >= b.start && progress < b.end);
  }, [currentTime, duration, isPlaying, lineBounds]);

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

  // Smoothly auto-scroll only the internal 2.5cm script strip — never the outer page
  useEffect(() => {
    if (!isPlaying || activeLineIdx < 0) return;
    centerLineInBox(activeLineIdx);
    const timer = window.setTimeout(() => centerLineInBox(activeLineIdx), 330);
    return () => window.clearTimeout(timer);
  }, [activeLineIdx, centerLineInBox, chapterIndex, isPlaying]);

  const speedPct = Math.round(playbackRate * 100);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const canPrev = chapterIndex > 0 || Boolean(playlist.prevModuleId);
  const canNext =
    chapterIndex + 1 < playlist.chapters.length || Boolean(playlist.nextModuleId);

  return (
    <div className="bg-white border border-teal-200 rounded-2xl p-4 sm:p-5 mb-8">
      {/* Hidden controlled native audio element */}
      <audio
        ref={audioRef}
        preload="metadata"
        src={currentChapter.audioPath}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          e.currentTarget.defaultPlaybackRate = playbackRate;
          e.currentTarget.playbackRate = playbackRate;
        }}
        onSeeked={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={handleChapterEnded}
        onPause={() => {
          if (!isTransitioningRef.current) setIsPlaying(false);
        }}
        onPlay={() => {
          setIsPlaying(true);
          if (audioRef.current && Math.abs(audioRef.current.playbackRate - playbackRate) > 0.005) {
            audioRef.current.playbackRate = playbackRate;
          }
        }}
      />

      {/* Compact single-row transport bar */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل بودكاست المحور'}
          className="w-10 h-10 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 mr-[-2px]" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <Headphones className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {playlist.title}
              </p>
            </div>
            <span className="text-[11px] font-mono-num text-slate-500 shrink-0">
              {chapterIndex + 1}/{playlist.chapters.length}
              {speedPct !== 100 ? ` · ${speedPct}%` : ''}
            </span>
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
            aria-label="خيارات مشغل المحور"
            title="خيارات المشغل"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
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
            <div className="absolute left-0 top-full mt-2 z-30 w-72 max-w-[calc(100vw-2.5rem)] bg-white border border-slate-200 rounded-xl shadow-xl p-3.5 space-y-3 text-xs">
              <div className="pb-2 border-b border-slate-100">
                <p className="text-[11px] font-mono-num font-bold text-teal-800">
                  العنصر الحالي #{currentChapter.num}
                </p>
                <p className="text-xs font-bold text-slate-900 truncate mt-0.5">
                  {currentChapter.title}
                </p>
              </div>

              {/* Prev / -5s / +5s / Next */}
              <div>
                <p className="text-[11px] font-bold text-slate-500 mb-1.5">التحكم السريع</p>
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevChapter}
                    disabled={!canPrev}
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-40 cursor-pointer"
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
                    onClick={handleNextChapter}
                    disabled={!canNext}
                    className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-40 cursor-pointer"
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

              {/* Download Full Module MP3 */}
              <button
                type="button"
                onClick={handleDownloadFullMp3}
                disabled={isExporting}
                className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {isExporting ? 'جارٍ التجهيز...' : `تنزيل المحور MP3 (${speedPct}%)`}
              </button>

              {exportError && <p className="text-[11px] text-red-700">{exportError}</p>}

              {/* Secondary playlist toggles */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowChapters((prev) => !prev);
                    setMenuOpen(false);
                  }}
                  className="w-full inline-flex items-center justify-between px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ListMusic className="w-3.5 h-3.5 text-teal-700" />
                    {showChapters ? 'إخفاء فهرس العناصر' : `فهرس العناصر (${playlist.chapters.length})`}
                  </span>
                </button>

                {onSelectSectionHash && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSectionHash(currentChapter.sectionId);
                      setMenuOpen(false);
                    }}
                    className="w-full text-right px-2.5 py-1.5 rounded-lg text-teal-800 hover:bg-teal-50 font-bold cursor-pointer"
                  >
                    الانتقال لموضع العنصر الحالي ↓
                  </button>
                )}

                {playlist.nextModuleId && (
                  <label className="flex items-center gap-2 px-1 text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={autoAdvanceModules}
                      onChange={(e) => setAutoAdvanceModules(e.target.checked)}
                      className="accent-teal-700 w-3.5 h-3.5 cursor-pointer"
                    />
                    <span>الانتقال التلقائي للمحور التالي</span>
                  </label>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Smooth Transition Banner */}
      {transitionBanner && (
        <div className="mt-2.5 px-3 py-2 rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse shrink-0" />
          <span className="truncate">{transitionBanner}</span>
        </div>
      )}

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
          {currentChapter.lines.map((line, idx) => {
            const isCurrent = idx === activeLineIdx;
            const isMale = line.speaker === 'كريم';
            return (
              <button
                key={idx}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => {
                  const audio = audioRef.current;
                  if (!audio) return;
                  if (duration > 0) {
                    audio.currentTime = (lineBounds[idx]?.start ?? 0) * duration;
                  }
                  onAudioPlay(playlist.id);
                  audio.play().catch(() => {});
                }}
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

      {/* Optional Chapters List (toggled from options popover, hidden by default) */}
      {showChapters && (
        <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {playlist.chapters.map((ch, idx) => {
            const active = idx === chapterIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => startChapterSmooth(idx, true, idx !== chapterIndex)}
                className={`text-right px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer flex items-center gap-2 min-w-0 ${
                  active
                    ? 'bg-teal-50 border-teal-300 text-teal-900 font-bold'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className={`font-mono-num shrink-0 ${active ? 'text-teal-800' : 'text-slate-400'}`}>
                  {ch.num}
                </span>
                <span className="truncate flex-1">{ch.title}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
