import React from 'react';
import { Link } from 'react-router-dom';
import { CarIcon, UsersIcon, CalculatorIcon } from 'lucide-react';
export function LandingPage() {
  return <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      <header className="py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-600 flex items-center">
            <CarIcon className="mr-2" size={28} />
            Bessone's Rides
          </h1>
        </div>
      </header>
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Track Your Carpool Expenses Effortlessly
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Split costs fairly, keep track of trips, and manage your payments
            all in one place.
          </p>
          <Link to="/tracker" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Get Started
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl w-full">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <CarIcon className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Track Trips</h3>
            <p className="text-gray-600">
              Record each carpool day with optional notes for easy reference.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalculatorIcon className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Calculate Costs</h3>
            <p className="text-gray-600">
              Automatically calculate parking, gas, and toll expenses.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <UsersIcon className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Manage Payments</h3>
            <p className="text-gray-600">
              Keep track of payments made and see your current balance.
            </p>
          </div>
        </div>
      </main>
      <footer className="py-6 px-4 text-center text-gray-500">
        <p>
          &copy; {new Date().getFullYear()} Bessone's Rides. All rights
          reserved.
        </p>
      </footer>
    </div>;
}