import Link from "next/link";

const stats = [
  {
    label: "Total Members",
    value: "1,240",
    change: "+12%",
    trend: "up",
    color: "navy",
  },
  {
    label: "First Timers",
    value: "48",
    change: "+8",
    trend: "up",
    color: "blue",
  },
  {
    label: "New Converts",
    value: "12",
    change: "+3",
    trend: "up",
    color: "green",
  },
  {
    label: "Attendance Rate",
    value: "78%",
    change: "-5%",
    trend: "down",
    color: "amber",
  },
];

export default function AnalyticsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div key={stat.label} className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-navy-600 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-navy-800">{stat.value}</p>
            </div>
            <div
              className={`p-2 rounded bg-${stat.color}-100`}
            >
              <svg
                className={`w-5 h-5 text-${stat.color}-500`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3"
                />
              </svg>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <span
              className={`text-xs font-medium ${
                stat.trend === "up" ? "text-green-600" : "text-red-600"
              }`}
            >
              {stat.trend === "up" ? "↑" : "↓"} {stat.change}
            </span>
            <span className="text-xs text-navy-500">
              vs last month
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}