import { useState } from 'react';

interface DayShift {
  id: number;
  day: string;
  start: string;
  end: string;
}

export const CourierSchedule = () => {
  
  const [shifts, setShifts] = useState<DayShift[]>([
    { id: 1, day: 'Monday', start: '09:00', end: '17:00' }
  ]);


  const addDay = () => {
    setShifts([...shifts, { id: Date.now(), day: 'Monday', start: '09:00', end: '17:00' }]);
  };


  const removeDay = (id: number) => {
    setShifts(shifts.filter(shift => shift.id !== id));
  };

  
  const updateShift = (id: number, field: keyof DayShift, value: string) => {
    setShifts(shifts.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const saveToSystem = () => {
    console.log("Saving Schedule Data:", shifts);
    alert("Schedule Saved Successfully!");
    
  };

  return (
    <div className="p-10 max-w-4xl mx-auto font-sans">
      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Working Days</h2>
          <button 
            onClick={addDay}
            className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md"
          >
            + Add Day
          </button>
        </div>

        <div className="space-y-4">
          {shifts.map((shift) => (
            <div key={shift.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 animate-fadeIn">
              {/* Day Selection */}
              <select 
                value={shift.day}
                onChange={(e) => updateShift(shift.id, 'day', e.target.value)}
                className="flex-1 bg-white border border-gray-200 rounded-lg p-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
              >
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              
             
              <select 
                value={shift.start}
                onChange={(e) => updateShift(shift.id, 'start', e.target.value)}
                className="w-28 bg-white border border-gray-200 rounded-lg p-2 text-sm text-gray-700"
              >
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
              </select>

              <span className="text-gray-400">-</span>

           
              <select 
                value={shift.end}
                onChange={(e) => updateShift(shift.id, 'end', e.target.value)}
                className="w-28 bg-white border border-gray-200 rounded-lg p-2 text-sm text-gray-700"
              >
                <option value="17:00">17:00</option>
                <option value="18:00">18:00</option>
                <option value="19:00">19:00</option>
              </select>

              <button 
                onClick={() => removeDay(shift.id)}
                className="p-2 text-red-300 hover:text-red-500 transition-colors"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <button 
  onClick={saveToSystem}
  className="w-full mt-10 bg-blue-600 text-white py-4 rounded-xl font-bold"
>
  Save Schedule
</button>
      </div>
    </div>
  );
};