import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ClipboardCheck,
  Headphones,
  Volume2,
} from 'lucide-react';
import heroAcademyImg from './assets/images/hero_professor_male_1797260945573.jpg';
import courseQuranImg from './assets/images/course_quran_teachers_1797272979843.jpg';
import coursePolEconImg from './assets/images/pol_econ_hero_1798114046239.jpg';
import { AudioConversationPlayer } from './components/AudioConversationPlayer';
import { CommunityContributionsSection } from './components/CommunityContributionsSection';
import { CourseAudioBundleButton } from './components/CourseAudioBundleButton';
import { FloatingSideMenu } from './components/FloatingSideMenu';
import { AboutPage, ContactPage, MethodologyPage, RegisterPage } from './components/PlatformPages';
import { PoliticalEconomyCourseView } from './components/PoliticalEconomyCourseView';
import { ProgressionChart } from './components/ProgressionChart';
import { QuizModal } from './components/QuizModal';
import { QuranTeachersCourseView } from './components/QuranTeachersCourseView';
import { SafeRichText } from './components/SafeRichText';
import { KITCHEN_LEVELS } from './data/kitchenModuleData';
import { MODULE_QUIZZES } from './data/quizzesData';
import {
  createContribution,
  deleteContribution,
  loadItemStats,
  loadPublishedContributions,
  recordSiteVisitOnce,
  sanitizeItemId,
  signInWithGoogle,
  signOutUser,
  subscribeAuth,
  testConnection,
  trackItemClick,
  upvoteContribution,
  type CourseScope,
  type TrackCategory,
  type VisitorContributionItem,
} from './lib/firebase';
import {
  getRouteDocumentTitle,
  parseLocation,
  routeToPath,
  type PageRoute,
} from './lib/router';

const COMPLETED_STORAGE_KEY = 'professor_english_completed_convs_v1';
const QUIZ_SCORES_STORAGE_KEY = 'professor_english_quiz_scores_v1';

const METHODOLOGY_PILLARS = [
  {
    num: '01',
    title: 'الاستماع المتدرج قبل الحفظ النظري',
    body: 'تبدأ كل وحدة بمواقف حوارية قصيرة ومسموعة باللكنة الأمريكية الطبيعية، مع ضبط سرعة النطق تلقائياً من 65% للمستوى التأسيسي حتى 100% للمستوى المتقدم.',
  },
  {
    num: '02',
    title: 'تظليل النص المتزامن مع الكلام',
    body: 'أثناء تشغيل الصوت، يتحرك المؤشر لحظة بلحظة مع الجملة المنطوقة لربط شكل الكلمة المكتوبة بصوتها الفعلي، مع إمكانية الضغط على أي سطر لإعادة سماعه.',
  },
  {
    num: '03',
    title: 'إتقان ربط الأصوات (Connected Speech)',
    body: 'كل محادثة تتضمن شرحاً عملياً لكيفية دمج الكلمات عند النطق السريع مثل turn it into و wanna و gonna، وهو المفتاح الحقيقي لفهم المتحدثين الأصليين.',
  },
  {
    num: '04',
    title: 'مسار واضح من A1 إلى C2',
    body: 'كل محور مقسّم إلى 6 مستويات وفق الإطار الأوروبي المرجعي (CEFR)، ويحتوي كل مستوى على 5 محادثات عملية مترابطة تتصاعد فيها المفردات والتعبيرات الاصطلاحية.',
  },
];

function loadCompletedSet(): Set<string> {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function loadQuizScores(): Record<string, { score: number; total: number }> {
  try {
    const raw = localStorage.getItem(QUIZ_SCORES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function scrollToElementVertical(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseLocation(window.location.pathname));
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompletedSet());
  const [quizBestScores, setQuizBestScores] = useState<Record<string, { score: number; total: number }>>(
    () => loadQuizScores()
  );
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [autoPlayPodcastOnMount, setAutoPlayPodcastOnMount] = useState(false);
  const [totalVisits, setTotalVisits] = useState<number | null>(null);
  const [itemClicks, setItemClicks] = useState<Record<string, number>>({});
  const [contributions, setContributions] = useState<VisitorContributionItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const desktopCoursesMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileCoursesMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!coursesMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = desktopCoursesMenuRef.current?.contains(target);
      const inMobile = mobileCoursesMenuRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setCoursesMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCoursesMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [coursesMenuOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_SCORES_STORAGE_KEY, JSON.stringify(quizBestScores));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizBestScores]);

  // Keep document title synchronized with current route
  useEffect(() => {
    document.title = getRouteDocumentTitle(route);
  }, [route]);

  // Handle browser Back / Forward buttons and deep-linked hashes
  useEffect(() => {
    const onPopState = () => {
      setActiveAudioId(null);
      setAutoPlayPodcastOnMount(false);
      setRoute(parseLocation(window.location.pathname));
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        window.setTimeout(() => {
          scrollToElementVertical(hash);
        }, 80);
      }
    };
    window.addEventListener('popstate', onPopState);
    // Scroll to initial hash if deep-linked on load
    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
      window.setTimeout(() => {
        scrollToElementVertical(initialHash);
      }, 150);
    }
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    void testConnection();
    recordSiteVisitOnce()
      .then((count) => setTotalVisits(count))
      .catch(() => setTotalVisits(0));
    loadItemStats()
      .then((stats) => setItemClicks(stats))
      .catch(() => {});
    loadPublishedContributions()
      .then((items) => setContributions(items))
      .catch(() => {});
    const unsubscribe = subscribeAuth((user) => setCurrentUser(user));
    return unsubscribe;
  }, []);

  const handleTrackClick = useCallback((rawItemId: string, category?: TrackCategory) => {
    const cleanId = sanitizeItemId(rawItemId);
    setItemClicks((prev) => ({
      ...prev,
      [cleanId]: (prev[cleanId] ?? 0) + 1,
    }));
    trackItemClick(cleanId, category).catch(() => {});
  }, []);

  const totalClicks = useMemo(
    () => Object.values(itemClicks).reduce((sum, count) => sum + count, 0),
    [itemClicks]
  );

  const handleSubmitContribution = async (input: {
    authorName: string;
    authorRole: string;
    courseId: CourseScope;
    message: string;
  }) => {
    const created = await createContribution(input);
    setContributions((prev) => [created, ...prev]);
  };

  const handleUpvoteContribution = async (id: string) => {
    setContributions((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, likesCount: item.likesCount + 1 } : item
      )
    );
    await upvoteContribution(id);
  };

  const handleDeleteContribution = async (id: string) => {
    await deleteContribution(id);
    setContributions((prev) => prev.filter((item) => item.id !== id));
  };

  const navigate = useCallback(
    (next: PageRoute, options?: { hash?: string; autoPlayPodcast?: boolean; replace?: boolean }) => {
      setActiveAudioId(null);
      setAutoPlayPodcastOnMount(Boolean(options?.autoPlayPodcast));
      if (next.view === 'level') {
        handleTrackClick(`module-camp-${next.level}`, 'module');
      } else if (next.view === 'course-camp') {
        handleTrackClick('module-camp-overview', 'module');
      } else if (next.view === 'course-quran' && next.moduleId === null) {
        handleTrackClick('module-quran-overview', 'module');
      }

      const targetUrl = routeToPath(next, options?.hash);
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (targetUrl !== currentUrl) {
        if (options?.replace) {
          window.history.replaceState({}, '', targetUrl);
        } else {
          window.history.pushState({}, '', targetUrl);
        }
      }

      setRoute(next);
      setCoursesMenuOpen(false);
      if (options?.hash) {
        const cleanHash = options.hash.replace(/^#/, '');
        window.setTimeout(() => {
          scrollToElementVertical(cleanHash);
        }, 90);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }
    },
    [handleTrackClick]
  );

  const updateSectionHash = useCallback(
    (sectionId: string) => {
      const cleanHash = sectionId.replace(/^#/, '');
      const targetUrl = routeToPath(route, cleanHash);
      if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
    },
    [route]
  );

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    next: PageRoute,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(next, { hash });
  };

  const handleOpenQuiz = useCallback(
    (quizId: string) => {
      handleTrackClick(`quiz-open-${quizId}`, 'quiz');
      setActiveQuizId(quizId);
    },
    [handleTrackClick]
  );

  const handleQuizComplete = useCallback(
    (quizId: string, score: number, total: number) => {
      handleTrackClick(`quiz-done-${quizId}`, 'quiz');
      setQuizBestScores((prev) => {
        const existing = prev[quizId];
        if (!existing || score > existing.score) {
          return { ...prev, [quizId]: { score, total } };
        }
        return prev;
      });
    },
    [handleTrackClick]
  );

  const scrollToMethodology = () => {
    navigate({ view: 'methodology' });
  };

  const toggleCompleted = (convId: string) => {
    const wasDone = completedIds.has(convId);
    if (!wasDone) {
      handleTrackClick(`check-conv-${convId}`, 'checklist');
    }
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(convId)) next.delete(convId);
      else next.add(convId);
      return next;
    });
  };

  const totalConversations = useMemo(
    () => KITCHEN_LEVELS.reduce((acc, lvl) => acc + lvl.conversations.length, 0),
    []
  );

  const activeLevelSection = useMemo(() => {
    if (route.view !== 'level') return null;
    return KITCHEN_LEVELS.find((l) => l.code === route.level) ?? KITCHEN_LEVELS[0];
  }, [route]);

  const currentLevelIndex = useMemo(() => {
    if (route.view !== 'level') return -1;
    return KITCHEN_LEVELS.findIndex((l) => l.code === route.level);
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 lg:px-10 py-3.5 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href={routeToPath({ view: 'home' })}
          onClick={(e) => handleLinkClick(e, { view: 'home' })}
          className="text-base lg:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
        >
          منصة الأستاذ للإنجليزية
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a
            href={routeToPath({ view: 'home' })}
            onClick={(e) => handleLinkClick(e, { view: 'home' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              route.view === 'home'
                ? 'border-teal-700 text-teal-800'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            الرئيسية
          </a>

          <div ref={desktopCoursesMenuRef} className="relative flex items-center gap-0.5 shrink-0">
            <a
              href={routeToPath({ view: 'courses' })}
              onClick={(e) => handleLinkClick(e, { view: 'courses' })}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                route.view === 'courses' ||
                route.view === 'course-camp' ||
                route.view === 'module-kitchen' ||
                route.view === 'level' ||
                route.view === 'course-quran' ||
                route.view === 'course-political-economy'
                  ? 'border-teal-700 text-teal-800'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              الكورسات
            </a>
            <button
              type="button"
              onClick={() => setCoursesMenuOpen((prev) => !prev)}
              aria-expanded={coursesMenuOpen}
              aria-label="عرض قائمة الكورسات"
              className="p-1 rounded-md text-slate-500 hover:text-teal-800 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  coursesMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {coursesMenuOpen && (
              <div className="absolute right-0 top-full mt-2.5 z-40 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-2 space-y-1 text-right">
                <a
                  href={routeToPath({ view: 'courses' })}
                  onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                  className={`block px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    route.view === 'courses'
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  جميع الكورسات التدريبية
                </a>
                <div className="my-1 border-t border-slate-100" />
                <a
                  href={routeToPath({ view: 'course-camp' })}
                  onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                  className={`block px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                    route.view === 'course-camp' ||
                    route.view === 'module-kitchen' ||
                    route.view === 'level'
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block">الحياة اليومية في المعسكرات</span>
                  <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                    Everyday Life in Camp · A1–C2
                  </span>
                </a>
                <a
                  href={routeToPath({ view: 'course-quran', moduleId: null })}
                  onClick={(e) => handleLinkClick(e, { view: 'course-quran', moduleId: null })}
                  className={`block px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                    route.view === 'course-quran'
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block">حقيبة الدعم الفني والمهني لمعلمي القرآن</span>
                  <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                    7 محاور مرتبة حسب تسلسل الجلسة · صوتيات أوفلاين
                  </span>
                </a>
                <a
                  href={routeToPath({ view: 'course-political-economy', termId: null })}
                  onClick={(e) =>
                    handleLinkClick(e, { view: 'course-political-economy', termId: null })
                  }
                  className={`block px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                    route.view === 'course-political-economy'
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block">المصطلحات السياسية والاقتصادية</span>
                  <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                    حوار صوتي مجمّع · عرض بانورامي 3D
                  </span>
                </a>
              </div>
            )}
          </div>

          <a
            href={routeToPath({ view: 'contact' })}
            onClick={(e) => handleLinkClick(e, { view: 'contact' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              route.view === 'contact'
                ? 'border-teal-700 text-teal-800'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            اتصل بنا
          </a>

          <a
            href={routeToPath({ view: 'register' })}
            onClick={(e) => handleLinkClick(e, { view: 'register' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              route.view === 'register'
                ? 'border-teal-700 text-teal-800'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            سجل معانا
          </a>
        </nav>

        <div className="flex items-center shrink-0 gap-2">
          <a
            href={routeToPath({ view: 'courses' })}
            onClick={(e) => handleLinkClick(e, { view: 'courses' })}
            className="inline-flex items-center h-9 sm:h-10 px-3.5 sm:px-4 text-xs sm:text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            ابدأ التعلم
          </a>
        </div>
      </header>

      {/* Mobile Navigation Bar */}
      <nav className="relative flex md:hidden items-center justify-around bg-white border-b border-slate-200 px-2 py-2 text-xs font-semibold">
        <a
          href={routeToPath({ view: 'home' })}
          onClick={(e) => handleLinkClick(e, { view: 'home' })}
          className={`px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 ${
            route.view === 'home' ? 'bg-teal-50 text-teal-800' : 'text-slate-600'
          }`}
        >
          الرئيسية
        </a>

        <div ref={mobileCoursesMenuRef} className="flex items-center shrink-0">
          <a
            href={routeToPath({ view: 'courses' })}
            onClick={(e) => handleLinkClick(e, { view: 'courses' })}
            className={`px-2 py-2 rounded-r-md whitespace-nowrap ${
              route.view === 'courses' ||
              route.view === 'course-camp' ||
              route.view === 'module-kitchen' ||
              route.view === 'level' ||
              route.view === 'course-quran' ||
              route.view === 'course-political-economy'
                ? 'bg-teal-50 text-teal-800'
                : 'text-slate-600'
            }`}
          >
            الكورسات
          </a>
          <button
            type="button"
            onClick={() => setCoursesMenuOpen((prev) => !prev)}
            aria-expanded={coursesMenuOpen}
            aria-label="عرض قائمة الكورسات"
            className={`px-1 py-2 rounded-l-md cursor-pointer ${
              route.view === 'courses' ||
              route.view === 'course-camp' ||
              route.view === 'module-kitchen' ||
              route.view === 'level' ||
              route.view === 'course-quran' ||
              route.view === 'course-political-economy'
                ? 'bg-teal-50 text-teal-800'
                : 'text-slate-500'
            }`}
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                coursesMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {coursesMenuOpen && (
            <div className="absolute left-3 right-3 top-full mt-1.5 z-40 bg-white border border-slate-200 rounded-xl shadow-xl p-2 space-y-1 text-right">
              <a
                href={routeToPath({ view: 'courses' })}
                onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                className={`block px-3 py-2 rounded-lg text-xs font-bold ${
                  route.view === 'courses'
                    ? 'bg-teal-50 text-teal-900'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                جميع الكورسات التدريبية
              </a>
              <div className="my-1 border-t border-slate-100" />
              <a
                href={routeToPath({ view: 'course-camp' })}
                onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                className={`block px-3 py-2 rounded-lg text-xs font-bold ${
                  route.view === 'course-camp' ||
                  route.view === 'module-kitchen' ||
                  route.view === 'level'
                    ? 'bg-teal-50 text-teal-900'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                الحياة اليومية في المعسكرات
              </a>
              <a
                href={routeToPath({ view: 'course-quran', moduleId: null })}
                onClick={(e) => handleLinkClick(e, { view: 'course-quran', moduleId: null })}
                className={`block px-3 py-2 rounded-lg text-xs font-bold ${
                  route.view === 'course-quran'
                    ? 'bg-teal-50 text-teal-900'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                حقيبة الدعم الفني والمهني لمعلمي القرآن
              </a>
              <a
                href={routeToPath({ view: 'course-political-economy', termId: null })}
                onClick={(e) =>
                  handleLinkClick(e, { view: 'course-political-economy', termId: null })
                }
                className={`block px-3 py-2 rounded-lg text-xs font-bold ${
                  route.view === 'course-political-economy'
                    ? 'bg-teal-50 text-teal-900'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                المصطلحات السياسية والاقتصادية
              </a>
            </div>
          )}
        </div>

        <a
          href={routeToPath({ view: 'contact' })}
          onClick={(e) => handleLinkClick(e, { view: 'contact' })}
          className={`px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 ${
            route.view === 'contact' ? 'bg-teal-50 text-teal-800' : 'text-slate-600'
          }`}
        >
          اتصل بنا
        </a>

        <a
          href={routeToPath({ view: 'register' })}
          onClick={(e) => handleLinkClick(e, { view: 'register' })}
          className={`px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 ${
            route.view === 'register' ? 'bg-teal-50 text-teal-800' : 'text-slate-600'
          }`}
        >
          سجل معانا
        </a>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {/* ================= VIEW 1: PROFESSOR LANDING PAGE ================= */}
        {route.view === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <p className="text-xs font-semibold text-teal-800 mb-3">
                    برنامج الأستاذ لتطوير مهارات اللغة الإنجليزية · الإنجليزية الأمريكية المحكية
                  </p>
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 leading-[1.25] [text-wrap:balance] mb-5">
                    أتقن اللغة الإنجليزية من واقع المواقف اليومية لا من الحفظ المجرد
                  </h1>
                  <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-xl">
                    منصة تعليمية منظّمة تحت إشراف الأستاذ، تبني مهارات الاستماع والتحدث باللكنة الأمريكية عبر
                    سياقات الحياة الواقعية، مع تدرج مدروس من المستوى التأسيسي{' '}
                    <span className="font-mono-num font-bold text-slate-800" dir="ltr">
                      A1
                    </span>{' '}
                    حتى الإتقان{' '}
                    <span className="font-mono-num font-bold text-slate-800" dir="ltr">
                      C2
                    </span>
                    .
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={routeToPath({ view: 'courses' })}
                      onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                      className="inline-flex items-center gap-2 h-11 px-6 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      استعراض الكورسات
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                    <a
                      href={routeToPath({ view: 'methodology' })}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToMethodology();
                      }}
                      className="inline-flex items-center gap-2 h-11 px-5 text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                    >
                      منهجية التدريس
                    </a>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                    <span>كورس الحياة اليومية في المعسكرات</span>
                    <span aria-hidden="true">·</span>
                    <span>حقيبة معلمي القرآن للناطقين بغير العربية</span>
                    <span aria-hidden="true">·</span>
                    <span>صوتيات مدمجة تعمل دون إنترنت</span>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-200">
                    <img
                      src={heroAcademyImg}
                      alt="مكتب الأستاذ لتعليم وتطوير مهارات اللغة الإنجليزية الأمريكية"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Courses Spotlight */}
            <section className="bg-white border-y border-slate-200 py-14 lg:py-16">
              <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-teal-800 mb-1.5">الكورسات المتاحة حالياً</p>
                    <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 [text-wrap:balance]">
                      مساران عمليان للتطوير اللغوي والمهني
                    </h2>
                  </div>
                  <a
                    href={routeToPath({ view: 'courses' })}
                    onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:text-teal-950 whitespace-nowrap self-start md:self-auto"
                  >
                    عرض صفحة الكورسات الكاملة
                    <ChevronLeft className="w-4 h-4" />
                  </a>
                </div>

                {/* Featured Course 1: Everyday Life in Camp */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="lg:col-span-5 min-h-[240px] bg-slate-200">
                    <img
                      src="/media/kitchen/kitchen-hero.jpg"
                      alt="كورس الحياة اليومية في المعسكرات لتطوير الإنجليزية العملية"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 mb-3 flex flex-wrap items-center gap-2">
                        <span className="font-bold text-teal-800">الكورس الأول · متاح الآن</span>
                        <span aria-hidden="true">·</span>
                        <span>Everyday Life in Camp</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">A1 – C2</span>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3">
                        كورس الحياة اليومية في المعسكرات
                      </h3>
                      <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
                        برنامج عملي متدرج لتطوير مهارات التحدث والاستماع باللكنة الأمريكية من واقع المواقف اليومية في
                        بيئة السكن المشترك والمعسكرات، مع محاور تطبيقية منظمة وسرعات نطق متدرجة وتظليل متزامن.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={routeToPath({ view: 'course-camp' })}
                        onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                        className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        دخول كورس الحياة في المعسكرات
                        <ArrowLeft className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Featured Course 2: Quran Teachers Toolkit */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="lg:col-span-5 min-h-[240px] bg-slate-200">
                    <img
                      src={courseQuranImg}
                      alt="حقيبة الدعم الفني والمهني لمعلمي القرآن الكريم للناطقين بغير العربية"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 mb-3 flex flex-wrap items-center gap-2">
                        <span className="font-bold text-teal-800">الكورس الثاني · متاح بالكامل الآن</span>
                        <span aria-hidden="true">·</span>
                        <span>7 محاور متسلسلة · 18 حلقة بودكاست</span>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-2">
                        حقيبة الدعم الفني والمهني لمعلمي القرآن الكريم للناطقين بغير العربية
                      </h3>
                      <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
                        دليل عملي لتطوير الأداء اللغوي والتربوي وإدارة الجلسات الفورية بنجاح: الاستراتيجيات العشر بنظام
                        المهمة المحددة، قواعد الظهور أمام الكاميرا، وحلقات بودكاست بالعامية المصرية وعبارات إنجليزية
                        مسموعة أوفلاين.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={routeToPath({ view: 'course-quran', moduleId: null })}
                        onClick={(e) => handleLinkClick(e, { view: 'course-quran', moduleId: null })}
                        className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        دخول حقيبة معلمي القرآن
                        <ArrowLeft className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Featured Course 3: Political & Economic Terminology */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="lg:col-span-5 min-h-[240px] bg-slate-900">
                    <img
                      src={coursePolEconImg}
                      alt="دورة المصطلحات السياسية والاقتصادية لطلبة السياسة والاقتصاد"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 mb-3 flex flex-wrap items-center gap-2">
                        <span className="font-bold text-teal-800">الكورس الثالث · جديد</span>
                        <span aria-hidden="true">·</span>
                        <span>Political &amp; Economic Terminology</span>
                        <span aria-hidden="true">·</span>
                        <span>عرض بانورامي 3D</span>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-2">
                        دورة المصطلحات السياسية والاقتصادية
                      </h3>
                      <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
                        توضيح وتقريب مصطلحات التقارير الدولية والصحافة الاقتصادية لطلبة السياسة والاقتصاد:
                        قراءة متأنية، حوار تفاعلي بمشتقات الكلمات، وقفات ترديد، وعرض بانورامي ثلاثي الأبعاد
                        متزامن مع أسئلة تفاعلية.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={routeToPath({ view: 'course-political-economy', termId: null })}
                        onClick={(e) =>
                          handleLinkClick(e, { view: 'course-political-economy', termId: null })
                        }
                        className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        دخول دورة المصطلحات
                        <ArrowLeft className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Methodology Section */}
            <section id="methodology-section" className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-semibold text-teal-800 mb-1.5">منهجية الأستاذ في التطوير اللغوي</p>
                <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 [text-wrap:balance]">
                  كيف تبني طلاقتك داخل المنصة؟
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {METHODOLOGY_PILLARS.map((item) => (
                  <div
                    key={item.num}
                    className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-7"
                  >
                    <div className="text-xs font-mono-num font-bold text-teal-800 mb-2">
                      {item.num}.
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Visitor Counter, Item Analytics & Contributions Section */}
            <CommunityContributionsSection
              totalVisits={totalVisits}
              totalClicks={totalClicks}
              contributions={contributions}
              currentUser={currentUser}
              onSignIn={async () => {
                await signInWithGoogle();
              }}
              onSignOut={signOutUser}
              onSubmitContribution={handleSubmitContribution}
              onUpvote={handleUpvoteContribution}
              onDelete={handleDeleteContribution}
            />
          </div>
        )}

        {/* ================= VIEW 2: COURSES DIRECTORY ================= */}
        {route.view === 'courses' && (
          <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
            <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <a
                href={routeToPath({ view: 'home' })}
                onClick={(e) => handleLinkClick(e, { view: 'home' })}
                className="hover:text-slate-900"
              >
                الرئيسية
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900">الكورسات</span>
            </nav>

            <div className="max-w-2xl mb-10">
              <h1 className="text-2xl lg:text-4xl font-extrabold text-slate-900 mb-3 [text-wrap:balance]">
                الكورسات التدريبية
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                اختر الكورس التدريبي للانتقال إلى محاوره ومستوياته الصوتية التفاعلية.
              </p>
            </div>

            <div className="space-y-6">
              {/* Course 1: Everyday Life in Camp */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="lg:col-span-5 min-h-[250px] bg-slate-200">
                  <img
                    src="/media/kitchen/kitchen-hero.jpg"
                    alt="الحياة اليومية في المعسكرات"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 lg:p-9 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                      <span className="font-bold text-teal-800">الكورس الأول · متاح وجاهز الآن</span>
                      <span aria-hidden="true">·</span>
                      <span>Everyday Life in Camp</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">A1 – C2</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                      الحياة في المعسكرات
                    </h2>
                    <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
                      برنامج عملي متكامل لتعلّم الإنجليزية الأمريكية المستخدمة يومياً في بيئة السكن الجماعي والمعسكرات.
                      ينطلق بالمحور الأول المخصص للمطبخ وإعداد الوجبات، ويضم 6 مستويات متدرجة بإجمالي 30 محادثة صوتية.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                    <div className="text-xs text-slate-600 flex items-center gap-3">
                      <span>المحور الأول: المطبخ</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">
                        تم إنجاز {completedIds.size} / {totalConversations} محادثة
                      </span>
                    </div>
                    <a
                      href={routeToPath({ view: 'course-camp' })}
                      onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                      className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      فتح الكورس
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Course 2: Quran Teachers Professional & Technical Toolkit */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="lg:col-span-5 min-h-[250px] bg-slate-200">
                  <img
                    src={courseQuranImg}
                    alt="حقيبة الدعم الفني والمهني لمعلمي القرآن الكريم للناطقين بغير العربية"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 lg:p-9 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                      <span className="font-bold text-teal-800">الكورس الثاني · متاح بالكامل أوفلاين</span>
                      <span aria-hidden="true">·</span>
                      <span>7 محاور متسلسلة · 18 بودكاست</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 mb-2 [text-wrap:balance]">
                      حقيبة الدعم الفني والمهني لمعلمي القرآن الكريم للناطقين بغير العربية
                    </h2>
                    <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
                      دليل عملي لتطوير الأداء اللغوي والتربوي وإدارة الجلسات الفورية بنجاح: الاستراتيجيات العشر،
                      التوجيهات السلوكية وقواعد الشاشة والمايك، حلقات بودكاست بالعامية المصرية، وعبارات مسموعة للحلقة.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                    <div className="text-xs text-slate-600 flex items-center gap-3">
                      <span>الاستراتيجيات العشر</span>
                      <span aria-hidden="true">·</span>
                      <span>التوجيهات التربوية</span>
                      <span aria-hidden="true">·</span>
                      <span>الأداء اللغوي والدعم الفني</span>
                    </div>
                    <a
                      href={routeToPath({ view: 'course-quran', moduleId: null })}
                      onClick={(e) => handleLinkClick(e, { view: 'course-quran', moduleId: null })}
                      className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      فتح الكورس
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Course 3: Political & Economic Terminology */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="lg:col-span-5 min-h-[250px] bg-slate-900">
                  <img
                    src={coursePolEconImg}
                    alt="دورة المصطلحات السياسية والاقتصادية"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 lg:p-9 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                      <span className="font-bold text-teal-800">الكورس الثالث · 6 وحدات أوفلاين</span>
                      <span aria-hidden="true">·</span>
                      <span>35 مصطلحاً سياسياً واقتصادياً (1 – 35)</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 mb-2 [text-wrap:balance]">
                      دورة المصطلحات السياسية والاقتصادية
                    </h2>
                    <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-6">
                      قراءة إنجليزية واضحة ومتأنية وحوار تفاعلي بالعربية والإنجليزية يشرح المفردات
                      والمشتقات الشائعة في التقارير الرسمية، مع عرض بانورامي ثلاثي الأبعاد وأسئلة تفاعلية.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-3">
                      <span>الوحدة 1: 1–5</span>
                      <span aria-hidden="true">·</span>
                      <span>الوحدة 2: 6–11</span>
                      <span aria-hidden="true">·</span>
                      <span>الوحدة 3: 12–17</span>
                      <span aria-hidden="true">·</span>
                      <span>الوحدة 4: 18–23</span>
                      <span aria-hidden="true">·</span>
                      <span>الوحدة 5: 24–29</span>
                      <span aria-hidden="true">·</span>
                      <span>الوحدة 6: 30–35</span>
                    </div>
                    <a
                      href={routeToPath({ view: 'course-political-economy', termId: null })}
                      onClick={(e) =>
                        handleLinkClick(e, { view: 'course-political-economy', termId: null })
                      }
                      className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      فتح الكورس
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Courses in Preparation */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-xs font-bold text-slate-500 mb-3">كورسات قادمة (في طور الإعداد)</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-500">
                  <p className="text-xs font-semibold mb-1">قريباً · في طور الإعداد</p>
                  <p className="font-bold text-slate-800">الإنجليزية في بيئة العمل والورش الفنية</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-500">
                  <p className="text-xs font-semibold mb-1">قريباً · في طور الإعداد</p>
                  <p className="font-bold text-slate-800">مهارات التواصل الطبي والطارئ</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= VIEW 3: COURSE 1 MODULES (EVERYDAY LIFE IN CAMP) ================= */}
        {route.view === 'course-camp' && (
          <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
            <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
              <a
                href={routeToPath({ view: 'home' })}
                onClick={(e) => handleLinkClick(e, { view: 'home' })}
                className="hover:text-slate-900"
              >
                الرئيسية
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={routeToPath({ view: 'courses' })}
                onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                className="hover:text-slate-900"
              >
                الكورسات
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900">الحياة اليومية في المعسكرات</span>
            </nav>

            <div className="mb-10">
              <p className="text-xs font-semibold text-teal-800 mb-1.5">الكورس الأول · Everyday Life in Camp</p>
              <h1 className="text-2xl lg:text-4xl font-extrabold text-slate-900 mb-3 [text-wrap:balance]">
                محاور كورس الحياة اليومية في المعسكرات
              </h1>
              <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
                ينقسم الكورس إلى محاور عملية تحاكي المواقف اليومية داخل المعسكر. ابدأ بالمحور الأول لاستعراض
                المستويات من A1 إلى C2 ومحادثاتها الصوتية.
              </p>
            </div>

            {/* Active Module 1: Kitchen */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 min-h-[240px] bg-slate-200">
                  <img
                    src="/media/kitchen/kitchen-team.jpg"
                    alt="زملاء سكن يحضرون وجبة معاً في المطبخ"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 lg:p-9 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-2 flex items-center gap-2">
                      <span className="font-bold text-teal-800">المحور الأول · جاهز الآن</span>
                      <span aria-hidden="true">·</span>
                      <span>Module 1: Kitchen Duty & Cooking Rotations</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                      محور المطبخ وإعداد الوجبات اليومية
                    </h2>
                    <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-5">
                      يتناول المحور أربعة مواقف يومية أساسية: توزيع أدوار الغسيل والتنظيف، التسخين على حجر السخان،
                      الآيس بوكس وقوارير المياه من الفلتر، والتنسيق حول الأذواق والحساسية الغذائية.
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-6">
                      <span>المستويات المتاحة:</span>
                      {KITCHEN_LEVELS.map((lvl) => (
                        <a
                          key={lvl.code}
                          href={routeToPath({ view: 'level', level: lvl.code })}
                          onClick={(e) => handleLinkClick(e, { view: 'level', level: lvl.code })}
                          className="px-2.5 py-1 font-mono-num font-bold text-slate-800 bg-slate-100 hover:bg-teal-700 hover:text-white rounded-md transition-colors"
                        >
                          {lvl.code}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={routeToPath({ view: 'module-kitchen' })}
                      onClick={(e) => handleLinkClick(e, { view: 'module-kitchen' })}
                      className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      استعراض مستويات المطبخ (A1–C2)
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                    <a
                      href={routeToPath({ view: 'level', level: 'A1' })}
                      onClick={(e) => handleLinkClick(e, { view: 'level', level: 'A1' })}
                      className="inline-flex items-center gap-2 h-10 px-4 text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      البدء بمحادثات A1
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Curriculum Modules Note (clean non-clickable roadmap) */}
            <div className="border-t border-slate-200 pt-6">
              <p className="text-xs font-bold text-slate-500 mb-3">بقية محاور الكورس (في طور الإعداد)</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-500">
                  <p className="text-xs font-semibold mb-1">المحور الثاني · في طور الإعداد</p>
                  <p className="font-bold text-slate-800">ترتيب السكن والغرف المشتركة</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-500">
                  <p className="text-xs font-semibold mb-1">المحور الثالث · في طور الإعداد</p>
                  <p className="font-bold text-slate-800">الصيانة اليومية وطلب المستلزمات</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-500">
                  <p className="text-xs font-semibold mb-1">المحور الرابع · في طور الإعداد</p>
                  <p className="font-bold text-slate-800">التسوق والتعامل خارج المعسكر</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= VIEW 4: MODULE 1 KITCHEN -> LEVELS A1–C2 ================= */}
        {route.view === 'module-kitchen' && (
          <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
            <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
              <a
                href={routeToPath({ view: 'home' })}
                onClick={(e) => handleLinkClick(e, { view: 'home' })}
                className="hover:text-slate-900"
              >
                الرئيسية
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={routeToPath({ view: 'courses' })}
                onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                className="hover:text-slate-900"
              >
                الكورسات
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={routeToPath({ view: 'course-camp' })}
                onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                className="hover:text-slate-900"
              >
                الحياة اليومية في المعسكرات
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900">المحور الأول: المطبخ</span>
            </nav>

            <header className="mb-10">
              <p className="text-xs font-semibold text-teal-800 mb-1.5">
                المحور الأول · Kitchen Duty & Cooking Rotations
              </p>
              <h1 className="text-2xl lg:text-4xl font-extrabold text-slate-900 mb-3 [text-wrap:balance]">
                المحادثات العملية في المطبخ وإعداد الوجبات
              </h1>
              <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
                اختر المستوى المناسب لك من المستويات الستة أدناه. يحتوي كل مستوى على{' '}
                <strong className="font-mono-num text-slate-900">5</strong> محادثات صوتية قصيرة مع التظليل اللحظي
                والشرح التطبيقي.
              </p>
              <div className="mt-5">
                <CourseAudioBundleButton
                  folderName="كورس الحياة اليومية - محور المطبخ"
                  items={KITCHEN_LEVELS.flatMap((lvl) =>
                    lvl.conversations.map((conv) => ({
                      id: `kitchen-${conv.id}`,
                      label: `${conv.num}: ${conv.title}`,
                      groupLabel: `المستوى ${lvl.code}`,
                      fileName: `${conv.id}-${conv.title}.mp3`,
                      audioPath: conv.audioPath,
                    }))
                  )}
                  onTrackClick={handleTrackClick}
                />
              </div>
            </header>

            {/* 6 CEFR Level Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
              {KITCHEN_LEVELS.map((lvl) => {
                const doneCount = lvl.conversations.filter((c) => completedIds.has(c.id)).length;
                return (
                  <a
                    key={lvl.code}
                    href={routeToPath({ view: 'level', level: lvl.code })}
                    onClick={(e) => handleLinkClick(e, { view: 'level', level: lvl.code })}
                    className="text-right bg-white border border-slate-200 hover:border-teal-600 rounded-2xl p-6 flex flex-col justify-between transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-extrabold font-mono-num text-teal-800">
                          {lvl.code}
                        </span>
                        <span className="text-xs font-mono-num text-slate-500">
                          {doneCount} / {lvl.conversations.length} مكتمل
                        </span>
                      </div>
                      <h2 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                        {lvl.title}
                      </h2>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {lvl.shortFocus}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-mono-num">
                        5 محادثات · سرعة {Math.round(lvl.defaultSpeed * 100)}%
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-teal-800 group-hover:translate-x-[-2px] transition-transform">
                        عرض المحادثات
                        <ChevronLeft className="w-4 h-4" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Roadmap Table & Progression Chart */}
            <div className="space-y-8">
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="text-base font-bold text-slate-900">
                    خريطة التدرج اللغوي في محور المطبخ
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                        <th className="py-3 px-5 font-bold">المستوى</th>
                        <th className="py-3 px-5 font-bold">التركيز اللغوي</th>
                        <th className="py-3 px-5 font-bold">عدد المحادثات</th>
                        <th className="py-3 px-5 font-bold">أمثلة عبارات من المعسكر</th>
                      </tr>
                    </thead>
                    <tbody>
                      {KITCHEN_LEVELS.map((lvl) => (
                        <tr
                          key={lvl.code}
                          onClick={() => navigate({ view: 'level', level: lvl.code })}
                          className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                        >
                          <td className="py-3.5 px-5 font-mono-num font-bold text-teal-800">{lvl.code}</td>
                          <td className="py-3.5 px-5 text-slate-700">{lvl.shortFocus}</td>
                          <td className="py-3.5 px-5 font-mono-num text-slate-700">
                            {lvl.conversations.length}
                          </td>
                          <td className="py-3.5 px-5 font-body-en text-xs text-slate-600" dir="ltr">
                            {lvl.samplePhrases}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <ProgressionChart />
            </div>
          </section>
        )}

        {/* ================= VIEW 5: SINGLE LEVEL -> 5 CONVERSATIONS ================= */}
        {route.view === 'level' && activeLevelSection && (
          <section className="max-w-5xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
            <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
              <a
                href={routeToPath({ view: 'home' })}
                onClick={(e) => handleLinkClick(e, { view: 'home' })}
                className="hover:text-slate-900"
              >
                الرئيسية
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={routeToPath({ view: 'courses' })}
                onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                className="hover:text-slate-900"
              >
                الكورسات
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={routeToPath({ view: 'course-camp' })}
                onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                className="hover:text-slate-900"
              >
                الحياة اليومية في المعسكرات
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={routeToPath({ view: 'module-kitchen' })}
                onClick={(e) => handleLinkClick(e, { view: 'module-kitchen' })}
                className="hover:text-slate-900"
              >
                المحور الأول: المطبخ
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900">المستوى {activeLevelSection.code}</span>
            </nav>

            {/* Quick Level Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl" dir="ltr">
                {KITCHEN_LEVELS.map((lvl) => (
                  <a
                    key={lvl.code}
                    href={routeToPath({ view: 'level', level: lvl.code })}
                    onClick={(e) => handleLinkClick(e, { view: 'level', level: lvl.code })}
                    className={`px-3.5 py-1.5 text-xs font-mono-num font-bold rounded-lg transition-colors whitespace-nowrap ${
                      lvl.code === activeLevelSection.code
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl.code}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-teal-700" />
                  سرعة النطق الافتراضية:{' '}
                  <strong className="font-mono-num text-slate-900">
                    {Math.round(activeLevelSection.defaultSpeed * 100)}%
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-teal-700" />
                  <strong className="font-mono-num text-slate-900">
                    {activeLevelSection.conversations.length}
                  </strong>{' '}
                  محادثات صوتية
                </span>
              </div>
            </div>

            {/* Level Heading */}
            <header className="mb-10">
              <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 mb-2 [text-wrap:balance]">
                {activeLevelSection.title}
              </h1>
              <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
                <SafeRichText text={activeLevelSection.noteHtml} />
              </p>
            </header>

            {/* The 5 Conversations */}
            <div className="space-y-8">
              {activeLevelSection.conversations.map((conv) => {
                const isDone = completedIds.has(conv.id);
                return (
                  <article
                    key={conv.id}
                    id={conv.id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 scroll-mt-24"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                      {/* Right Meta Column */}
                      <div className="lg:col-span-4 flex flex-col justify-between">
                        <div>
                          <a
                            href={routeToPath({ view: 'level', level: activeLevelSection.code }, conv.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              updateSectionHash(conv.id);
                              scrollToElementVertical(conv.id);
                            }}
                            className="inline-block text-xs font-mono-num font-bold text-teal-800 mb-2 hover:underline"
                          >
                            {conv.num} #
                          </a>
                          <h2 className="text-xl font-bold text-slate-900 mb-1.5 leading-snug">
                            {conv.title}
                          </h2>
                          <p className="text-xs text-slate-500 mb-5">{conv.topic}</p>
                        </div>

                        <div>
                          <button
                            type="button"
                            onClick={() => toggleCompleted(conv.id)}
                            className={`inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                              isDone
                                ? 'bg-teal-50 border-teal-300 text-teal-900'
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <Check className={`w-3.5 h-3.5 ${isDone ? 'text-teal-700' : 'text-slate-400'}`} />
                            {isDone ? 'تم إتمام المحادثة' : 'تحديد كمكتملة'}
                          </button>
                        </div>
                      </div>

                      {/* Left Dialogue + Audio + Vocab Column */}
                      <div className="lg:col-span-8 min-w-0">
                        <div dir="ltr" className="text-left space-y-2 mb-2">
                          {conv.dialogueLines.map((line, i) => (
                            <p key={i} className="font-body-en text-[15px] leading-relaxed text-slate-800">
                              <span className="font-bold text-slate-900 mr-2">{line.speaker}</span>
                              <span>{line.text}</span>
                            </p>
                          ))}
                        </div>

                        <AudioConversationPlayer
                          convId={conv.id}
                          convNum={conv.num}
                          audioPath={conv.audioPath}
                          defaultSpeed={activeLevelSection.defaultSpeed}
                          scriptLines={conv.scriptLines}
                          activeAudioId={activeAudioId}
                          onAudioPlay={(id) => {
                            setActiveAudioId(id);
                            handleTrackClick(`conv-${conv.id}`, 'conversation');
                          }}
                          onTrackDownload={() => handleTrackClick(`download-${conv.id}`, 'download')}
                        />

                        <div className="mt-4">
                          <h3 className="text-xs font-bold text-slate-500 mb-2.5 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-teal-700" />
                            المفردات وربط الأصوات
                          </h3>
                          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                            {conv.vocabItems.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span aria-hidden="true" className="text-slate-400 select-none">•</span>
                                <span>
                                  <SafeRichText text={item} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* End-of-Level Quiz CTA */}
            {(() => {
              const lvlQuizId = `camp-${activeLevelSection.code}`;
              const best = quizBestScores[lvlQuizId];
              return (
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
                        اختبار سريع تفاعلي (صح وغلط، اختيار من متعدد، وتوصيل) لمستوى{' '}
                        <span className="font-mono-num font-bold">{activeLevelSection.code}</span>.
                        {best && (
                          <>
                            {' '}
                            <span className="font-bold text-teal-800 font-mono-num">
                              أفضل نتيجة لك: {best.score} / {best.total}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenQuiz(lvlQuizId)}
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    ابدأ الاختبار السريع
                  </button>
                </section>
              );
            })()}

            {/* Bottom Prev / Next Level Navigation */}
            <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
              {currentLevelIndex > 0 ? (
                <a
                  href={routeToPath({ view: 'level', level: KITCHEN_LEVELS[currentLevelIndex - 1].code })}
                  onClick={(e) =>
                    handleLinkClick(e, { view: 'level', level: KITCHEN_LEVELS[currentLevelIndex - 1].code })
                  }
                  className="inline-flex items-center gap-2 h-10 px-4 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap"
                >
                  <ArrowRight className="w-4 h-4" />
                  المستوى السابق ({KITCHEN_LEVELS[currentLevelIndex - 1].code})
                </a>
              ) : (
                <a
                  href={routeToPath({ view: 'module-kitchen' })}
                  onClick={(e) => handleLinkClick(e, { view: 'module-kitchen' })}
                  className="inline-flex items-center gap-2 h-10 px-4 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap"
                >
                  <ArrowRight className="w-4 h-4" />
                  العودة إلى مستويات المطبخ
                </a>
              )}

              {currentLevelIndex >= 0 && currentLevelIndex < KITCHEN_LEVELS.length - 1 && (
                <a
                  href={routeToPath({ view: 'level', level: KITCHEN_LEVELS[currentLevelIndex + 1].code })}
                  onClick={(e) =>
                    handleLinkClick(e, { view: 'level', level: KITCHEN_LEVELS[currentLevelIndex + 1].code })
                  }
                  className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg whitespace-nowrap"
                >
                  المستوى التالي ({KITCHEN_LEVELS[currentLevelIndex + 1].code})
                  <ArrowLeft className="w-4 h-4" />
                </a>
              )}
            </div>
          </section>
        )}

        {/* ================= VIEW 6: QURAN TEACHERS TOOLKIT COURSE ================= */}
        {route.view === 'course-quran' && (
          <QuranTeachersCourseView
            activeModule={route.moduleId}
            autoPlayPodcastOnMount={autoPlayPodcastOnMount}
            onConsumeAutoPlayPodcast={() => setAutoPlayPodcastOnMount(false)}
            onNavigateHome={() => navigate({ view: 'home' })}
            onNavigateCourses={() => navigate({ view: 'courses' })}
            onSelectModule={(moduleId, opts) =>
              navigate({ view: 'course-quran', moduleId }, opts)
            }
            onUpdateSectionHash={updateSectionHash}
            onOpenQuiz={handleOpenQuiz}
            quizBestScores={quizBestScores}
            onTrackClick={(itemId) => handleTrackClick(itemId)}
            itemClicks={itemClicks}
          />
        )}

        {/* ================= VIEW 6B: POLITICAL & ECONOMIC TERMINOLOGY COURSE ================= */}
        {route.view === 'course-political-economy' && (
          <PoliticalEconomyCourseView
            activeTermSlug={route.termId}
            onNavigateHome={() => navigate({ view: 'home' })}
            onNavigateCourses={() => navigate({ view: 'courses' })}
            onSelectTermSlug={(termId) => {
              const isUnit =
                termId === 'unit1' ||
                termId === 'unit2' ||
                termId === 'unit3' ||
                termId === 'unit4' ||
                termId === 'unit5' ||
                termId === 'unit6' ||
                termId === 'practice-nile' ||
                termId === 'practice-riyadh';
              navigate(
                { view: 'course-political-economy', termId },
                termId && !isUnit ? { hash: `term-${termId}`, replace: true } : undefined
              );
            }}
            onOpenQuiz={handleOpenQuiz}
            quizBestScores={quizBestScores}
            onTrackClick={(itemId) => handleTrackClick(itemId)}
          />
        )}

        {/* ================= VIEW 7: ABOUT PAGE (/about) ================= */}
        {route.view === 'about' && (
          <AboutPage
            totalVisits={totalVisits}
            totalClicks={totalClicks}
            contributionsCount={contributions.length}
            onNavigate={(next) => navigate(next)}
          />
        )}

        {/* ================= VIEW 8: METHODOLOGY PAGE (/methodology) ================= */}
        {route.view === 'methodology' && (
          <MethodologyPage onNavigate={(next) => navigate(next)} />
        )}

        {/* ================= VIEW 9: REGISTER PAGE (/register) ================= */}
        {route.view === 'register' && (
          <RegisterPage
            currentUser={currentUser}
            onSignIn={async () => {
              await signInWithGoogle();
            }}
            onSignOut={signOutUser}
            onNavigate={(next) => navigate(next)}
            onRegistered={() => handleTrackClick('form-register-submit', 'checklist')}
          />
        )}

        {/* ================= VIEW 10: CONTACT PAGE (/contact) ================= */}
        {route.view === 'contact' && (
          <ContactPage
            currentUser={currentUser}
            onSignIn={async () => {
              await signInWithGoogle();
            }}
            onSignOut={signOutUser}
            onNavigate={(next) => navigate(next)}
            onSent={() => handleTrackClick('form-contact-submit', 'checklist')}
          />
        )}
      </main>

      {/* Collapsible Floating Side Menu */}
      <FloatingSideMenu
        currentRoute={route}
        onNavigate={(next) => navigate(next)}
      />

      {/* Centered Floating Quiz Modal */}
      <QuizModal
        quiz={activeQuizId ? MODULE_QUIZZES[activeQuizId] ?? null : null}
        onClose={() => setActiveQuizId(null)}
        onComplete={handleQuizComplete}
      />

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 lg:px-10 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <span>منصة الأستاذ لتطوير مهارات اللغة الإنجليزية</span>
            {totalVisits !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num text-slate-600">
                  الزيارات: {totalVisits}
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={routeToPath({ view: 'home' })}
              onClick={(e) => handleLinkClick(e, { view: 'home' })}
              className="hover:text-slate-900"
            >
              الرئيسية
            </a>
            <a
              href={routeToPath({ view: 'about' })}
              onClick={(e) => handleLinkClick(e, { view: 'about' })}
              className="hover:text-slate-900"
            >
              عن المنصة
            </a>
            <a
              href={routeToPath({ view: 'methodology' })}
              onClick={(e) => handleLinkClick(e, { view: 'methodology' })}
              className="hover:text-slate-900"
            >
              منهجنا
            </a>
            <a
              href={routeToPath({ view: 'courses' })}
              onClick={(e) => handleLinkClick(e, { view: 'courses' })}
              className="hover:text-slate-900"
            >
              الكورسات
            </a>
            <a
              href={routeToPath({ view: 'register' })}
              onClick={(e) => handleLinkClick(e, { view: 'register' })}
              className="hover:text-slate-900"
            >
              سجل معانا
            </a>
            <a
              href={routeToPath({ view: 'contact' })}
              onClick={(e) => handleLinkClick(e, { view: 'contact' })}
              className="hover:text-slate-900"
            >
              اتصل بنا
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
