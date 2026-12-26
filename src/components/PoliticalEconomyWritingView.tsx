import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Headphones,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  POL_ECON_WRITING_LESSONS,
  type WritingLessonId,
} from '../data/politicalEconomyWritingData';
import { downloadAudioAtSpeed, triggerDirectMp3Download } from '../lib/audioSpeedExport';

interface PoliticalEconomyWritingViewProps {
  lessonId: WritingLessonId;
  onNavigateHome: () => void;
  onNavigateCourses: () => void;
  onNavigatePolEcon: () => void;
  onSelectSlug: (slug: string) => void;
  onTrackClick?: (itemId: string) => void;
}

const SPEED_OPTIONS = [0.65, 0.75, 0.85, 0.95, 1, 1.15];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const PoliticalEconomyWritingView: React.FC<PoliticalEconomyWritingViewProps> = ({
  lessonId,
  onNavigateHome,
  onNavigateCourses,
  onNavigatePolEcon,
  onSelectSlug,
  onTrackClick,
}) => {
  const lesson = POL_ECON_WRITING_LESSONS[lessonId];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(lesson.totalDurationSec);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [revealedFixes, setRevealedFixes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(lesson.totalDurationSec);
    setRevealedFixes({});
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lessonId, lesson.totalDurationSec]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
      onTrackClick?.(`pol-econ-play-${lesson.id}`);
    } else {
      audio.pause();
    }
  };

  const seekTo = (sec: number, autoPlay = true) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(duration || lesson.totalDurationSec, sec));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
    if (autoPlay && audio.paused) {
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
    }
  };

  const skipBy = (delta: number) => seekTo(currentTime + delta, false);

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.defaultPlaybackRate = rate;
      audioRef.current.playbackRate = rate;
    }
  };

  const handleDownload = async () => {
    if (isExporting) return;
    if (Math.abs(playbackRate - 1.0) < 0.005) {
      triggerDirectMp3Download(lesson.audioPath, `${lesson.id}-100pct.mp3`);
      onTrackClick?.(`download-${lesson.id}-100`);
      return;
    }
    setIsExporting(true);
    setExportProgress(0);
    const controller = new AbortController();
    exportAbortRef.current = controller;
    try {
      await downloadAudioAtSpeed(
        lesson.audioPath,
        playbackRate,
        lesson.id,
        (pct) => setExportProgress(pct),
        controller.signal
      );
      onTrackClick?.(`download-${lesson.id}`);
    } catch {
      // ignore abort
    } finally {
      exportAbortRef.current = null;
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const prevNav =
    lessonId === 'writing-paragraph'
      ? { label: 'النموذج التطبيقي الثاني: مطار الرياض', target: 'practice-riyadh' }
      : { label: 'هيكل الفقرة الأكاديمية', target: 'writing-paragraph' };

  const nextNav =
    lessonId === 'writing-paragraph'
      ? { label: 'الأخطاء الشائعة في الجملة', target: 'writing-errors' }
      : { label: 'تركيب وبناء الجملة', target: 'grammar-sentence-structure' };

  const renderPager = (className: string) => (
    <nav
      aria-label="التنقل بين الدروس"
      className={`flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3.5 sm:px-5 ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelectSlug(prevNav.target)}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-800 cursor-pointer transition-colors"
      >
        <ArrowRight className="w-4 h-4 shrink-0" />
        <span>السابق: {prevNav.label}</span>
      </button>

      {nextNav ? (
        <button
          type="button"
          onClick={() => onSelectSlug(nextNav.target)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-teal-800 hover:text-teal-950 cursor-pointer transition-colors"
        >
          <span>التالي: {nextNav.label}</span>
          <ArrowLeft className="w-4 h-4 shrink-0" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onNavigatePolEcon}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-teal-800 hover:text-teal-950 cursor-pointer transition-colors"
        >
          <span>العودة لصفحة الكورس</span>
          <ArrowLeft className="w-4 h-4 shrink-0" />
        </button>
      )}
    </nav>
  );

  const effectiveDuration = duration || lesson.totalDurationSec || 1;
  const progressPct = Math.min(100, (currentTime / effectiveDuration) * 100);

  const findAudioSec = (key: string) => lesson.audioSections.find((s) => s.key === key);

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
      <audio
        ref={audioRef}
        src={lesson.audioPath}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || lesson.totalDurationSec);
          e.currentTarget.defaultPlaybackRate = playbackRate;
          e.currentTarget.playbackRate = playbackRate;
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onSeeked={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Breadcrumb */}
      <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-5">
        <button type="button" onClick={onNavigateHome} className="hover:text-teal-800 cursor-pointer">
          الرئيسية
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={onNavigateCourses} className="hover:text-teal-800 cursor-pointer">
          الكورسات
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" onClick={onNavigatePolEcon} className="hover:text-teal-800 cursor-pointer">
          المصطلحات السياسية والاقتصادية
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 font-bold">{lesson.badgeAr}</span>
      </nav>

      {renderPager('mb-6')}

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs mb-2">
          <span className="font-extrabold text-teal-800">{lesson.badgeAr}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-slate-600 font-semibold">شرح صوتي هادئ وتفاعلي (عربي / إنجليزي)</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-mono-num text-slate-500">{formatTime(effectiveDuration)} د</span>
        </div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug mb-2">
          {lesson.titleAr}
        </h1>
        <p className="font-display-en text-base lg:text-lg text-slate-600 mb-3" dir="ltr">
          {lesson.titleEn}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{lesson.summaryAr}</p>
      </header>

      {/* Audio Player */}
      <section className="bg-slate-900 text-white rounded-2xl p-5 lg:p-7 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600/30 border border-teal-500/40 flex items-center justify-center">
              <Headphones className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <p className="text-sm font-extrabold">المقطع الصوتي الكامل — {lesson.titleAr}</p>
              <p className="text-xs text-slate-300">
                محفوظ أوفلاين · قراءة النص والأمثلة مع الترجمة وشرح تطبيق القاعدة بهدوء
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => triggerDirectMp3Download(lesson.audioPath, `${lesson.id}-100pct.mp3`)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-bold bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              تنزيل فوري (MP3)
            </button>
            {Math.abs(playbackRate - 1.0) >= 0.005 && (
              <button
                type="button"
                onClick={isExporting ? () => exportAbortRef.current?.abort() : handleDownload}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-bold bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {isExporting
                  ? `جارٍ التجهيز ${exportProgress}% (إلغاء)`
                  : `تجهيز بسرعة ${Math.round(playbackRate * 100)}%`}
              </button>
            )}
          </div>
        </div>

        {/* Section jump buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {lesson.audioSections.map((sec) => {
            const active = currentTime >= sec.startSec && currentTime < sec.endSec + 0.5;
            return (
              <button
                key={sec.key}
                type="button"
                onClick={() => seekTo(sec.startSec, true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-600 text-white'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {sec.titleAr} ({formatTime(sec.startSec)})
              </button>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mb-4" dir="ltr">
          <input
            type="range"
            min={0}
            max={effectiveDuration}
            step={0.1}
            value={currentTime}
            onChange={(e) => seekTo(Number(e.target.value), false)}
            aria-label="شريط التقدم الصوتي"
            className="w-full h-2 accent-teal-400 cursor-pointer"
          />
          <div className="flex justify-between text-xs font-mono-num text-slate-400 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{Math.round(progressPct)}%</span>
            <span>{formatTime(effectiveDuration)}</span>
          </div>
        </div>

        {/* Transport & speed */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => skipBy(-10)}
              className="inline-flex items-center gap-1 h-10 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              title="رجوع 10 ثوانٍ"
            >
              <RotateCcw className="w-4 h-4" />
              10ث
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm cursor-pointer transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              {isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            </button>
            <button
              type="button"
              onClick={() => skipBy(10)}
              className="inline-flex items-center gap-1 h-10 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              title="تقديم 10 ثوانٍ"
            >
              10ث
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Volume2 className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 font-semibold">السرعة:</span>
            <div className="flex items-center gap-1" dir="ltr">
              {SPEED_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => handleSpeedChange(rate)}
                  className={`px-2 py-1 rounded font-mono-num font-bold cursor-pointer transition-colors ${
                    playbackRate === rate
                      ? 'bg-teal-500 text-slate-950'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Content Sections */}
      <div className="space-y-8">
        {lesson.contentSections.map((section) => {
          const secTiming = findAudioSec(section.key);
          const isSecActive =
            secTiming && currentTime >= secTiming.startSec && currentTime < secTiming.endSec + 0.5;
          return (
            <section
              key={section.key}
              className={`bg-white border rounded-2xl p-6 lg:p-8 transition-all ${
                isSecActive ? 'border-teal-500 ring-1 ring-teal-100' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-extrabold text-teal-800 block mb-1">
                    {section.badgeAr}
                  </span>
                  <h2 className="text-xl lg:text-2xl font-extrabold text-slate-900">
                    {section.titleAr}
                  </h2>
                  <p dir="ltr" className="text-sm font-display-en text-slate-500 text-left mt-0.5">
                    {section.titleEn}
                  </p>
                </div>

                {secTiming && (
                  <button
                    type="button"
                    onClick={() => seekTo(secTiming.startSec, true)}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold cursor-pointer shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    استمع لهذا الجزء ({formatTime(secTiming.startSec)})
                  </button>
                )}
              </div>

              {section.introEn && (
                <p
                  dir="ltr"
                  className="text-left text-sm lg:text-[15px] text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4 leading-relaxed mb-3 font-medium"
                >
                  {section.introEn}
                </p>
              )}

              <p className="text-sm text-slate-700 leading-relaxed mb-4">{section.introAr}</p>

              {section.tipAr && (
                <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 leading-relaxed mb-5">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{section.tipAr}</span>
                </div>
              )}

              {/* Rules grid */}
              {section.rules && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {section.rules.map((r, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2.5">
                        {r.letter && (
                          <span className="w-6 h-6 rounded-md bg-teal-700 text-white text-xs font-extrabold font-mono-num flex items-center justify-center shrink-0">
                            {r.letter}
                          </span>
                        )}
                        <div className="min-w-0">
                          <h3 className="text-sm font-extrabold text-slate-900">{r.titleAr}</h3>
                          <p dir="ltr" className="text-xs font-display-en text-slate-500 text-left">
                            {r.titleEn}
                          </p>
                        </div>
                      </div>
                      {r.descEn && (
                        <p dir="ltr" className="text-xs text-slate-700 text-left leading-relaxed">
                          {r.descEn}
                        </p>
                      )}
                      <p className="text-xs text-slate-700 leading-relaxed">{r.descAr}</p>
                      {r.exampleEn && (
                        <div
                          dir="ltr"
                          className="text-left text-xs text-slate-900 bg-white border border-slate-200 rounded-lg p-3 whitespace-pre-line leading-relaxed"
                        >
                          {r.exampleEn}
                        </div>
                      )}
                      {r.exampleAr && (
                        <p className="text-xs text-slate-600 leading-relaxed">{r.exampleAr}</p>
                      )}
                      {r.exampleNoteAr && (
                        <p className="text-[11px] font-semibold text-teal-800">{r.exampleNoteAr}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Comparison Cards */}
              {section.comparisons && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.comparisons.map((cmp) => (
                    <article
                      key={cmp.id}
                      className={`rounded-xl border p-4 flex flex-col gap-2.5 ${
                        cmp.isCorrect
                          ? 'bg-emerald-50/60 border-emerald-200'
                          : 'bg-rose-50/60 border-rose-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-1.5 font-extrabold ${
                            cmp.isCorrect ? 'text-emerald-800' : 'text-rose-800'
                          }`}
                        >
                          {cmp.isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0" />
                          )}
                          {cmp.labelAr}
                        </span>
                        {cmp.badgeEn && (
                          <span dir="ltr" className="text-[11px] font-mono-num text-slate-600">
                            {cmp.badgeEn}
                          </span>
                        )}
                      </div>
                      <p
                        dir="ltr"
                        className="text-left text-sm text-slate-900 bg-white/90 border border-slate-200/80 rounded-lg p-3 leading-relaxed"
                      >
                        {cmp.en}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">{cmp.ar}</p>
                      <p
                        className={`text-xs font-semibold leading-relaxed pt-2 border-t ${
                          cmp.isCorrect
                            ? 'text-emerald-900 border-emerald-200'
                            : 'text-rose-900 border-rose-200'
                        }`}
                      >
                        {cmp.whyAr}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              {/* Error Examples (Wrong -> Click/Reveal Fix) */}
              {section.examples && (
                <div className="space-y-4">
                  {section.examples.map((ex) => {
                    const showFix = revealedFixes[ex.id] !== false;
                    return (
                      <article
                        key={ex.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 space-y-3"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="rounded-lg bg-rose-50 border border-rose-200 p-3">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-rose-700 mb-1.5">
                              <span className="inline-flex items-center gap-1">
                                <XCircle className="w-3.5 h-3.5" />
                                جملة خاطئة
                              </span>
                              {ex.wrongTagEn && (
                                <span dir="ltr" className="font-mono-num">
                                  {ex.wrongTagEn}
                                </span>
                              )}
                            </div>
                            <p dir="ltr" className="text-left text-sm font-semibold text-rose-950 mb-1">
                              {ex.wrongEn}
                            </p>
                            <p className="text-xs text-rose-800">{ex.wrongAr}</p>
                          </div>

                          {showFix ? (
                            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-700 mb-1.5">
                                <span className="inline-flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  التصحيح
                                </span>
                                {ex.rightTagEn && (
                                  <span dir="ltr" className="font-mono-num">
                                    {ex.rightTagEn}
                                  </span>
                                )}
                              </div>
                              <p dir="ltr" className="text-left text-sm font-semibold text-emerald-950 mb-1">
                                {ex.rightEn}
                              </p>
                              <p className="text-xs text-emerald-800">{ex.rightAr}</p>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setRevealedFixes((p) => ({ ...p, [ex.id]: true }))}
                              className="rounded-lg border border-dashed border-teal-400 bg-teal-50/40 text-teal-800 text-xs font-extrabold cursor-pointer"
                            >
                              إظهار التصحيح والشرح
                            </button>
                          )}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          <span className="font-bold text-teal-800">لماذا وكيف نصلّحها؟ </span>
                          {ex.whyAr}
                        </p>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Model Paragraph Breakdown */}
              {section.modelParts && (
                <div className="space-y-3">
                  {section.modelTitleEn && (
                    <div className="mb-3 pb-3 border-b border-slate-200">
                      <h3 dir="ltr" className="font-display-en text-lg font-extrabold text-slate-900 text-left">
                        {section.modelTitleEn}
                      </h3>
                      {section.modelTitleAr && (
                        <p className="text-sm font-bold text-teal-800 mt-0.5">{section.modelTitleAr}</p>
                      )}
                    </div>
                  )}
                  {section.modelParts.map((part, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-teal-800">{part.roleAr}</span>
                        <span dir="ltr" className="font-mono-num text-slate-500">
                          {part.roleEn}
                        </span>
                      </div>
                      <p dir="ltr" className="text-left text-sm lg:text-[15px] text-slate-900 leading-relaxed font-medium">
                        {part.en}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">{part.ar}</p>
                      <p className="text-xs font-semibold text-teal-900 pt-1.5 border-t border-slate-200/80">
                        {part.analysisAr}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {renderPager('mt-10')}

      <div className="mt-5 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <button
          type="button"
          onClick={onNavigatePolEcon}
          className="inline-flex items-center gap-1.5 font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          العودة إلى وحدات المصطلحات السياسية والاقتصادية
        </button>
      </div>
    </div>
  );
};
