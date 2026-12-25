import "./globals.css";
import AdminSidebar from "@/components/admin/Sidebar";

export default function AdminLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 overflow-y-auto p-6">
          <nav className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 mb-4">
            <h1 className="text-2xl font-bold text-navy-600">Church Management System</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-navy-600">Admin</span>
              <button className="p-1 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
                Profile
              </button>
            </div>
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}