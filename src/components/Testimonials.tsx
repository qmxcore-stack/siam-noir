import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data';
import ReliableImage from './ReliableImage';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <p className="text-[#1a432b] font-semibold tracking-widest uppercase text-xs mb-4">What Our Clients Say</p>
          <div className="flex justify-center mt-4">
             <div className="w-12 h-px bg-[#c2a265]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] relative flex flex-col items-center text-center">
              <Quote className="absolute top-6 left-1/2 -translate-x-1/2 text-[#faf9f6] w-16 h-16 -z-10" />
              <p className="text-sm text-gray-600 italic mb-8 relative z-10 leading-relaxed">
                "{t.quote}"
              </p>
              
              <div className="flex flex-col items-center mt-auto">
                <ReliableImage
                  asset={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#f0eee6]"
                  pictureClassName="block mb-4"
                />
                <div className="flex gap-1 mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#1a432b] text-[#1a432b]" />
                  ))}
                </div>
                <h4 className="font-bold text-[#1a432b] text-xs uppercase tracking-wider">- {t.name}</h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
