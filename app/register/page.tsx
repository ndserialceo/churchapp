import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function RegisterPage({
  searchParams,
}: { searchParams: { license?: string } }) {
  const licenseKey = searchParams.license;

  if (!licenseKey) {
    redirect("/register/license");
  }

  const license = await prisma.license.findUnique({
    where: { key: licenseKey },
    include: {
      church: true,
      subscription: true,
    },
  });

  if (!license || license.status !== "ISSUED") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-navy-600">Invalid License</h2>
          <p className="text-navy-500">The license key is invalid or has already been activated.</p>
          <a href="/register/license" className="text-navy-600 underline">
            Get a new license
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-navy-600 mb-6">
          Register Your Church - License: {licenseKey}
        </h1>

        <div className="card p-6 mb-6">
          <h2 className="text-lg font-semibold text-navy-600 mb-4">License Details</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Plan:</strong> {license.planType}</p>
            <p><strong>Validity:</strong> {license.validityDays} days</p>
            <p><strong>Max Branches:</strong> {license.maxBranches}</p>
            <p><strong>Max Users:</strong> {license.maxUsers}</p>
            <p><strong>Max Members:</strong> {license.maxMembers}</p>
          </div>
        </div>

        <form action="/api/register" method="POST" className="space-y-4">
          <input type="hidden" name="licenseId" value={license.id} />
          <input type="hidden" name="tenantId" value={license.church?.id || ""} />

          <div>
            <label className="block text-sm font-medium text-navy-600 mb-2">
              Church Name
            </label>
            <input
              name="name"
              className="input"
              required
              placeholder="Enter your church name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-600 mb-2">
              Subdomain
            </label>
            <input
              name="subdomain"
              className="input"
              required
              placeholder="e.g., gracechapel"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-600 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              className="input"
              required
              placeholder="admin@yourchurch.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-600 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="input"
              required
              placeholder="Create password"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-600 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              className="input"
              required
              placeholder="Confirm password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
          >
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
}