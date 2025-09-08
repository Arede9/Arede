import React from 'react';
import { Trip } from '../App';
import { TrashIcon } from 'lucide-react';
interface TripListProps {
  trips: Trip[];
  onDeleteTrip: (id: string) => void;
}
export function TripList({
  trips,
  onDeleteTrip
}: TripListProps) {
  if (trips.length === 0) {
    return <p className="text-gray-500 text-center py-4">No trips recorded yet.</p>;
  }
  // Sort trips by date (newest first)
  const sortedTrips = [...trips].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  return <div className="space-y-3">
      {sortedTrips.map(trip => <div key={trip.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
          <div>
            <p className="font-medium">{formatDate(trip.date)}</p>
            {trip.note && <p className="text-sm text-gray-600">{trip.note}</p>}
          </div>
          <button onClick={() => onDeleteTrip(trip.id)} className="text-red-500 hover:text-red-700 p-1" aria-label="Delete trip">
            <TrashIcon size={18} />
          </button>
        </div>)}
    </div>;
}