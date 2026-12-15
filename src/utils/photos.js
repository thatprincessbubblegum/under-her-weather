/* Picks the right size of each gallery photo.

   Every photo in public/images/gallery/ has three versions:
     gallery/thumbs/<name>  small, for the collage (loads almost instantly)
     gallery/web/<name>     medium, shown first in full screen
     gallery/<name>         the original camera photo

   In full screen the medium version appears right away. If the visitor's
   connection is fast, the original then loads quietly in the background
   and replaces it once it's ready. On a slow connection, or with data
   saver turned on, the original is never downloaded.

   If a smaller version is missing (e.g. a new photo was added without
   making one), the original is used instead, so nothing breaks. */

export const variant = (src, kind) =>
  typeof src === 'string' && src.includes('/images/gallery/') && !src.includes(`/gallery/${kind}/`)
    ? src.replace('/images/gallery/', `/images/gallery/${kind}/`)
    : src;

const FAST_MBPS = 10; // at or above this, originals are loaded in full screen

export function isFastConnection() {
  if (typeof navigator === 'undefined') return false;
  const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

  // Chrome, Edge, Android and most phones report the connection directly
  if (c) {
    if (c.saveData) return false;
    if (['slow-2g', '2g', '3g'].includes(c.effectiveType)) return false;
    if (typeof c.downlink === 'number' && c.downlink > 0) return c.downlink >= FAST_MBPS;
    return c.effectiveType === '4g';
  }

  // Safari and Firefox don't, so measure how fast the page's own images arrived
  try {
    const imgs = performance
      .getEntriesByType('resource')
      .filter((e) => e.initiatorType === 'img' && e.transferSize > 40000 && e.duration > 0);
    if (!imgs.length) return false;
    const mbps = imgs.reduce((sum, e) => sum + (e.transferSize * 8) / (e.duration / 1000) / 1e6, 0) / imgs.length;
    return mbps >= FAST_MBPS;
  } catch {
    return false;
  }
}
