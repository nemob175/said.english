import type { CefrLevel } from '../data/kitchenModuleData';
import type { QuranModuleId } from '../data/quranTeachersCourseData';

export type PageRoute =
  | { view: 'home' }
  | { view: 'about' }
  | { view: 'methodology' }
  | { view: 'courses' }
  | { view: 'course-camp' }
  | { view: 'module-kitchen' }
  | { view: 'level'; level: CefrLevel }
  | { view: 'course-quran'; moduleId: QuranModuleId | null }
  | { view: 'course-political-economy'; termId: string | null }
  | { view: 'register' }
  | { view: 'contact' };

const VALID_LEVELS = new Set<CefrLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_QURAN_MODULES = new Set<QuranModuleId>([
  'outcomes',
  'strategies',
  'guidance',
  'instant',
  'linguistic',
  'pedagogical',
  'technical',
]);
const VALID_POL_ECON_TERMS = new Set<string>([
  'unit1',
  'unit2',
  'ceasefire',
  'peace-summit',
  'mediation',
  'cbms',
  'verification-mechanism',
  'de-escalation',
  'demilitarisation',
  'humanitarian-corridor',
  'reconstruction',
  'donors-conference',
  'concessional-finance',
  'unit3',
  'governance',
  'two-state-solution',
  'transitional-administration',
  'normalization',
  'sanctions-relief',
  'social-safety-nets',
  'unit4',
  'debt-sustainability',
  'fdi',
  'rule-of-law',
  'balance-of-payments-support',
  'macroeconomic-stabilisation',
  'inflation',
  'unit5',
  'fiscal-deficit',
  'remittances',
  'aid-conditionality',
  'public-private-partnership',
  'procurement',
  'transparency',
  'unit6',
  'anti-corruption-safeguards',
  'borders-security-arrangements',
  'ceasefire-monitoring-mission',
  'technocratic-government',
  'infrastructure-rehabilitation',
  'early-recovery',
  'practice-nile',
  'practice-riyadh',
  'writing-paragraph',
  'writing-errors',
  'grammar-sentence-structure',
  'grammar-sva',
]);

export function routeToPath(route: PageRoute, hash?: string): string {
  let pathname = '/';
  switch (route.view) {
    case 'home':
      pathname = '/';
      break;
    case 'about':
      pathname = '/about';
      break;
    case 'methodology':
      pathname = '/methodology';
      break;
    case 'courses':
      pathname = '/courses';
      break;
    case 'course-camp':
      pathname = '/courses/camp';
      break;
    case 'module-kitchen':
      pathname = '/courses/camp/kitchen';
      break;
    case 'level':
      pathname = `/courses/camp/kitchen/${route.level}`;
      break;
    case 'course-quran':
      pathname = route.moduleId ? `/courses/quran/${route.moduleId}` : '/courses/quran';
      break;
    case 'course-political-economy':
      pathname = route.termId
        ? `/courses/political-economy/${route.termId}`
        : '/courses/political-economy';
      break;
    case 'register':
      pathname = '/register';
      break;
    case 'contact':
      pathname = '/contact';
      break;
  }

  if (hash) {
    const cleanHash = hash.replace(/^#/, '');
    return cleanHash ? `${pathname}#${cleanHash}` : pathname;
  }
  return pathname;
}

export function parseLocation(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) return { view: 'home' };

  const head = parts[0].toLowerCase();
  if (head === 'about') return { view: 'about' };
  if (head === 'methodology') return { view: 'methodology' };
  if (head === 'register') return { view: 'register' };
  if (head === 'contact') return { view: 'contact' };

  if (head === 'courses') {
    if (parts.length === 1) return { view: 'courses' };
    const courseSlug = parts[1].toLowerCase();

    if (courseSlug === 'camp') {
      if (parts.length === 2) return { view: 'course-camp' };
      const modSlug = parts[2].toLowerCase();
      if (modSlug === 'kitchen') {
        if (parts.length === 3) return { view: 'module-kitchen' };
        const lvl = parts[3].toUpperCase() as CefrLevel;
        if (VALID_LEVELS.has(lvl)) return { view: 'level', level: lvl };
        return { view: 'module-kitchen' };
      }
      return { view: 'course-camp' };
    }

    if (courseSlug === 'quran') {
      if (parts.length === 2) return { view: 'course-quran', moduleId: null };
      const qMod = parts[2].toLowerCase() as QuranModuleId;
      if (VALID_QURAN_MODULES.has(qMod)) return { view: 'course-quran', moduleId: qMod };
      return { view: 'course-quran', moduleId: null };
    }

    if (courseSlug === 'political-economy') {
      if (parts.length === 2) return { view: 'course-political-economy', termId: null };
      const termSlug = parts[2].toLowerCase();
      if (VALID_POL_ECON_TERMS.has(termSlug)) {
        return { view: 'course-political-economy', termId: termSlug };
      }
      return { view: 'course-political-economy', termId: null };
    }

    return { view: 'courses' };
  }

  return { view: 'home' };
}

export function getRouteDocumentTitle(route: PageRoute): string {
  const base = 'منصة الأستاذ لتطوير مهارات اللغة الإنجليزية';
  switch (route.view) {
    case 'home':
      return `${base} — الكورسات والتدريب الصوتي`;
    case 'about':
      return `عن المنصة | ${base}`;
    case 'methodology':
      return `منهجنا في التدريس | ${base}`;
    case 'courses':
      return `الكورسات التدريبية | ${base}`;
    case 'course-camp':
      return `كورس الحياة اليومية في المعسكرات | ${base}`;
    case 'module-kitchen':
      return `محور المطبخ (A1–C2) | ${base}`;
    case 'level':
      return `المستوى ${route.level} — محور المطبخ | ${base}`;
    case 'course-quran':
      return route.moduleId
        ? `حقيبة معلمي القرآن (${route.moduleId}) | ${base}`
        : `حقيبة الدعم الفني والمهني لمعلمي القرآن | ${base}`;
    case 'course-political-economy':
      if (route.termId === 'unit1') return `الوحدة الأولى — المصطلحات السياسية والاقتصادية | ${base}`;
      if (route.termId === 'unit2') return `الوحدة الثانية — المصطلحات السياسية والاقتصادية | ${base}`;
      if (route.termId === 'unit3') return `الوحدة الثالثة — المصطلحات السياسية والاقتصادية | ${base}`;
      if (route.termId === 'unit4') return `الوحدة الرابعة — المصطلحات السياسية والاقتصادية | ${base}`;
      if (route.termId === 'unit5') return `الوحدة الخامسة — المصطلحات السياسية والاقتصادية | ${base}`;
      if (route.termId === 'unit6') return `الوحدة السادسة — المصطلحات السياسية والاقتصادية | ${base}`;
      if (route.termId === 'practice-nile') return `النموذج التطبيقي الأول: مياه النيل | ${base}`;
      if (route.termId === 'practice-riyadh') return `النموذج التطبيقي الثاني: هجوم مطار الرياض والأسئلة | ${base}`;
      if (route.termId === 'writing-paragraph') return `درس الكتابة ١: هيكل الفقرة الأكاديمية | ${base}`;
      if (route.termId === 'writing-errors') return `درس الكتابة ٢: الأخطاء الشائعة في الجملة | ${base}`;
      if (route.termId === 'grammar-sentence-structure') return `درس القواعد ١: تركيب وبناء الجملة | ${base}`;
      if (route.termId === 'grammar-sva') return `درس القواعد ٢: توافق الفعل مع الفاعل | ${base}`;
      return route.termId
        ? `المصطلحات السياسية والاقتصادية (${route.termId}) | ${base}`
        : `دورة المصطلحات السياسية والاقتصادية | ${base}`;
    case 'register':
      return `سجل معانا | ${base}`;
    case 'contact':
      return `اتصل بنا | ${base}`;
  }
}

export function isSameRoute(a: PageRoute, b: PageRoute): boolean {
  return routeToPath(a) === routeToPath(b);
}
