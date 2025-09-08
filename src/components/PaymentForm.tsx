import React, { useState } from 'react';
import { Payment } from '../App';
interface PaymentFormProps {
  onAddPayment: (payment: Payment) => void;
}
export function PaymentForm({
  onAddPayment
}: PaymentFormProps) {
  const [amount, setAmount] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !date || parseFloat(amount) <= 0) return;
    const newPayment: Payment = {
      id: Date.now().toString(),
      amount: parseFloat(amount.replace(',', '.')),
      date,
      note: note.trim() || undefined
    };
    onAddPayment(newPayment);
    setAmount('');
    setNote('');
  };
  return <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
          Amount (€)
        </label>
        <input type="text" id="amount" value={amount} onChange={e => {
        const value = e.target.value;
        // Allow only numbers and one decimal separator
        if (/^[0-9]*[.,]?[0-9]*$/.test(value)) {
          setAmount(value);
        }
      }} placeholder="0,00" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
      </div>
      <div>
        <label htmlFor="payment-date" className="block text-sm font-medium text-gray-700 mb-1">
          Payment Date
        </label>
        <input type="date" id="payment-date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
      </div>
      <div>
        <label htmlFor="payment-note" className="block text-sm font-medium text-gray-700 mb-1">
          Note (Optional)
        </label>
        <input type="text" id="payment-note" value={note} onChange={e => setNote(e.target.value)} placeholder="e.g., Cash payment, Bank transfer" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition duration-200">
        Record Payment
      </button>
    </form>;
}