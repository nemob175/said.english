import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import type { ModuleQuiz, QuizQuestion } from '../data/quizzesData';

interface QuizModalProps {
  quiz: ModuleQuiz | null;
  onClose: () => void;
  onComplete?: (quizId: string, score: number, total: number) => void;
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.length >= 2 && arr.every((val, idx) => val === items[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

function pickDifferentRandomIndex(length: number, current: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (next === current) {
    next = (current + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

interface ListeningClipPlayerProps {
  audioPath: string;
  clipStart?: number;
  clipEnd?: number;
  questionKey: string;
}

const ListeningClipPlayer: React.FC<ListeningClipPlayerProps> = ({
  audioPath,
  clipStart = 0,
  clipEnd,
  questionKey,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [clipDuration, setClipDuration] = useState<number>(
    clipEnd && clipEnd > clipStart ? clipEnd - clipStart : 0
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = clipStart;
    }
    setIsPlaying(false);
    setProgress(0);
    setClipDuration(clipEnd && clipEnd > clipStart ? clipEnd - clipStart : 0);
  }, [audioPath, clipEnd, clipStart, questionKey]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const endPoint = clipEnd && clipEnd > clipStart ? clipEnd : audio.duration || Infinity;
      if (audio.currentTime < clipStart || audio.currentTime >= endPoint - 0.1) {
        audio.currentTime = clipStart;
      }
      audio.play().catch(() => {});
    }
  };

  const handleReplay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = clipStart;
    setProgress(0);
    audio.play().catch(() => {});
  };

  return (
    <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 flex items-center gap-3">
      <audio
        ref={audioRef}
        src={audioPath}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const fullDur = e.currentTarget.duration || 0;
          if (!clipEnd || clipEnd <= clipStart) {
            setClipDuration(fullDur);
          }
          if (clipStart > 0) {
            e.currentTarget.currentTime = clipStart;
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => {
          const cur = e.currentTarget.currentTime || 0;
          const endPoint =
            clipEnd && clipEnd > clipStart ? clipEnd : e.currentTarget.duration || 0;
          const span = Math.max(0.1, endPoint - clipStart);
          if (clipEnd && cur >= clipEnd) {
            e.currentTarget.pause();
            e.currentTarget.currentTime = clipStart;
            setIsPlaying(false);
            setProgress(100);
            return;
          }
          setProgress(Math.max(0, Math.min(100, ((cur - clipStart) / span) * 100)));
        }}
        onEnded={() => {
          setIsPlaying(false);
          setProgress(0);
        }}
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? 'إيقاف المقطع' : 'تشغيل المقطع الصوتي'}
        className="w-10 h-10 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 mr-[-2px]" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900">
            <Headphones className="w-3.5 h-3.5" />
            مقطع صوتي قصير — استمع جيداً ثم اختر النص الصحيح
          </span>
          {clipDuration > 0 && (
            <span className="text-[11px] font-mono-num text-teal-800 shrink-0">
              {Math.max(1, Math.round(clipDuration))}ث
            </span>
          )}
        </div>
        <div className="w-full h-1.5 rounded-full bg-teal-200/80 overflow-hidden" dir="ltr">
          <div
            className="h-full bg-teal-700 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleReplay}
        title="إعادة تشغيل المقطع"
        aria-label="إعادة تشغيل المقطع"
        className="w-8 h-8 rounded-lg border border-teal-200 bg-white hover:bg-teal-100 text-teal-800 flex items-center justify-center shrink-0 cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const QuizModal: React.FC<QuizModalProps> = ({ quiz, onClose, onComplete }) => {
  const [formIndex, setFormIndex] = useState(0);
  const [attemptNum, setAttemptNum] = useState(1);
  const [step, setStep] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const [answers, setAnswers] = useState<Record<string, boolean | number | Record<number, number>>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [selectedLeftIdx, setSelectedLeftIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!quiz) return;
    const initialForm = Math.floor(Math.random() * Math.max(1, quiz.forms.length));
    setFormIndex(initialForm);
    setAttemptNum(1);
    setStep(0);
    setShowSummary(false);
    setAnswers({});
    setCheckedIds({});
    setSelectedLeftIdx(null);
  }, [quiz]);

  useEffect(() => {
    if (!quiz) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, quiz]);

  const activeQuestions = useMemo<QuizQuestion[]>(() => {
    if (!quiz || quiz.forms.length === 0) return [];
    return quiz.forms[formIndex % quiz.forms.length] ?? quiz.forms[0];
  }, [formIndex, quiz]);

  const isQuestionCorrect = (q: QuizQuestion): boolean => {
    const ans = answers[q.id];
    if (q.type === 'true-false') return ans === q.correctAnswer;
    if (q.type === 'multiple-choice' || q.type === 'listening') return ans === q.correctIndex;
    if (q.type === 'matching') {
      const map = (ans as Record<number, number> | undefined) ?? {};
      return (
        Object.keys(map).length === q.pairs.length &&
        q.pairs.every((_, leftIdx) => map[leftIdx] === leftIdx)
      );
    }
    return false;
  };

  const totalScore = useMemo(() => {
    return activeQuestions.filter((q) => isQuestionCorrect(q)).length;
  }, [activeQuestions, answers]);

  if (!quiz || activeQuestions.length === 0) return null;

  const currentQuestion = activeQuestions[step] ?? activeQuestions[0];
  const isCurrentChecked = Boolean(checkedIds[currentQuestion.id]);
  const currentAnswer = answers[currentQuestion.id];

  const shuffledOptionIndices =
    currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'listening'
      ? deterministicShuffle(
          currentQuestion.options.map((_, i) => i),
          `${currentQuestion.id}-form-${formIndex}-try-${attemptNum}`
        )
      : [];

  const shuffledRightIndices =
    currentQuestion.type === 'matching'
      ? deterministicShuffle(
          currentQuestion.pairs.map((_, i) => i),
          `${currentQuestion.id}-form-${formIndex}`
        )
      : [];

  const isReadyToCheck = (): boolean => {
    if (currentQuestion.type === 'true-false') return typeof currentAnswer === 'boolean';
    if (currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'listening') {
      return typeof currentAnswer === 'number';
    }
    if (currentQuestion.type === 'matching') {
      const map = (currentAnswer as Record<number, number> | undefined) ?? {};
      return Object.keys(map).length === currentQuestion.pairs.length;
    }
    return false;
  };

  const handleCheckAnswer = () => {
    if (!isReadyToCheck()) return;
    setCheckedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleNext = () => {
    setSelectedLeftIdx(null);
    if (step + 1 < activeQuestions.length) {
      setStep((s) => s + 1);
    } else {
      setShowSummary(true);
      onComplete?.(quiz.id, totalScore, activeQuestions.length);
    }
  };

  // Switch randomly to a DIFFERENT quiz form out of the 5 prepared forms
  const handleRetryWithNewForm = () => {
    const nextFormIdx = pickDifferentRandomIndex(quiz.forms.length, formIndex);
    setFormIndex(nextFormIdx);
    setAttemptNum((n) => n + 1);
    setStep(0);
    setShowSummary(false);
    setAnswers({});
    setCheckedIds({});
    setSelectedLeftIdx(null);
  };

  const handleMatchRight = (originalRightIdx: number) => {
    if (isCurrentChecked || selectedLeftIdx === null) return;
    const prevMap = { ...((currentAnswer as Record<number, number> | undefined) ?? {}) };
    for (const key of Object.keys(prevMap)) {
      if (prevMap[Number(key)] === originalRightIdx) {
        delete prevMap[Number(key)];
      }
    }
    prevMap[selectedLeftIdx] = originalRightIdx;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: prevMap }));
    setSelectedLeftIdx(null);
  };

  const clearPair = (leftIdx: number) => {
    if (isCurrentChecked) return;
    const prevMap = { ...((currentAnswer as Record<number, number> | undefined) ?? {}) };
    delete prevMap[leftIdx];
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: prevMap }));
  };

  const pct = Math.round(((step + (isCurrentChecked ? 1 : 0)) / activeQuestions.length) * 100);
  const typeLabel =
    currentQuestion.type === 'true-false'
      ? 'صح أو غلط'
      : currentQuestion.type === 'multiple-choice'
      ? 'اختيار من متعدد'
      : currentQuestion.type === 'listening'
      ? 'استماع واختيار النص'
      : 'سؤال توصيل';

  const resultRatio = totalScore / Math.max(1, activeQuestions.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="quiz-modal-title" className="text-base lg:text-lg font-extrabold text-slate-900">
              {quiz.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
              <span>{quiz.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num font-bold text-teal-800">
                نموذج {formIndex + 1} من {quiz.forms.length}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق الاختبار"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        {!showSummary && (
          <div className="px-6 pt-4">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
              <span className="font-bold text-teal-800">{typeLabel}</span>
              <span className="font-mono-num">
                السؤال {step + 1} من {activeQuestions.length}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-700 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {showSummary ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-teal-800">
                  انتهى الاختبار السريع (نموذج {formIndex + 1} من {quiz.forms.length})
                </p>
                <h3 className="text-3xl font-extrabold font-mono-num text-slate-900">
                  {totalScore} / {activeQuestions.length}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {resultRatio === 1
                    ? 'ممتاز جداً! استوعبت جميع نقاط هذا النموذج بإتقان كامل. يمكنك تجربة نموذج آخر مختلف للتثبيت.'
                    : resultRatio >= 0.7
                    ? 'أداء رائع! لديك استيعاب قوي للمحور، وجرّب نموذجاً جديداً لرفع مهارتك أكثر.'
                    : 'بداية جيدة! ننصح بمراجعة سريعة لعناصر المحور ثم إعادة الاختبار بنموذج جديد.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRetryWithNewForm}
                  className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  إعادة الاختبار (نموذج جديد)
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 h-10 px-6 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                >
                  العودة إلى المحور
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-base font-bold text-slate-900 leading-relaxed">
                {currentQuestion.prompt}
              </p>

              {/* LISTENING SHORT AUDIO CLIP */}
              {currentQuestion.type === 'listening' && (
                <div className="space-y-3">
                  <ListeningClipPlayer
                    audioPath={currentQuestion.audioPath}
                    clipStart={currentQuestion.clipStart}
                    clipEnd={currentQuestion.clipEnd}
                    questionKey={`${currentQuestion.id}-${formIndex}-${attemptNum}`}
                  />

                  <div className="space-y-2.5">
                    {shuffledOptionIndices.map((origIdx, displayIdx) => {
                      const opt = currentQuestion.options[origIdx];
                      const selected = currentAnswer === origIdx;
                      const isRight = origIdx === currentQuestion.correctIndex;
                      let cls = 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800';
                      if (isCurrentChecked) {
                        if (isRight) cls = 'border-teal-600 bg-teal-50 text-teal-950 font-bold';
                        else if (selected) cls = 'border-red-400 bg-red-50 text-red-900 font-bold';
                        else cls = 'border-slate-200 bg-slate-50 text-slate-400';
                      } else if (selected) {
                        cls = 'border-teal-700 bg-teal-50 text-teal-950 font-bold ring-1 ring-teal-700';
                      }
                      return (
                        <button
                          key={origIdx}
                          type="button"
                          disabled={isCurrentChecked}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [currentQuestion.id]: origIdx }))
                          }
                          className={`w-full text-right p-3.5 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default flex items-center gap-3 ${cls}`}
                        >
                          <span className="font-mono-num text-xs font-bold shrink-0 w-6 h-6 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center">
                            {displayIdx + 1}
                          </span>
                          <span dir="ltr" className="font-body-en text-left flex-1">
                            {opt}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TRUE / FALSE */}
              {currentQuestion.type === 'true-false' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { value: true, label: 'صح' },
                    { value: false, label: 'غلط' },
                  ].map((opt) => {
                    const selected = currentAnswer === opt.value;
                    const isRight = opt.value === currentQuestion.correctAnswer;
                    let cls = 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800';
                    if (isCurrentChecked) {
                      if (isRight) cls = 'border-teal-600 bg-teal-50 text-teal-950 font-bold';
                      else if (selected) cls = 'border-red-400 bg-red-50 text-red-900 font-bold';
                      else cls = 'border-slate-200 bg-slate-50 text-slate-400';
                    } else if (selected) {
                      cls = 'border-teal-700 bg-teal-50 text-teal-950 font-bold ring-1 ring-teal-700';
                    }
                    return (
                      <button
                        key={String(opt.value)}
                        type="button"
                        disabled={isCurrentChecked}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.value }))
                        }
                        className={`h-14 px-5 rounded-xl border text-base transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MULTIPLE CHOICE */}
              {currentQuestion.type === 'multiple-choice' && (
                <div className="space-y-2.5">
                  {shuffledOptionIndices.map((origIdx, displayIdx) => {
                    const opt = currentQuestion.options[origIdx];
                    const selected = currentAnswer === origIdx;
                    const isRight = origIdx === currentQuestion.correctIndex;
                    let cls = 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800';
                    if (isCurrentChecked) {
                      if (isRight) cls = 'border-teal-600 bg-teal-50 text-teal-950 font-bold';
                      else if (selected) cls = 'border-red-400 bg-red-50 text-red-900 font-bold';
                      else cls = 'border-slate-200 bg-slate-50 text-slate-400';
                    } else if (selected) {
                      cls = 'border-teal-700 bg-teal-50 text-teal-950 font-bold ring-1 ring-teal-700';
                    }
                    return (
                      <button
                        key={origIdx}
                        type="button"
                        disabled={isCurrentChecked}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: origIdx }))
                        }
                        className={`w-full text-right p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default flex items-center gap-3 ${cls}`}
                      >
                        <span className="font-mono-num text-xs font-bold shrink-0 w-6 h-6 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center">
                          {displayIdx + 1}
                        </span>
                        <span dir="auto">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MATCHING */}
              {currentQuestion.type === 'matching' && (() => {
                const pairMap = (currentAnswer as Record<number, number> | undefined) ?? {};
                return (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      اضغط على عنصر من العمود الأيمن ثم اضغط على ما يناسبه في العمود الأيسر لإتمام
                      التوصيل.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        {currentQuestion.pairs.map((pair, leftIdx) => {
                          const assignedRight = pairMap[leftIdx];
                          const isSelected = selectedLeftIdx === leftIdx;
                          const isCorrectMatch = isCurrentChecked && assignedRight === leftIdx;
                          const isWrongMatch = isCurrentChecked && assignedRight !== leftIdx;
                          return (
                            <button
                              key={leftIdx}
                              type="button"
                              disabled={isCurrentChecked}
                              onClick={() => {
                                if (assignedRight !== undefined && !isSelected) {
                                  clearPair(leftIdx);
                                } else {
                                  setSelectedLeftIdx(isSelected ? null : leftIdx);
                                }
                              }}
                              className={`w-full text-right p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${
                                isCorrectMatch
                                  ? 'border-teal-600 bg-teal-50 text-teal-950 font-bold'
                                  : isWrongMatch
                                  ? 'border-red-400 bg-red-50 text-red-900 font-bold'
                                  : isSelected
                                  ? 'border-teal-700 bg-teal-100 text-teal-950 font-bold ring-1 ring-teal-700'
                                  : assignedRight !== undefined
                                  ? 'border-teal-300 bg-teal-50/50 text-slate-900'
                                  : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span className="font-mono-num text-[11px] font-bold w-5 h-5 rounded bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                                  {leftIdx + 1}
                                </span>
                                <span dir="auto">{pair.left}</span>
                              </span>
                              {assignedRight !== undefined && (
                                <span className="text-[11px] font-bold text-teal-800 shrink-0">
                                  مرتبط ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-2">
                        {shuffledRightIndices.map((origIdx) => {
                          const targetText = currentQuestion.pairs[origIdx].right;
                          const matchedLeftEntry = Object.entries(pairMap).find(
                            ([, rVal]) => rVal === origIdx
                          );
                          const matchedLeftNum = matchedLeftEntry
                            ? Number(matchedLeftEntry[0]) + 1
                            : null;
                          const isCorrectPair =
                            isCurrentChecked &&
                            matchedLeftEntry &&
                            Number(matchedLeftEntry[0]) === origIdx;
                          const isWrongPair =
                            isCurrentChecked &&
                            matchedLeftEntry &&
                            Number(matchedLeftEntry[0]) !== origIdx;

                          return (
                            <button
                              key={origIdx}
                              type="button"
                              disabled={isCurrentChecked || selectedLeftIdx === null}
                              onClick={() => handleMatchRight(origIdx)}
                              className={`w-full text-right p-3 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${
                                isCorrectPair
                                  ? 'border-teal-600 bg-teal-50 text-teal-950 font-bold'
                                  : isWrongPair
                                  ? 'border-red-400 bg-red-50 text-red-900 font-bold'
                                  : matchedLeftNum !== null
                                  ? 'border-teal-300 bg-teal-50/50 text-slate-900'
                                  : selectedLeftIdx !== null
                                  ? 'border-teal-500 bg-white hover:bg-teal-50 text-slate-800 cursor-pointer'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 cursor-default'
                              }`}
                            >
                              <span dir="auto">{targetText}</span>
                              {matchedLeftNum !== null && (
                                <span className="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded bg-teal-700 text-white shrink-0">
                                  {matchedLeftNum}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Instant Explanation Banner */}
              {isCurrentChecked && (
                <div
                  className={`p-4 rounded-xl border flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                    isQuestionCorrect(currentQuestion)
                      ? 'bg-teal-50 border-teal-200 text-teal-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  {isQuestionCorrect(currentQuestion) ? (
                    <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold mb-0.5">
                      {isQuestionCorrect(currentQuestion) ? 'إجابة صحيحة!' : 'راجع هذه النقطة:'}
                    </p>
                    <p>{currentQuestion.explanation}</p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Actions */}
        {!showSummary && (
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setSelectedLeftIdx(null);
                setStep((s) => Math.max(0, s - 1));
              }}
              className="inline-flex items-center gap-1 h-9 px-3.5 text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
              السابق
            </button>

            {!isCurrentChecked ? (
              <button
                type="button"
                disabled={!isReadyToCheck()}
                onClick={handleCheckAnswer}
                className="h-9 px-5 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
              >
                تحقق من الإجابة
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 h-9 px-5 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
              >
                {step + 1 < activeQuestions.length ? 'السؤال التالي' : 'عرض النتيجة النهائية'}
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
