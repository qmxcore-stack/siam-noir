import { Users, Star, ThumbsUp, Calendar } from 'lucide-react';
import ReliableImage from './ReliableImage';
import { IMAGES } from '../lib/images';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          
          <div className="w-full max-w-4xl mx-auto mb-16 relative">
            <div className="rounded-3xl overflow-hidden aspect-[21/9]">
              <ReliableImage
                asset={IMAGES.spaRelax}
                alt="Spa Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <p className="text-[#1a432b] font-semibold tracking-widest uppercase text-xs mb-4">About Siam Noir</p>
            <h2 className="text-3xl md:text-4xl font-serif text-[#1a432b] mb-6">
              Your Sanctuary of Peace & Wellness
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-16">
              Siam Noir - Thai Spa & Massage offers a premium spa experience 
              with an authentic Thai touch. We believe in balancing the body 
              and mind through refreshing therapies and a calming environment.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm text-[#1a432b] mb-4">
                  <Users size={24} />
                </div>
                <span className="text-2xl font-serif font-bold text-[#1a432b] mb-2">1000+</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Happy Clients</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm text-[#1a432b] mb-4">
                  <Calendar size={24} />
                </div>
                <span className="text-2xl font-serif font-bold text-[#1a432b] mb-2">5+</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Years Exp.</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm text-[#1a432b] mb-4">
                  <Star size={24} />
                </div>
                <span className="text-2xl font-serif font-bold text-[#1a432b] mb-2">4.9</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Google Rating</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm text-[#1a432b] mb-4">
                  <ThumbsUp size={24} />
                </div>
                <span className="text-2xl font-serif font-bold text-[#1a432b] mb-2">100%</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Satisfaction</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
