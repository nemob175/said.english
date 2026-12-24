import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  Compass,
  Info,
  Mail,
  Menu,
  UserPlus,
  X,
} from 'lucide-react';
import { routeToPath, type PageRoute } from '../lib/router';

interface FloatingSideMenuProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const FloatingSideMenu: React.FC<FloatingSideMenuProps> = ({
  currentRoute,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coursesExpanded, setCoursesExpanded] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setIsOpen(false);
    onNavigate(target);
  };

  const isCourseRoute =
    currentRoute.view === 'courses' ||
    currentRoute.view === 'course-camp' ||
    currentRoute.view === 'module-kitchen' ||
    currentRoute.view === 'level' ||
    currentRoute.view === 'course-quran' ||
    currentRoute.view === 'course-political-economy';

  const isCampActive =
    currentRoute.view === 'course-camp' ||
    currentRoute.view === 'module-kitchen' ||
    currentRoute.view === 'level';

  const isQuranActive = currentRoute.view === 'course-quran';
  const isPolEconActive = currentRoute.view === 'course-political-economy';

  return (
    <>
      {/* Backdrop when open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-[2px] transition-opacity"
        />
      )}

      {/* Floating Edge Toggle Button (always visible, toggles open/close) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="floating-side-drawer"
        aria-label={isOpen ? 'إغلاق القائمة الجانبية' : 'فتح القائمة الجانبية'}
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center justify-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white shadow-lg border border-teal-800/40 rounded-l-xl px-2.5 py-4 transition-transform duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-900 ${
          isOpen ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <Menu className="w-4 h-4" />
        <span className="text-[11px] font-bold [writing-mode:vertical-rl] tracking-wide select-none">
          القائمة
        </span>
      </button>

      {/* Collapsible Floating Side Drawer */}
      <aside
        id="floating-side-drawer"
        aria-label="القائمة الجانبية السريعة"
        aria-hidden={!isOpen}
        className={`fixed top-4 bottom-4 right-4 z-50 w-72 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ease-out ${
          isOpen
            ? 'translate-x-0 opacity-100 visible pointer-events-auto'
            : 'translate-x-6 opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-2 bg-slate-50">
          <div>
            <p className="text-sm font-extrabold text-slate-900">منصة الأستاذ للإنجليزية</p>
            <p className="text-[11px] text-slate-500">التنقل السريع في الموقع</p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="إغلاق القائمة"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1 text-sm">
          <a
            href={routeToPath({ view: 'about' })}
            onClick={(e) => handleLinkClick(e, { view: 'about' })}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold transition-colors ${
              currentRoute.view === 'about'
                ? 'bg-teal-50 text-teal-900 border border-teal-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Info className="w-4 h-4 text-teal-700 shrink-0" />
            <span>عن المنصة</span>
          </a>

          <a
            href={routeToPath({ view: 'methodology' })}
            onClick={(e) => handleLinkClick(e, { view: 'methodology' })}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold transition-colors ${
              currentRoute.view === 'methodology'
                ? 'bg-teal-50 text-teal-900 border border-teal-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Compass className="w-4 h-4 text-teal-700 shrink-0" />
            <span>منهجنا</span>
          </a>

          {/* Courses with nested branch */}
          <div className="pt-1">
            <div
              className={`flex items-center justify-between rounded-xl transition-colors ${
                isCourseRoute
                  ? 'bg-teal-50/70 text-teal-900 border border-teal-200/80'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <a
                href={routeToPath({ view: 'courses' })}
                onClick={(e) => handleLinkClick(e, { view: 'courses' })}
                className="flex-1 flex items-center gap-3 px-3.5 py-2.5 font-bold"
              >
                <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                <span>الكورسات</span>
              </a>
              <button
                type="button"
                onClick={() => setCoursesExpanded((prev) => !prev)}
                aria-label={coursesExpanded ? 'طي قائمة الكورسات' : 'عرض الكورسات المتاحة'}
                aria-expanded={coursesExpanded}
                className="p-2.5 text-slate-500 hover:text-teal-800 cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    coursesExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {coursesExpanded && (
              <div className="mt-1.5 mr-4 pr-3 border-r-2 border-slate-200 space-y-1">
                <a
                  href={routeToPath({ view: 'course-camp' })}
                  onClick={(e) => handleLinkClick(e, { view: 'course-camp' })}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    isCampActive
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>الحياة اليومية في المعسكرات</span>
                  <ChevronLeft className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </a>

                <a
                  href={routeToPath({ view: 'course-quran', moduleId: null })}
                  onClick={(e) => handleLinkClick(e, { view: 'course-quran', moduleId: null })}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-colors leading-relaxed ${
                    isQuranActive
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>حقيبة الدعم الفني والمهني لمعلمي القرآن</span>
                  <ChevronLeft className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </a>

                <a
                  href={routeToPath({ view: 'course-political-economy', termId: null })}
                  onClick={(e) =>
                    handleLinkClick(e, { view: 'course-political-economy', termId: null })
                  }
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-colors leading-relaxed ${
                    isPolEconActive
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>المصطلحات السياسية والاقتصادية</span>
                  <ChevronLeft className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </a>
              </div>
            )}
          </div>

          <div className="my-2 border-t border-slate-200" />

          <a
            href={routeToPath({ view: 'register' })}
            onClick={(e) => handleLinkClick(e, { view: 'register' })}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold transition-colors ${
              currentRoute.view === 'register'
                ? 'bg-teal-700 text-white'
                : 'text-teal-900 bg-teal-50/70 hover:bg-teal-100 border border-teal-200/70'
            }`}
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span>سجل معانا</span>
          </a>

          <a
            href={routeToPath({ view: 'contact' })}
            onClick={(e) => handleLinkClick(e, { view: 'contact' })}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold transition-colors ${
              currentRoute.view === 'contact'
                ? 'bg-teal-50 text-teal-900 border border-teal-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Mail className="w-4 h-4 text-teal-700 shrink-0" />
            <span>اتصل بنا</span>
          </a>
        </nav>

        <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, { view: 'home' })}
            className="font-bold text-slate-700 hover:text-teal-800"
          >
            العودة للرئيسية
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </aside>
    </>
  );
};
