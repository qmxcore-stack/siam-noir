import React, { useEffect, useRef, useState } from 'react';
import { Flower2 } from 'lucide-react';
import type { ImageAsset } from '../lib/images';

type LoadStage = 'picture' | 'retry-picture' | 'fallback-only' | 'retry-fallback' | 'failed';

interface ReliableImageProps {
  asset: ImageAsset;
  alt: string;
  className?: string;
  pictureClassName?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  isLogo?: boolean;
}

function appendRetryParam(url: string, attempt: number): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}retry=${attempt}`;
}

export default function ReliableImage({
  asset,
  alt,
  className = '',
  pictureClassName = 'block w-full h-full',
  style,
  priority = false,
  isLogo = false,
}: ReliableImageProps) {
  const [stage, setStage] = useState<LoadStage>('picture');
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  // Reset state if asset changes (e.g. switching selected service in modal)
  useEffect(() => {
    setStage('picture');
    setLoaded(false);
  }, [asset.webp, asset.fallback]);

  // Handle already-cached / already-complete images immediately after mount/hydration
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else if (stage === 'picture') {
        setStage('fallback-only');
      }
    }
  }, [stage, asset.webp, asset.fallback]);

  // Recover automatically if connection returns after a failure
  useEffect(() => {
    if (stage !== 'failed') return;
    const handleOnline = () => {
      setStage('picture');
      setLoaded(false);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [stage]);

  // Cleanup pending retry timer on unmount
  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleLoad = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    setLoaded(true);
  };

  const handleError = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }

    if (stage === 'picture') {
      retryTimerRef.current = window.setTimeout(() => {
        setStage('retry-picture');
      }, 450);
    } else if (stage === 'retry-picture') {
      setStage('fallback-only');
    } else if (stage === 'fallback-only') {
      retryTimerRef.current = window.setTimeout(() => {
        setStage('retry-fallback');
      }, 900);
    } else {
      setStage('failed');
    }
  };

  if (stage === 'failed') {
    if (isLogo) {
      return (
        <span
          className={`inline-flex items-center gap-2 font-serif font-bold tracking-widest uppercase text-[#1a432b] ${className}`}
          style={style}
          role="img"
          aria-label={alt}
        >
          <Flower2 size={20} className="text-[#c2a265] shrink-0" />
          <span>Siam Noir</span>
        </span>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#f4f1e8] text-[#1a432b]/60 select-none ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <Flower2 size={28} className="text-[#c2a265] mb-2" strokeWidth={1.5} />
        <span className="text-[10px] uppercase tracking-widest font-semibold px-3 text-center">
          {alt}
        </span>
      </div>
    );
  }

  const usePictureWebp = stage === 'picture' || stage === 'retry-picture';
  const webpSrc = stage === 'retry-picture' ? appendRetryParam(asset.webp, 1) : asset.webp;
  const fallbackSrc =
    stage === 'retry-fallback'
      ? appendRetryParam(asset.fallback, 2)
      : stage === 'retry-picture'
        ? appendRetryParam(asset.fallback, 1)
        : asset.fallback;

  const placeholderBg = !isLogo && !loaded ? 'bg-[#f4f1e8]' : '';
  const combinedClassName = placeholderBg ? `${className} ${placeholderBg}` : className;

  const imgElement = (
    <img
      ref={imgRef}
      src={fallbackSrc}
      alt={alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={handleLoad}
      onError={handleError}
      className={combinedClassName}
      style={style}
    />
  );

  if (!usePictureWebp) {
    return imgElement;
  }

  return (
    <picture className={pictureClassName}>
      <source type="image/webp" srcSet={webpSrc} />
      {imgElement}
    </picture>
  );
}
