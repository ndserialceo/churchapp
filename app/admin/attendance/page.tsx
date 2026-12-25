import "./globals.css";

export default function AttendancePage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-600">Attendance Management</h2>
          <p className="text-sm text-navy-500">
            Track service attendance across branches
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {}}
        >
          Record Attendance
        </button>
      </div>

      {/* Today's services */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <h3 className="text-sm text-navy-500 mb-1">Today's Service</h3>
          <p className="text-3xl font-bold text-navy-800">147</p>
          <p className="text-sm text-navy-400">Total Attendance</p>
        </div>
        <div className="card p-4">
          <h3 className="text-sm text-navy-500 mb-1">Children's Church</h3>
          <p className="text-3xl font-bold text-green-600">34</p>
          <p className="text-sm text-navy-400">Attendees</p>
        </div>
        <div className="card p-4">
          <h3 className="text-sm text-navy-500 mb-1">Workers</h3>
          <p className="text-3xl font-bold text-amber-600">22</p>
          <p className="text-sm text-navy-400">On Duty</p>
        </div>
      </div>

      {/* Attendance methods */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-6 text-center">
          <svg className="w-8 h-8 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3M7 7h.01M7 3h5c.552 0 1.04.213 1.414.594l2-2a1.989 1.989 0 011.004-.177l2.107 2.107a1.99 1.99 0 01.062 1.643l-2.107 2.107a1.99 1.99 0 01-.177 1.005l-2-2a1.989 1.989 0 01-.177-1.005l-2.107-2.107a1.989 1.989 0 01-.062-1.643l2-2a1.989 1.989 0 011.004.177l2.107-2.107a1.99 1.99 0 01.98.137l2.107 2.107c.326.366.453.748.453 1.195V6a1 1 0 01-1 1h-2a1 1 0 01-1-1V4a1 1 0 01.239-.461l2.266 1.133a1.939 1.939 0 00.887.373l2.212-2.186a1.94 1.94 0 00.27-.193l2.185 2.185z"/>
            </path>
          </svg>
          <h4 className="text-xl font-bold">QR Check-In</h4>
          <p className="text-sm mt-2 text-navy-500">Scan member QR code</p>
        </div>
        <div className="card p-6 text-center">
          <svg className="w-8 h-8 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2-2m-2-2v10a1 1 0 01-1 1h-3M7 7h.01M7 3h5c.552 0 1.04.213 1.414.594l2-2a1.989 1.989 0 011.004-.177l2.107 2.107a1.99 1.99 0 011.004.177l2.107 2.107a1.99 1.99 0 01.062 1.643l-2.107 2.107a1.99 1.99 0 01-.177 1.005l-2-2a1.989 1.989 0 01-.177-1.005l-2.107-2.107a1.989 1.989 0 01-.062-1.643l2-2a1.989 1.989 0 011.004.177l2.107-2.107a1.99 1.99 0 01.98.137l2.107 2.107c.326.366.453.748.453 1.195V6a1 1 0 01-1 1h-2a1 1 0 01-1-1V4a1 1 0 01.239-.461l2.266 1.133a1.939 1.939 0 00.887.373l2.212-2.186a1.94 1.94 0 00.27-.193l2.185 2.185z"/>
            </path>
          </svg>
          <h4 className="text-xl font-bold">Manual Entry</h4>
          <p className="text-sm mt-2 text-navy-500">Quick attendance recording</p>
        </div>
        <div className="card p-6 text-center">
          <svg className="w-8 h-8 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v6a2 2 0 002-2H5a2 2 0 00-2 2v-6a2 2 0 00-2-2H5a2 2 0 00-2 2m14 0v6a2 2 0 01-2 2h-2a2 2 0 01-2-2v-6a2 2 0 012-2m0 0l-5.5 3.38a1.964 1.964 0 01-.6 1.26l1.321 1.678a1.939 1.939 0 01-.237.784l-2.418.6a1.964 1.964 0 00-.603.076l-.273 1.85a1.939 1.939 0 01-.417.19l-1.32-.855a1.964 1.964 0 00-.229-.558l1.758-3.086a1.939 1.939 0 01.168-.668l1.321-1.678a1.964 1.964 0 01.6 1.26L21 15v-6a2 2 0 012-2h2a2 2 0 012 2z"/>
            </path>
          </svg>
          <h4 className="text-xl font-bold">CSV Import</h4>
          <p className="text-sm mt-2 text-navy-500">Import from Excel/CSV</p>
        </div>
        <div className="card p-6 text-center">
          <svg className="w-8 h-8 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0h2m-3 0h3m-3 0h2m-6 12a2 2 0 01-2 2H7a2 2 0 01-2-2v-8.14m5.56-.32a2 2 0 01.177-.63l1.849-1.4a2 2 0 011.6 0l1.849 1.4m3.5-3.075a2 2 0 00-.177-.63l-1.849-1.4a2 2 0 01-1.6 0l-1.849 1.4M9.3 5.32l1.849-1.4a2 2 0 011.6 0l1.849 1.4m3.5-3.075a2 2 0 00-.177-.63l-1.849-1.4a2 2 0 01-1.6 0l-1.849 1.4M9.3 5.32l-1.849-1.4a2 2 0 01-1.6 0l-1.849 1.4M13 21v-6a2 2 0 012-2h2a2 2 0 012 2v6m0 0l3.788-1.355a1.959 1.959 0 01.406.298l1.58 1.066m0 0h-.055m-.236-.78l-1.133.615a1.939 1.939 0 01-.299.165l-.315-.056a1.964 1.964 0 01-.3 -.128l-.007-.168m-.967-.438l-1.133-.615a1.939 1.939 0 01-.166-.299l-.056-.315a1.964 1.964 0 01-.128-.3l-.168-.007m-.78-.165l-1.133-.615a1.939 1.939 0 01-.165-.299l-.056-.315a1.964 1.964 0 01-.128-.3l-.007-.168m-1.133-.615l-1.133-.615a1.964 1.964 0 01-.265-.76l-.567-.355a1.939 1.939 0 01-.138-.196m-1.133.615l-1.133.615a1.939 1.939 0 01.165.299l.056.315a1.964 1.964 0 01.3.128l.007.168m4.94 1.58l.567.355a1.939 1.939 0 01.138.196m1.133-.615l-1.133.615a1.964 1.964 0 01-.265.76l-.567.355a1.939 1.939 0 01-.138.196m-1.133.615l-1.133.615a1.964 1.964 0 01-.138.196m1.133-.615l-1.133.615a1.964 1.964 0 01.138.196"/>
            </path>
          </svg>
          <h4 className="text-xl font-bold">Bulk Recording</h4>
          <p className="text-sm mt-2 text-navy-500">Record multiple attendees</p>
        </div>
      </div>

      {/* Attendance reports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <h4 className="text-sm text-navy-500 mb-3">Attendance Trend</h4>
          <div className="h-32 bg-navy-50 rounded overflow-hidden">
            {/* Simple bar representation */}
            <div className="h-full bg-navy-600 w-3/4"></div>
          </div>
        </div>
        <div className="card p-6">
          <h4 className="text-sm text-navy-500 mb-3">Monthly Summary</h4>
          <p className="text-sm text-navy-500">No data available</p>
        </div>
        <div className="card p-6">
          <h4 className="text-sm text-navy-500 mb-3">Absentee Analysis</h4>
          <p className="text-sm text-navy-500">No data available</p>
        </div>
      </div>
    </div>
  );
}