import { Clock, MapPin, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1a432b] rounded-3xl overflow-hidden shadow-2xl relative text-center">
          
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center items-center">
              <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">READY TO RELAX?</h2>
              <p className="text-green-100 mb-10 text-sm leading-relaxed max-w-md mx-auto">
                Book your appointment today and indulge in the ultimate relaxation experience.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-8 mb-10 justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-green-200 uppercase tracking-wider font-bold mb-1">Open Daily</p>
                    <p className="text-white text-xs">10:00 AM - 11:00 PM</p>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-green-200 uppercase tracking-wider font-bold mb-1">Location</p>
                    <p className="text-white text-xs">Siam Noir<br/>No. 94-1, Jalan SS15/4,<br/>Subang Jaya, 47500 Selangor</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="bg-[#122e1d] p-12 lg:p-16 flex flex-col justify-center items-center text-center">
               <button className="bg-white text-[#1a432b] px-10 py-5 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-3 tracking-widest uppercase mb-4 w-full justify-center shadow-xl text-xs">
                 Book Now <ArrowRight size={20} />
               </button>
               <p className="text-green-200 text-xs italic">Walk-in Welcome!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
