export default function DepartmentsPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-600">Departments & Workers</h2>
          <p className="text-sm text-navy-500">
            Manage departments, assign workers, track duty rosters and certifications.
          </p>
        </div>
        <button className="btn btn-primary">Create Department</button>
      </div>

      {/* Department overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Departments</p>
          <p className="text-2xl font-bold text-navy-800">8</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Workers</p>
          <p className="text-2xl font-bold text-blue-600">45</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Volunteers</p>
          <p className="text-2xl font-bold text-green-600">120</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Duty Rosters</p>
          <p className="text-2xl font-bold text-amber-600">12</p>
        </div>
      </div>

      {/* Departments list */}
      <div className="card">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Departments</h4>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="text-navy-600 font-semibold">Department</th>
                <th className="text-navy-600 font-semibold">Leader</th>
                <th className="text-navy-600 font-semibold">Members</th>
                <th className="text-navy-600 font-semibold">Branch</th>
                <th className="text-navy-600 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Choir", "Pastor John Adebayo", "32", "Headquarters"],
                ["Ushering", "Deaconess Sarah Okafor", "18", "Headquarters"],
                ["Media", "Brother Michael Eze", "12", "Headquarters"],
                ["Children's Church", "Sister Grace Okonkwo", "25", "Headquarters"],
                ["Evangelism", "Pastor David Babalola", "20", "Headquarters"],
              ].map(([dept, leader, members, branch], i) => (
                <tr key={i} className="hover:bg-navy-50">
                  <td className="font-medium text-navy-700">{dept}</td>
                  <td className="text-navy-500">{leader}</td>
                  <td className="text-navy-500">{members}</td>
                  <td className="text-navy-500">{branch}</td>
                  <td className="text-right">
                    <button className="text-navy-600 hover:text-navy-800 mr-2">Workers</button>
                    <button className="text-navy-600 hover:text-navy-800">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Workers */}
      <div className="card mt-6">
        <h4 className="text-lg font-bold text-navy-600 mb-4">Workers Directory</h4>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="text-navy-600 font-semibold">Name</th>
                <th className="text-navy-600 font-semibold">Role</th>
                <th className="text-navy-600 font-semibold">Department</th>
                <th className="text-navy-600 font-semibold">Phone</th>
                <th className="text-navy-600 font-semibold">Employment Type</th>
                <th className="text-navy-600 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1,2,3,4,5].map((i) => (
                <tr key={i} className="hover:bg-navy-50">
                  <td className="font-medium text-navy-700">Worker {i}</td>
                  <td className="text-navy-500">Choir Leader</td>
                  <td className="text-navy-500">Choir</td>
                  <td className="text-navy-500">+234 80X XXX XXXX</td>
                  <td className="text-navy-500">Volunteer</td>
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
