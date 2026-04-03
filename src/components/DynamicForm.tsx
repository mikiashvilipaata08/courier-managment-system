import { useState } from 'react';


interface FormField {
  id: number;
  label: string;
  value: string;
}

export const DynamicForms = () => {

  const [fields, setFields] = useState<FormField[]>([
    { id: 1, label: 'New Field', value: '' }
  ]);

  const addField = () => {
    setFields([...fields, { id: Date.now(), label: 'New Field', value: '' }]);
  };

  const removeField = (id: number) => {
    setFields(fields.filter(field => field.id !== id));
  };

  const handleInputChange = (id: number, newValue: string) => {
    setFields(fields.map(field => 
      field.id === id ? { ...field, value: newValue } : field
    ));
  };

  return (
    <div className="p-10 font-sans max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dynamic Details</h1>
        <button 
          onClick={addField}
          className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Input
        </button>
      </div>

      <div className="space-y-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        {fields.map((field) => (
          <div key={field.id} className="flex gap-4 items-center animate-fadeIn">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
                {field.label}
              </label>
              <input 
                type="text"
                value={field.value}
                onChange={(e) => handleInputChange(field.id, e.target.value)}
                placeholder="Enter information..."
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button 
              onClick={() => removeField(field.id)}
              className="mt-5 p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              title="Delete field"
            >
              ✕
            </button>
          </div>
        ))}

        {fields.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-400 text-sm italic">No custom fields added.</p>
          </div>
        )}

        <button className="w-full mt-6 bg-gray-800 text-white py-3 rounded-xl font-bold hover:bg-black transition-all">
          Save All Data
        </button>
      </div>
    </div>
  );
};