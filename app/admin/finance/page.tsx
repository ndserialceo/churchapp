export default function FinancePage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-600">Finance Management</h2>
          <p className="text-sm text-navy-500">
            Track tithes, offerings, pledges, budgets, and expenses across branches.
          </p>
        </div>
        <button className="btn btn-primary">Add Transaction</button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Total Income</p>
          <p className="text-3xl font-bold text-navy-800">₦5,200,000</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Total Expenses</p>
          <p className="text-3xl font-bold text-red-600">₦1,150,000</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-navy-600 mb-1">Net Balance</p>
          <p className="text-3xl font-bold text-green-600">₦4,050,000</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input type="text" className="input" placeholder="Search transactions..." />
        <select className="input">
          <option>All Types</option>
          <option>Income</option>
          <option>Expense</option>
        </select>
        <select className="input">
          <option>All Branches</option>
          <option>Headquarters</option>
          <option>Branch 2</option>
        </select>
        <button className="btn btn-secondary">Filter</button>
      </div>

      {/* Transactions table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="text-navy-600 font-semibold">Date</th>
                <th className="text-navy-600 font-semibold">Type</th>
                <th className="text-navy-600 font-semibold">Category</th>
                <th className="text-navy-600 font-semibold">Amount</th>
                <th className="text-navy-600 font-semibold">Branch</th>
                <th className="text-navy-600 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1,2,3,4,5].map((i) => (
                <tr key={i} className="hover:bg-navy-50">
                  <td>2024-09-0{i}</td>
                  <td>{i % 2 === 0 ? "Income" : "Expense"}</td>
                  <td>{i % 2 === 0 ? "Tithe" : "Utility"}</td>
                  <td className={i % 2 === 0 ? "text-green-600" : "text-red-600"}>₦{(i * 25000).toLocaleString()}</td>
                  <td>Headquarters</td>
                  <td className="text-right">
                    <button className="text-navy-600 hover:text-navy-800 mr-2">Edit</button>
                    <button className="text-red-600 hover:text-red-800">Delete</button>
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
