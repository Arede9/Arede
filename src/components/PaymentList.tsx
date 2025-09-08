import React from 'react';
import { Payment } from '../App';
import { TrashIcon } from 'lucide-react';
interface PaymentListProps {
  payments: Payment[];
  onDeletePayment: (id: string) => void;
}
export function PaymentList({
  payments,
  onDeletePayment
}: PaymentListProps) {
  if (payments.length === 0) {
    return <p className="text-gray-500 text-center py-4">
        No payments recorded yet.
      </p>;
  }
  // Sort payments by date (newest first)
  const sortedPayments = [...payments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  const formatCurrency = (amount: number) => {
    return amount.toFixed(2).replace('.', ',') + ' €';
  };
  return <div className="space-y-3">
      {sortedPayments.map(payment => <div key={payment.id} className="flex justify-between items-center p-4 bg-green-50 rounded-md border-l-4 border-green-500">
          <div>
            <div className="flex items-baseline">
              <p className="font-medium text-green-700">
                {formatCurrency(payment.amount)}
              </p>
              <p className="ml-3 text-sm text-gray-600">
                {formatDate(payment.date)}
              </p>
            </div>
            {payment.note && <p className="text-sm text-gray-600 mt-1">{payment.note}</p>}
          </div>
          <button onClick={() => onDeletePayment(payment.id)} className="text-red-500 hover:text-red-700 p-1" aria-label="Delete payment">
            <TrashIcon size={18} />
          </button>
        </div>)}
    </div>;
}