import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Headphones,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  POL_ECON_PRACTICE_MODELS,
  type PracticeModelId,
} from '../data/politicalEconomyPracticeData';
import { downloadAudioAtSpeed, triggerDirectMp3Download } from '../lib/audioSpeedExport';

interface PoliticalEconomyPracticeViewProps {
  modelId: PracticeModelId;
  onNavigateHome: () => void;
  onNavigateCourses: () => void;
  onNavigatePolEcon: () => void;
  onSelectSlug?: (slug: string) => void;
  onTrackClick?: (itemId: string) => void;
}

const SPEED_OPTIONS = [0.65, 0.75, 0.85, 0.95, 1, 1.15];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const PoliticalEconomyPracticeView: React.FC<PoliticalEconomyPracticeViewProps> = ({
  modelId,
  onNavigateHome,
  onNavigateCourses,
  onNavigatePolEcon,
  onSelectSlug,
  onTrackClick,
}) => {
  const model = POL_ECON_PRACTICE_MODELS[modelId];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(model.totalDurationSec);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'reading' | 'traps' | 'qa'>('reading');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(model.totalDurationSec);
    setActiveTab('reading');
    setSelectedAnswers({});
    setRevealedQuestions({});
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [modelId, model.totalDurationSec]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
      onTrackClick?.(`pol-econ-play-${model.id}`);
    } else {
      audio.pause();
    }
  };

  const seekTo = (sec: number, autoPlay = true) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(duration || model.totalDurationSec, sec));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
    if (autoPlay && audio.paused) {
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
    }
  };

  const skipBy = (delta: number) => {
    seekTo(currentTime + delta, false);
  };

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
      triggerDirectMp3Download(model.audioPath, `${model.id}-100pct.mp3`);
      onTrackClick?.(`download-${model.id}-100`);
      return;
    }
    setIsExporting(true);
    setExportProgress(0);
    const controller = new AbortController();
    exportAbortRef.current = controller;
    try {
      await downloadAudioAtSpeed(
        model.audioPath,
        playbackRate,
        model.id,
        (pct) => setExportProgress(pct),
        controller.signal
      );
      onTrackClick?.(`download-${model.id}`);
    } catch {
      // ignore cancel
    } finally {
      exportAbortRef.current = null;
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const prevNav =
    modelId === 'practice-nile'
      ? { label: 'الوحدة السادسة', target: 'unit6' }
      : { label: 'النموذج التطبيقي الأول: مياه النيل', target: 'practice-nile' };

  const nextNav =
    modelId === 'practice-nile'
      ? { label: 'النموذج التطبيقي الثاني: هجوم مطار الرياض', target: 'practice-riyadh' }
      : { label: 'درس الكتابة ١: هيكل الفقرة الأكاديمية', target: 'writing-paragraph' };

  const renderPracticePager = (className: string) => (
    <nav
      aria-label="التنقل بين النماذج والوحدات"
      className={`flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3.5 sm:px-5 ${className}`}
    >
      <button
        type="button"
        onClick={() => (onSelectSlug ? onSelectSlug(prevNav.target) : onNavigatePolEcon())}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-800 cursor-pointer transition-colors"
      >
        <ArrowRight className="w-4 h-4 shrink-0" />
        <span>السابق: {prevNav.label}</span>
      </button>

      {nextNav ? (
        <button
          type="button"
          onClick={() => (onSelectSlug ? onSelectSlug(nextNav.target) : onNavigatePolEcon())}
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
          <span>العودة لقائمة الوحدات</span>
          <ArrowLeft className="w-4 h-4 shrink-0" />
        </button>
      )}
    </nav>
  );

  const effectiveDuration = duration || model.totalDurationSec || 1;
  const progressPct = Math.min(100, (currentTime / effectiveDuration) * 100);

  const inSection = (key: 'reading' | 'explanation' | 'qa') => {
    const s = model.sections[key];
    if (!s) return false;
    return currentTime >= s.startSec && currentTime <= s.endSec + 1;
  };

  const handleSelectOption = (qNum: number, label: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [qNum]: label }));
    setRevealedQuestions((prev) => ({ ...prev, [qNum]: true }));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
      <audio
        ref={audioRef}
        src={model.audioPath}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || model.totalDurationSec);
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
        <span className="text-slate-800 font-bold">{model.badgeAr}</span>
      </nav>

      {/* Top Navigation */}
      {renderPracticePager('mb-6')}

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs mb-2">
          <span className="font-extrabold text-teal-800">{model.badgeAr}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-slate-600 font-semibold">
            {model.dualVoices ? 'قراءة وشرح ثنائي بالتبادل (الأستاذ والأستاذة)' : 'قراءة وشرح صوتي أوفلاين'}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-mono-num text-slate-500">{formatTime(effectiveDuration)} د</span>
        </div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug mb-2">
          {model.titleAr}
        </h1>
        <p className="font-display-en text-base lg:text-lg text-slate-600 mb-2" dir="ltr">
          {model.titleEn}
        </p>
        {model.byline && (
          <p className="text-xs text-slate-500 font-mono-num mb-3" dir="ltr">
            {model.byline}
          </p>
        )}
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{model.summaryAr}</p>
      </header>

      {/* Unified Audio Player */}
      <section className="bg-slate-900 text-white rounded-2xl p-5 lg:p-7 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600/30 border border-teal-500/40 flex items-center justify-center">
              <Headphones className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <p className="text-sm font-extrabold">المقطع الصوتي الكامل — {model.badgeAr}</p>
              <p className="text-xs text-slate-300">
                محفوظ أوفلاين · قراءة ثنائية متأنية + شرح وفخاخ ترجمة{model.questions ? ' + حل الأسئلة الـ ٩' : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => triggerDirectMp3Download(model.audioPath, `${model.id}-100pct.mp3`)}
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
          <button
            type="button"
            onClick={() => {
              setActiveTab('reading');
              seekTo(model.sections.reading.startSec, true);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              inSection('reading')
                ? 'bg-teal-600 text-white'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            ١. القراءة الثنائية ({formatTime(model.sections.reading.startSec)})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('traps');
              seekTo(model.sections.explanation.startSec, true);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              inSection('explanation')
                ? 'bg-teal-600 text-white'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            ٢. الشرح وفخاخ الترجمة ({formatTime(model.sections.explanation.startSec)})
          </button>
          {model.sections.qa && (
            <button
              type="button"
              onClick={() => {
                setActiveTab('qa');
                seekTo(model.sections.qa!.startSec, true);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                inSection('qa')
                  ? 'bg-teal-600 text-white'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              ٣. حل الأسئلة التسعة ({formatTime(model.sections.qa.startSec)})
            </button>
          )}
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

      {/* Section Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 mb-7">
        <button
          type="button"
          onClick={() => setActiveTab('reading')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-extrabold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'reading'
              ? 'border-teal-700 text-teal-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          نص المقال والقراءة الثنائية
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('traps')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-extrabold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'traps'
              ? 'border-teal-700 text-teal-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          فخاخ الترجمة الحرفية ({model.traps.length})
        </button>
        {model.questions && (
          <button
            type="button"
            onClick={() => setActiveTab('qa')}
            className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-extrabold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'qa'
                ? 'border-teal-700 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            الأسئلة التسعة والحل النموذجي
          </button>
        )}
      </div>

      {/* TAB 1: Article + alternating dual reading */}
      {activeTab === 'reading' && (
        <section className="space-y-4">
          {model.paragraphs.map((p) => {
            const isActive = currentTime >= p.startSec && currentTime < p.endSec + 0.4;
            return (
              <div
                key={p.id}
                onClick={() => seekTo(p.startSec, true)}
                className={`rounded-2xl border p-5 lg:p-6 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-teal-50/70 border-teal-500 shadow-sm'
                    : 'bg-white border-slate-200 hover:border-teal-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                  <span
                    className={`font-extrabold ${
                      p.speaker === 'الأستاذ' ? 'text-teal-800' : 'text-indigo-800'
                    }`}
                  >
                    {p.speaker} {p.isHeadline ? '· العنوان' : ''}
                  </span>
                  <span className="font-mono-num text-slate-500">
                    {formatTime(p.startSec)} – {formatTime(p.endSec)}
                  </span>
                </div>
                <p
                  dir="ltr"
                  className={`text-left text-slate-900 leading-relaxed mb-3 ${
                    p.isHeadline ? 'text-lg lg:text-xl font-bold' : 'text-base lg:text-[17px]'
                  }`}
                >
                  {p.en}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-3">
                  {p.ar}
                </p>
              </div>
            );
          })}
        </section>
      )}

      {/* TAB 2: Literal translation traps + synced explanation transcript */}
      {activeTab === 'traps' && (
        <section className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {model.traps.map((trap) => (
              <article
                key={trap.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p dir="ltr" className="font-display-en text-base font-extrabold text-slate-900">
                    {trap.phrase}
                  </p>
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
                    <span className="font-bold text-rose-700 block mb-1">فخ الترجمة الحرفية ✗</span>
                    <span className="text-rose-900 font-semibold">{trap.literalWrongAr}</span>
                  </div>
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                    <span className="font-bold text-emerald-700 block mb-1">الترجمة الصحفية الدقيقة ✓</span>
                    <span className="text-emerald-900 font-semibold">{trap.accurateJournalisticAr}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{trap.noteAr}</p>
                <p dir="ltr" className="text-xs text-slate-500 text-left leading-relaxed">
                  {trap.noteEn}
                </p>
              </article>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 lg:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-base font-extrabold text-slate-900">
                نص الشرح الصوتي (اضغط على أي فقرة للانتقال لها)
              </h2>
              <button
                type="button"
                onClick={() => seekTo(model.sections.explanation.startSec, true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                استمع للشرح كاملاً
              </button>
            </div>
            <div className="space-y-3">
              {model.explanationLines.map((line, idx) => {
                const active = currentTime >= line.startSec && currentTime < line.endSec + 0.5;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => seekTo(line.startSec, true)}
                    className={`w-full text-right rounded-xl border p-4 transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-50 border-teal-500'
                        : 'bg-slate-50 border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="font-extrabold text-teal-800">{line.speaker}</span>
                      <span className="font-mono-num text-slate-500">{formatTime(line.startSec)}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{line.text}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: Model 2 Interactive 9 Questions + How to solve */}
      {activeTab === 'qa' && model.questions && (
        <section className="space-y-5">
          {model.questions.map((q) => {
            const chosen = selectedAnswers[q.number];
            const revealed = Boolean(revealedQuestions[q.number]);
            const isCorrect = chosen === q.correctLabel;
            return (
              <article
                key={q.number}
                className="bg-white border border-slate-200 rounded-2xl p-5 lg:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono-num text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {q.number}
                    </span>
                    <p dir="ltr" className="text-base font-bold text-slate-900 text-left">
                      {q.prompt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => seekTo(q.audioStartSec, true)}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold cursor-pointer shrink-0"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    استمع لحل السؤال ({formatTime(q.audioStartSec)})
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4" dir="ltr">
                  {q.options.map((opt) => {
                    const picked = chosen === opt.label;
                    const right = opt.label === q.correctLabel;
                    let cls =
                      'border-slate-200 bg-slate-50 hover:border-teal-400 text-slate-800';
                    if (revealed) {
                      if (right) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      else if (picked && !right) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelectOption(q.number, opt.label)}
                        className={`text-left rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>
                          <span className="font-mono-num font-bold mr-1.5">{opt.label})</span>
                          {opt.text}
                        </span>
                        {revealed && right && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {revealed && picked && !right && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealedQuestions((prev) => ({ ...prev, [q.number]: true }))}
                    className="text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                  >
                    إظهار الحل النموذجي وطريقة التفكير
                  </button>
                ) : (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs leading-relaxed">
                    <div className="font-extrabold text-slate-900">
                      {chosen
                        ? isCorrect
                          ? 'إجابة صحيحة! أحسنت في فهم السؤال واستخراج الدليل.'
                          : `الإجابة النموذجية هي (${q.correctLabel}).`
                        : `الإجابة النموذجية هي (${q.correctLabel}).`}
                    </div>
                    <p className="text-slate-700">
                      <span className="font-bold text-teal-800">كيف نفهم السؤال: </span>
                      {q.howToUnderstandAr}
                    </p>
                    <p dir="ltr" className="text-slate-600 text-left font-medium bg-white border border-slate-200 rounded-lg px-3 py-2">
                      Clue: {q.clueEn}
                    </p>
                    <p className="text-slate-700">
                      <span className="font-bold text-teal-800">التفسير: </span>
                      {q.whyCorrectAr}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Bottom Navigation */}
      {renderPracticePager('mt-10')}

      {/* Back link */}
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
