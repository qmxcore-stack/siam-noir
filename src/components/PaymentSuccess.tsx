import React, { useEffect, useState } from 'react';
import { CheckCircle, Home } from 'lucide-react';

export default function PaymentSuccess() {
  const [billCode, setBillCode] = useState('');

  useEffect(() => {
    // get bill code from URL if passed by ToyyibPay
    const params = new URLSearchParams(window.location.search);
    const code = params.get('billcode');
    if (code) {
      setBillCode(code);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-[#f0eee6] max-w-lg w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-green-600" size={40} />
        </div>
        
        <h1 className="text-3xl font-serif font-bold text-[#1a432b] mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Thank you for choosing Siam Noir. Your booking has been confirmed and payment was received successfully.
        </p>

        {billCode && (
          <div className="bg-gray-50 p-4 rounded-xl mb-8 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Transaction Ref:</p>
            <p className="font-mono font-bold text-[#1a432b]">{billCode}</p>
          </div>
        )}

        <button 
          onClick={() => window.location.href = '/'}
          className="inline-flex items-center justify-center gap-2 bg-[#1a432b] text-white px-8 py-4 rounded-full font-bold tracking-wider text-sm hover:bg-[#122e1d] transition-colors w-full"
        >
          <Home size={18} /> Return to Homepage
        </button>
      </div>
    </div>
  );
}
