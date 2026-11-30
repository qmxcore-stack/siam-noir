import React, { useState } from 'react';
import { ArrowRight, Sparkles, Coffee, User, Wind, Flame, Footprints, Flower2, Leaf } from 'lucide-react';
import coupleMassageImg from '../assets/images/couple_massage_spa_1787239347841.jpg';
import BookingModal from './BookingModal';

const packages = [
  {
    id: 'relax',
    title: 'RELAX',
    desc: 'Basic session for stress relief',
    price: '99',
    duration: '60m',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: [
      { icon: <Sparkles size={16} />, text: 'Traditional Thai Massage' },
      { icon: <Coffee size={16} />, text: 'Complimentary Herbal Drink' }
    ]
  },
  {
    id: 'rejuvenate',
    title: 'REJUVENATE',
    desc: 'Complete body recovery package',
    price: '169',
    duration: '90m',
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: [
      { icon: <Wind size={16} />, text: 'Aromatherapy Massage' },
      { icon: <User size={16} />, text: 'Head & Shoulder Massage' },
      { icon: <Coffee size={16} />, text: 'Premium Herbal Drink' }
    ]
  },
  {
    id: 'royal',
    title: 'ROYAL SIAM',
    desc: 'Full luxury spa experience',
    price: '249',
    duration: '120m',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: [
      { icon: <Flame size={16} />, text: 'Hot Stone Massage' },
      { icon: <Footprints size={16} />, text: 'Foot Reflexology' },
      { icon: <Coffee size={16} />, text: 'Herbal Drink & Snacks' }
    ]
  },
  {
    id: 'couple',
    title: 'COUPLE ROOM',
    desc: 'Special package for two',
    price: '349',
    duration: '120m',
    image: coupleMassageImg,
    features: [
      { icon: <Sparkles size={16} />, text: 'Traditional Thai Massage' },
      { icon: <User size={16} />, text: 'Head & Shoulder Massage' },
      { icon: <Footprints size={16} />, text: 'Foot Reflexology' },
      { icon: <Coffee size={16} />, text: 'Herbal Drink & Snacks' }
    ]
  }
];

export default function Pricing() {
  const [selectedPkg, setSelectedPkg] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectPackage = (pkg: any) => {
    setSelectedPkg(pkg);
    setIsModalOpen(true);
  };

  return (
    <section id="packages" className="py-24 bg-[#fdfbf7] relative overflow-hidden">
      {/* Subtle background texture/lighting */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#e8e2d2]/40 via-transparent to-transparent opacity-50 -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#e8e2d2]/40 via-transparent to-transparent opacity-50 -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 relative z-10">
          <div className="inline-flex items-center justify-center gap-2 border border-[#c2a265] text-[#c2a265] px-5 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-6 bg-white/50 backdrop-blur-sm shadow-sm">
            <Flower2 size={14} />
            <span>Special Offers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a432b] mb-4">Our Amazing Packages</h2>
          
          <div className="flex items-center justify-center gap-3 mt-6">
             <div className="w-12 md:w-16 h-[1px] bg-[#c2a265]"></div>
             <div className="w-1.5 h-1.5 rotate-45 bg-[#c2a265]"></div>
             <div className="w-12 md:w-16 h-[1px] bg-[#c2a265]"></div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative z-10">
          
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-[2rem] p-4 sm:p-5 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.06)] border border-[#f0eee6] flex flex-col sm:flex-row gap-6 sm:gap-8 relative hover:shadow-[0_12px_40px_-4px_rgba(0,0,0,0.12)] transition-shadow duration-300">
              
              {pkg.isPopular && (
                <div className="absolute top-8 left-8 sm:top-8 sm:-left-4 bg-[#c2a265] text-white text-[9px] font-bold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg z-30">
                  Most Popular
                </div>
              )}

              {/* Image Section */}
              <div className="w-full sm:w-[40%] h-64 sm:h-auto shrink-0 relative">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover rounded-3xl relative z-10 border border-[#f0eee6]"
                />
              </div>

              {/* Content Section */}
              <div className="flex-1 py-2 sm:py-4 pr-4 sm:pr-6 pl-2 sm:pl-0 flex flex-col justify-between relative z-10 text-center">
                
                <div>
                  {/* Package Header */}
                  <div className="flex flex-col items-center gap-1 mb-4">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#1a432b] tracking-wide">{pkg.title}</h3>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed">{pkg.desc}</p>
                  </div>

                  {/* Price Area */}
                  <div className="flex items-baseline justify-center text-[#1a432b] mb-6">
                    <span className="text-xl font-bold mr-1">RM</span>
                    <span className="text-4xl md:text-5xl font-serif font-bold mr-2">{pkg.price}</span>
                    <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">/ {pkg.duration}</span>
                  </div>

                  {/* Features list */}
                  <div className="flex flex-col w-full mb-8">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className={`flex items-center justify-center gap-4 py-3.5 ${idx !== pkg.features.length - 1 ? 'border-b border-[#e8e2d2]' : ''}`}>
                         <div className="text-[#c2a265] shrink-0">
                            {feat.icon}
                         </div>
                         <span className="text-xs font-semibold text-gray-700">{feat.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <button 
                  onClick={() => handleSelectPackage(pkg)}
                  className="mt-auto w-full bg-[#1a432b] text-white rounded-full py-4 font-bold flex items-center justify-center gap-2 border border-[#1a432b] hover:bg-[#c2a265] hover:border-[#c2a265] transition-all group"
                >
                  <span className="tracking-widest uppercase text-[10px] sm:text-xs">Select Package</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedPackage={selectedPkg} 
      />
    </section>
  );
}
