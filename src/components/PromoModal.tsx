import { useState, useEffect } from 'react';
import { X, Crown, Sparkles, Tag, Leaf, Calendar, Gift, Heart } from 'lucide-react';
import ReliableImage from './ReliableImage';
import { IMAGES } from '../lib/images';

export default function PromoModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show pop up after 2 seconds (save in sessionStorage to prevent it from showing every refresh)
    const hasSeenPromo = sessionStorage.getItem('hasSeenPromo');
    if (!hasSeenPromo) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('hasSeenPromo', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 bg-black/70 backdrop-blur-sm transition-opacity overflow-y-auto">
      <div 
        className="relative w-full max-w-[480px] my-auto mx-auto rounded-[2rem] overflow-hidden bg-[#F9F7F1] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section */}
        <div className="relative h-[280px] flex flex-col items-center justify-center text-center">
           {/* Background Image & Overlay */}
           <div className="absolute inset-0">
             <ReliableImage
               asset={IMAGES.spaRelax}
               alt="Spa Treatment"
               className="w-full h-full object-cover"
               priority
             />
             <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#14291B]/80 to-[#14291B]"></div>
           </div>
           
           {/* Close Button */}
           <button 
             onClick={handleClose}
             className="absolute top-5 right-5 z-20 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white hover:border-white transition-all backdrop-blur-sm"
           >
             <X size={16} strokeWidth={1.5} />
           </button>

           {/* Header Content */}
           <div className="relative z-10 flex flex-col items-center mt-2">
             {/* Logo Icon */}
             <div className="w-12 h-12 rounded-full border border-[#C8A86B] flex items-center justify-center mb-3">
               <Crown className="text-[#C8A86B]" size={22} strokeWidth={1.5} />
             </div>
             
             {/* Brand Text */}
             <h2 className="text-[#C8A86B] font-serif text-xl tracking-[0.2em] uppercase mb-1">Siam Noir</h2>
             <h1 className="text-white font-serif text-3xl md:text-4xl tracking-widest uppercase mb-4">Membership</h1>
             
             {/* Decorative Divider */}
             <div className="flex items-center gap-3 text-[#C8A86B] opacity-80 mb-4">
               <div className="w-12 h-px bg-current"></div>
               <div className="w-1.5 h-1.5 rotate-45 border border-current"></div>
               <div className="w-12 h-px bg-current"></div>
             </div>
             
             <p className="text-white/90 text-[13px] tracking-wide">
               Exclusive benefits. Better you. <span className="text-[#C8A86B]">✨</span>
             </p>
           </div>

           {/* Curved Bottom Edge SVG */}
           <svg 
             viewBox="0 0 1440 120" 
             className="absolute bottom-[-1px] left-0 w-full h-[40px] md:h-[50px] z-20" 
             preserveAspectRatio="none"
           >
             <path d="M0,0 Q720,120 1440,0 L1440,120 L0,120 Z" fill="#F9F7F1" />
             <path d="M0,0 Q720,120 1440,0" fill="none" stroke="#C8A86B" strokeWidth="3" />
           </svg>
        </div>
        
        {/* Main Content Area */}
        <div className="px-6 md:px-8 pb-8 relative z-10 flex flex-col items-center">
          
          {/* Subtle Watermark Leaves */}
          <div className="absolute top-10 -left-12 text-[#C8A86B] opacity-[0.06] rotate-[20deg] pointer-events-none">
            <Leaf size={200} strokeWidth={0.5} />
          </div>
          <div className="absolute top-10 -right-12 text-[#C8A86B] opacity-[0.06] -rotate-[20deg] pointer-events-none transform scale-x-[-1]">
            <Leaf size={200} strokeWidth={0.5} />
          </div>

          <p className="text-center text-[#14291B] text-[13px] md:text-sm font-medium mb-7 max-w-[280px] mt-2 relative z-10 leading-relaxed">
            Register for our exclusive membership today and enjoy <span className="text-[#C8A86B] font-bold">great savings</span> on every treatment.
          </p>

          {/* Price Card */}
          <div className="relative w-full max-w-[360px] bg-white border border-[#C8A86B] rounded-[1.25rem] p-6 shadow-sm mb-8 z-10 mx-auto">
            
            {/* Ribbon "BEST VALUE" */}
            <div className="absolute -top-3 left-6 w-12 z-20 drop-shadow-md">
              <div className="bg-[#C8A86B] text-[#14291B] w-full pt-3 pb-1 text-center rounded-t-[2px]">
                <div className="text-[9px] font-bold tracking-widest leading-tight">BEST<br/>VALUE</div>
                <div className="text-[10px] mt-1 text-[#14291B]">★</div>
              </div>
              <div className="w-0 h-0 border-l-[24px] border-l-[#C8A86B] border-r-[24px] border-r-[#C8A86B] border-b-[12px] border-b-transparent"></div>
            </div>
            
            <div className="text-center mt-3">
              {/* ONLY Divider */}
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="w-8 h-px bg-[#E6DCC3]"></div>
                <div className="text-[#C8A86B] text-[11px] font-bold tracking-[0.2em] uppercase">ONLY</div>
                <div className="w-8 h-px bg-[#E6DCC3]"></div>
              </div>
              
              {/* Price */}
              <div className="flex justify-center items-baseline text-[#14291B] mb-4">
                <span className="text-2xl font-bold font-serif mr-2">RM</span>
                <span className="text-7xl font-bold font-serif leading-none tracking-tight">50</span>
                <span className="text-sm font-medium ml-1">/yearly</span>
              </div>
              
              <div className="w-12 h-px bg-[#E6DCC3] mx-auto mb-4 relative">
                 <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border border-[#C8A86B] bg-white"></div>
              </div>
              
              {/* Discount Info */}
              <div className="flex items-center justify-center gap-4">
                 <div className="w-12 h-12 rounded-full border border-[#E6DCC3] flex items-center justify-center bg-gray-50/50">
                    <Tag className="text-[#C8A86B]" size={20} strokeWidth={1.5} />
                 </div>
                 <div className="text-left text-[#14291B]">
                    <div className="text-[17px] font-medium leading-tight">
                      Discount <span className="text-[#C8A86B] font-bold text-xl">20%</span>
                    </div>
                    <div className="text-[15px] font-medium">Every Session</div>
                 </div>
              </div>
            </div>

            {/* Badge "MORE SAVINGS MORE YOU" */}
            <div className="absolute -bottom-6 -right-5 w-[100px] h-[100px] bg-[#14291B] rounded-full flex items-center justify-center shadow-lg z-30">
              <div className="absolute inset-1 rounded-full border border-[#C8A86B]"></div>
              <div className="w-[82px] h-[82px] rounded-full border border-dashed border-[#C8A86B]/60 flex flex-col items-center justify-center text-center p-1">
                <Sparkles size={12} className="text-[#C8A86B] mb-1" />
                <span className="text-[#C8A86B] text-[8px] font-bold tracking-widest leading-[1.2] uppercase">More<br/>Savings</span>
                <div className="w-6 h-[1px] bg-[#C8A86B]/40 my-1"></div>
                <span className="text-[#C8A86B] text-[8px] font-bold tracking-widest leading-[1.2] uppercase">More You</span>
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-4 gap-2 w-full mb-10 z-10 max-w-[400px]">
             {/* Benefit 1 */}
             <div className="flex flex-col items-center text-center">
               <div className="mb-2.5 text-[#4A5D50]"> <Leaf size={22} strokeWidth={1.5} /> </div>
               <h4 className="text-[9px] font-bold text-[#14291B] tracking-wider uppercase mb-1.5 leading-tight">Exclusive<br/>Discounts</h4>
               <p className="text-[9px] text-[#4A5D50] leading-tight px-1">20% off<br/>every session</p>
             </div>
             {/* Benefit 2 */}
             <div className="flex flex-col items-center text-center">
               <div className="mb-2.5 text-[#4A5D50]"> <Calendar size={22} strokeWidth={1.5} /> </div>
               <h4 className="text-[9px] font-bold text-[#14291B] tracking-wider uppercase mb-1.5 leading-tight">Priority<br/>Booking</h4>
               <p className="text-[9px] text-[#4A5D50] leading-tight px-1">Book earlier,<br/>relax better</p>
             </div>
             {/* Benefit 3 */}
             <div className="flex flex-col items-center text-center">
               <div className="mb-2.5 text-[#4A5D50]"> <Gift size={22} strokeWidth={1.5} /> </div>
               <h4 className="text-[9px] font-bold text-[#14291B] tracking-wider uppercase mb-1.5 leading-tight">Member<br/>Rewards</h4>
               <p className="text-[9px] text-[#4A5D50] leading-tight px-1">Special treats<br/>just for you</p>
             </div>
             {/* Benefit 4 */}
             <div className="flex flex-col items-center text-center">
               <div className="mb-2.5 text-[#4A5D50]"> <Heart size={22} strokeWidth={1.5} /> </div>
               <h4 className="text-[9px] font-bold text-[#14291B] tracking-wider uppercase mb-1.5 leading-tight">Birthday<br/>Treat</h4>
               <p className="text-[9px] text-[#4A5D50] leading-tight px-1">A little extra<br/>love for you</p>
             </div>
          </div>

          {/* Call to Action Button */}
          <div className="w-full max-w-[320px] flex flex-col items-center z-10">
             <button 
               onClick={handleClose}
               className="w-full bg-gradient-to-b from-[#1E3B29] to-[#0D1C13] text-white py-3.5 rounded-full font-bold tracking-[0.15em] text-xs uppercase shadow-[0_8px_20px_-6px_rgba(20,41,27,0.6)] border border-[#C8A86B]/40 flex items-center justify-center gap-2 hover:brightness-110 transition-all mb-4 group"
             >
               <Sparkles size={14} className="text-[#C8A86B] group-hover:scale-110 transition-transform" />
               Claim Offer Now
             </button>
             
             <button 
               onClick={handleClose} 
               className="text-[#8C938E] hover:text-[#14291B] text-[11px] font-medium transition-colors"
             >
               No thanks, maybe later
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

