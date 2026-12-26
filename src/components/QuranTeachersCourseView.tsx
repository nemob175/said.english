import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ClipboardCheck,
  Copy,
  Headphones,
  LifeBuoy,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import courseQuranImg from '../assets/images/course_quran_teachers_1797272979843.jpg';
import { FullModulePodcastPlayer } from './FullModulePodcastPlayer';
import { PodcastSnippetPlayer } from './PodcastSnippetPlayer';
import { CourseAudioBundleButton } from './CourseAudioBundleButton';
import type { CourseAudioBundleItem } from '../lib/courseAudioBundle';
import {
  FULL_MODULE_PLAYLISTS,
  GUIDANCE_SECTIONS,
  INSTANT_SESSION_DATA,
  LINGUISTIC_PHRASE_GROUPS,
  MESSAGE_TEMPLATES,
  MODULE_QUICK_KITS,
  OUTCOMES_SECTIONS,
  PEDAGOGICAL_UNITS,
  PRE_SESSION_CHECKLIST,
  QURAN_COURSE_META,
  QURAN_MODULES,
  STRATEGIES_INTRO,
  STRATEGIES_LIST,
  TROUBLESHOOTING_CASES,
  type CurriculumSection,
  type QuranModuleId,
} from '../data/quranTeachersCourseData';
import { routeToPath } from '../lib/router';

const CHECKLIST_STORAGE_KEY = 'quran_teachers_pre_session_checklist_v1';

interface QuranTeachersCourseViewProps {
  activeModule: QuranModuleId | null;
  autoPlayPodcastOnMount?: boolean;
  onConsumeAutoPlayPodcast?: () => void;
  onNavigateHome: () => void;
  onNavigateCourses: () => void;
  onSelectModule: (moduleId: QuranModuleId | null, options?: { autoPlayPodcast?: boolean }) => void;
  onUpdateSectionHash?: (sectionId: string) => void;
  onOpenQuiz?: (quizId: string) => void;
  quizBestScores?: Record<string, { score: number; total: number }>;
  onTrackClick?: (itemId: string) => void;
  itemClicks?: Record<string, number>;
}

function loadCheckedItems(): Set<string> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export const QuranTeachersCourseView: React.FC<QuranTeachersCourseViewProps> = ({
  activeModule,
  autoPlayPodcastOnMount = false,
  onConsumeAutoPlayPodcast,
  onNavigateHome,
  onNavigateCourses,
  onSelectModule,
  onUpdateSectionHash,
  onOpenQuiz,
  quizBestScores = {},
  onTrackClick,
  itemClicks = {},
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => loadCheckedItems());

  const phraseAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(Array.from(checkedIds)));
    } catch {
      // Ignore storage quota issues
    }
  }, [checkedIds]);

  const stopPhrasePlayback = () => {
    if (phraseAudioRef.current) {
      phraseAudioRef.current.pause();
      phraseAudioRef.current.currentTime = 0;
    }
    setPlayingPhraseId(null);
  };

  useEffect(() => {
    stopPhrasePlayback();
    setActiveAudioId(null);
  }, [activeModule]);

  useEffect(() => {
    if (activeAudioId && !activeAudioId.startsWith('phrase:')) {
      stopPhrasePlayback();
    }
  }, [activeAudioId]);

  useEffect(() => {
    return () => {
      if (phraseAudioRef.current) {
        phraseAudioRef.current.pause();
        phraseAudioRef.current = null;
      }
    };
  }, []);

  const handleSelectModuleWithTrack = (
    modId: QuranModuleId | null,
    options?: { autoPlayPodcast?: boolean }
  ) => {
    if (modId) {
      onTrackClick?.(`module-${modId}`);
    }
    onSelectModule(modId, options);
  };

  const handleModuleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    modId: QuranModuleId | null
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleSelectModuleWithTrack(modId);
  };

  const handleHomeLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigateHome();
  };

  const handleCoursesLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigateCourses();
  };

  const jumpToSection = (sectionId: string) => {
    onUpdateSectionHash?.(sectionId);
    const el = document.getElementById(sectionId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
  };

  const handlePlayOfflinePhrase = (id: string, audioPath: string) => {
    if (playingPhraseId === id) {
      stopPhrasePlayback();
      setActiveAudioId(null);
      return;
    }

    stopPhrasePlayback();
    setActiveAudioId(`phrase:${id}`);
    onTrackClick?.(`phrase-${id}`);

    if (!phraseAudioRef.current) {
      phraseAudioRef.current = new Audio();
    }
    const audio = phraseAudioRef.current;
    audio.onended = () => {
      setPlayingPhraseId(null);
      setActiveAudioId(null);
    };
    audio.onerror = () => {
      setPlayingPhraseId(null);
      setActiveAudioId(null);
    };
    audio.src = audioPath;
    setPlayingPhraseId(id);
    audio.play().catch(() => {
      setPlayingPhraseId(null);
      setActiveAudioId(null);
    });
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onTrackClick?.(`copy-${id}`);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const toggleChecklist = (id: string) => {
    onTrackClick?.(`check-${id}`);
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const currentModuleMeta = activeModule
    ? QURAN_MODULES.find((m) => m.id === activeModule) ?? QURAN_MODULES[0]
    : null;
  const currentModuleIndex = activeModule
    ? QURAN_MODULES.findIndex((m) => m.id === activeModule)
    : -1;
  const fullModulePlaylist = activeModule ? FULL_MODULE_PLAYLISTS[activeModule] : undefined;
  const currentQuickKit = activeModule ? MODULE_QUICK_KITS[activeModule] : null;
  const currentQuizId = activeModule ? `quran-${activeModule}` : null;
  const currentBest = currentQuizId ? quizBestScores[currentQuizId] : undefined;

  const renderPhraseButton = (id: string, audioPath: string, idleLabel = 'استماع') => {
    const isPlaying = playingPhraseId === id;
    return (
      <button
        type="button"
        onClick={() => handlePlayOfflinePhrase(id, audioPath)}
        className={`inline-flex items-center gap-1.5 h-8 px-3 text-xs font-bold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          isPlaying
            ? 'bg-teal-700 border-teal-700 text-white'
            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
        }`}
      >
        {isPlaying ? (
          <>
            <Square className="w-3 h-3 fill-current" />
            إيقاف
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5" />
            {idleLabel}
          </>
        )}
      </button>
    );
  };

  const renderCurriculumCard = (section: CurriculumSection) => {
    const viewsCount = itemClicks[`play-${section.podcast.id}`] ?? 0;
    return (
      <article
        key={section.id}
        id={section.id}
        className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 scroll-mt-24"
      >
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <a
            href={activeModule ? `${routeToPath({ view: 'course-quran', moduleId: activeModule }, section.id)}` : `#${section.id}`}
            onClick={(e) => {
              e.preventDefault();
              jumpToSection(section.id);
            }}
            className="text-xs font-mono-num font-bold text-teal-800 hover:underline"
          >
            {section.num}. #
          </a>
          {viewsCount > 0 && (
            <span className="text-[11px] font-mono-num text-slate-500">
              {viewsCount} استماع
            </span>
          )}
        </div>
        <h2 className="text-lg lg:text-xl font-bold text-slate-900 mb-2 [text-wrap:balance]">
          {section.title}
        </h2>
        {section.intro && (
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{section.intro}</p>
        )}

        <div className="space-y-5">
          {section.blocks.map((block, bIdx) => (
            <div key={bIdx}>
              {block.heading && (
                <h3 className="text-sm font-bold text-teal-900 mb-2.5">{block.heading}</h3>
              )}
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {block.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="font-mono-num text-xs font-bold text-teal-700 mt-1 shrink-0">
                      •
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {section.examples && section.examples.length > 0 && (
          <div className="mt-5 space-y-3">
            {section.examples.map((ex, eIdx) => {
              const exId = `${section.id}-ex-${eIdx}`;
              const isCopied = copiedId === exId;
              return (
                <div
                  key={exId}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-teal-800">{ex.label}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      {ex.audioPath && renderPhraseButton(exId, ex.audioPath)}
                      <button
                        type="button"
                        onClick={() => handleCopy(exId, ex.english)}
                        className="inline-flex items-center gap-1 h-8 px-2.5 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer whitespace-nowrap"
                      >
                        {isCopied ? <Check className="w-3 h-3 text-teal-700" /> : <Copy className="w-3 h-3" />}
                        {isCopied ? 'تم النسخ' : 'نسخ'}
                      </button>
                    </div>
                  </div>
                  <p
                    dir="ltr"
                    className="font-body-en text-sm font-semibold text-slate-900 text-left"
                  >
                    {ex.english}
                  </p>
                  {ex.arabic && (
                    <p className="text-xs text-slate-600">{ex.arabic}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <PodcastSnippetPlayer
          podcast={section.podcast}
          activeAudioId={activeAudioId}
          onAudioPlay={setActiveAudioId}
          onTrackClick={onTrackClick}
        />
      </article>
    );
  };

  // ================= COURSE HUB VIEW (ALL MODULES AS CLEAN TITLES DIRECTORY) =================
  if (!activeModule) {
    return (
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
          <a href={routeToPath({ view: 'home' })} onClick={handleHomeLinkClick} className="hover:text-slate-900">
            الرئيسية
          </a>
          <span aria-hidden="true">/</span>
          <a href={routeToPath({ view: 'courses' })} onClick={handleCoursesLinkClick} className="hover:text-slate-900">
            الكورسات
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-slate-900">حقيبة الدعم الفني والمهني لمعلمي القرآن</span>
        </nav>

        {/* Course Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[220px] bg-slate-200">
              <img
                src={courseQuranImg}
                alt="بيئة تعليم القرآن الكريم عن بعد للناطقين بغير العربية"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 lg:p-9 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-bold text-teal-800">الكورس الثاني · متاح بالكامل أوفلاين</span>
                  <span aria-hidden="true">·</span>
                  <span>{QURAN_COURSE_META.englishTitle}</span>
                </div>
                <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 mb-2 [text-wrap:balance]">
                  {QURAN_COURSE_META.title}
                </h1>
                <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-5">
                  {QURAN_COURSE_META.subtitle}. اختر أي محور من الفهرس أدناه للاطلاع على تفاصيله وحلقات البودكاست والتدريبات الصوتية الخاصة به.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={routeToPath({ view: 'course-quran', moduleId: 'outcomes' })}
                  onClick={(e) => handleModuleLinkClick(e, 'outcomes')}
                  className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  ابدأ بالمحور الأول
                  <ArrowLeft className="w-4 h-4" />
                </a>
                <CourseAudioBundleButton
                  folderName="حقيبة معلمي القرآن"
                  items={Object.values(FULL_MODULE_PLAYLISTS)
                    .filter((p): p is NonNullable<typeof p> => Boolean(p?.fullAudioPath))
                    .map((p, idx): CourseAudioBundleItem => ({
                      id: `quran-${p.id}`,
                      label: p.title,
                      groupLabel: 'الحلقات المجمّعة للمحاور',
                      fileName: `${String(idx + 1).padStart(2, '0')}-${p.id}.mp3`,
                      audioPath: p.fullAudioPath,
                    }))}
                  onTrackClick={onTrackClick}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean Titles Directory for Easy Selection */}
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-slate-900 mb-1">
            فهرس محاور الحقيبة التدريبية (7 محاور مرتبة حسب تسلسل الجلسة)
          </h2>
          <p className="text-sm text-slate-600">
            اضغط على عنوان أي محور لفتح محتواه التفصيلي، ويُختم كل محور بالقوالب الجاهزة والمخرج الآمن (A1–B2) للحفظ السريع.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden">
          {QURAN_MODULES.map((mod) => {
            const modClicks = itemClicks[`module-${mod.id}`] ?? 0;
            return (
              <a
                key={mod.id}
                href={routeToPath({ view: 'course-quran', moduleId: mod.id })}
                onClick={(e) => handleModuleLinkClick(e, mod.id)}
                className="w-full text-right px-6 py-4 lg:py-5 hover:bg-slate-50 flex items-center justify-between gap-4 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 font-mono-num font-bold text-sm flex items-center justify-center shrink-0">
                    {mod.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base lg:text-lg font-bold text-slate-900 group-hover:text-teal-800 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {mod.metaText}
                      {modClicks > 0 && (
                        <>
                          {' · '}
                          <span className="font-mono-num">{modClicks} زيارة</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 group-hover:translate-x-[-2px] transition-transform shrink-0">
                  فتح المحور
                  <ChevronLeft className="w-4 h-4" />
                </span>
              </a>
            );
          })}
        </div>

        {/* Upcoming Recitation & Correction Modules Roadmap */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <p className="text-xs font-bold text-slate-500 mb-3">محاور قادمة (في طور الإعداد)</p>
          <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-600 text-sm">
            <p className="text-xs font-semibold text-teal-800 mb-1">قريباً · سلسلة تطبيقية تفصيلية</p>
            <p className="font-bold text-slate-900 mb-1">فنيات التصحيح والإقراء التطبيقي للناطقين بغير العربية</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              محاور مستقلة ستفصّل فنيات تصحيح اللحن الجلي والخفي وأساليب الإقراء والتلقين خطوة بخطوة بعبارات إنجليزية سهلة (A1–B2).
            </p>
          </div>
        </div>
      </section>
    );
  }

  // ================= MODULE DETAIL VIEW =================
  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
      <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
        <a href={routeToPath({ view: 'home' })} onClick={handleHomeLinkClick} className="hover:text-slate-900">
          الرئيسية
        </a>
        <span aria-hidden="true">/</span>
        <a href={routeToPath({ view: 'courses' })} onClick={handleCoursesLinkClick} className="hover:text-slate-900">
          الكورسات
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={routeToPath({ view: 'course-quran', moduleId: null })}
          onClick={(e) => handleModuleLinkClick(e, null)}
          className="hover:text-slate-900"
        >
          حقيبة معلمي القرآن
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900">المحور {currentModuleMeta?.num}</span>
      </nav>

      {/* Module Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-slate-200">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          {QURAN_MODULES.map((mod) => (
            <a
              key={mod.id}
              href={routeToPath({ view: 'course-quran', moduleId: mod.id })}
              onClick={(e) => handleModuleLinkClick(e, mod.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                mod.id === activeModule
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mod.num}. {mod.shortLabel}
            </a>
          ))}
        </div>
        <span className="text-xs text-slate-500 font-mono-num">{currentModuleMeta?.englishTitle}</span>
      </div>

      <header className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 mb-2 [text-wrap:balance]">
          {currentModuleMeta?.title}
        </h1>
        <p className="text-sm lg:text-base text-slate-600 leading-relaxed max-w-3xl">
          {currentModuleMeta?.summary}
        </p>
      </header>

      {/* Seamless Full-Module Podcast Player at Top of Module */}
      {fullModulePlaylist && (
        <FullModulePodcastPlayer
          playlist={fullModulePlaylist}
          activeAudioId={activeAudioId}
          autoPlayOnMount={autoPlayPodcastOnMount}
          onAudioPlay={(id) => {
            setActiveAudioId(id);
            if (autoPlayPodcastOnMount) onConsumeAutoPlayPodcast?.();
          }}
          onTransitionToModule={(nextId) =>
            handleSelectModuleWithTrack(nextId, { autoPlayPodcast: true })
          }
          onSelectSectionHash={jumpToSection}
          onTrackClick={onTrackClick}
        />
      )}

      {/* MODULE 01: LEARNING OUTCOMES, INTRO & IMPORTANCE */}
      {activeModule === 'outcomes' && (
        <div className="space-y-8">
          {OUTCOMES_SECTIONS.map((sec) => renderCurriculumCard(sec))}
        </div>
      )}

      {/* MODULE 02: TEN STRATEGIES (MISSION-FIRST + 20 MIN IDP) */}
      {activeModule === 'strategies' && (
        <div className="space-y-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-7">
            <h2 className="text-lg font-bold text-teal-900 mb-2">
              {STRATEGIES_INTRO.question}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {STRATEGIES_INTRO.explanation}
            </p>
          </div>

          {STRATEGIES_LIST.map((sec) => renderCurriculumCard(sec))}
        </div>
      )}

      {/* MODULE 03: PEDAGOGICAL CONDUCT, CAMERA/MIC & SAFE HAVENS */}
      {activeModule === 'guidance' && (
        <div className="space-y-8">
          {GUIDANCE_SECTIONS.map((sec) => renderCurriculumCard(sec))}
        </div>
      )}

      {/* MODULE 04: INSTANT SESSIONS & SIMPLE ENGLISH (10–15 MIN) */}
      {activeModule === 'instant' && (
        <div className="space-y-8">
          {/* Intro Principle Banner */}
          <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-5 lg:p-6">
            <p className="text-sm lg:text-base font-bold text-teal-950 leading-relaxed">
              &ldquo;{INSTANT_SESSION_DATA.introQuote}&rdquo;
            </p>
          </div>

          {/* 1. Ice Breakers */}
          <article id="ins-icebreakers" className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 scroll-mt-24">
            <div className="mb-5">
              <a
                href={routeToPath({ view: 'course-quran', moduleId: 'instant' }, 'ins-icebreakers')}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('ins-icebreakers');
                }}
                className="text-xs font-mono-num font-bold text-teal-800 hover:underline"
              >
                01. #
              </a>
              <h2 className="text-lg lg:text-xl font-bold text-slate-900 mt-1">
                كسر الجليد والترحيب الخاطف (10–15 ثانية فقط)
              </h2>
            </div>

            <div className="space-y-6">
              {INSTANT_SESSION_DATA.iceBreakerGroups.map((group) => (
                <div key={group.id} className="space-y-3">
                  <h3 className="text-sm font-bold text-teal-900">{group.title}</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {group.options.map((opt) => {
                      const isCopied = copiedId === opt.id;
                      return (
                        <div
                          key={opt.id}
                          className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            {opt.label && (
                              <span className="text-[11px] font-bold text-slate-500 block">
                                {opt.label}
                              </span>
                            )}
                            <p dir="ltr" className="font-body-en text-sm font-semibold text-slate-900 text-left">
                              {opt.english}
                            </p>
                            <p className="text-xs text-slate-600">{opt.arabic}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(opt.id, opt.english)}
                            className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3.5 h-3.5" />}
                            {isCopied ? 'تم النسخ' : 'نسخ'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* 2. Transitions */}
          <article id="ins-transitions" className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 scroll-mt-24">
            <div className="mb-5">
              <a
                href={routeToPath({ view: 'course-quran', moduleId: 'instant' }, 'ins-transitions')}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('ins-transitions');
                }}
                className="text-xs font-mono-num font-bold text-teal-800 hover:underline"
              >
                02. #
              </a>
              <h2 className="text-lg lg:text-xl font-bold text-slate-900 mt-1">
                الانتقال السلس والمباشر بين الفقرات (Transitions)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {INSTANT_SESSION_DATA.transitionGroups.map((group) => (
                <div key={group.id} className="space-y-2.5">
                  <h3 className="text-sm font-bold text-teal-900">{group.title}</h3>
                  <div className="space-y-2">
                    {group.phrases.map((ph) => {
                      const isCopied = copiedId === ph.id;
                      return (
                        <div
                          key={ph.id}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p dir="ltr" className="font-body-en text-sm font-semibold text-slate-900 text-left">
                              {ph.english}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleCopy(ph.id, ph.english)}
                              aria-label="نسخ العبارة"
                              className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </div>
                          <p className="text-xs text-slate-600">{ph.arabic}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* 3. Direct Commands Bank (A1) */}
          <article id="ins-commands" className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 scroll-mt-24">
            <div className="mb-5">
              <a
                href={routeToPath({ view: 'course-quran', moduleId: 'instant' }, 'ins-commands')}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('ins-commands');
                }}
                className="text-xs font-mono-num font-bold text-teal-800 hover:underline"
              >
                03. #
              </a>
              <h2 className="text-lg lg:text-xl font-bold text-slate-900 mt-1">
                بنك التعليمات المباشرة والبسيطة (Direct Commands - A1)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INSTANT_SESSION_DATA.directCommands.map((cmd) => {
                const isCopied = copiedId === cmd.id;
                return (
                  <div
                    key={cmd.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p dir="ltr" className="font-body-en text-sm font-semibold text-slate-900 text-left">
                        {cmd.english}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">{cmd.arabic}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.id, cmd.english)}
                      aria-label="نسخ الأمر"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </article>

          {/* 4. Kids vs Adults Comparison */}
          <article id="ins-ages" className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 scroll-mt-24">
            <div className="mb-5">
              <a
                href={routeToPath({ view: 'course-quran', moduleId: 'instant' }, 'ins-ages')}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('ins-ages');
                }}
                className="text-xs font-mono-num font-bold text-teal-800 hover:underline"
              >
                04. #
              </a>
              <h2 className="text-lg lg:text-xl font-bold text-slate-900 mt-1">
                الفرق بين خطاب الأطفال والكبار (بدون تعقيد)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INSTANT_SESSION_DATA.ageComparison.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <h3 className="text-base font-bold text-teal-900">{item.audience}</h3>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p>
                      <strong className="text-slate-900">النبرة:</strong> {item.tone}
                    </p>
                    <p>
                      <strong className="text-slate-900">العبارات التشجيعية:</strong>{' '}
                      <span dir="ltr" className="font-body-en font-semibold text-teal-900">
                        {item.praise}
                      </span>
                    </p>
                    <p>
                      <strong className="text-slate-900">عند الخطأ:</strong>{' '}
                      <span dir="ltr" className="font-body-en font-semibold text-slate-900">
                        {item.correction}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* 5. Cultural Etiquette (Don'ts vs Do's Table) */}
          <article id="ins-etiquette" className="bg-white border border-slate-200 rounded-2xl overflow-hidden scroll-mt-24">
            <div className="p-6 lg:px-8 lg:pt-8 lg:pb-4">
              <a
                href={routeToPath({ view: 'course-quran', moduleId: 'instant' }, 'ins-etiquette')}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection('ins-etiquette');
                }}
                className="text-xs font-mono-num font-bold text-teal-800 hover:underline"
              >
                05. #
              </a>
              <h2 className="text-lg lg:text-xl font-bold text-slate-900 mt-1">
                ضوابط الأعراف واللباقة مع الطلاب الأجانب (اللائق وغير اللائق)
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm border-collapse">
                <thead>
                  <tr className="border-y border-slate-200 bg-slate-50 text-xs">
                    <th className="py-3 px-6 font-bold text-red-800 w-1/2">❌ غير اللائق (Don&apos;ts)</th>
                    <th className="py-3 px-6 font-bold text-teal-800 w-1/2">✅ اللائق والمستحب (Do&apos;s)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {INSTANT_SESSION_DATA.etiquetteRows.map((row, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="py-4 px-6 bg-red-50/25">
                        <p className="font-bold text-slate-900 mb-1">{row.dontTitle}</p>
                        <p className="text-xs text-slate-700 leading-relaxed">{row.dontDetail}</p>
                      </td>
                      <td className="py-4 px-6 bg-teal-50/25">
                        <p className="font-bold text-slate-900 mb-1">{row.doTitle}</p>
                        <p className="text-xs text-slate-700 leading-relaxed">{row.doDetail}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </div>
      )}

      {/* MODULE 05: LINGUISTIC PERFORMANCE (OFFLINE LIVELY VOICE) */}
      {activeModule === 'linguistic' && (
        <div className="space-y-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4" />
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              جميع العبارات أدناه مدمجة بصوت حيوي ومشجع يعمل دون إنترنت، مع نطق عربي فصيح للكلمات القرآنية والتجويدية وسط الجمل الإنجليزية.
            </p>
          </div>

          {LINGUISTIC_PHRASE_GROUPS.map((group) => (
            <section key={group.id} className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <h2 className="text-lg lg:text-xl font-bold text-slate-900 mb-1">{group.title}</h2>
                <p className="text-xs lg:text-sm text-slate-600">{group.description}</p>
              </div>

              <div className="space-y-5">
                {group.phrases.map((phrase) => {
                  const isCopied = copiedId === phrase.id;
                  const clicks = itemClicks[`phrase-${phrase.id}`] ?? 0;
                  return (
                    <div
                      key={phrase.id}
                      className="p-4 lg:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <p
                            dir="ltr"
                            className="font-body-en text-[15px] font-semibold text-slate-900 leading-relaxed text-left"
                          >
                            {phrase.english}
                          </p>
                          <p
                            dir="ltr"
                            className="font-body-en text-xs text-slate-500 leading-relaxed text-left"
                          >
                            {phrase.spokenText}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {clicks > 0 && (
                            <span className="text-[11px] font-mono-num text-slate-500">
                              {clicks}
                            </span>
                          )}
                          {renderPhraseButton(phrase.id, phrase.audioPath)}
                          <button
                            type="button"
                            onClick={() => handleCopy(phrase.id, phrase.english)}
                            className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-teal-700" />
                                تم النسخ
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                نسخ
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="text-sm font-medium text-teal-900">{phrase.arabic}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong className="text-slate-800">ملاحظة مهنية:</strong> {phrase.contextTip}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* MODULE 05: PEDAGOGICAL PERFORMANCE */}
      {activeModule === 'pedagogical' && (
        <div className="space-y-6">
          {PEDAGOGICAL_UNITS.map((unit) => (
            <article key={unit.id} className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
              <div className="text-xs font-mono-num font-bold text-teal-800 mb-1.5">{unit.num}.</div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">{unit.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{unit.summary}</p>

              <ul className="space-y-2.5 text-sm text-slate-800 leading-relaxed mb-5">
                {unit.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono-num text-xs font-bold text-teal-700 mt-1 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 leading-relaxed">
                <strong className="text-teal-900">قاعدة تطبيقية:</strong> {unit.classroomTip}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* MODULE 06: TECHNICAL SUPPORT & LIVE SESSION MANAGEMENT */}
      {activeModule === 'technical' && (
        <div className="space-y-10">
          {/* Interactive Pre-Session Checklist */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg lg:text-xl font-bold text-slate-900">
                  قائمة الفحص قبل الجلسة الفورية بـ 5 دقائق
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  اضغط على كل بند لتأكيد جاهزيته قبل دخول الحلقة المباشرة.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono-num font-bold text-teal-800">
                  {checkedIds.size} / {PRE_SESSION_CHECKLIST.length} جاهز
                </span>
                {checkedIds.size > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds(new Set())}
                    className="text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    إعادة تعيين
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {PRE_SESSION_CHECKLIST.map((item) => {
                const checked = checkedIds.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    className={`text-right p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                      checked
                        ? 'bg-teal-50/70 border-teal-300'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-teal-700 border-teal-700 text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 mb-1">{item.label}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Live Troubleshooting Matrix */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
            <h2 className="text-lg lg:text-xl font-bold text-slate-900 mb-1">
              بروتوكول التعامل الفوري مع الأعطال أثناء الجلسة
            </h2>
            <p className="text-xs lg:text-sm text-slate-600 mb-6">
              خطوات عملية فورية مع الجملة الإنجليزية المناسبة لطمأنة الطالب دون إضاعة وقت الحلقة.
            </p>

            <div className="space-y-4">
              {TROUBLESHOOTING_CASES.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <div key={item.id} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">{item.issue}</h3>
                      <div className="flex items-center gap-2 shrink-0">
                        {renderPhraseButton(item.id, item.audioPath, 'نطق العبارة')}
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.englishScript)}
                          className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer whitespace-nowrap"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-teal-700" />
                              تم النسخ
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              نسخ الجملة
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">الإجراء الفوري:</strong> {item.immediateFix}
                    </p>
                    <p dir="ltr" className="font-body-en text-sm font-semibold text-teal-900 text-left pt-1">
                      {item.englishScript}
                    </p>
                    <p className="text-xs text-slate-500">{item.arabicMeaning}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Ready-to-Copy Message Templates */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
            <h2 className="text-lg lg:text-xl font-bold text-slate-900 mb-1">
              قوالب الرسائل الجاهزة للتواصل عبر الشات
            </h2>
            <p className="text-xs lg:text-sm text-slate-600 mb-6">
              رسائل جاهزة بالإنجليزية للنسخ السريع أو الاستماع لنطقها الصحيح قبل وبعد الجلسة الفورية.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MESSAGE_TEMPLATES.map((tpl) => {
                const isCopied = copiedId === tpl.id;
                return (
                  <div key={tpl.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-sm font-bold text-slate-900">{tpl.title}</h3>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {renderPhraseButton(tpl.id, tpl.audioPath)}
                          <button
                            type="button"
                            onClick={() => handleCopy(tpl.id, tpl.english)}
                            className="inline-flex items-center gap-1 h-8 px-2.5 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            {isCopied ? <Check className="w-3 h-3 text-teal-700" /> : <Copy className="w-3 h-3" />}
                            {isCopied ? 'نُسخت' : 'نسخ'}
                          </button>
                        </div>
                      </div>
                      <p dir="ltr" className="font-body-en text-xs text-slate-800 leading-relaxed text-left mb-2">
                        {tpl.english}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">{tpl.arabic}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* End-of-Module Ready Templates & Safe Exit Rescue Card (All 7 Modules) */}
      {currentQuickKit && (
        <section
          id={`quick-kit-${activeModule}`}
          className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-6 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-base lg:text-lg font-extrabold text-slate-900">
                  القوالب الجاهزة والمخرج الآمن لهذا المحور
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  عبارات قصيرة وسهلة (A1–B2) مجمّعة للحفظ السريع وإنقاذ المعلم عند الارتباك أو النسيان.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Ready Sentence Templates */}
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-sm font-bold text-teal-900">
                القوالب الجاهزة للتذكّر السريع
              </h3>
              <div className="space-y-2.5">
                {currentQuickKit.templates.map((tpl) => {
                  const isCopied = copiedId === tpl.id;
                  return (
                    <div
                      key={tpl.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="font-bold text-slate-700">{tpl.label}</span>
                          <span className="font-mono-num font-bold text-teal-800">{tpl.level}</span>
                        </div>
                        <p dir="ltr" className="font-body-en text-sm font-semibold text-slate-900 text-left">
                          {tpl.english}
                        </p>
                        <p className="text-xs text-slate-600">{tpl.arabic}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(tpl.id, tpl.english)}
                        aria-label="نسخ القالب"
                        className="inline-flex items-center gap-1 h-8 px-2.5 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer shrink-0 whitespace-nowrap"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3.5 h-3.5" />}
                        {isCopied ? 'تم' : 'نسخ'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Safe Exit / Rescue Card */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <LifeBuoy className="w-4 h-4 text-teal-700" />
                المخرج الآمن (بطاقة الإنقاذ السريعة)
              </h3>
              <div className="space-y-2.5">
                {currentQuickKit.safeExits.map((se) => {
                  const isCopied = copiedId === se.id;
                  return (
                    <div
                      key={se.id}
                      className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold text-teal-900">{se.situation}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(se.id, se.english)}
                          aria-label="نسخ عبارة المخرج الآمن"
                          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-teal-200 bg-white hover:bg-teal-100 text-teal-800 cursor-pointer shrink-0"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                      <p dir="ltr" className="font-body-en text-sm font-bold text-slate-900 text-left">
                        {se.english}
                      </p>
                      <p className="text-xs text-slate-600">{se.arabic}</p>
                    </div>
                  );
                })}
              </div>

              {currentQuickKit.redLines && currentQuickKit.redLines.length > 0 && (
                <div className="p-3.5 rounded-xl bg-red-50/50 border border-red-200 space-y-1.5">
                  <p className="text-xs font-bold text-red-900">الخطوط الحمراء</p>
                  <ul className="space-y-1 text-xs text-red-800">
                    {currentQuickKit.redLines.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                </div>
              )}

              {currentQuickKit.rescueNote && (
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {currentQuickKit.rescueNote}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* End-of-Module Quiz CTA */}
      {currentQuizId && onOpenQuiz && (
        <section className="mt-10 bg-teal-50/70 border border-teal-200 rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-white border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-base lg:text-lg font-extrabold text-slate-900">
                اختبر استيعابك وراجع معلوماتك
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                اختبار سريع تفاعلي (صح وغلط، اختيار من متعدد، وتوصيل) لتثبيت أهم نقاط هذا المحور.
                {currentBest && (
                  <>
                    {' '}
                    <span className="font-bold text-teal-800 font-mono-num">
                      أفضل نتيجة لك: {currentBest.score} / {currentBest.total}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuiz(currentQuizId)}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            ابدأ الاختبار السريع
          </button>
        </section>
      )}

      {/* Bottom Module Navigation */}
      <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
        {currentModuleIndex > 0 ? (
          <a
            href={routeToPath({ view: 'course-quran', moduleId: QURAN_MODULES[currentModuleIndex - 1].id })}
            onClick={(e) => handleModuleLinkClick(e, QURAN_MODULES[currentModuleIndex - 1].id)}
            className="inline-flex items-center gap-2 h-10 px-4 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap"
          >
            <ArrowRight className="w-4 h-4" />
            المحور السابق
          </a>
        ) : (
          <a
            href={routeToPath({ view: 'course-quran', moduleId: null })}
            onClick={(e) => handleModuleLinkClick(e, null)}
            className="inline-flex items-center gap-2 h-10 px-4 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap"
          >
            <ArrowRight className="w-4 h-4" />
            العودة لفهرس المحاور
          </a>
        )}

        {currentModuleIndex >= 0 && currentModuleIndex < QURAN_MODULES.length - 1 && (
          <a
            href={routeToPath({ view: 'course-quran', moduleId: QURAN_MODULES[currentModuleIndex + 1].id })}
            onClick={(e) => handleModuleLinkClick(e, QURAN_MODULES[currentModuleIndex + 1].id)}
            className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg whitespace-nowrap"
          >
            المحور التالي
            <ArrowLeft className="w-4 h-4" />
          </a>
        )}
      </div>
    </section>
  );
};
