import React from 'react';
import { Trip, Payment } from '../App';
import { TrendingDownIcon, TrendingUpIcon } from 'lucide-react';
interface BalanceSummaryProps {
  trips: Trip[];
  payments: Payment[];
}
export function BalanceSummary({
  trips,
  payments
}: BalanceSummaryProps) {
  // Constants for calculations
  const PARKING_COST = 10.9;
  const PARKING_SPLIT = PARKING_COST / 2;
  const GAS_COST = 0.51;
  const TOLL_COST = 0.33;
  // Calculate costs
  const tripCount = trips.length;
  const parkingTotal = PARKING_SPLIT * tripCount;
  const gasTotal = GAS_COST * tripCount;
  const tollTotal = TOLL_COST * tripCount;
  const expensesTotal = parkingTotal + gasTotal + tollTotal;
  // Calculate payments
  const paymentsTotal = payments.reduce((sum, payment) => sum + payment.amount, 0);
  // Calculate current balance
  const currentBalance = expensesTotal - paymentsTotal;
  const formatCurrency = (amount: number) => {
    return amount.toFixed(2).replace('.', ',') + ' €';
  };
  return <div>
      <h2 className="text-xl font-bold text-center mb-4">Current Balance</h2>
      <div className="text-center mb-6">
        <p className={`text-3xl font-bold ${currentBalance > 0 ? 'text-red-600' : currentBalance < 0 ? 'text-green-600' : 'text-gray-600'}`}>
          {formatCurrency(currentBalance)}
        </p>
        <p className="text-sm text-gray-600">
          {currentBalance > 0 ? <span className="flex items-center justify-center">
              <TrendingUpIcon size={16} className="text-red-600 mr-1" />
              Amount you owe
            </span> : currentBalance < 0 ? <span className="flex items-center justify-center">
              <TrendingDownIcon size={16} className="text-green-600 mr-1" />
              You've overpaid
            </span> : "You're all settled up!"}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600 mb-1">
            Total Expenses
          </h3>
          <p className="text-xl font-semibold text-blue-700">
            {formatCurrency(expensesTotal)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {tripCount} trips recorded
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Total Paid</h3>
          <p className="text-xl font-semibold text-green-700">
            {formatCurrency(paymentsTotal)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {payments.length} payments made
          </p>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Number of trips:</span>
          <span className="font-medium">{tripCount}</span>
        </div>
        <div className="flex justify-between">
          <span>
            Parking ({formatCurrency(PARKING_SPLIT)} × {tripCount}):
          </span>
          <span className="font-medium">{formatCurrency(parkingTotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>
            Gas ({formatCurrency(GAS_COST)} × {tripCount}):
          </span>
          <span className="font-medium">{formatCurrency(gasTotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>
            Tolls ({formatCurrency(TOLL_COST)} × {tripCount}):
          </span>
          <span className="font-medium">{formatCurrency(tollTotal)}</span>
        </div>
        <div className="h-px bg-gray-200 my-2"></div>
        <div className="flex justify-between font-semibold">
          <span>Total Expenses:</span>
          <span>{formatCurrency(expensesTotal)}</span>
        </div>
        <div className="flex justify-between text-green-700">
          <span>Total Payments:</span>
          <span>-{formatCurrency(paymentsTotal)}</span>
        </div>
        <div className="h-px bg-gray-200 my-2"></div>
        <div className="flex justify-between font-bold">
          <span>Current Balance:</span>
          <span className={currentBalance > 0 ? 'text-red-600' : currentBalance < 0 ? 'text-green-600' : ''}>
            {formatCurrency(currentBalance)}
          </span>
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-4">
        <p>
          Calculation: Parking (€{PARKING_COST.toFixed(2)} ÷ 2) + Gas (€
          {GAS_COST.toFixed(2)}) + Tolls (€{TOLL_COST.toFixed(2)}) per trip
        </p>
      </div>
    </div>;
}