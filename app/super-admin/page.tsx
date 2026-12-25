import "./globals.css";

export default function SuperAdminPage() {
  const [licenseKey, setLicenseKey] = React.useState("");
  const [churchName, setChurchName] = React.useState("");
  const [planType, setPlanType] = React.useState("STARTER");
  const [validityDays, setValidityDays] = React.useState("365");
  const [maxBranches, setMaxBranches] = React.useState("1");
  const [maxUsers, setMaxUsers] = React.useState("50");
  const [maxMembers, setMaxMembers] = React.useState("500");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const plans: PlanType[] = ["STARTER", "GROWTH", "ENTERPRISE"];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("/api/super-admin/generate-license", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          churchName,
          planType,
          validityDays: parseInt(validityDays),
          maxBranches: parseInt(maxBranches),
          maxUsers: parseInt(maxUsers),
          maxMembers: parseInt(maxMembers),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to generate license");
        return;
      }

      setLicenseKey(data.licenseKey);
      setSuccess(`License key generated: ${data.licenseKey}`);
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-navy-600 mb-6">
          Super Admin Dashboard
        </h1>

        {error && (
          <div className="alert alert-error mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success mb-6">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 mb-8">
          {/* Church Details */}
          <div className="card p-6">
            <h2 className="text-lg font-medium text-navy-600 mb-4">
              Church Details
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy-600 mb-2">
                  Church Name
                </label>
                <input
                  value={churchName}
                  onChange={(e) => setChurchName(e.target.value)}
                  className="input"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy-600 mb-2">
                    Plan Type
                  </label>
                  <select
                    value={planType}
                    onChange={(e) => setPlanType(e.target.value)}
                    className="input"
                  >
                    {plans.map((plan) => (
                      <option key={plan} value={plan}>
                        {plan}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-600 mb-2">
                    Validity (Days)
                  </label>
                  <input
                    type="number"
                    value={validityDays}
                    onChange={(e) =>
                      setValidityDays(e.target.value)
                    }
                    className="input"
                    min="1"
                    max="3650"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy-600 mb-2">
                    Max Branches
                  </label>
                  <input
                    type="number"
                    value={maxBranches}
                    onChange={(e) => setMaxBranches(e.target.value)}
                    className="input"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-600 mb-2">
                    Max Users
                  </label>
                  <input
                    type="number"
                    value={maxUsers}
                    onChange={(e) => setMaxUsers(e.target.value)}
                    className="input"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-600 mb-2">
                    Max Members
                  </label>
                  <input
                    type="number"
                    value={maxMembers}
                    onChange={(e) => setMaxMembers(e.target.value)}
                    className="input"
                    min="1"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`btn btn-primary w-full ${isGenerating ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isGenerating ? "Generating..." : "Generate License Key"}
              </button>
            </form>
          </div>

          {/* Generated License */}
          {licenseKey && (
            <div className="card p-6">
              <h3 className="text-lg font-medium text-navy-600 mb-4">
                License Key
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-amber-500">
                  {licenseKey}
                </span>
                <button
                  onClick={() => navigator.clipboard.writeText(licenseKey)}
                  className="text-sm text-amber-600 hover:underline"
                >
                  Copy
                </button>
              </div>
              <p className="text-sm text-navy-500 mt-2">
                Share this key with the church administrator to register the church.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Type for plan types
type PlanType = "STARTER" | "GROWTH" | "ENTERPRISE";