export const AdminDashboard = () => {
  return (
    <div className="p-10 font-sans">
      <h1 className="text-2xl font-bold mb-8">System Overview</h1>
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-xs font-bold uppercase">Total Users</p>
          <p className="text-3xl font-black text-blue-600">1,284</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-xs font-bold uppercase">Active Couriers</p>
          <p className="text-3xl font-black text-green-600">45</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-xs font-bold uppercase">Pending Requests</p>
          <p className="text-3xl font-black text-yellow-600">12</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase">
            <tr>
              <th className="p-4 px-8">Latest Activity</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-gray-50">
              <td className="p-4 px-8 font-medium">New Courier Registered</td>
              <td className="p-4 text-gray-500">Courier</td>
              <td className="p-4 text-blue-500 font-bold">Just now</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};