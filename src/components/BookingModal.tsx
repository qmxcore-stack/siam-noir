import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: {
    title: string;
    price: string;
    duration: string;
  } | null;
}

export default function BookingModal({ isOpen, onClose, selectedPackage }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Generate next 7 days for the date selector
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      value: d.toISOString().split('T')[0],
      display: d.toLocaleDateString('en-MY', { weekday: 'short', day: 'numeric', month: 'short' }),
      isToday: i === 0
    };
  });

  const availableTimes = [
    '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM', '08:30 PM'
  ];

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedDate('');
      setSelectedTime('');
      setFormData({ name: '', phone: '', email: '' });
      setError('');
    }
  }, [isOpen]);

  if (!isOpen || !selectedPackage) return null;

  const handleNext = () => {
    if (step === 1) {
      if (!selectedDate || !selectedTime) {
        setError('Please select both a date and time slot.');
        return;
      }
      setError('');
      setStep(2);
    } else if (step === 2) {
      if (!formData.name || !formData.phone || !formData.email) {
        setError('Please fill in all details.');
        return;
      }
      setError('');
      submitBooking();
    }
  };

  const submitBooking = async () => {
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/create-bill', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          packageName: selectedPackage.title,
          packagePrice: selectedPackage.price,
          date: selectedDate,
          time: selectedTime,
          ...formData
        })
      });

      const data = await response.json();

      if (data.success && data.paymentUrl) {
        // Redirect to toyyibPay
        window.location.href = data.paymentUrl;
      } else {
        setError(data.error || 'Failed to create payment bill. Please try again.');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      console.error(err);
      setError('An error occurred while connecting to the payment gateway.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1a432b]/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#f0eee6]">
          <div>
            <h3 className="text-lg font-serif font-bold text-[#1a432b]">Book Your Session</h3>
            <p className="text-xs text-gray-500 mt-1">{selectedPackage.title} • RM {selectedPackage.price} / {selectedPackage.duration}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-6 border border-red-100">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h4 className="font-bold text-[#1a432b] mb-4 flex items-center gap-2 text-sm">
                <Calendar size={18} className="text-[#c2a265]" />
                Select a Free Slot on Calendar
              </h4>
              
              {/* Dates */}
              <div className="flex overflow-x-auto gap-3 pb-4 mb-4 snap-x hide-scrollbar">
                {availableDates.map((date) => (
                  <button
                    key={date.value}
                    onClick={() => setSelectedDate(date.value)}
                    className={`snap-start shrink-0 flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all min-w-[80px] ${
                      selectedDate === date.value 
                        ? 'border-[#1a432b] bg-[#1a432b] text-white shadow-md' 
                        : 'border-[#f0eee6] bg-white text-gray-600 hover:border-[#c2a265]'
                    }`}
                  >
                    <span className="text-xs uppercase tracking-wider font-semibold opacity-80">{date.display.split(' ')[0]}</span>
                    <span className="text-xl font-bold mt-1">{date.display.split(' ')[1]}</span>
                    <span className="text-[10px] uppercase font-medium opacity-80">{date.display.split(' ')[2]}</span>
                  </button>
                ))}
              </div>

              {/* Times */}
              <h4 className="font-bold text-[#1a432b] mb-4 flex items-center gap-2 mt-6">
                <Clock size={18} className="text-[#c2a265]" />
                Available Time Slots
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${
                      selectedTime === time
                        ? 'border-[#1a432b] bg-[#f4f1e8] text-[#1a432b] shadow-sm'
                        : 'border-[#f0eee6] bg-white text-gray-600 hover:border-[#c2a265]'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-4">
              <div className="bg-[#f4f1e8] p-4 rounded-xl mb-6">
                <p className="text-sm text-[#1a432b] font-medium flex justify-between">
                  <span>Date:</span>
                  <span className="font-bold">{selectedDate}</span>
                </p>
                <p className="text-sm text-[#1a432b] font-medium flex justify-between mt-2">
                  <span>Time:</span>
                  <span className="font-bold">{selectedTime}</span>
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <User size={16} />
                  </div>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2a265] focus:border-transparent outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Phone size={16} />
                  </div>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2a265] focus:border-transparent outline-none transition-all"
                    placeholder="e.g. 0123456789"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail size={16} />
                  </div>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#c2a265] focus:border-transparent outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#f0eee6] bg-gray-50">
          <div className="flex justify-between items-center gap-4">
            {step === 2 && (
              <button 
                onClick={() => setStep(1)}
                className="text-sm font-medium text-gray-500 hover:text-[#1a432b] px-4 py-2"
                disabled={isSubmitting}
              >
                Back
              </button>
            )}
            
            <button 
              onClick={handleNext}
              disabled={isSubmitting}
              className={`flex-1 flex items-center justify-center gap-2 bg-[#1a432b] text-white py-3.5 rounded-xl font-bold tracking-wide hover:bg-[#122e1d] transition-colors shadow-lg shadow-[#1a432b]/20 ${step === 1 ? 'ml-auto max-w-[200px]' : ''} disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Processing...
                </>
              ) : step === 1 ? (
                <>
                  Continue
                  <ArrowRight size={18} />
                </>
              ) : (
                <>
                  <CheckCircle2 size={18} />
                  Proceed to Payment
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
