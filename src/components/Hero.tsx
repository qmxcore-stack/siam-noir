import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Flower2 } from 'lucide-react';
import { IMAGES } from '../lib/images';

type HeroLoadStage = 'webp' | 'retry-webp' | 'fallback-jpg' | 'retry-jpg' | 'failed';

function withRetry(url: string, attempt: number): string {
  return `${url}?retry=${attempt}`;
}

export default function Hero() {
  const [stage, setStage] = useState<HeroLoadStage>('webp');
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  // Verify already-complete state on mount/hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0 && stage === 'webp') {
      setStage('fallback-jpg');
    }
  }, [stage]);

  // Automatically recover if connectivity returns after total failure
  useEffect(() => {
    if (stage !== 'failed') return;
    const handleOnline = () => setStage('webp');
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [stage]);

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleError = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }

    if (stage === 'webp') {
      retryTimerRef.current = window.setTimeout(() => setStage('retry-webp'), 450);
    } else if (stage === 'retry-webp') {
      setStage('fallback-jpg');
    } else if (stage === 'fallback-jpg') {
      retryTimerRef.current = window.setTimeout(() => setStage('retry-jpg'), 900);
    } else {
      setStage('failed');
    }
  };

  const handleLoad = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  };

  const desktopWebp =
    stage === 'retry-webp' ? withRetry(IMAGES.heroDesktop.webp, 1) : IMAGES.heroDesktop.webp;
  const mobileWebp =
    stage === 'retry-webp' ? withRetry(IMAGES.heroMobile.webp, 1) : IMAGES.heroMobile.webp;
  const desktopJpg =
    stage === 'retry-jpg' ? withRetry(IMAGES.heroDesktop.fallback, 2) : IMAGES.heroDesktop.fallback;
  const mobileJpg =
    stage === 'retry-jpg' ? withRetry(IMAGES.heroMobile.fallback, 2) : IMAGES.heroMobile.fallback;

  const useWebpSources = stage === 'webp' || stage === 'retry-webp';

  return (
    <section className="relative w-full bg-[#FDFBF7] pt-24 overflow-hidden">
      {/* Full Size / Full Width Image with Button Overlaid */}
      <div className="w-full relative bg-[#14291B] aspect-[941/1672] md:aspect-[16/9]">
        {stage === 'failed' ? (
          <div
            className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#14291B] to-[#0D1C13] text-[#E6DCC3]"
            role="img"
            aria-label="Siam Noir Thai Spa & Massage"
          >
            <Flower2 size={44} className="text-[#C8A86B] mb-3" strokeWidth={1.25} />
            <span className="font-serif text-xl tracking-[0.2em] uppercase">Siam Noir</span>
          </div>
        ) : (
          <picture className="block w-full h-full">
            {useWebpSources && (
              <source
                media="(min-width: 768px)"
                type="image/webp"
                srcSet={desktopWebp}
              />
            )}
            <source
              media="(min-width: 768px)"
              type="image/jpeg"
              srcSet={desktopJpg}
            />
            {useWebpSources && (
              <source type="image/webp" srcSet={mobileWebp} />
            )}
            <img
              ref={imgRef}
              src={mobileJpg}
              alt="Siam Noir Thai Spa & Massage"
              width={IMAGES.heroMobile.width}
              height={IMAGES.heroMobile.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-cover block"
              onLoad={handleLoad}
              onError={handleError}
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
