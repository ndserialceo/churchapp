export default function EventsPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-600">Events & Programmes</h2>
          <p className="text-sm text-navy-500">
            Manage conferences, conventions, crusades, and special services.
          </p>
        </div>
        <button className="btn btn-primary">Create Event</button>
      </div>

      {/* Event cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {[1,2,3,4,5].map((i) => (
          <div key={i} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <h4 className="font-bold text-navy-700">Event {i}</h4>
              <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2 py-1 rounded">
                Upcoming
              </span>
            </div>
            <p className="text-sm text-navy-500 mb-3">
              Description for event {i}. Conferences, conventions, crusades,
              retreats, seminars, workers' meetings, special services.
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm text-navy-500 mb-4">
              <span>📅 Oct {i}</span>
              <span>👥 {(i * 25)} attendees</span>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 btn btn-secondary text-xs">Register</button>
              <button className="flex-1 btn btn-primary text-xs">Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Event calendar */}
      <div className="card p-6">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Event Calendar</h4>
        <div className="bg-navy-50 rounded-lg p-4 h-64">
          <div className="flex items-center justify-center h-full text-navy-400">
            Calendar view placeholder - upcoming events will display here
          </div>
        </div>
      </div>
    </div>
  );
}
