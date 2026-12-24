import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  LogIn,
  LogOut,
  MessageSquarePlus,
  MousePointerClick,
  ThumbsUp,
  Trash2,
  Users,
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  type CourseScope,
  type VisitorContributionItem,
} from '../lib/firebase';

interface CommunityContributionsSectionProps {
  totalVisits: number | null;
  totalClicks: number;
  contributions: VisitorContributionItem[];
  currentUser: User | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSubmitContribution: (input: {
    authorName: string;
    authorRole: string;
    courseId: CourseScope;
    message: string;
  }) => Promise<void>;
  onUpvote: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const COURSE_LABELS: Record<CourseScope, string> = {
  quran: 'حقيبة معلمي القرآن',
  camp: 'الحياة في المعسكرات',
  general: 'المنصة بشكل عام',
};

const ROLE_OPTIONS = ['معلم قرآن كريم', 'متعلم إنجليزية', 'مشرف أكاديمي', 'زائر'];

export const CommunityContributionsSection: React.FC<CommunityContributionsSectionProps> = ({
  totalVisits,
  totalClicks,
  contributions,
  currentUser,
  onSignIn,
  onSignOut,
  onSubmitContribution,
  onUpvote,
  onDelete,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState(ROLE_OPTIONS[0]);
  const [courseId, setCourseId] = useState<CourseScope>('quran');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [upvotedIds, setUpvotedIds] = useState<Set<string>>(() => new Set());

  const isAdmin =
    Boolean(currentUser?.emailVerified) && currentUser?.email === ADMIN_EMAIL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsSubmitting(true);
    try {
      await onSubmitContribution({
        authorName,
        authorRole,
        courseId,
        message,
      });
      setMessage('');
      setSuccessMsg('تم حفظ مشاركتك بنجاح في قاعدة البيانات.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر حفظ المشاركة حالياً.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVote = async (id: string) => {
    if (upvotedIds.has(id)) return;
    setUpvotedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    await onUpvote(id).catch(() => {});
  };

  return (
    <section
      id="community-section"
      className="bg-white border-t border-slate-200 py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10">
        {/* Live Analytics Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-teal-800 mb-1.5">
              إحصائيات المنصة وتفاعل الزوار
            </p>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 [text-wrap:balance]">
              مشاركات الزائرين والانطباعات العملية
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-2.5">
              <Users className="w-4 h-4 text-teal-700 shrink-0" />
              <div className="text-xs">
                <span className="text-slate-500 block">عدد الزائرين</span>
                <strong className="font-mono-num text-base font-extrabold text-slate-900">
                  {totalVisits === null ? '...' : totalVisits}
                </strong>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-2.5">
              <MousePointerClick className="w-4 h-4 text-teal-700 shrink-0" />
              <div className="text-xs">
                <span className="text-slate-500 block">تفاعلات العناصر</span>
                <strong className="font-mono-num text-base font-extrabold text-slate-900">
                  {totalClicks}
                </strong>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-2.5">
              <MessageSquarePlus className="w-4 h-4 text-teal-700 shrink-0" />
              <div className="text-xs">
                <span className="text-slate-500 block">المشاركات</span>
                <strong className="font-mono-num text-base font-extrabold text-slate-900">
                  {contributions.length}
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submission Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">أضف مشاركتك أو ملاحظتك</h3>
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  خروج ({currentUser.displayName || 'مستخدم'})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void onSignIn()}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-800 hover:text-teal-950 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  دخول المشرف
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الاسم</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={60}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="مثال: أ. محمود عبد الله"
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الصفة</label>
                <select
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المجال</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value as CourseScope)}
                  className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="quran">حقيبة معلمي القرآن</option>
                  <option value="camp">الحياة في المعسكرات</option>
                  <option value="general">المنصة بشكل عام</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نص المشاركة</label>
              <textarea
                required
                minLength={4}
                maxLength={800}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="شارك تجربتك أو عبارة أفادتك في الحلقة أو مقترحك لتطوير الحقيبة..."
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-red-700">{errorMsg}</p>
            )}
            {successMsg && (
              <p className="text-xs font-semibold text-teal-800">{successMsg}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-10 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer"
            >
              {isSubmitting ? 'جارٍ الإرسال...' : 'نشر المشاركة'}
            </button>
          </form>

          {/* Contributions List */}
          <div className="lg:col-span-7 space-y-4">
            {contributions.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
                لا توجد مشاركات منشورة حتى الآن. كن أول من يشارك تجربته أو مقترحه!
              </div>
            ) : (
              contributions.map((item) => {
                const canDelete =
                  isAdmin ||
                  (Boolean(currentUser?.emailVerified) &&
                    item.authorUid !== null &&
                    item.authorUid === currentUser?.uid);
                const voted = upvotedIds.has(item.id);

                return (
                  <article
                    key={item.id}
                    className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <strong className="text-sm text-slate-900">{item.authorName}</strong>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600">{item.authorRole}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-teal-800">
                          {COURSE_LABELS[item.courseId] ?? COURSE_LABELS.general}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleVote(item.id)}
                          disabled={voted}
                          className={`inline-flex items-center gap-1.5 h-7 px-2.5 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                            voted
                              ? 'bg-teal-50 border-teal-300 text-teal-800'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span className="font-mono-num">{item.likesCount}</span>
                        </button>

                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => void onDelete(item.id)}
                            title="حذف المشاركة"
                            className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-300 bg-white hover:bg-red-50 hover:border-red-300 text-slate-600 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-slate-800 leading-relaxed">{item.message}</p>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
