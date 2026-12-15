import { useRef, useState } from 'react';
import Reveal from './Reveal';
import Lightbox from './Lightbox';
import { variant } from '../utils/photos';

/* Scrapbook-style gallery.
   - The intro paragraphs sit on a taped note that spans the full width.
   - Below it, each gallery (a group of photos, or a single photo) gets its own
     row. Hover over a gallery and its caption slides out beside it — to the
     right for the 1st, 3rd… captioned gallery and to the left for the 2nd, 4th…
     On phones the caption simply sits under the photos.
   - Click any photo to see it full screen and flip through all of them. */

// small, fixed tilts so the collage looks hand-placed but stays the same every visit
const TILTS = [-4, 3, 2.5, -3, 1.5, -2];
const tilt = (n) => TILTS[n % TILTS.length];

function Flower({ className }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="20" cy="9" rx="5.5" ry="9" transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="4.5" className="doodle__center" />
    </svg>
  );
}

/* collage photo: the small version first, the original if that's missing */
function Photo({ src, alt, onMissing }) {
  const [current, setCurrent] = useState(() => variant(src, 'thumbs'));
  return (
    <img
      src={current}
      alt={alt || ''}
      loading="lazy"
      decoding="async"
      onError={() => (current !== src ? setCurrent(src) : onMissing(src))}
    />
  );
}

function GalleryRow({ entry, index, groupNo, side, missing, onMissing, onOpen, setRef }) {
  const photos = entry.photos.map((p) => (typeof p === 'string' ? { src: p } : p));
  const text = entry.text || [];
  const isGroup = photos.length > 1;
  const hasText = text.length > 0;

  return (
    <Reveal
      className={`grow grow--${side} ${isGroup ? 'grow--group' : 'grow--single'} ${hasText ? 'grow--text' : ''}`}
      delay={60}
    >
      <div className="grow__collage">
        <div className="scrap" style={{ '--tilt': `${tilt(index) / 2}deg` }}>
          <div className={`scrap__photos scrap__photos--${Math.min(photos.length, 4)}`}>
            {photos.map((p, i) =>
              missing.has(p.src) ? (
                <div key={i} className="polaroid polaroid--empty" style={{ '--r': `${tilt(index + i)}deg` }}>
                  <span>Photo coming soon</span>
                </div>
              ) : (
                <button
                  key={i}
                  type="button"
                  className="polaroid"
                  style={{ '--r': `${tilt(index + i)}deg` }}
                  ref={(el) => setRef(p.src, el)}
                  onClick={() => onOpen(p.src)}
                  aria-label="View photo full screen"
                >
                  <Photo src={p.src} alt={p.alt} onMissing={onMissing} />
                </button>
              )
            )}
          </div>
          <span className="tape tape--a" aria-hidden="true" />
          {isGroup && <span className="tape tape--b" aria-hidden="true" />}
          {isGroup && <span className="scrap__num">{String(groupNo).padStart(2, '0')}</span>}
        </div>
      </div>

      {hasText && (
        <div className="grow__caption">
          <div className="scrap__paper">
            {text.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </div>
      )}
    </Reveal>
  );
}

export default function Gallery({ gallery, id = 'gallery' }) {
  const [open, setOpen] = useState(null);
  const [missing, setMissing] = useState(() => new Set()); // photos whose file isn't there yet
  const refs = useRef({});
  const entries = gallery.entries || [];

  // every photo that exists, in order, for the full-screen viewer
  const all = [];
  if (gallery.sticker) all.push(gallery.sticker);
  entries.forEach((e) => e.photos.forEach((p) => all.push(typeof p === 'string' ? p : p.src)));
  // full screen shows the medium version first and upgrades to the original on fast connections
  const flat = all
    .filter((src) => !missing.has(src))
    .map((src) => ({ src: variant(src, 'web'), full: src, title: '', caption: '' }));

  const openSrc = (src) => {
    const index = flat.findIndex((f) => f.full === src);
    if (index >= 0) setOpen({ index, rect: refs.current[src]?.getBoundingClientRect() || null });
  };
  const markMissing = (src) =>
    setMissing((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });

  let groupNo = 0;
  let captioned = 0; // alternates the side captions slide out to

  return (
    <section id={id} className="section gallery" aria-labelledby={`${id}-heading`}>
      <Reveal className="section__head">
        <p className="eyebrow">Pictures</p>
        <h2 id={`${id}-heading`} className="section__title">
          {(() => {
            // the last word of the title shows in gold italics
            const words = (gallery.title || 'The collection').split(' ');
            const last = words.pop();
            return (
              <>
                {words.join(' ')} <em>{last}</em>
              </>
            );
          })()}
        </h2>
        {gallery.credit?.name && (
          <p className="gallery__credit">
            {gallery.credit.label} <span>{gallery.credit.name}</span>
          </p>
        )}
      </Reveal>

      <div className="scrapbook">
        <Flower className="doodle--1" />
        <Flower className="doodle--2" />
        <Flower className="doodle--3" />
        <Flower className="doodle--4" />

        {(gallery.intro?.length > 0 || gallery.sticker) && (
          <div className={`intro-row ${gallery.sticker ? 'intro-row--sticker' : ''}`}>
            {gallery.intro?.length > 0 && (
              <Reveal className="scrap--intro">
                <span className="tape tape--a" aria-hidden="true" />
                <div className="scrap__lined">
                  {gallery.intro.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </Reveal>
            )}
            {gallery.sticker && !missing.has(gallery.sticker) && (
              <Reveal className="sticker" delay={200}>
                <button
                  type="button"
                  className="polaroid"
                  ref={(el) => (refs.current[gallery.sticker] = el)}
                  onClick={() => openSrc(gallery.sticker)}
                  aria-label="View photo full screen"
                >
                  <Photo src={gallery.sticker} alt="" onMissing={markMissing} />
                </button>
                <span className="tape tape--a" aria-hidden="true" />
              </Reveal>
            )}
          </div>
        )}

        {entries.map((e, i) => {
          if (e.photos.length > 1) groupNo += 1;
          const side = e.text?.length ? (captioned++ % 2 === 0 ? 'right' : 'left') : 'right';
          return (
            <GalleryRow
              key={i}
              entry={e}
              index={i}
              groupNo={groupNo}
              side={side}
              missing={missing}
              onMissing={markMissing}
              setRef={(src, el) => (refs.current[src] = el)}
              onOpen={openSrc}
            />
          );
        })}
      </div>

      {open && (
        <Lightbox
          items={flat}
          index={open.index}
          originRect={open.rect}
          onIndex={(index) => setOpen({ index, rect: null })}
          onClose={() => {
            const src = flat[open.index]?.full;
            setOpen(null);
            refs.current[src]?.focus({ preventScroll: true });
          }}
        />
      )}
    </section>
  );
}
