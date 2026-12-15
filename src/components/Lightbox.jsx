import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isFastConnection } from '../utils/photos';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* Full-screen photo viewer. The photo zooms out of the tile that was clicked
   (a FLIP animation), then arrows / swipe / ← → keys move between photos and
   Esc or a click on the backdrop closes it. */
export default function Lightbox({ items, index, originRect, onIndex, onClose }) {
  const imgRef = useRef(null);
  const closeRef = useRef(null);
  const touch = useRef(null);
  const zoomed = useRef(false);
  const [closing, setClosing] = useState(false);
  const [hiRes, setHiRes] = useState({}); // originals that finished loading
  const [failed, setFailed] = useState({}); // medium versions that couldn't load
  const item = items[index];
  const count = items.length;

  // On a fast connection, quietly load the original of the photo being viewed
  // and swap it in once it's ready. Slow connections keep the lighter version.
  useEffect(() => {
    const full = item.full;
    if (!full || full === item.src || hiRes[full] || !isFastConnection()) return;
    const pre = new Image();
    pre.onload = () => setHiRes((h) => ({ ...h, [full]: true }));
    pre.src = full;
    return () => {
      pre.onload = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.src, item.full]);

  const shownSrc =
    item.full && (hiRes[item.full] || failed[item.src]) ? item.full : item.src;

  const close = useCallback(() => {
    if (reduceMotion()) return onClose();
    setClosing(true);
    setTimeout(onClose, 220);
  }, [onClose]);

  const go = useCallback((dir) => onIndex((index + dir + count) % count), [index, count, onIndex]);

  // Lock page scroll + keyboard controls
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [close, go]);

  // Zoom from the clicked tile into place
  const zoomIn = useCallback(() => {
    const el = imgRef.current;
    if (zoomed.current || !el || !originRect || reduceMotion()) return;
    const end = el.getBoundingClientRect();
    if (!end.width) return;
    zoomed.current = true;
    const scale = Math.max(originRect.width / end.width, originRect.height / end.height);
    const dx = originRect.left + originRect.width / 2 - (end.left + end.width / 2);
    const dy = originRect.top + originRect.height / 2 - (end.top + end.height / 2);
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.4, borderRadius: '18px' },
        { transform: 'none', opacity: 1, borderRadius: '4px' },
      ],
      { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );
  }, [originRect]);

  useLayoutEffect(() => {
    if (imgRef.current?.complete) zoomIn();
    // only on first open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  return createPortal(
    <div
      className={`lightbox ${closing ? 'lightbox--closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && close()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={close} aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {count > 1 && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.5 5.5L8 12l6.5 6.5" />
            </svg>
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 5.5L16 12l-6.5 6.5" />
            </svg>
          </button>
        </>
      )}

      <figure className="lightbox__figure" onClick={(e) => e.target === e.currentTarget && close()}>
        <img
          key={item.src}
          ref={imgRef}
          className="lightbox__img"
          src={shownSrc}
          onError={() => item.full && setFailed((f) => ({ ...f, [item.src]: true }))}
          alt={item.alt || item.title}
          onLoad={originRect ? zoomIn : undefined}
        />
        <figcaption className="lightbox__caption">
          <span className="lightbox__title">{item.title}</span>
          {item.caption && <span className="lightbox__text">{item.caption}</span>}
          <span className="lightbox__count">
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>
    </div>,
    document.body
  );
}
