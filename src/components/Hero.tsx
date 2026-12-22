import { useState } from 'react';
import { ArrowRight, Flower2 } from 'lucide-react';

const DESKTOP_HERO_IMAGE =
  'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/12/Gemini_Generated_Image_fb618e7c720cf6f4-scaled.jpeg';
const MOBILE_HERO_IMAGE =
  'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-10_47_28-PM.png';

export default function Hero() {
  const [useFallback, setUseFallback] = useState(false);

  return (
    <section className="relative w-full bg-[#FDFBF7] pt-24 overflow-hidden">
      {/* Full Size / Full Width Image with Button Overlaid */}
      <div className="w-full relative">
        {useFallback ? (
          <img
            src="/hero-banner.png"
            alt="Siam Noir Thai Spa & Massage"
            className="w-full h-auto block"
          />
        ) : (
          <picture className="block w-full">
            <source media="(min-width: 768px)" srcSet={DESKTOP_HERO_IMAGE} />
            <img
              src={MOBILE_HERO_IMAGE}
              alt="Siam Noir Thai Spa & Massage"
              className="w-full h-auto block"
              onError={() => setUseFallback(true)}
            />
          </picture>
        )}

        {/* Discover Our Services Button on Image */}
        <div className="absolute bottom-6 sm:bottom-10 md:bottom-16 inset-x-0 flex justify-center z-10 px-4">
          <a 
            href="#services" 
            className="inline-flex items-center p-1.5 pr-8 sm:pr-10 bg-gradient-to-r from-[#14291B]/95 to-[#1E3B29]/95 backdrop-blur-md rounded-full group hover:brightness-110 hover:scale-[1.03] transition-all shadow-[0_12px_28px_rgba(0,0,0,0.6)] border border-[#C8A86B]/60"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#E6DCC3] to-[#C8A86B] rounded-full flex items-center justify-center shrink-0 mr-4 group-hover:scale-105 transition-transform shadow-md">
              <div className="w-11 h-11 rounded-full border border-white/40 flex items-center justify-center">
                <Flower2 size={20} className="text-[#14291B]" strokeWidth={1.5} />
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[#C8A86B] text-[9px] tracking-[0.2em] uppercase font-bold leading-tight">Discover</span>
              <span className="text-white text-[13px] sm:text-[14px] tracking-[0.15em] uppercase font-bold leading-tight mt-0.5">Our Services</span>
            </div>
            <ArrowRight size={18} className="text-[#C8A86B] ml-8 sm:ml-12 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
