export const UserProfile = () => {
  return (
    <div className="p-10 max-w-4xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-8 text-gray-800">My Profile</h1>
      
      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-6 mb-10">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center border-2 border-dashed border-blue-200 text-blue-400">
            <span className="text-2xl">↑</span>
          </div>
          <button className="text-sm font-bold text-gray-500 hover:text-blue-500">Change Profile Image</button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 text-gray-400">First Name</label>
            <input className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700" defaultValue="paata" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 text-gray-400">Last Name</label>
            <input className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700" defaultValue="mikiashvili" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 text-gray-400">Email</label>
            <input className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700" defaultValue="mikiashvili@gmail.com" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 text-gray-400">Address</label>
            <input className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700" defaultValue="rustaveli street 13" />
          </div>
        </div>

        <button className="mt-10 w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
          Save Changes
        </button>
      </div>
    </div>
  );
};