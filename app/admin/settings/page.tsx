export default function SettingsPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-navy-600 mb-6">Church Settings</h2>

      <div className="space-y-6">
        {/* Church Profile */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-navy-600 mb-4">Church Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Church Name</label>
              <input className="input" placeholder="Your Church Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Subdomain</label>
              <input className="input" placeholder="e.g., gracechapel" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Denomination</label>
              <input className="input" placeholder="e.g., Baptist, Catholic, Anglican" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Currency</label>
              <select className="input">
                <option>NGN (Nigerian Naira)</option>
                <option>USD</option>
                <option>EUR</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary mt-4">Save Profile</button>
        </div>

        {/* Communication */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-navy-600 mb-4">Communication Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded bg-navy-50">
              <div>
                <p className="font-medium text-navy-600">Email Notifications</p>
                <p className="text-sm text-navy-500">Receive email alerts for important events</p>
              </div>
              <button className="btn btn-secondary">Configure</button>
            </div>
            <div className="flex items-center justify-between p-3 rounded bg-navy-50">
              <div>
                <p className="font-medium text-navy-600">SMS Alerts</p>
                <p className="text-sm text-navy-500">Enable SMS notifications for services</p>
              </div>
              <button className="btn btn-secondary">Configure</button>
            </div>
            <div className="flex items-center justify-between p-3 rounded bg-navy-50">
              <div>
                <p className="font-medium text-navy-600">WhatsApp Business</p>
                <p className="text-sm text-navy-500">Connect WhatsApp Business API</p>
              </div>
              <button className="btn btn-secondary">Configure</button>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-navy-600 mb-4">Security</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded bg-red-50">
              <div>
                <p className="font-medium text-red-600">Two-Factor Authentication</p>
                <p className="text-sm text-navy-500">Add an extra layer of security</p>
              </div>
              <button className="btn btn-primary">Enable</button>
            </div>
            <div className="flex items-center justify-between p-3 rounded bg-navy-50">
              <div>
                <p className="font-medium text-navy-600">Session Management</p>
                <p className="text-sm text-navy-500">View and terminate active sessions</p>
              </div>
              <button className="btn btn-secondary">Manage</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
