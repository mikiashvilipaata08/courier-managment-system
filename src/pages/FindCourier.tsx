export const FindCourier = () => {
  const couriers = [
    { id: 1, name: 'Jane Smith', vehicle: 'Bike', status: 'Available' },
    { id: 2, name: 'Bob Wilson', vehicle: 'Car', status: 'On Delivery' }
  ];

  return (
    <div className="p-10 font-sans">
      <h1 className="text-2xl font-bold mb-8">Find a Courier</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {couriers.map((c) => (
          <div key={c.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full"></div>
            <div>
              <p className="font-bold">{c.name}</p>
              <p className="text-xs text-gray-400">{c.vehicle}</p>
              <span className="text-[10px] bg-green-100 text-green-600 px-2 py-1 rounded mt-2 inline-block font-bold uppercase">{c.status}</span>
            </div>
            <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold">Request</button>
          </div>
        ))}
      </div>
    </div>
  );
};