import "./globals.css";
import { prisma } from "@/lib/prisma";
import AnalyticsCards from "@/components/admin/AnalyticsCards";

export default async function AdminDashboard() {
  const [tenant, members, attendanceToday, incomeToday] = await Promise.all([
    prisma.tenant.findFirst({ where: { subdomain: { not: null } } }),
    prisma.memberProfile.count({ where: { tenantId: "1" } }),
    prisma.attendanceRecord.count({
      where: {
        attendanceSession: { serviceDate: { gte: new Date().toISOString().split('T')[0] } },
      },
    }),
    prisma.financialTransaction.findMany({
      where: {
        type: "income",
        transactionDate: { gte: new Date().toISOString().split('T')[0] },
      },
      select: { amount: true },
    }),
  ]);

  const totalIncome = incomeToday.reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-navy-600 mb-6">Church Admin Dashboard</h2>

      {/* Analytics Cards */}
      <AnalyticsCards />

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Total Members</p>
          <p className="text-3xl font-bold text-navy-800">{members}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Today's Attendance</p>
          <p className="text-3xl font-bold text-green-600">{attendanceToday}</p>
          <p className="text-xs text-navy-500">of {members} members</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Today's Income</p>
          <p className="text-3xl font-bold text-amber-600">₦{totalIncome.toLocaleString()}</p>
          <p className="text-xs text-navy-500">from {incomeToday.length} transactions</p>
        </div>
      </div>

      {/* Action shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <a href="/admin/members" className="card p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-navy-100">
              <svg className="w-5 h-5 text-navy-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-navy-600">Members</p>
              <p className="text-xs text-navy-500">Manage membership</p>
            </div>
          </div>
        </a>
        <a href="/admin/attendance" className="card p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-green-100">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 00-2 2h2a2 2 0 00-2-2zm0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 00-2-2z"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-navy-600">Attendance</p>
              <p className="text-xs text-navy-500">Record today's service</p>
            </div>
          </div>
        </a>
        <a href="/admin/finance" className="card p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-amber-100">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m-4-2v-6l-4 2m0 0V6l-4 2m4 2v6l4-2m-4-2v6l4-2"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-navy-600">Finance</p>
              <p className="text-xs text-navy-500">Today's transactions</p>
            </div>
          </div>
        </a>
        <a href="/admin/events" className="card p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-red-100">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v8a2 2 0 002 2h4a2 2 0 00-2-2V7m-2 0a2 2 0 012-2h-4a2 2 0 00-2 2m0 0V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m2 0a2 2 0 012 2h-4a2 2 0 00-2 2m0 0V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-navy-600">Events</p>
              <p className="text-xs text-navy-500">Upcoming programmes</p>
            </div>
          </div>
        </a>
      </div>

      {/* Recent activity */}
      <div className="card p-6">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Recent Activity</h4>
        <div className="space-y-3 max-h-40 overflow-y-auto">
          <div className="p-4 rounded bg-navy-50 border border-navy-200">
            <p className="text-sm text-navy-600">No recent activity yet</p>
            <p className="text-xs text-navy-400">Start by recording attendance or adding members</p>
          </div>
        </div>
      </div>
    </div>
  );
}
