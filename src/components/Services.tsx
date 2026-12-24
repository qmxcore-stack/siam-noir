import { ReactNode, useState } from 'react';
import { ArrowRight, User, Droplet, Circle, Footprints, Smile, Users, X } from 'lucide-react';
import { services } from '../data';
import ReliableImage from './ReliableImage';

const iconMap: Record<string, ReactNode> = {
  'user': <User size={24} />,
  'droplet': <Droplet size={24} />,
  'circle': <Circle size={24} />,
  'footprints': <Footprints size={24} />,
  'smile': <Smile size={24} />,
  'users': <Users size={24} />
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <p className="text-[#1a432b] font-semibold tracking-widest uppercase text-xs mb-4">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1a432b]">Our Signature Services</h2>
          <div className="flex justify-center mt-6">
             <div className="w-12 h-px bg-[#c2a265]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all flex flex-col group">
              <div className="relative h-64 overflow-hidden shrink-0">
                <ReliableImage
                  asset={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative flex justify-center -mt-6 z-10 shrink-0">
                <div className="bg-[#1a432b] text-white w-12 h-12 rounded-full flex items-center justify-center border-4 border-white">
                  {iconMap[service.icon]}
                </div>
              </div>
              <div className="pt-6 pb-8 px-8 text-center flex-1 flex flex-col justify-between">
                <h3 className="text-base font-bold text-[#1a432b] mb-6">{service.title}</h3>
                
                <button 
                  onClick={() => setSelectedService(service)}
                  className="mx-auto flex items-center gap-2 text-xs font-bold text-[#c2a265] uppercase tracking-widest hover:text-[#1a432b] transition-colors"
                >
                  Learn More <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal / Popup */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
          <div 
            className="bg-white w-full max-w-lg rounded-3xl overflow-hidden relative shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 z-20 w-8 h-8 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
            >
              <X size={18} />
            </button>
            
            {/* Image */}
            <div className="h-48 sm:h-64 relative shrink-0">
              <ReliableImage
                asset={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 flex items-end gap-4">
                <div className="bg-white text-[#1a432b] w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                  {iconMap[selectedService.icon]}
                </div>
                <h3 className="text-white font-serif text-xl sm:text-2xl font-bold pb-1 text-left leading-tight">{selectedService.title}</h3>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              <h4 className="text-[#c2a265] font-bold text-[10px] tracking-widest uppercase mb-3 text-left">Service Details</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-8 text-left">
                {selectedService.description}
              </p>
              
              <a href="#location" onClick={() => setSelectedService(null)} className="w-full bg-[#1a432b] text-white py-4 rounded-full flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest hover:bg-[#c2a265] transition-colors">
                Book This Service
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
