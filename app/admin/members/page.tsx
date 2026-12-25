import "./globals.css";

export default function MembersPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-600">Members</h2>
          <p className="text-sm text-navy-500">
            Manage your church membership directory
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {}}
        >
          Add Member
        </button>
      </div>

      {/* Member stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-sm text-navy-500 mb-1">Total Members</p>
          <p className="text-2xl font-bold text-navy-800">1,240</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-500 mb-1">Active</p>
          <p className="text-2xl font-bold text-green-600">980</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-500 mb-1">This Month</p>
          <p className="text-2xl font-bold text-blue-600">45</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-500 mb-1">Inactive</p>
          <p className="text-2xl font-bold text-red-600">215</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <svg className="w-4 h-4 absolute left-3 top-3 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input type="text" className="input pl-10" placeholder="Search members by name, email, phone..." />
          </div>
          <select className="input">
            <option>All Branches</option>
            <option>Headquarters</option>
            <option>Branch 2</option>
          </select>
          <select className="input">
            <option>All Departments</option>
            <option>Choir</option>
            <option>Ushering</option>
            <option>Media</option>
          </select>
          <button className="btn btn-primary">Export CSV</button>
        </div>
      </div>

      {/* Member table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="text-navy-600 font-semibold">Photo</th>
                <th className="text-navy-600 font-semibold">Name</th>
                <th className="text-navy-600 font-semibold">Email</th>
                <th className="text-navy-600 font-semibold">Phone</th>
                <th className="text-navy-600 font-semibold">Branch</th>
                <th className="text-navy-600 font-semibold">Department</th>
                <th className="text-navy-600 font-semibold">Status</th>
                <th className="text-navy-600 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1,2,3,4,5].map((i) => (
                <tr key={i} className="hover:bg-navy-50">
                  <td>
                    <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center text-navy-600 font-medium">
                      M{i}
                    </div>
                  </td>
                  <td className="font-medium text-navy-700">Member {i} Name</td>
                  <td className="text-navy-500">member{i}@church.com</td>
                  <td className="text-navy-500">+234 80X XXX XXXX</td>
                  <td className="text-navy-500">Headquarters</td>
                  <td className="text-navy-500">Choir</td>
                  <td>
                    <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                      Active
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="text-navy-600 hover:text-navy-800 mr-2">View</button>
                    <button className="text-navy-600 hover:text-navy-800">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}