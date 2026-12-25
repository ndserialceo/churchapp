export default function PastoralPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-600">Pastoral Care</h2>
          <p className="text-sm text-navy-500">
            Prayer requests, counselling appointments, pastoral visits, and follow-ups.
          </p>
        </div>
        <button className="btn btn-primary">Add Request</button>
      </div>

      {/* Prayer requests */}
      <div className="card mb-6">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Prayer Requests</h4>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="p-4 rounded bg-navy-50 border border-navy-200">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-semibold text-navy-700">Request {i}: Family Health</h5>
                <span className="text-xs font-medium bg-red-100 text-red-700 px-2 py-1 rounded">
                  Urgent
                </span>
              </div>
              <p className="text-sm text-navy-500 mb-2">Brother John needs healing for his wife</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-navy-400">Submitted 2 days ago</span>
                <div className="flex gap-2">
                  <button className="text-xs btn btn-secondary">Assign</button>
                  <button className="text-xs btn btn-primary">Answered</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Counselling appointments */}
      <div className="card mb-6">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Upcoming Appointments</h4>
        <div className="space-y-3 max-h-40 overflow-y-auto">
          {[1,2,3].map((i) => (
            <div key={i} className="p-4 rounded bg-green-50 border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-semibold text-navy-700">Counselling {i}</h5>
                <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded">
                  Scheduled
                </span>
              </div>
              <p className="text-sm text-navy-500 mb-2">Member {i} - Personal counselling</p>
              <p className="text-xs text-navy-500">Oct 15, 2024 - 2:00 PM</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pastoral visits */}
      <div className="card">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Recent Visits</h4>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="text-navy-600 font-semibold">Member</th>
                <th className="text-navy-600 font-semibold">Visit Type</th>
                <th className="text-navy-600 font-semibold">Date</th>
                <th className="text-navy-600 font-semibold">Notes</th>
                <th className="text-navy-600 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1,2,3].map((i) => (
                <tr key={i} className="hover:bg-navy-50">
                  <td className="font-medium text-navy-700">Member {i}</td>
                  <td className="text-navy-500">Hospital</td>
                  <td className="text-navy-500">Oct 10, 2024</td>
                  <td className="text-navy-500">Visited with family</td>
                  <td className="text-right">
                    <button className="text-navy-600 hover:text-navy-800">Add Note</button>
                  </td>
                </tr>
              ))}
          </table>
        </div>
      </div>
    </div>
  );
}
