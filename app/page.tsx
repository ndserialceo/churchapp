import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [tenantCount, licenseCount] = await Promise.all([
    prisma.tenant.count(),
    prisma.license.count(),
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-navy-800 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h1 className="text-4xl font-bold">
            Complete Church Management for Nigerian Churches
          </h1>
          <p className="mt-4 text-navy-200 text-lg">
            Membership, attendance, finance, communication, and multi-branch
            coordination — all in one secure platform. Built for Nigerian
            operational realities, from small fellowships to denominational
            headquarters.
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="/register"
              className="inline-block bg-amber-500 px-6 py-3 rounded font-semibold text-navy-900 hover:bg-amber-400"
            >
              Register Your Church
            </a>
            <a
              href="/login"
              className="inline-block border border-white/40 px-6 py-3 rounded font-semibold hover:bg-white/10"
            >
              Sign In
            </a>
          </div>
          <div className="mt-10 flex gap-8 text-center">
            <div>
              <p className="text-3xl font-bold">{tenantCount}</p>
              <p className="text-navy-300 text-sm">Registered Churches</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{licenseCount}</p>
              <p className="text-navy-300 text-sm">Licenses Issued</p>
            </div>
            <div>
              <p className="text-3xl font-bold">NGN</p>
              <p className="text-navy-300 text-sm">Default Currency</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <h2 className="text-2xl font-bold text-center text-navy-800">
          Everything your church needs
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Membership Management", "Registers, transfers, families, duplicate detection, QR membership cards, and bulk import from Excel/CSV."],
            ["Attendance Tracking", "QR check-in, multiple services per day, trends, absentee alerts, and children's church tracking."],
            ["Financial Accountability", "Tithes, offerings, pledges, budgets, approval workflows, and branch-level consolidation."],
            ["Multi-Branch Control", "Headquarters oversight, branch performance dashboards, and member transfers between branches."],
            ["Events & Programmes", "Conferences, conventions, crusades, and retreats with registration, budgets, and reports."],
            ["Pastoral Care", "Prayer requests, counselling appointments, welfare, and confidential follow-up records."],
            ["Communications", "SMS, email, and WhatsApp Business API via your own providers, with delivery tracking."],
            ["Workers & Duty Rosters", "Workers' database, training records, duty rosters, and department coordination."],
            ["Reports & Analytics", "PDF, Excel, and CSV exports across every module, with branch filters and date ranges."],
          ].map(([title, desc]) => (
            <div key={title} className="border border-gray-200 rounded-lg p-5">
              <h3 className="font-semibold text-navy-700">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t bg-gray-50 py-8 text-center text-sm text-gray-500">
        Church Management SaaS Platform — Deployable on Vercel with
        subdomain-based tenant isolation.
      </footer>
    </main>
  );
}