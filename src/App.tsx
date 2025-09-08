import React, { useEffect, useState } from 'react';
import { AddTripForm } from './components/AddTripForm';
import { TripList } from './components/TripList';
import { BalanceSummary } from './components/BalanceSummary';
import { PaymentForm } from './components/PaymentForm';
import { PaymentList } from './components/PaymentList';
import { Link } from 'react-router-dom';
import { HomeIcon, CarIcon, CreditCardIcon } from 'lucide-react';
export interface Trip {
  id: string;
  date: string;
  note?: string;
}
export interface Payment {
  id: string;
  amount: number;
  date: string;
  note?: string;
}
export function App() {
  const [trips, setTrips] = useState<Trip[]>(() => {
    const savedTrips = localStorage.getItem('carpool-trips');
    return savedTrips ? JSON.parse(savedTrips) : [];
  });
  const [payments, setPayments] = useState<Payment[]>(() => {
    const savedPayments = localStorage.getItem('carpool-payments');
    return savedPayments ? JSON.parse(savedPayments) : [];
  });
  const [activeTab, setActiveTab] = useState<'trips' | 'payments'>('trips');
  useEffect(() => {
    localStorage.setItem('carpool-trips', JSON.stringify(trips));
  }, [trips]);
  useEffect(() => {
    localStorage.setItem('carpool-payments', JSON.stringify(payments));
  }, [payments]);
  const addTrip = (trip: Trip) => {
    setTrips([...trips, trip]);
  };
  const deleteTrip = (id: string) => {
    setTrips(trips.filter(trip => trip.id !== id));
  };
  const addPayment = (payment: Payment) => {
    setPayments([...payments, payment]);
  };
  const deletePayment = (id: string) => {
    setPayments(payments.filter(payment => payment.id !== id));
  };
  return <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center">
            <CarIcon className="mr-2" size={24} />
            Bessone's Rides
          </h1>
          <Link to="/" className="text-gray-600 hover:text-blue-600 flex items-center">
            <HomeIcon size={20} className="mr-1" />
            <span>Home</span>
          </Link>
        </div>
      </header>
      <div className="max-w-3xl mx-auto py-8 px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <BalanceSummary trips={trips} payments={payments} />
        </div>
        <div className="flex border-b border-gray-200 mb-6">
          <button onClick={() => setActiveTab('trips')} className={`flex items-center py-3 px-6 border-b-2 font-medium text-sm ${activeTab === 'trips' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <CarIcon size={18} className="mr-2" />
            Trips
          </button>
          <button onClick={() => setActiveTab('payments')} className={`flex items-center py-3 px-6 border-b-2 font-medium text-sm ${activeTab === 'payments' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <CreditCardIcon size={18} className="mr-2" />
            Payments
          </button>
        </div>
        {activeTab === 'trips' ? <>
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <CarIcon size={18} className="mr-2 text-blue-600" />
                Add New Trip
              </h2>
              <AddTripForm onAddTrip={addTrip} />
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <CarIcon size={18} className="mr-2 text-blue-600" />
                Trip History
              </h2>
              <TripList trips={trips} onDeleteTrip={deleteTrip} />
            </div>
          </> : <>
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <CreditCardIcon size={18} className="mr-2 text-blue-600" />
                Record Payment
              </h2>
              <PaymentForm onAddPayment={addPayment} />
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <CreditCardIcon size={18} className="mr-2 text-blue-600" />
                Payment History
              </h2>
              <PaymentList payments={payments} onDeletePayment={deletePayment} />
            </div>
          </>}
      </div>
    </div>;
}