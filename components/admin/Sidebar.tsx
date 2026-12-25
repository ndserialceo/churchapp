import Link from "next/link";
import { usePathname } from "next/navigation";

const sidebarItems = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3"/>
      </svg>
    ),
  },
  {
    label: "Members",
    href: "/admin/members",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3"/>
      </svg>
    ),
  },
  {
    label: "Attendance",
    href: "/admin/attendance",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 00-2 2h2a2 2 0 00-2-2zm0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 00-2-2z"/>
      </svg>
    ),
  },
  {
    label: "Finance",
    href: "/admin/finance",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m-4-2v-6l-4 2m0 0V6l-4 2m4 2v6l4-2m-4-2v6l4-2"/>
      </svg>
    ),
  },
  {
    label: "Events",
    href: "/admin/events",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v8a2 2 0 002 2h4a2 2 0 00-2-2V7m-2 0a2 2 0 012-2h-4a2 2 0 00-2 2m0 0V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m2 0a2 2 0 012 2h-4a2 2 0 00-2 2m0 0V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m10 0a2 2 0 012 2h-4a2 2 0 00-2 2m0 0V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m10 0a2 2 0 012 2h-4a2 2 0 00-2 2m0 0V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
      </svg>
    ),
  },
  {
    label: "Departments",
    href: "/admin/departments",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3"/>
      </svg>
    ),
  },
  {
    label: "Pastoral Care",
    href: "/admin/pastoral",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253z"/>
      </svg>
    ),
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.389-1.756 2.815 0l2.317 6.924a1 1 0 00.667.631l5.278.942a1 1 0 01.587 1.447l-4.088 4.092a1.002 1.002 0 00-.212.631l1.942 5.392a1 1 0 01-.189 1.191l-5.278.942a1 1 0 00-.633.631l-2.317 6.924a1 1 0 01-1.898 0L4.695 15.699a1 1 0 00-.631-.667L1.05 9.23a1 1 0 01-.189-1.19l1.942-5.392a1 1 0 01.189-1.191L4.05 4.23a1 1 0 00.317-1.384z"/>
      </svg>
    ),
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-navy-600 flex-shrink-0 p-4">
      <div className="text-white mb-8 text-center">
        <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3M7 7h.01M7 3h5c.552 0 1.04.213 1.414.594l2-2a1.989 1.989 0 011.004-.177l2.107 2.107a1.99 1.99 0 01.062 1.643l-2.107 2.107a1.99 1.99 0 01-.177 1.005l-2-2a1.989 1.989 0 01-.177-1.005l-2.107-2.107a1.989 1.989 0 01-.062-1.643l2-2a1.989 1.989 0 011.004.177l2.107-2.107a1.99 1.99 0 01.98.137l2.107 2.107c.326.366.453.748.453 1.195V6a1 1 0 01-1 1h-2a1 1 0 01-1-1V4a1 1 0 01.239-.461l2.266 1.133a1.939 1.939 0 00.887.373l2.212-2.186a1.94 1.94 0 00.27-.193l2.185 2.185z"/>
        </svg>
        <h2 className="text-xl font-bold">ChMS</h2>
        <p className="text-xs text-navy-300">Church Management System</p>
      </div>

      <nav className="space-y-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center px-3 py-2 rounded transition-colors text-white ${
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-white/20"
                : "hover:bg-white/10"
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}