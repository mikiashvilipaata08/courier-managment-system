import { useState, useEffect } from 'react';

interface Shift {
  day: string;
  hours: string;
}

export const CourierPanel = () => {
  const [firstName, setFirstName] = useState('john');
  const [vehicle, setVehicle] = useState('car');
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

 
  useEffect(() => {
    const saved = localStorage.getItem('courier_shifts');
    if (saved) setShifts(JSON.parse(saved));
  }, []);

  const addShift = () => {
    setShifts([...shifts, { day: 'Monday', hours: '09:00 - 17:00' }]);
  };

  const deleteShift = (index: number) => {
    setShifts(shifts.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    localStorage.setItem('courier_shifts', JSON.stringify(shifts));
    localStorage.setItem('courier_vehicle', vehicle);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Courier Profile Setup</h1>
      
      <div className="space-y-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-2">First Name</label>
          <input 
            className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-2">Vehicle Type</label>
          <input 
            className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50"
            placeholder="e.g. Jet Ski"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-2">Your Schedule</label>
          <div className="space-y-3">
            {shifts.map((shift, index) => (
              <div key={index} className="flex gap-4 items-center bg-blue-50 p-3 rounded-lg border border-blue-100">
                <select 
                  className="bg-transparent font-medium text-blue-800"
                  value={shift.day}
                  onChange={(e) => {
                    const newShifts = [...shifts];
                    newShifts[index].day = e.target.value;
                    setShifts(newShifts);
                  }}
                >
                  <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
                  <option>Thursday</option><option>Friday</option>
                </select>
                <input 
                  className="bg-transparent text-blue-600 text-sm"
                  value={shift.hours}
                  onChange={(e) => {
                    const newShifts = [...shifts];
                    newShifts[index].hours = e.target.value;
                    setShifts(newShifts);
                  }}
                />
                <button onClick={() => deleteShift(index)} className="text-red-400 ml-auto">✕</button>
              </div>
            ))}
          </div>
          
          <button 
            onClick={addShift}
            className="mt-4 flex items-center gap-2 text-green-600 font-bold text-sm bg-green-50 px-4 py-2 rounded-lg border border-green-200 hover:bg-green-100"
          >
            + Add Working Day
          </button>
        </div>

        <button 
          onClick={handleSave}
          className="w-full bg-blue-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all"
        >
          {showSuccess ? "✓ Profile Saved!" : "Save Profile"}
        </button>
      </div>
    </div>
  );
};