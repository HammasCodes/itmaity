import heroPoster from '../assets/hero-poster.webp';
import heroPosterAvif from '../assets/hero-poster.avif';
import heroPosterMobile from '../assets/hero-poster-mobile.webp';
import heroPosterMobileAvif from '../assets/hero-poster-mobile.avif';

// The clip stays on the CDN from design-prompt.md. The poster (the clip's
// first frame) is self-hosted so it can be preloaded as the LCP image and
// served with long-lived cache headers; the CDN copy sent none. AVIF is
// ~99 KB vs ~156 KB WebP at a PSNR of 43 dB (visually identical); WebP stays
// as the fallback for browsers without AVIF.
export const HERO_VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4';
export const HERO_VIDEO_ORIGIN = 'https://d8j0ntlcm91z4.cloudfront.net';

export { heroPoster, heroPosterAvif, heroPosterMobile, heroPosterMobileAvif };
