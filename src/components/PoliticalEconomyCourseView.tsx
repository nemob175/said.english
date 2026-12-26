import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  Copy,
  Download,
  Globe,
  Headphones,
  Layers,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import {
  POL_ECON_AUDIO_PATH,
  POL_ECON_HERO_IMAGE,
  POL_ECON_PRESS_TEMPLATES,
  POL_ECON_TERMS,
  POL_ECON_TOTAL_DURATION,
  type PoliticalTerm,
  type PressTemplateItem,
} from '../data/politicalEconomyData';
import {
  POL_ECON_U2_AUDIO_PATH,
  POL_ECON_U2_PRESS_TEMPLATES,
  POL_ECON_U2_TERMS,
  POL_ECON_U2_TOTAL_DURATION,
} from '../data/politicalEconomyUnit2Data';
import {
  POL_ECON_U3_AUDIO_PATH,
  POL_ECON_U3_PRESS_TEMPLATES,
  POL_ECON_U3_TERMS,
  POL_ECON_U3_TOTAL_DURATION,
} from '../data/politicalEconomyUnit3Data';
import {
  POL_ECON_U4_AUDIO_PATH,
  POL_ECON_U4_PRESS_TEMPLATES,
  POL_ECON_U4_TERMS,
  POL_ECON_U4_TOTAL_DURATION,
} from '../data/politicalEconomyUnit4Data';
import {
  POL_ECON_U5_AUDIO_PATH,
  POL_ECON_U5_PRESS_TEMPLATES,
  POL_ECON_U5_TERMS,
  POL_ECON_U5_TOTAL_DURATION,
} from '../data/politicalEconomyUnit5Data';
import {
  POL_ECON_U6_AUDIO_PATH,
  POL_ECON_U6_PRESS_TEMPLATES,
  POL_ECON_U6_TERMS,
  POL_ECON_U6_TOTAL_DURATION,
} from '../data/politicalEconomyUnit6Data';
import { downloadAudioAtSpeed, triggerDirectMp3Download } from '../lib/audioSpeedExport';
import { computeWordRanges, findActiveLineIndex } from '../lib/scriptSync';
import { PanoramicTermViewer } from './PanoramicTermViewer';
import { PoliticalEconomyPracticeView } from './PoliticalEconomyPracticeView';
import { PoliticalEconomyWritingView } from './PoliticalEconomyWritingView';
import { PoliticalEconomyGrammarView } from './PoliticalEconomyGrammarView';
import { CourseAudioBundleButton } from './CourseAudioBundleButton';
import type { CourseAudioBundleItem } from '../lib/courseAudioBundle';
import { POL_ECON_PRACTICE_MODELS, type PracticeModelId } from '../data/politicalEconomyPracticeData';
import { POL_ECON_WRITING_LESSONS, POL_ECON_WRITING_ORDER } from '../data/politicalEconomyWritingData';
import { POL_ECON_GRAMMAR_LESSONS, POL_ECON_GRAMMAR_ORDER } from '../data/politicalEconomyGrammarData';

type PolEconUnitId = 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5' | 'unit6';

interface PolEconUnitConfig {
  id: PolEconUnitId;
  badgeAr: string;
  rangeAr: string;
  titleAr: string;
  subtitleAr: string;
  overviewDescAr: string;
  audioLabelAr: string;
  exportName: string;
  quizId: string;
  quizDescAr: string;
  audioPath: string;
  totalDuration: number;
  supportsPanorama: boolean;
  terms: PoliticalTerm[];
  pressTemplates: PressTemplateItem[];
}

const POL_ECON_UNITS: Record<PolEconUnitId, PolEconUnitConfig> = {
  unit1: {
    id: 'unit1',
    badgeAr: 'الوحدة الأولى',
    rangeAr: 'المصطلحات 1 – 5',
    titleAr: 'إنهاء النزاع وبناء الثقة',
    subtitleAr: '5 مصطلحات تأسيسية',
    overviewDescAr:
      'وقف إطلاق النار، قمة للسلام، وساطة، إجراءات لبناء الثقة، وآلية للتحقق — مع صوت مجمّع وفهرس وتدريب كامل داخل الوحدة.',
    audioLabelAr: 'المقطع الرئيسي المجمّع — الوحدة الأولى (المصطلحات 1 – 5)',
    exportName: 'political-economy-unit1',
    quizId: 'political-economy-unit1',
    quizDescAr: 'اختبار سريع بـ 5 نماذج متجددة حول مصطلحات الوحدة الأولى والمشتقات وحروف الجر المهنية.',
    audioPath: POL_ECON_AUDIO_PATH,
    totalDuration: POL_ECON_TOTAL_DURATION,
    supportsPanorama: true,
    terms: POL_ECON_TERMS,
    pressTemplates: POL_ECON_PRESS_TEMPLATES,
  },
  unit2: {
    id: 'unit2',
    badgeAr: 'الوحدة الثانية',
    rangeAr: 'المصطلحات 6 – 11',
    titleAr: 'خفض التصعيد وإعادة الإعمار والتمويل',
    subtitleAr: '6 مصطلحات من الورقة المرجعية',
    overviewDescAr:
      'خفض التصعيد، نزع السلاح، ممر إنساني، إعادة الإعمار، مؤتمر للمانحين، وتمويل ميسّر — مقطع صوتي واحد مجمّع يبدأ بنص الورقة ثم الشرح والترجمات.',
    audioLabelAr: 'المقطع الرئيسي المجمّع — الوحدة الثانية (المصطلحات 6 – 11)',
    exportName: 'political-economy-unit2',
    quizId: 'political-economy-unit2',
    quizDescAr:
      'اختبار سريع بـ 5 نماذج متجددة حول مصطلحات الوحدة الثانية (من 6 إلى 11) من نص الورقة المرجعية.',
    audioPath: POL_ECON_U2_AUDIO_PATH,
    totalDuration: POL_ECON_U2_TOTAL_DURATION,
    supportsPanorama: false,
    terms: POL_ECON_U2_TERMS,
    pressTemplates: POL_ECON_U2_PRESS_TEMPLATES,
  },
  unit3: {
    id: 'unit3',
    badgeAr: 'الوحدة الثالثة',
    rangeAr: 'المصطلحات 12 – 17',
    titleAr: 'الحوكمة والتطبيع والعقوبات والحماية الاجتماعية',
    subtitleAr: '6 مصطلحات من الورقة المرجعية',
    overviewDescAr:
      'الحوكمة، حل الدولتين، إدارة انتقالية، تطبيع، تخفيف العقوبات، وشبكات الحماية الاجتماعية — مقطع صوتي واحد مجمّع يبدأ بنص الورقة ثم الشرح والترجمات.',
    audioLabelAr: 'المقطع الرئيسي المجمّع — الوحدة الثالثة (المصطلحات 12 – 17)',
    exportName: 'political-economy-unit3',
    quizId: 'political-economy-unit3',
    quizDescAr:
      'اختبار سريع بـ 5 نماذج متجددة حول مصطلحات الوحدة الثالثة (من 12 إلى 17) من نص الورقة المرجعية.',
    audioPath: POL_ECON_U3_AUDIO_PATH,
    totalDuration: POL_ECON_U3_TOTAL_DURATION,
    supportsPanorama: false,
    terms: POL_ECON_U3_TERMS,
    pressTemplates: POL_ECON_U3_PRESS_TEMPLATES,
  },
  unit4: {
    id: 'unit4',
    badgeAr: 'الوحدة الرابعة',
    rangeAr: 'المصطلحات 18 – 23',
    titleAr: 'استدامة الدين والاستثمار وسيادة القانون والتضخم',
    subtitleAr: '6 مصطلحات من الصفحة الثانية',
    overviewDescAr:
      'استدامة الدين، الاستثمار الأجنبي المباشر، سيادة القانون، دعم ميزان المدفوعات، الاستقرار الكلي للاقتصاد، والتضخم — مقطع صوتي واحد مجمّع يبدأ بنص الصفحة ثم الشرح والترجمات.',
    audioLabelAr: 'المقطع الرئيسي المجمّع — الوحدة الرابعة (المصطلحات 18 – 23)',
    exportName: 'political-economy-unit4',
    quizId: 'political-economy-unit4',
    quizDescAr:
      'اختبار سريع بـ 5 نماذج متجددة حول مصطلحات الوحدة الرابعة (من 18 إلى 23) من نص الصفحة الثانية.',
    audioPath: POL_ECON_U4_AUDIO_PATH,
    totalDuration: POL_ECON_U4_TOTAL_DURATION,
    supportsPanorama: false,
    terms: POL_ECON_U4_TERMS,
    pressTemplates: POL_ECON_U4_PRESS_TEMPLATES,
  },
  unit5: {
    id: 'unit5',
    badgeAr: 'الوحدة الخامسة',
    rangeAr: 'المصطلحات 24 – 29',
    titleAr: 'العجز المالي والتحويلات والمشتريات والشفافية',
    subtitleAr: '6 مصطلحات من الصفحة الثانية',
    overviewDescAr:
      'العجز المالي، تحويلات العاملين بالخارج، شروط المساعدات، الشراكة بين القطاعين العام والخاص، المشتريات والتوريد، والشفافية — مقطع صوتي واحد مجمّع يبدأ بنص الصفحة ثم الشرح والترجمات.',
    audioLabelAr: 'المقطع الرئيسي المجمّع — الوحدة الخامسة (المصطلحات 24 – 29)',
    exportName: 'political-economy-unit5',
    quizId: 'political-economy-unit5',
    quizDescAr:
      'اختبار سريع بـ 5 نماذج متجددة حول مصطلحات الوحدة الخامسة (من 24 إلى 29) من نص الصفحة الثانية.',
    audioPath: POL_ECON_U5_AUDIO_PATH,
    totalDuration: POL_ECON_U5_TOTAL_DURATION,
    supportsPanorama: false,
    terms: POL_ECON_U5_TERMS,
    pressTemplates: POL_ECON_U5_PRESS_TEMPLATES,
  },
  unit6: {
    id: 'unit6',
    badgeAr: 'الوحدة السادسة',
    rangeAr: 'المصطلحات 30 – 35',
    titleAr: 'مكافحة الفساد والحدود والحكومة التكنوقراطية والتعافي المبكر',
    subtitleAr: '6 مصطلحات من الصفحة الثانية',
    overviewDescAr:
      'ضمانات مكافحة الفساد، الحدود والترتيبات الأمنية، بعثة مراقبة وقف إطلاق النار، حكومة تكنوقراطية، تأهيل البنية التحتية، والتعافي المبكر — مقطع صوتي واحد مجمّع يبدأ بنص الصفحة ثم الشرح والترجمات.',
    audioLabelAr: 'المقطع الرئيسي المجمّع — الوحدة السادسة (المصطلحات 30 – 35)',
    exportName: 'political-economy-unit6',
    quizId: 'political-economy-unit6',
    quizDescAr:
      'اختبار سريع بـ 5 نماذج متجددة حول مصطلحات الوحدة السادسة (من 30 إلى 35) ختام الصفحة الثانية.',
    audioPath: POL_ECON_U6_AUDIO_PATH,
    totalDuration: POL_ECON_U6_TOTAL_DURATION,
    supportsPanorama: false,
    terms: POL_ECON_U6_TERMS,
    pressTemplates: POL_ECON_U6_PRESS_TEMPLATES,
  },
};

const POL_ECON_UNIT_ORDER = Object.keys(POL_ECON_UNITS) as PolEconUnitId[];
const POL_ECON_PRACTICE_ORDER = Object.keys(POL_ECON_PRACTICE_MODELS) as PracticeModelId[];

const POL_ECON_UNIT_TERM_IDS = new Map<PolEconUnitId, Set<string>>(
  POL_ECON_UNIT_ORDER.map((uid) => [uid, new Set(POL_ECON_UNITS[uid].terms.map((t) => t.id))])
);

const POL_ECON_ALL_TERM_IDS = new Set<string>(
  POL_ECON_UNIT_ORDER.flatMap((uid) => POL_ECON_UNITS[uid].terms.map((t) => t.id))
);

const POL_ECON_BUNDLE_ITEMS: CourseAudioBundleItem[] = [
  ...POL_ECON_UNIT_ORDER.map((uid, idx) => {
    const unit = POL_ECON_UNITS[uid];
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `pol-econ-${unit.id}`,
      label: `${unit.badgeAr}: ${unit.titleAr}`,
      groupLabel: 'الوحدات الأساسية',
      fileName: `${num}-${unit.id}-${unit.badgeAr}.mp3`,
      audioPath: unit.audioPath,
      durationSec: unit.totalDuration,
    };
  }),
  ...POL_ECON_PRACTICE_ORDER.map((pid, idx) => {
    const pm = POL_ECON_PRACTICE_MODELS[pid];
    const num = String(POL_ECON_UNIT_ORDER.length + idx + 1).padStart(2, '0');
    return {
      id: `pol-econ-${pm.id}`,
      label: `${pm.badgeAr}: ${pm.titleAr}`,
      groupLabel: 'نماذج التطبيق العملي',
      fileName: `${num}-${pm.id}-${pm.badgeAr}.mp3`,
      audioPath: pm.audioPath,
      durationSec: pm.totalDurationSec,
    };
  }),
  ...POL_ECON_WRITING_ORDER.map((wid, idx) => {
    const wl = POL_ECON_WRITING_LESSONS[wid];
    const num = String(POL_ECON_UNIT_ORDER.length + POL_ECON_PRACTICE_ORDER.length + idx + 1).padStart(2, '0');
    return {
      id: `pol-econ-${wl.id}`,
      label: `${wl.badgeAr}: ${wl.titleAr}`,
      groupLabel: 'دروس الكتابة الأكاديمية',
      fileName: `${num}-${wl.id}-${wl.badgeAr}.mp3`,
      audioPath: wl.audioPath,
      durationSec: wl.totalDurationSec,
    };
  }),
  ...POL_ECON_GRAMMAR_ORDER.map((gid, idx) => {
    const gl = POL_ECON_GRAMMAR_LESSONS[gid];
    const num = String(
      POL_ECON_UNIT_ORDER.length + POL_ECON_PRACTICE_ORDER.length + POL_ECON_WRITING_ORDER.length + idx + 1
    ).padStart(2, '0');
    return {
      id: `pol-econ-${gl.id}`,
      label: `${gl.badgeAr}: ${gl.titleAr}`,
      groupLabel: 'دروس القواعد وبناء الجملة',
      fileName: `${num}-${gl.id}-${gl.badgeAr}.mp3`,
      audioPath: gl.audioPath,
      durationSec: gl.totalDurationSec,
    };
  }),
];

interface PoliticalEconomyCourseViewProps {
  activeTermSlug: string | null;
  onNavigateHome: () => void;
  onNavigateCourses: () => void;
  onSelectTermSlug: (termId: string | null) => void;
  onOpenQuiz: (quizKey: string) => void;
  quizBestScores?: Record<string, { score: number; total: number }>;
  onTrackClick?: (itemId: string) => void;
}

const SPEED_OPTIONS = [0.65, 0.75, 0.85, 0.95, 1, 1.15];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function resolveUnitFromSlug(slug: string | null): PolEconUnitId | null {
  if (!slug) return null;
  if (slug in POL_ECON_UNITS) return slug as PolEconUnitId;
  for (const uid of POL_ECON_UNIT_ORDER) {
    if (POL_ECON_UNIT_TERM_IDS.get(uid)?.has(slug)) return uid;
  }
  return null;
}

function isTermSlug(slug: string | null): boolean {
  if (!slug) return false;
  return POL_ECON_ALL_TERM_IDS.has(slug);
}

export const PoliticalEconomyCourseView: React.FC<PoliticalEconomyCourseViewProps> = ({
  activeTermSlug,
  onNavigateHome,
  onNavigateCourses,
  onSelectTermSlug,
  onOpenQuiz,
  quizBestScores,
  onTrackClick,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scriptBoxRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const stopAtRef = useRef<number | null>(null);

  const selectedUnitId = resolveUnitFromSlug(activeTermSlug);
  const activeUnit: PolEconUnitConfig | null = selectedUnitId ? POL_ECON_UNITS[selectedUnitId] : null;
  const unitTerms = activeUnit ? activeUnit.terms : [];
  const quizBestScore = activeUnit ? quizBestScores?.[activeUnit.quizId] : undefined;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(activeUnit?.totalDuration || 0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportError, setExportError] = useState<string | null>(null);
  const [playingSliceTermId, setPlayingSliceTermId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  // Fullscreen 3D Panoramic Viewer state (enabled for Unit 1 only; deferred for Unit 2)
  const [panoramaState, setPanoramaState] = useState<{
    open: boolean;
    termId: string | null;
    singleMode: boolean;
  }>({ open: false, termId: null, singleMode: false });

  // Reset player state when entering/leaving/switching units
  useEffect(() => {
    lineRefs.current = [];
    setDuration(activeUnit?.totalDuration || 0);
    setCurrentTime(0);
    setIsPlaying(false);
    setPlayingSliceTermId(null);
    setMenuOpen(false);
    setExportError(null);
    stopAtRef.current = null;
    setPanoramaState({ open: false, termId: null, singleMode: false });
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [activeUnit?.id, activeUnit?.audioPath, activeUnit?.totalDuration]);

  // Scroll softly to anchor term if URL opened directly on /courses/political-economy/:termId
  useEffect(() => {
    if (!isTermSlug(activeTermSlug)) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`term-${activeTermSlug}`);
      if (!el) return;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
      window.scrollTo({ top, behavior: 'smooth' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activeTermSlug, selectedUnitId]);

  const allLines = useMemo(() => {
    return unitTerms.flatMap((t) =>
      t.lines.map((l) => ({
        ...l,
        termTitle: t.term,
      }))
    );
  }, [unitTerms]);

  const activeLineIdx = useMemo(() => {
    if (!isPlaying || allLines.length === 0) return -1;
    return findActiveLineIndex(allLines, currentTime, 0.08);
  }, [allLines, currentTime, isPlaying]);

  const activeTermForTime = useMemo(() => {
    if (unitTerms.length === 0) return null;
    return (
      unitTerms.find((t) => currentTime >= t.startSec - 0.2 && currentTime <= t.endSec + 0.5) ||
      unitTerms[0]
    );
  }, [currentTime, unitTerms]);

  const centerLineInBox = useCallback((idx: number) => {
    const box = scriptBoxRef.current;
    const lineEl = lineRefs.current[idx];
    if (!box || !lineEl || box.clientHeight < 10) return;
    const boxRect = box.getBoundingClientRect();
    const lineRect = lineEl.getBoundingClientRect();
    const delta = lineRect.top - boxRect.top - (boxRect.height - lineRect.height) / 2;
    box.scrollTo({
      top: Math.max(0, box.scrollTop + delta),
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    if (!isPlaying || activeLineIdx < 0) return;
    centerLineInBox(activeLineIdx);
    const timer = window.setTimeout(() => centerLineInBox(activeLineIdx), 330);
    return () => window.clearTimeout(timer);
  }, [activeLineIdx, centerLineInBox, isPlaying]);

  // Smooth 60fps audio clock for tight script illumination sync
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    const syncClock = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        const t = audio.currentTime || 0;
        setCurrentTime(t);
        if (stopAtRef.current !== null && t >= stopAtRef.current) {
          audio.pause();
          stopAtRef.current = null;
          setIsPlaying(false);
          setPlayingSliceTermId(null);
          return;
        }
      }
      rafId = requestAnimationFrame(syncClock);
    };
    rafId = requestAnimationFrame(syncClock);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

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

  const handleOpenUnit = (unitId: PolEconUnitId) => {
    onSelectTermSlug(unitId);
    onTrackClick?.(`pol-econ-open-${unitId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToUnits = () => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setPlayingSliceTermId(null);
    stopAtRef.current = null;
    onSelectTermSlug(null);
  };

  const handleToggleMainPlay = () => {
    const audio = audioRef.current;
    if (!audio || !activeUnit) return;
    stopAtRef.current = null;
    setPlayingSliceTermId(null);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.defaultPlaybackRate = playbackRate;
      audio.playbackRate = playbackRate;
      audio.play().catch(() => {});
      onTrackClick?.(`pol-econ-play-${activeUnit.id}-full`);
    }
  };

  const handlePlayTermSlice = (term: PoliticalTerm) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && playingSliceTermId === term.id) {
      audio.pause();
      setIsPlaying(false);
      setPlayingSliceTermId(null);
      stopAtRef.current = null;
      return;
    }
    stopAtRef.current = term.endSec;
    setPlayingSliceTermId(term.id);
    audio.currentTime = Math.max(0, term.startSec);
    setCurrentTime(term.startSec);
    audio.defaultPlaybackRate = playbackRate;
    audio.playbackRate = playbackRate;
    audio.play().catch(() => {});
    onTrackClick?.(`pol-econ-play-term-${term.id}`);
  };

  const handleSeekBy = (deltaSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    stopAtRef.current = null;
    setPlayingSliceTermId(null);
    const maxTime = duration || audio.duration || 0;
    const next = Math.max(0, Math.min(maxTime || Infinity, audio.currentTime + deltaSec));
    audio.currentTime = next;
    setCurrentTime(next);
  };

  const handleJumpTerm = (direction: -1 | 1) => {
    if (!activeTermForTime) return;
    const idx = unitTerms.findIndex((t) => t.id === activeTermForTime.id);
    const targetIdx = Math.max(0, Math.min(unitTerms.length - 1, idx + direction));
    const target = unitTerms[targetIdx];
    const audio = audioRef.current;
    if (!audio || !target) return;
    stopAtRef.current = null;
    setPlayingSliceTermId(null);
    audio.currentTime = target.startSec;
    setCurrentTime(target.startSec);
    audio.playbackRate = playbackRate;
    audio.play().catch(() => {});
  };

  const handleOpenPanorama = (termId: string | null, singleMode: boolean) => {
    if (!activeUnit || !activeUnit.supportsPanorama) return;
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setPlayingSliceTermId(null);
    stopAtRef.current = null;
    setPanoramaState({ open: true, termId, singleMode });
    onTrackClick?.(
      singleMode && termId
        ? `pol-econ-panorama-${termId}`
        : `pol-econ-panorama-${activeUnit.id}-all`
    );
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleDownloadMp3 = async () => {
    if (isExporting || !activeUnit) return;
    setExportError(null);
    setExportProgress(0);
    setIsExporting(true);
    const controller = new AbortController();
    exportAbortRef.current = controller;
    try {
      await downloadAudioAtSpeed(
        activeUnit.audioPath,
        playbackRate,
        activeUnit.exportName,
        (pct) => setExportProgress(pct),
        controller.signal
      );
      onTrackClick?.(`download-${activeUnit.exportName}`);
      setMenuOpen(false);
    } catch (err) {
      if ((err as DOMException)?.name !== 'AbortError') {
        setExportError('تعذر تجهيز ملف MP3 بالسرعة المختارة. يمكنك استخدام التنزيل الفوري (100%).');
      }
    } finally {
      exportAbortRef.current = null;
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const handleDirectDownload = () => {
    if (!activeUnit) return;
    triggerDirectMp3Download(activeUnit.audioPath, `${activeUnit.exportName}-100pct.mp3`);
    onTrackClick?.(`download-${activeUnit.exportName}-100`);
    setMenuOpen(false);
  };

  const handleCancelExport = () => {
    exportAbortRef.current?.abort();
  };

  // ================= OVERVIEW PAGE: UNITS ONLY =================
  // Practical Application Models view (Nile water & Riyadh airport + 9 Q&A)
  if (activeTermSlug === 'practice-nile' || activeTermSlug === 'practice-riyadh') {
    return (
      <PoliticalEconomyPracticeView
        modelId={activeTermSlug}
        onNavigateHome={onNavigateHome}
        onNavigateCourses={onNavigateCourses}
        onNavigatePolEcon={() => onSelectTermSlug(null)}
        onSelectSlug={(slug) => onSelectTermSlug(slug)}
        onTrackClick={onTrackClick}
      />
    );
  }

  if (activeTermSlug === 'writing-paragraph' || activeTermSlug === 'writing-errors') {
    return (
      <PoliticalEconomyWritingView
        lessonId={activeTermSlug}
        onNavigateHome={onNavigateHome}
        onNavigateCourses={onNavigateCourses}
        onNavigatePolEcon={() => onSelectTermSlug(null)}
        onSelectSlug={(slug) => onSelectTermSlug(slug)}
        onTrackClick={onTrackClick}
      />
    );
  }

  if (activeTermSlug === 'grammar-sentence-structure' || activeTermSlug === 'grammar-sva') {
    return (
      <PoliticalEconomyGrammarView
        lessonId={activeTermSlug}
        onNavigateHome={onNavigateHome}
        onNavigateCourses={onNavigateCourses}
        onNavigatePolEcon={() => onSelectTermSlug(null)}
        onSelectSlug={(slug) => onSelectTermSlug(slug)}
        onTrackClick={onTrackClick}
      />
    );
  }

  if (!activeUnit) {
    return (
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-teal-800 cursor-pointer transition-colors"
          >
            الرئيسية
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={onNavigateCourses}
            className="hover:text-teal-800 cursor-pointer transition-colors"
          >
            الكورسات
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-slate-800">المصطلحات السياسية والاقتصادية</span>
        </nav>

        {/* Course Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-2xl overflow-hidden mb-10">
          <div className="lg:col-span-5 min-h-[220px] bg-slate-900 relative">
            <img
              src={POL_ECON_HERO_IMAGE}
              alt="قاعة مؤتمرات دولية لدورة المصطلحات السياسية والاقتصادية"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
            />
            <div className="absolute bottom-4 right-4 left-4 text-white">
              <p className="font-display-en text-lg font-bold" dir="ltr">
                Political &amp; Economic Terminology
              </p>
              <p className="text-xs text-slate-200">
                {POL_ECON_UNIT_ORDER.length} وحدات متاحة · المصطلحات 1 –{' '}
                {POL_ECON_UNIT_ORDER.reduce((acc, uid) => acc + POL_ECON_UNITS[uid].terms.length, 0)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="text-xs text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                <span className="font-bold text-teal-800">كورس متخصص · صوت محفوظ أوفلاين</span>
                <span aria-hidden="true">·</span>
                <span>A2 – B2 المهنية</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug mb-3 [text-wrap:balance]">
                دورة المصطلحات السياسية والاقتصادية
              </h1>
              <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
                اختر الوحدة لفتح الفهرس الكامل، المقطع الصوتي المجمّع، نص الورقة الأساسي والشرح
                والترجمات، وجداول المشتقات والاختبار الخاص بكل وحدة.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <Headphones className="w-4 h-4 text-teal-700" />
                  مقطع صوتي مجمّع لكل وحدة
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <BookOpen className="w-4 h-4 text-teal-700" />
                  فهرس وتفاصيل داخل كل وحدة
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <CourseAudioBundleButton
                  folderName="دورة المصطلحات السياسية والاقتصادية"
                  items={POL_ECON_BUNDLE_ITEMS}
                  onTrackClick={onTrackClick}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Units Grid ONLY */}
        <section aria-label="وحدات الكورس">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">وحدات الكورس</h2>
            <p className="text-sm text-slate-500 mt-1">
              فهرس المصطلحات وتفاصيلها والشرح الصوتي متوفرة داخل كل وحدة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POL_ECON_UNIT_ORDER.map((uid) => {
              const unit = POL_ECON_UNITS[uid];
              const score = quizBestScores?.[unit.quizId];
              return (
                <button
                  key={uid}
                  type="button"
                  onClick={() => handleOpenUnit(uid)}
                  className="group text-right bg-white border border-slate-200 hover:border-teal-500 rounded-2xl p-6 lg:p-7 flex flex-col justify-between transition-all hover:shadow-sm cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-extrabold text-teal-800">{unit.badgeAr}</span>
                      <span className="text-xs font-mono-num font-bold text-slate-500">
                        {unit.rangeAr}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-teal-900 transition-colors leading-snug mb-2">
                      {unit.titleAr}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {unit.overviewDescAr}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3 text-slate-500 font-semibold">
                      <span className="font-mono-num">{unit.terms.length} مصطلحات</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatTime(unit.totalDuration)} د</span>
                      {score && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-teal-800 font-mono-num">
                            الاختبار: {score.score}/{score.total}
                          </span>
                        </>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-teal-800 group-hover:text-teal-950">
                      دخول الوحدة
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Practical Application Models (2 News Articles + Dual Reading + Traps + 9 Q&A) */}
        <section aria-label="نماذج التطبيق العملي" className="mt-12">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">نماذج التطبيق العملي</h2>
            <p className="text-sm text-slate-500 mt-1">
              مقالان صحفيان بقراءة ثنائية متأنية بالتبادل، وشرح فخاخ الترجمة الحرفية، وحل نموذجي للأسئلة.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POL_ECON_PRACTICE_ORDER.map((pid) => {
              const pm = POL_ECON_PRACTICE_MODELS[pid];
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onSelectTermSlug(pid)}
                  className="group text-right bg-white border border-slate-200 hover:border-teal-500 rounded-2xl p-6 lg:p-7 flex flex-col justify-between transition-all hover:shadow-sm cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-extrabold text-teal-800">{pm.badgeAr}</span>
                      <span className="text-xs font-mono-num font-bold text-slate-500">
                        {formatTime(pm.totalDurationSec)} د
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-teal-900 transition-colors leading-snug mb-1.5">
                      {pm.titleAr}
                    </h3>
                    <p dir="ltr" className="text-xs font-display-en text-slate-500 text-left mb-3">
                      {pm.titleEn}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{pm.summaryAr}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3 text-slate-500 font-semibold">
                      <span>{pm.traps.length} فخاخ ترجمة</span>
                      {pm.questions && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{pm.questions.length} أسئلة محلولة</span>
                        </>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-teal-800 group-hover:text-teal-950">
                      فتح النموذج
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Academic Writing Lessons (Paragraph Structure & Common Sentence Errors) */}
        <section aria-label="دروس الكتابة الأكاديمية" className="mt-12">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">دروس الكتابة الأكاديمية</h2>
            <p className="text-sm text-slate-500 mt-1">
              قراءة النص والأمثلة مع الترجمة وشرح تطبيق كل قاعدة بهدوء وبأسلوب تفاعلي مباشر.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POL_ECON_WRITING_ORDER.map((wid) => {
              const wl = POL_ECON_WRITING_LESSONS[wid];
              return (
                <button
                  key={wid}
                  type="button"
                  onClick={() => onSelectTermSlug(wid)}
                  className="group text-right bg-white border border-slate-200 hover:border-teal-500 rounded-2xl p-6 lg:p-7 flex flex-col justify-between transition-all hover:shadow-sm cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-extrabold text-teal-800">{wl.badgeAr}</span>
                      <span className="text-xs font-mono-num font-bold text-slate-500">
                        {formatTime(wl.totalDurationSec)} د
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-teal-900 transition-colors leading-snug mb-1.5">
                      {wl.titleAr}
                    </h3>
                    <p dir="ltr" className="text-xs font-display-en text-slate-500 text-left mb-3">
                      {wl.titleEn}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{wl.summaryAr}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3 text-slate-500 font-semibold">
                      <span>{wl.contentSections.length} أقسام شرح وتطبيق</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-teal-800 group-hover:text-teal-950">
                      فتح الدرس
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Final Two Grammar Lessons (Sentence Structure & Subject-Verb Agreement) */}
        <section aria-label="دروس القواعد وبناء الجملة" className="mt-12">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">دروس القواعد وبناء الجملة (ختام الكورس)</h2>
            <p className="text-sm text-slate-500 mt-1">
              آخر درسين مع ترجمة النصوص والأمثلة والروابط وإبراز الاستعمالات الخاصة المهمة لكل رابط.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POL_ECON_GRAMMAR_ORDER.map((gid) => {
              const gl = POL_ECON_GRAMMAR_LESSONS[gid];
              return (
                <button
                  key={gid}
                  type="button"
                  onClick={() => onSelectTermSlug(gid)}
                  className="group text-right bg-white border border-slate-200 hover:border-teal-500 rounded-2xl p-6 lg:p-7 flex flex-col justify-between transition-all hover:shadow-sm cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-extrabold text-teal-800">{gl.badgeAr}</span>
                      <span className="text-xs font-mono-num font-bold text-slate-500">
                        {formatTime(gl.totalDurationSec)} د
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-teal-900 transition-colors leading-snug mb-1.5">
                      {gl.titleAr}
                    </h3>
                    <p dir="ltr" className="text-xs font-display-en text-slate-500 text-left mb-3">
                      {gl.titleEn}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{gl.summaryAr}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3 text-slate-500 font-semibold">
                      <span>{gl.contentSections.length} أقسام شرح وترجمة وتطبيق</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-teal-800 group-hover:text-teal-950">
                      فتح الدرس
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <div className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>تم إكمال جميع مصطلحات الصفحتين المرجعيتين (1 – 35) عبر 6 وحدات صوتية متكاملة.</p>
          <button
            type="button"
            onClick={onNavigateCourses}
            className="inline-flex items-center gap-1 font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            العودة لصفحة الكورسات
          </button>
        </div>
      </div>
    );
  }

  // ================= UNIT DETAIL VIEW (Index + Combined Audio + Terms + Quiz) =================
  const speedPct = Math.round(playbackRate * 100);
  const effectiveDuration = duration || activeUnit.totalDuration || 1;
  const progressPct = Math.min(100, (currentTime / effectiveDuration) * 100);

  const UNIT_ORDER = POL_ECON_UNIT_ORDER;
  const currentUnitIdx = UNIT_ORDER.indexOf(activeUnit.id);
  const prevUnit = currentUnitIdx > 0 ? POL_ECON_UNITS[UNIT_ORDER[currentUnitIdx - 1]] : null;
  const nextUnit =
    currentUnitIdx >= 0 && currentUnitIdx < UNIT_ORDER.length - 1
      ? POL_ECON_UNITS[UNIT_ORDER[currentUnitIdx + 1]]
      : null;

  const renderUnitPager = (className: string) => (
    <nav
      aria-label="التنقل بين الوحدات"
      className={`flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3.5 sm:px-5 ${className}`}
    >
      {prevUnit ? (
        <button
          type="button"
          onClick={() => handleOpenUnit(prevUnit.id)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-800 cursor-pointer transition-colors"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>
            السابقة: <span className="text-slate-900">{prevUnit.badgeAr}</span>
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleBackToUnits}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 hover:text-teal-800 cursor-pointer transition-colors"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>قائمة الوحدات</span>
        </button>
      )}

      <span className="text-xs font-mono-num font-bold text-slate-500 hidden sm:inline">
        الوحدة {currentUnitIdx + 1} من {UNIT_ORDER.length}
      </span>

      {nextUnit ? (
        <button
          type="button"
          onClick={() => handleOpenUnit(nextUnit.id)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-teal-800 hover:text-teal-950 cursor-pointer transition-colors"
        >
          <span>التالية: {nextUnit.badgeAr}</span>
          <ArrowLeft className="w-4 h-4 shrink-0" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onSelectTermSlug('practice-nile')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-teal-800 hover:text-teal-950 cursor-pointer transition-colors"
        >
          <span>التالي: النموذج التطبيقي الأول</span>
          <ArrowLeft className="w-4 h-4 shrink-0" />
        </button>
      )}
    </nav>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
      {/* Hidden unified pre-generated MP3 element */}
      <audio
        ref={audioRef}
        src={activeUnit.audioPath}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || activeUnit.totalDuration || 0);
          e.currentTarget.defaultPlaybackRate = playbackRate;
          e.currentTarget.playbackRate = playbackRate;
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onSeeked={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime || 0;
          setCurrentTime(t);
          if (stopAtRef.current !== null && t >= stopAtRef.current) {
            e.currentTarget.pause();
            stopAtRef.current = null;
            setIsPlaying(false);
            setPlayingSliceTermId(null);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setPlayingSliceTermId(null);
          stopAtRef.current = null;
        }}
      />

      {/* Breadcrumb */}
      <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-5">
        <button
          type="button"
          onClick={onNavigateHome}
          className="hover:text-teal-800 cursor-pointer transition-colors"
        >
          الرئيسية
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={onNavigateCourses}
          className="hover:text-teal-800 cursor-pointer transition-colors"
        >
          الكورسات
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={handleBackToUnits}
          className="hover:text-teal-800 cursor-pointer transition-colors"
        >
          المصطلحات السياسية والاقتصادية
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-800">
          {activeUnit.badgeAr} ({activeUnit.rangeAr})
        </span>
      </nav>

      {/* Top Unit Navigation */}
      {renderUnitPager('mb-6')}

      {/* Unit Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
            <span className="font-extrabold text-teal-800">{activeUnit.badgeAr}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num font-bold">{activeUnit.rangeAr}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{formatTime(effectiveDuration)} دقيقة</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug mb-2">
            {activeUnit.titleAr}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            {activeUnit.id !== 'unit1'
              ? `مقطع صوتي واحد مجمّع يبدأ بنص الورقة المرجعية لكل مصطلح (${activeUnit.rangeAr}) ثم الشرح، الترجمات، المشتقات، والترديد.`
              : 'مقطع صوتي واحد مجمّع مع القراءة المتأنية، الحوار التوضيحي، المشتقات، والتدريب على النطق.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleBackToUnits}
          className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-800 shrink-0 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          قائمة الوحدات
        </button>
      </div>

      {/* Unified Master Audio Player (+ Panoramic button for Unit 1 only) */}
      <section className="bg-white border border-teal-200 rounded-2xl p-4 sm:p-5 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 min-w-0 flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={handleToggleMainPlay}
              aria-label={isPlaying && !playingSliceTermId ? 'إيقاف مؤقت' : 'تشغيل المقطع المجمّع'}
              className="w-10 h-10 rounded-full bg-teal-700 hover:bg-teal-800 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {isPlaying && !playingSliceTermId ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 mr-[-2px]" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Volume2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {playingSliceTermId && activeTermForTime
                      ? `مقطع المصطلح: ${activeTermForTime.term}`
                      : activeUnit.audioLabelAr}
                  </p>
                </div>
                {speedPct !== 100 && (
                  <span className="text-[11px] font-mono-num font-bold text-teal-800 shrink-0">
                    {speedPct}%
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2" dir="ltr">
                <span className="text-[11px] font-mono-num text-slate-500 w-9 text-right shrink-0">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={effectiveDuration}
                  step={0.1}
                  value={Math.min(currentTime, effectiveDuration)}
                  aria-label="تقدم المقطع الصوتي الرئيسي"
                  onChange={(e) => {
                    const t = Number(e.target.value);
                    stopAtRef.current = null;
                    setPlayingSliceTermId(null);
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
                <span className="text-[11px] font-mono-num text-slate-500 w-9 shrink-0">
                  {formatTime(effectiveDuration)}
                </span>
              </div>
            </div>

            {/* Player options popover */}
            <div ref={menuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="خيارات المشغل"
                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  menuOpen
                    ? 'bg-teal-50 border-teal-300 text-teal-800'
                    : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {menuOpen && (
                <div className="absolute left-0 top-full mt-2 z-30 w-64 max-w-[calc(100vw-2.5rem)] bg-white border border-slate-200 rounded-xl shadow-xl p-3 space-y-3 text-xs">
                  <div>
                    <p className="text-[11px] font-bold text-slate-500 mb-1.5">التنقل والتحكم</p>
                    <div className="grid grid-cols-4 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleJumpTerm(-1)}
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
                        onClick={() => handleJumpTerm(1)}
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
                        const selected = Math.abs(playbackRate - rate) < 0.005;
                        return (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => {
                              setPlaybackRate(rate);
                              if (audioRef.current) {
                                audioRef.current.defaultPlaybackRate = rate;
                                audioRef.current.playbackRate = rate;
                              }
                            }}
                            className={`py-1.5 text-xs font-mono-num rounded-lg border transition-colors cursor-pointer ${
                              selected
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

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleDirectDownload}
                      className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      تنزيل فوري بالسرعة الأصلية (100%)
                    </button>

                    {Math.abs(playbackRate - 1.0) >= 0.005 && (
                      <div className="space-y-1.5">
                        <button
                          type="button"
                          onClick={handleDownloadMp3}
                          disabled={isExporting}
                          className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer disabled:opacity-70"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {isExporting
                            ? `جارٍ التجهيز... ${exportProgress}%`
                            : `تجهيز وتنزيل MP3 (${speedPct}%)`}
                        </button>
                        {isExporting && (
                          <div className="space-y-1">
                            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-teal-600 transition-all duration-150"
                                style={{ width: `${Math.max(4, exportProgress)}%` }}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={handleCancelExport}
                              className="text-[11px] font-bold text-slate-500 hover:text-red-700 cursor-pointer"
                            >
                              إلغاء التجهيز
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {exportError && <p className="text-[11px] text-red-700">{exportError}</p>}
                </div>
              )}
            </div>
          </div>

          {activeUnit.supportsPanorama && (
            <button
              type="button"
              onClick={() => handleOpenPanorama(null, false)}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg text-sm font-bold text-amber-50 bg-slate-900 hover:bg-slate-800 border border-amber-500/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Globe className="w-4 h-4 text-amber-400" />
              عرض بانورامي
            </button>
          )}
        </div>

        {/* Auto-appearing synced script box ONLY while playing */}
        <div
          aria-hidden={!isPlaying}
          className={`relative transition-all duration-300 ease-out overflow-hidden ${
            isPlaying ? 'h-[3.5cm] mt-3 opacity-100' : 'h-0 mt-0 opacity-0 pointer-events-none'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-5 z-10 rounded-t-xl"
            style={{ background: 'linear-gradient(to bottom, rgba(10,19,31,0.92), rgba(10,19,31,0))' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-5 z-10 rounded-b-xl"
            style={{ background: 'linear-gradient(to top, rgba(10,19,31,0.92), rgba(10,19,31,0))' }}
          />
          <div
            ref={scriptBoxRef}
            className="relative h-full overflow-y-auto bg-[#0a1421] border border-amber-400/35 rounded-xl px-3 py-10 space-y-2 scroll-smooth"
          >
            {allLines.map((line, idx) => {
              const isCurrent = idx === activeLineIdx;
              const words = line.text.split(/\s+/).filter(Boolean);
              const lineSpan = Math.max(0.2, line.endSec - line.startSec);
              const lineProg = isCurrent
                ? Math.min(1, Math.max(0, (currentTime - line.startSec) / lineSpan))
                : 0;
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
                    stopAtRef.current = null;
                    setPlayingSliceTermId(null);
                    audio.currentTime = line.startSec;
                    setCurrentTime(line.startSec);
                    audio.play().catch(() => {});
                  }}
                  className={`w-full text-center block px-3 py-2 rounded-lg text-xs sm:text-[13px] leading-relaxed transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#12263b] border border-amber-300/65 text-amber-50 font-semibold shadow-[0_0_18px_rgba(245,158,11,0.22)]'
                      : 'bg-transparent border border-transparent text-slate-400/70 hover:text-slate-200'
                  }`}
                >
                  <span className="font-bold text-amber-300 ml-1.5">{line.speaker}:</span>
                  {isCurrent ? (
                    <span dir={line.phase === 'reading' && !line.isRepeatCue ? 'ltr' : 'rtl'}>
                      {(() => {
                        const ranges = computeWordRanges(words);
                        return words.map((w, wi) => {
                          const range = ranges[wi] || { start: 0, end: 1 };
                          const isActive = lineProg >= range.start && lineProg < range.end;
                          const isPast = lineProg >= range.end;
                          return (
                            <span
                              key={wi}
                              className="transition-colors duration-100"
                              style={{
                                color: isActive
                                  ? '#fef08a'
                                  : isPast
                                    ? '#fef3c7'
                                    : 'rgba(226, 232, 240, 0.42)',
                                textShadow: isActive
                                  ? '0 0 14px rgba(250, 204, 21, 0.9)'
                                  : isPast
                                    ? '0 0 8px rgba(251, 191, 36, 0.45)'
                                    : 'none',
                              }}
                            >
                              {w}{' '}
                            </span>
                          );
                        });
                      })()}
                    </span>
                  ) : (
                    <span>{line.text}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Term Index inside Unit */}
      <div className="mb-8">
        <p className="text-xs font-bold text-slate-500 mb-3">
          فهرس مصطلحات {activeUnit.badgeAr} ({activeUnit.rangeAr})
        </p>
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${
            unitTerms.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-5'
          }`}
        >
          {unitTerms.map((term) => (
            <button
              key={term.id}
              type="button"
              onClick={() => {
                onSelectTermSlug(term.id);
                const el = document.getElementById(`term-${term.id}`);
                if (el) {
                  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className="text-right bg-white border border-slate-200 hover:border-teal-400 rounded-xl p-3.5 transition-colors cursor-pointer"
            >
              <span className="block text-[11px] font-mono-num text-teal-800 font-bold mb-1">
                {term.number} · {formatTime(term.startSec)}
              </span>
              <span className="block text-sm font-bold text-slate-900 truncate" dir="ltr">
                {term.term}
              </span>
              <span className="block text-xs text-slate-500 mt-0.5 truncate">{term.arabic}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Individual Term Cards */}
      <div className="space-y-8">
        {unitTerms.map((term) => {
          const isThisPlaying = isPlaying && playingSliceTermId === term.id;
          return (
            <article
              key={term.id}
              id={`term-${term.id}`}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
            >
              {/* Term Top Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-slate-200">
                <div
                  className="lg:col-span-4 min-h-[200px] relative flex flex-col justify-between"
                  style={{ backgroundColor: term.panoramaPalette.bg }}
                >
                  {term.image ? (
                    <>
                      <img
                        src={term.image}
                        alt={`${term.term} — ${term.arabic}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover absolute inset-0"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                      />
                    </>
                  ) : (
                    <div className="relative z-10 p-6 flex flex-col justify-center items-start h-full bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950">
                      <Layers className="w-6 h-6 text-sky-300 mb-3" />
                      <p className="font-mono-num text-3xl font-extrabold text-white/90 leading-none mb-2">
                        {term.number}
                      </p>
                      <p className="font-display-en text-lg font-bold text-slate-100" dir="ltr">
                        {term.term}
                      </p>
                      <p className="text-xs text-sky-200 mt-1">{term.arabic}</p>
                    </div>
                  )}
                  <span className="relative z-10 self-start m-3 mt-auto text-xs font-mono-num font-bold text-amber-200 drop-shadow">
                    {term.number} · {formatTime(term.startSec)} – {formatTime(term.endSec)}
                  </span>
                </div>

                <div className="lg:col-span-8 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-bold text-teal-800">{term.arabic}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num" dir="ltr">
                        {term.ipa}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num text-slate-700 font-semibold" dir="ltr">
                        {term.stressMap}
                      </span>
                    </div>

                    <h2 className="font-display-en text-2xl sm:text-3xl font-bold text-slate-900 mb-3" dir="ltr">
                      {term.term}
                    </h2>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-3">
                      <p className="text-[11px] font-bold text-teal-800 mb-1">
                        نص الورقة الأساسي والترجمة
                      </p>
                      <p className="text-sm sm:text-base text-slate-900 font-semibold leading-relaxed font-body-en" dir="ltr">
                        {term.definitionEn}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                        {term.definitionAr}
                      </p>
                    </div>
                  </div>

                  {/* Term Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => handlePlayTermSlice(term)}
                      className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        isThisPlaying
                          ? 'bg-teal-900 text-white'
                          : 'bg-teal-700 hover:bg-teal-800 text-white'
                      }`}
                    >
                      {isThisPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      {isThisPlaying ? 'إيقاف مقطع المصطلح' : 'تشغيل صوت المصطلح'}
                    </button>

                    {activeUnit.supportsPanorama && (
                      <button
                        type="button"
                        onClick={() => handleOpenPanorama(term.id, true)}
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-lg text-xs sm:text-sm font-bold text-amber-50 bg-slate-900 hover:bg-slate-800 border border-amber-500/40 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Globe className="w-4 h-4 text-amber-400" />
                        عرض بانورامي للمصطلح
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Term Body */}
              <div className="p-6 lg:p-7 space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-3">
                    شرح عبارات التعريف بالعربية والإنجليزية البسيطة
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {term.keyPhrases.map((kp, i) => (
                      <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm">
                        <p className="font-bold text-slate-900 font-body-en" dir="ltr">
                          {kp.phrase}
                        </p>
                        <p className="text-xs font-bold text-teal-800 mt-1">{kp.arabic}</p>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{kp.simpleNote}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-3">
                    مفردات ومشتقات التقارير الدولية
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-right text-xs sm:text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="py-2.5 px-3 font-bold">المشتق</th>
                          <th className="py-2.5 px-3 font-bold">التصنيف</th>
                          <th className="py-2.5 px-3 font-bold">المعنى العربي</th>
                          <th className="py-2.5 px-3 font-bold">مثال صحفي أو اقتصادي</th>
                          <th className="py-2.5 px-2 font-bold w-10">نسخ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {term.derivatives.map((d, idx) => {
                          const cid = `${term.id}-drv-${idx}`;
                          return (
                            <tr key={idx} className="hover:bg-slate-50/70">
                              <td className="py-2.5 px-3 font-bold text-slate-900 font-body-en" dir="ltr">
                                {d.word}
                              </td>
                              <td className="py-2.5 px-3 text-slate-500">{d.partOfSpeech}</td>
                              <td className="py-2.5 px-3 text-slate-800">{d.meaningAr}</td>
                              <td className="py-2.5 px-3 text-slate-600 font-body-en" dir="ltr">
                                {d.example}
                              </td>
                              <td className="py-2.5 px-2 text-center">
                                <button
                                  type="button"
                                  onClick={() => handleCopy(cid, `${d.word} — ${d.example}`)}
                                  aria-label={`نسخ ${d.word}`}
                                  className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer"
                                >
                                  {copiedId === cid ? (
                                    <Check className="w-3.5 h-3.5 text-teal-700" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                      النطق وربط الأصوات (Connected Speech)
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {term.connectedSpeech.map((cs, i) => (
                        <li key={i}>• {cs}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                      ملاحظة التقارير الرسمية والحديث الصحفي
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                      {term.pressTip}
                    </p>
                    <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3 flex items-center justify-between gap-3">
                      <p className="text-xs font-bold text-teal-950 font-body-en" dir="ltr">
                        {term.repeatPhrase}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(`${term.id}-rep`, term.repeatPhrase)}
                        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-teal-300 bg-white text-[11px] font-bold text-teal-900 hover:bg-teal-50 shrink-0 cursor-pointer"
                      >
                        {copiedId === `${term.id}-rep` ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        نسخ
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* End-of-Unit Ready Press Templates */}
      <section className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
        <h2 className="text-lg font-extrabold text-slate-900 mb-1">
          قوالب صحفية جاهزة للاستخدام المباشر
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          جمل موجزة بمستوى A2–B2 للاستدعاء الفوري في التقارير والمناقشات والبيانات الرسمية
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeUnit.pressTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-3"
            >
              <div>
                <p className="text-xs font-bold text-teal-800 mb-1">{tpl.labelAr}</p>
                <p className="text-sm font-semibold text-slate-900 font-body-en" dir="ltr">
                  {tpl.en}
                </p>
                <p className="text-xs text-slate-600 mt-1">{tpl.ar}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(tpl.id, tpl.en)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 shrink-0 cursor-pointer"
                aria-label={`نسخ ${tpl.labelAr}`}
              >
                {copiedId === tpl.id ? (
                  <Check className="w-4 h-4 text-teal-700" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Unit Quiz CTA */}
      <div className="mt-8 bg-teal-50 border border-teal-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-extrabold text-teal-950">
            اختبر استيعابك وراجع معلوماتك
          </h3>
          <p className="text-xs sm:text-sm text-teal-900/80 mt-1">{activeUnit.quizDescAr}</p>
          {quizBestScore && (
            <p className="text-xs font-mono-num font-bold text-teal-800 mt-1.5">
              أفضل نتيجة مسجّلة: {quizBestScore.score} / {quizBestScore.total}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onOpenQuiz(activeUnit.quizId)}
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ClipboardCheck className="w-4 h-4" />
          ابدأ الاختبار السريع
        </button>
      </div>

      {/* Bottom Unit Navigation */}
      {renderUnitPager('mt-8')}

      {/* Bottom Links */}
      <div className="mt-5 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <button
          type="button"
          onClick={handleBackToUnits}
          className="inline-flex items-center gap-1 font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5" />
          العودة لقائمة الوحدات
        </button>
        <button
          type="button"
          onClick={onNavigateCourses}
          className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          جميع الكورسات
        </button>
      </div>

      {/* Fullscreen 3D Panoramic Experience (Unit 1 only — deferred for Unit 2) */}
      {activeUnit.supportsPanorama && panoramaState.open && (
        <PanoramicTermViewer
          terms={unitTerms}
          audioPath={activeUnit.audioPath}
          initialTermId={panoramaState.termId}
          singleTermMode={panoramaState.singleMode}
          onClose={() => setPanoramaState({ open: false, termId: null, singleMode: false })}
          onTrackClick={onTrackClick}
        />
      )}
    </div>
  );
};
