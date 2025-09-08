import React, { useState } from 'react';
import { Trip } from '../App';
interface AddTripFormProps {
  onAddTrip: (trip: Trip) => void;
}
export function AddTripForm({
  onAddTrip
}: AddTripFormProps) {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;
    const newTrip: Trip = {
      id: Date.now().toString(),
      date,
      note: note.trim() || undefined
    };
    onAddTrip(newTrip);
    setNote('');
  };
  return <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Date
        </label>
        <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
      </div>
      <div>
        <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-1">
          Note (Optional)
        </label>
        <input type="text" id="note" value={note} onChange={e => setNote(e.target.value)} placeholder="Any details about this trip" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200">
        Add Trip
      </button>
    </form>;
}