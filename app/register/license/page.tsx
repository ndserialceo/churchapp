import { prisma } from "@/lib/prisma";

export default async function LicensePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-navy-600 mb-6">
          Get a License Key
        </h1>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-navy-600 mb-4">
            How to get a license
          </h2>
          <p className="text-sm text-navy-500 mb-4">
            Contact the Super Admin to generate a license key for your church.
            You'll receive a license key like "CHMS-XXXX-XXXX-XXXX-XXXX".
          </p>
          <div className="space-y-3">
            <p className="text-sm text-navy-500">
              • License keys are valid for 30, 90, 180, or 365 days
            </p>
            <p className="text-sm text-navy-500">
              • Each key can be activated once
            </p>
            <p className="text-sm text-navy-500">
              • The license defines your plan's features and limits
            </p>
            <p className="text-sm text-navy-500">
              • Never share your license key publicly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}