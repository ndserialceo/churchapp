import "./globals.css";

export default function DashboardLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-navy-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-7-7h7m-7 7h7m-3 7h3m-7-7h3m-7 7h3"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-navy-600">ChMS</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="/dashboard" className="text-sm text-navy-600 hover:text-navy-800">Dashboard</a>
          <a href="/admin" className="text-sm text-navy-600 hover:text-navy-800">Admin</a>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-navy-600">
            Welcome, Admin
          </span>
          <button
            onClick={() => {}}
            className="p-1 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Profile
          </button>
        </div>
      </nav>

      <main className="p-4">
        {children}
      </main>
    </div>
  );
}