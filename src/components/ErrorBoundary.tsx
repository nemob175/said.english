import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Application Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6"
        >
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4">
            <h1 className="text-lg font-extrabold text-slate-900">
              حدث عطل غير متوقع أثناء تحميل الصفحة
            </h1>
            <p className="text-sm text-slate-600">
              يمكنك إعادة تحميل الصفحة لاستئناف التصفح بشكل طبيعي.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-10 px-5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
            >
              إعادة التحميل
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
