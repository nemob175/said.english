import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Headphones,
  LogIn,
  LogOut,
  Mail,
  MessageSquarePlus,
  MousePointerClick,
  Send,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import heroAcademyImg from '../assets/images/hero_professor_male_1797260945573.jpg';
import { ProgressionChart } from './ProgressionChart';
import {
  ADMIN_EMAIL,
  createContactMessage,
  createRegistration,
  deleteContactMessageAdmin,
  deleteRegistrationAdmin,
  loadContactMessagesAdmin,
  loadRegistrationsAdmin,
  updateContactMessageStatusAdmin,
  updateRegistrationStatusAdmin,
  type ContactMessageItem,
  type ContactMessageStatus,
  type ProficiencyChoice,
  type RegistrationStatus,
  type TargetCourseChoice,
  type VisitorRegistrationItem,
} from '../lib/firebase';
import { routeToPath, type PageRoute } from '../lib/router';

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
    title: 'نظام المهمة المحددة (Mission-First)',
    body: 'بدلاً من الدراسة الأكاديمية المملة، يركز المتعلم أو معلم القرآن على مهمة عملية قصيرة مثل شرح حكم تجويد أو إدارة موقف يومي خلال دقائق معدودة.',
  },
  {
    num: '04',
    title: 'إتقان ربط الأصوات والتقييم السريع',
    body: 'كل محور ينتهي باختبار تفاعلي سريع (صح وغلط، اختيار من متعدد، توصيل) لتثبيت المعلومات قبل الانتقال للمحور التالي، مع دعم ربط الأصوات (Connected Speech).',
  },
];

function navClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  target: PageRoute,
  onNavigate: (r: PageRoute) => void
) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  onNavigate(target);
}

// ================= ABOUT PAGE (/about) =================
interface AboutPageProps {
  totalVisits: number | null;
  totalClicks: number;
  contributionsCount: number;
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  totalVisits,
  totalClicks,
  contributionsCount,
  onNavigate,
}) => (
  <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14 space-y-10">
    <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-xs text-slate-500">
      <a
        href={routeToPath({ view: 'home' })}
        onClick={(e) => navClick(e, { view: 'home' }, onNavigate)}
        className="hover:text-slate-900"
      >
        الرئيسية
      </a>
      <span aria-hidden="true">/</span>
      <span className="font-semibold text-slate-900">عن المنصة</span>
    </nav>

    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-5 min-h-[260px] bg-slate-200">
        <img
          src={heroAcademyImg}
          alt="منصة الأستاذ لتطوير مهارات اللغة الإنجليزية"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="lg:col-span-7 p-6 lg:p-10 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <p className="text-xs font-semibold text-teal-800">عن المنصة</p>
          <h1 className="text-2xl lg:text-4xl font-extrabold text-slate-900 [text-wrap:balance]">
            منصة الأستاذ لتطوير مهارات اللغة الإنجليزية العملية
          </h1>
          <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
            منصة تعليمية تفاعلية تركز على تحويل اللغة الإنجليزية من مادة نظرية محفوظة إلى أداة
            تواصل حقيقية تخدم المتعلم في حياته اليومية، وتُمكّن معلمي القرآن الكريم للناطقين بغير
            العربية من إدارة حصصهم الفورية بثقة واحترافية.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            تعمل كافة الصوتيات والبودكاست الحواري المدمج محلياً دون الحاجة لتنزيل خارجي، مع
            سرعات نطق متدرجة، وتنزيل MP3 بالسرعة المختارة، واختبارات تفاعلية في نهاية كل محور.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={routeToPath({ view: 'courses' })}
            onClick={(e) => navClick(e, { view: 'courses' }, onNavigate)}
            className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
          >
            استعراض الكورسات
            <ArrowLeft className="w-4 h-4" />
          </a>
          <a
            href={routeToPath({ view: 'register' })}
            onClick={(e) => navClick(e, { view: 'register' }, onNavigate)}
            className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap"
          >
            سجل معانا الآن
          </a>
        </div>
      </div>
    </div>

    {/* Key Platform Figures */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
          <Users className="w-5 h-5" />
        </span>
        <div>
          <p className="text-xs text-slate-500">عدد الزائرين المسجلين</p>
          <p className="font-mono-num text-2xl font-extrabold text-slate-900">
            {totalVisits === null ? '...' : totalVisits}
          </p>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
          <MousePointerClick className="w-5 h-5" />
        </span>
        <div>
          <p className="text-xs text-slate-500">تفاعلات العناصر والاستماع</p>
          <p className="font-mono-num text-2xl font-extrabold text-slate-900">{totalClicks}</p>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
          <MessageSquarePlus className="w-5 h-5" />
        </span>
        <div>
          <p className="text-xs text-slate-500">مشاركات الزوار المنشورة</p>
          <p className="font-mono-num text-2xl font-extrabold text-slate-900">
            {contributionsCount}
          </p>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
          <Headphones className="w-4 h-4" />
          رسالتنا
        </div>
        <h2 className="text-xl font-bold text-slate-900">تعليم واقعي مبني على الاستماع والممارسة</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          نقدّم محتوى صوتياً منظماً باللكنة الأمريكية الطبيعية لمواقف الحياة اليومية، وبودكاست
          شرح بالعامية المصرية يبسط مهارات التواصل التربوي والمهني لمعلمي القرآن الكريم.
        </p>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
          <BookOpen className="w-4 h-4" />
          لمن هذه المنصة؟
        </div>
        <h2 className="text-xl font-bold text-slate-900">للمتعلمين والمعلمين الباحثين عن طلاقة عملية</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          سواء كنت تبدأ من المستوى التأسيسي A1 في مواقف المعسكر اليومية، أو كنت معلم قرآن كريم
          تسعى لإتقان اللغة الوظيفية (Functional English) لإدارة حلقاتك الأونلاين بثقة.
        </p>
      </div>
    </div>
  </section>
);

// ================= METHODOLOGY PAGE (/methodology) =================
interface MethodologyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const MethodologyPage: React.FC<MethodologyPageProps> = ({ onNavigate }) => (
  <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-14 space-y-10">
    <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-xs text-slate-500">
      <a
        href={routeToPath({ view: 'home' })}
        onClick={(e) => navClick(e, { view: 'home' }, onNavigate)}
        className="hover:text-slate-900"
      >
        الرئيسية
      </a>
      <span aria-hidden="true">/</span>
      <span className="font-semibold text-slate-900">منهجنا</span>
    </nav>

    <header className="max-w-3xl space-y-3">
      <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-800">
        <Compass className="w-4 h-4" />
        منهجية الأستاذ في التطوير اللغوي والمهني
      </div>
      <h1 className="text-2xl lg:text-4xl font-extrabold text-slate-900 [text-wrap:balance]">
        كيف نبني طلاقتك خطوة بخطوة؟
      </h1>
      <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
        تجمع المنصة بين التدرج القياسي وفق الإطار الأوروبي (A1–C2) ومنهجية «المهمة المحددة»
        (Mission-First System) مع الاستماع الموجه والتقييم التفاعلي الفوري في نهاية كل محور.
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {METHODOLOGY_PILLARS.map((item) => (
        <article
          key={item.num}
          className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-7 space-y-2"
        >
          <div className="text-xs font-mono-num font-bold text-teal-800">{item.num}.</div>
          <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
        </article>
      ))}
    </div>

    <ProgressionChart />

    <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">جاهز لتطبيق المنهج عملياً؟</h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          اختر الكورس المناسب لهدفك أو سجّل بياناتك لمتابعة الإصدارات الجديدة.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <a
          href={routeToPath({ view: 'courses' })}
          onClick={(e) => navClick(e, { view: 'courses' }, onNavigate)}
          className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
        >
          دخول الكورسات
          <ArrowLeft className="w-4 h-4" />
        </a>
        <a
          href={routeToPath({ view: 'register' })}
          onClick={(e) => navClick(e, { view: 'register' }, onNavigate)}
          className="inline-flex items-center gap-2 h-10 px-4 text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
        >
          سجل معانا
        </a>
      </div>
    </div>
  </section>
);

// ================= REGISTER PAGE (/register) =================
interface RegisterPageProps {
  currentUser: User | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onNavigate: (route: PageRoute) => void;
  onRegistered?: () => void;
}

const TARGET_COURSE_LABELS: Record<TargetCourseChoice, string> = {
  camp: 'الحياة اليومية في المعسكرات',
  quran: 'حقيبة معلمي القرآن الكريم',
  both: 'الكورسان معاً',
};

const REG_STATUS_LABELS: Record<RegistrationStatus, string> = {
  new: 'جديد',
  contacted: 'تم التواصل',
  enrolled: 'مسجل فعلياً',
};

export const RegisterPage: React.FC<RegisterPageProps> = ({
  currentUser,
  onSignIn,
  onSignOut,
  onNavigate,
  onRegistered,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('متعلم إنجليزية');
  const [targetCourse, setTargetCourse] = useState<TargetCourseChoice>('both');
  const [currentLevel, setCurrentLevel] = useState<ProficiencyChoice>('unsure');
  const [goalNote, setGoalNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [adminList, setAdminList] = useState<VisitorRegistrationItem[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  const isAdmin =
    Boolean(currentUser?.emailVerified) && currentUser?.email === ADMIN_EMAIL;

  useEffect(() => {
    if (!isAdmin) {
      setAdminList([]);
      return;
    }
    setLoadingAdmin(true);
    loadRegistrationsAdmin()
      .then((rows) => setAdminList(rows))
      .catch(() => {})
      .finally(() => setLoadingAdmin(false));
  }, [isAdmin, submittedSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedSuccess(false);
    setIsSubmitting(true);
    try {
      await createRegistration({
        fullName,
        email,
        phone,
        role,
        targetCourse,
        currentLevel,
        goalNote,
      });
      setSubmittedSuccess(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setGoalNote('');
      onRegistered?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر حفظ التسجيل حالياً.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, status: RegistrationStatus) => {
    await updateRegistrationStatusAdmin(id, status);
    setAdminList((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handleDelete = async (id: string) => {
    await deleteRegistrationAdmin(id);
    setAdminList((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-10 py-10 lg:py-14 space-y-10">
      <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-xs text-slate-500">
        <a
          href={routeToPath({ view: 'home' })}
          onClick={(e) => navClick(e, { view: 'home' }, onNavigate)}
          className="hover:text-slate-900"
        >
          الرئيسية
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900">سجل معانا</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-800">
            <UserPlus className="w-4 h-4" />
            نموذج تسجيل الزوار والمتعلمين
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 [text-wrap:balance]">
            سجل معانا وابدأ رحلة التطوير العملي
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            سجّل بياناتك ليتم حفظ طلبك بأمان في قاعدة البيانات الخاصة بالمنصة، وسنتواصل معك
            بخصوص الكورسات الجديدة، الجلسات التطبيقية، أو التحديثات القادمة.
          </p>
          <ul className="space-y-2 text-xs text-slate-700 pt-2">
            <li className="flex items-start gap-2">
              <span className="text-teal-700 font-bold">•</span>
              <span>بياناتك محفوظة بخصوصية تامة ولا تظهر لأي زائر آخر.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-700 font-bold">•</span>
              <span>اختر المسار المناسب لك ومستواك الحالي لنرشح لك نقطة البداية الأدق.</span>
            </li>
          </ul>
          <div className="pt-3">
            {currentUser ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                تسجيل خروج ({currentUser.displayName || currentUser.email})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                دخول المشرف لعرض المسجلين
              </button>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-4"
        >
          {submittedSuccess && (
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-teal-950">
                <p className="font-bold">تم استلام وتسجيل بياناتك بنجاح!</p>
                <p className="text-teal-900/80 mt-0.5">
                  شكراً لانضمامك إلى منصة الأستاذ. يمكنك الآن بدء التصفح مباشرة من صفحة الكورسات.
                </p>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="مثال: أحمد محمد حسن"
              className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                البريد الإلكتروني *
              </label>
              <input
                type="email"
                required
                dir="ltr"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-left focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                رقم الهاتف / واتساب (اختياري)
              </label>
              <input
                type="tel"
                dir="ltr"
                maxLength={30}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-left focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الصفة</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
              >
                <option value="متعلم إنجليزية">متعلم إنجليزية</option>
                <option value="معلم قرآن كريم">معلم قرآن كريم</option>
                <option value="مشرف أكاديمي">مشرف أكاديمي</option>
                <option value="طالب جامعي">طالب جامعي</option>
                <option value="زائر مهتم">زائر مهتم</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الكورس المطلوب</label>
              <select
                value={targetCourse}
                onChange={(e) => setTargetCourse(e.target.value as TargetCourseChoice)}
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
              >
                <option value="both">الكورسان معاً</option>
                <option value="camp">الحياة في المعسكرات</option>
                <option value="quran">حقيبة معلمي القرآن</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">المستوى الحالي</label>
              <select
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value as ProficiencyChoice)}
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
              >
                <option value="unsure">غير متأكد بعد</option>
                <option value="A1">A1 — مبتدئ</option>
                <option value="A2">A2 — أساسي</option>
                <option value="B1">B1 — متوسط</option>
                <option value="B2">B2 — فوق المتوسط</option>
                <option value="C1">C1 — متقدم</option>
                <option value="C2">C2 — متمكن</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              هدفك من التعلم أو ملاحظاتك (اختياري)
            </label>
            <textarea
              rows={3}
              maxLength={600}
              value={goalNote}
              onChange={(e) => setGoalNote(e.target.value)}
              placeholder="مثال: أريد تطوير إدارتي للجلسات الفورية مع الطلاب الأجانب..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div>

          {errorMsg && <p className="text-xs font-bold text-red-700">{errorMsg}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            {isSubmitting ? 'جارٍ تسجيل البيانات...' : 'تأكيد التسجيل'}
          </button>
        </form>
      </div>

      {/* Admin-Only Registrations Management Table */}
      {isAdmin && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              سجل طلبات التسجيل (مرئي للمشرف فقط) —{' '}
              <span className="font-mono-num text-teal-800">{adminList.length}</span>
            </h2>
          </div>
          {loadingAdmin ? (
            <p className="text-xs text-slate-500">جارٍ تحميل البيانات...</p>
          ) : adminList.length === 0 ? (
            <p className="text-sm text-slate-500">لا توجد طلبات تسجيل مسجلة حالياً.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="py-2.5 px-3 font-bold">الاسم</th>
                    <th className="py-2.5 px-3 font-bold">التواصل</th>
                    <th className="py-2.5 px-3 font-bold">الصفة / المستوى</th>
                    <th className="py-2.5 px-3 font-bold">الكورس</th>
                    <th className="py-2.5 px-3 font-bold">الحالة</th>
                    <th className="py-2.5 px-3 font-bold">حذف</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {adminList.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 px-3 align-top">
                        <p className="font-bold text-slate-900">{row.fullName}</p>
                        {row.goalNote && (
                          <p className="text-[11px] text-slate-500 mt-0.5 max-w-xs">{row.goalNote}</p>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top font-mono-num text-[11px]" dir="ltr">
                        <div>{row.email}</div>
                        {row.phone && <div className="text-slate-500">{row.phone}</div>}
                      </td>
                      <td className="py-3 px-3 align-top">
                        <div>{row.role}</div>
                        <div className="font-mono-num text-slate-500">{row.currentLevel}</div>
                      </td>
                      <td className="py-3 px-3 align-top">{TARGET_COURSE_LABELS[row.targetCourse]}</td>
                      <td className="py-3 px-3 align-top">
                        <select
                          value={row.status}
                          onChange={(e) =>
                            void handleStatusChange(row.id, e.target.value as RegistrationStatus)
                          }
                          className="h-7 rounded-md border border-slate-300 bg-white px-2 text-xs"
                        >
                          {(Object.keys(REG_STATUS_LABELS) as RegistrationStatus[]).map((st) => (
                            <option key={st} value={st}>
                              {REG_STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3 align-top">
                        <button
                          type="button"
                          onClick={() => void handleDelete(row.id)}
                          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-300 hover:bg-red-50 hover:border-red-300 text-slate-600 hover:text-red-700 cursor-pointer"
                          title="حذف الطلب"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </section>
  );
};

// ================= CONTACT PAGE (/contact) =================
interface ContactPageProps {
  currentUser: User | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onNavigate: (route: PageRoute) => void;
  onSent?: () => void;
}

const MSG_STATUS_LABELS: Record<ContactMessageStatus, string> = {
  new: 'جديدة',
  replied: 'تم الرد',
  archived: 'مؤرشفة',
};

export const ContactPage: React.FC<ContactPageProps> = ({
  currentUser,
  onSignIn,
  onSignOut,
  onNavigate,
  onSent,
}) => {
  const [senderName, setSenderName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [adminMessages, setAdminMessages] = useState<ContactMessageItem[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  const isAdmin =
    Boolean(currentUser?.emailVerified) && currentUser?.email === ADMIN_EMAIL;

  useEffect(() => {
    if (!isAdmin) {
      setAdminMessages([]);
      return;
    }
    setLoadingAdmin(true);
    loadContactMessagesAdmin()
      .then((rows) => setAdminMessages(rows))
      .catch(() => {})
      .finally(() => setLoadingAdmin(false));
  }, [isAdmin, submittedSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedSuccess(false);
    setIsSubmitting(true);
    try {
      await createContactMessage({
        senderName,
        email,
        phone,
        subject,
        message,
      });
      setSubmittedSuccess(true);
      setSenderName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      onSent?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر إرسال الرسالة حالياً.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, status: ContactMessageStatus) => {
    await updateContactMessageStatusAdmin(id, status);
    setAdminMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const handleDelete = async (id: string) => {
    await deleteContactMessageAdmin(id);
    setAdminMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-10 py-10 lg:py-14 space-y-10">
      <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-xs text-slate-500">
        <a
          href={routeToPath({ view: 'home' })}
          onClick={(e) => navClick(e, { view: 'home' }, onNavigate)}
          className="hover:text-slate-900"
        >
          الرئيسية
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900">اتصل بنا</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-800">
            <Mail className="w-4 h-4" />
            تواصل معنا مباشرة
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 [text-wrap:balance]">
            يسعدنا استقبال استفساراتك ومقترحاتك
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            أرسل لنا سؤالك حول الكورسات أو الحقيبة التدريبية لمعلمي القرآن أو أي مقترح لتطوير
            المحتوى، وسيتم حفظ رسالتك في قاعدة البيانات الخاصة بإدارة المنصة للرد عليك.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 text-xs text-slate-700">
            <p className="font-bold text-slate-900">روابط سريعة</p>
            <div className="flex flex-col items-start gap-2 pt-1">
              <a
                href={routeToPath({ view: 'register' })}
                onClick={(e) => navClick(e, { view: 'register' }, onNavigate)}
                className="text-teal-800 hover:text-teal-950 font-bold"
              >
                ترغب في التسجيل بالكورسات؟ انتقل إلى صفحة سجل معانا ←
              </a>
              <a
                href={routeToPath({ view: 'courses' })}
                onClick={(e) => navClick(e, { view: 'courses' }, onNavigate)}
                className="text-slate-700 hover:text-teal-800 font-semibold"
              >
                استعراض جميع الكورسات المتاحة ←
              </a>
            </div>
          </div>

          <div className="pt-1">
            {currentUser ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                تسجيل خروج ({currentUser.displayName || currentUser.email})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                دخول المشرف لعرض الرسائل الواردة
              </button>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-4"
        >
          {submittedSuccess && (
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-teal-950">
                <p className="font-bold">تم إرسال رسالتك وحفظها بنجاح!</p>
                <p className="text-teal-900/80 mt-0.5">
                  شكراً لتواصلك معنا، سيتم مراجعة الرسالة والرد عليك في أقرب وقت.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الاسم *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="اسمك الكامل"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                البريد الإلكتروني *
              </label>
              <input
                type="email"
                required
                dir="ltr"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-left focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                رقم الهاتف / واتساب (اختياري)
              </label>
              <input
                type="tel"
                dir="ltr"
                maxLength={30}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-left focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الموضوع *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="مثال: استفسار عن حقيبة معلمي القرآن"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">نص الرسالة *</label>
            <textarea
              required
              minLength={5}
              maxLength={1200}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب رسالتك أو استفسارك بالتفصيل..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div>

          {errorMsg && <p className="text-xs font-bold text-red-700">{errorMsg}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {isSubmitting ? 'جارٍ الإرسال...' : 'إرسال الرسالة'}
          </button>
        </form>
      </div>

      {/* Admin-Only Contact Inbox */}
      {isAdmin && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            صندوق الرسائل الواردة (مرئي للمشرف فقط) —{' '}
            <span className="font-mono-num text-teal-800">{adminMessages.length}</span>
          </h2>
          {loadingAdmin ? (
            <p className="text-xs text-slate-500">جارٍ تحميل الرسائل...</p>
          ) : adminMessages.length === 0 ? (
            <p className="text-sm text-slate-500">لا توجد رسائل واردة حتى الآن.</p>
          ) : (
            <div className="space-y-3">
              {adminMessages.map((msg) => (
                <article
                  key={msg.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{msg.subject}</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {msg.senderName} ·{' '}
                        <span className="font-mono-num" dir="ltr">
                          {msg.email}
                        </span>
                        {msg.phone && (
                          <>
                            {' · '}
                            <span className="font-mono-num" dir="ltr">
                              {msg.phone}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={msg.status}
                        onChange={(e) =>
                          void handleStatusChange(msg.id, e.target.value as ContactMessageStatus)
                        }
                        className="h-7 rounded-md border border-slate-300 bg-white px-2 text-xs"
                      >
                        {(Object.keys(MSG_STATUS_LABELS) as ContactMessageStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {MSG_STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleDelete(msg.id)}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-300 bg-white hover:bg-red-50 hover:border-red-300 text-slate-600 hover:text-red-700 cursor-pointer"
                        title="حذف الرسالة"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {msg.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
};
