export interface ImageAsset {
  webp: string;
  fallback: string;
  width: number;
  height: number;
  fallbackType: 'image/jpeg' | 'image/png';
}

export const IMAGES = {
  logo: {
    webp: '/images/siam-noir-logo-v1.webp',
    fallback: '/images/siam-noir-logo-v1.png',
    width: 384,
    height: 128,
    fallbackType: 'image/png',
  },
  heroDesktop: {
    webp: '/images/hero-desktop-v1.webp',
    fallback: '/images/hero-desktop-v1.jpg',
    width: 1920,
    height: 1080,
    fallbackType: 'image/jpeg',
  },
  heroMobile: {
    webp: '/images/hero-mobile-v1.webp',
    fallback: '/images/hero-mobile-v1.jpg',
    width: 941,
    height: 1672,
    fallbackType: 'image/jpeg',
  },
  serviceThaiTraditional: {
    webp: '/images/service-thai-traditional-v1.webp',
    fallback: '/images/service-thai-traditional-v1.jpg',
    width: 900,
    height: 600,
    fallbackType: 'image/jpeg',
  },
  serviceAromatherapy: {
    webp: '/images/service-aromatherapy-v1.webp',
    fallback: '/images/service-aromatherapy-v1.jpg',
    width: 900,
    height: 600,
    fallbackType: 'image/jpeg',
  },
  serviceHotStone: {
    webp: '/images/service-hot-stone-v1.webp',
    fallback: '/images/service-hot-stone-v1.jpg',
    width: 900,
    height: 600,
    fallbackType: 'image/jpeg',
  },
  serviceFootReflexology: {
    webp: '/images/service-foot-reflexology-v1.webp',
    fallback: '/images/service-foot-reflexology-v1.jpg',
    width: 900,
    height: 600,
    fallbackType: 'image/jpeg',
  },
  serviceHeadNeck: {
    webp: '/images/service-head-neck-v1.webp',
    fallback: '/images/service-head-neck-v1.jpg',
    width: 900,
    height: 600,
    fallbackType: 'image/jpeg',
  },
  locationAmbiance1: {
    webp: '/images/location-ambiance-1-v1.webp',
    fallback: '/images/location-ambiance-1-v1.jpg',
    width: 675,
    height: 900,
    fallbackType: 'image/jpeg',
  },
  locationAmbiance2: {
    webp: '/images/location-ambiance-2-v1.webp',
    fallback: '/images/location-ambiance-2-v1.jpg',
    width: 675,
    height: 900,
    fallbackType: 'image/jpeg',
  },
  locationAmbiance3: {
    webp: '/images/location-ambiance-3-v1.webp',
    fallback: '/images/location-ambiance-3-v1.jpg',
    width: 675,
    height: 900,
    fallbackType: 'image/jpeg',
  },
  spaRelax: {
    webp: '/images/spa-relax-v1.webp',
    fallback: '/images/spa-relax-v1.jpg',
    width: 1200,
    height: 800,
    fallbackType: 'image/jpeg',
  },
  spaRejuvenate: {
    webp: '/images/spa-rejuvenate-v1.webp',
    fallback: '/images/spa-rejuvenate-v1.jpg',
    width: 600,
    height: 900,
    fallbackType: 'image/jpeg',
  },
  spaRoyal: {
    webp: '/images/spa-royal-v1.webp',
    fallback: '/images/spa-royal-v1.jpg',
    width: 900,
    height: 600,
    fallbackType: 'image/jpeg',
  },
  packageCouple: {
    webp: '/images/package-couple-v1.webp',
    fallback: '/images/package-couple-v1.jpg',
    width: 900,
    height: 502,
    fallbackType: 'image/jpeg',
  },
  avatarAisyah: {
    webp: '/images/avatar-aisyah-v1.webp',
    fallback: '/images/avatar-aisyah-v1.jpg',
    width: 192,
    height: 192,
    fallbackType: 'image/jpeg',
  },
  avatarHafiz: {
    webp: '/images/avatar-hafiz-v1.webp',
    fallback: '/images/avatar-hafiz-v1.jpg',
    width: 192,
    height: 192,
    fallbackType: 'image/jpeg',
  },
  avatarSarah: {
    webp: '/images/avatar-sarah-v1.webp',
    fallback: '/images/avatar-sarah-v1.jpg',
    width: 192,
    height: 192,
    fallbackType: 'image/jpeg',
  },
} as const satisfies Record<string, ImageAsset>;
