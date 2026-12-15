import { useInView } from '../hooks/useInView';
import Reveal from './Reveal';
import SocialFeeds from './SocialFeeds';

/* Home page about section.
   Left: a big two-line title and the about text.
   Right: a picture in an arch frame with small notes pointing at it.
   Bottom: a row of social links (Facebook, TikTok, email…). */

function SocialIcon({ type }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (type) {
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M14.5 8H16V4.5h-2.2C11.1 4.5 10 6 10 8.4V11H8v3.4h2V20h3.4v-5.6h2.3l.5-3.4h-2.8V8.9c0-.6.3-.9 1.1-.9z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg {...common}>
          <path d="M14 4v10.2a3.3 3.3 0 1 1-3.3-3.3" />
          <path d="M14 4c.3 2.4 1.9 4 4.4 4.2" />
        </svg>
      );
    case 'email':
      return (
        <svg {...common}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="16.6" cy="7.4" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="3.5" />
          <path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M10 14a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7l-1 1" />
          <path d="M14 10a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1-1" />
        </svg>
      );
  }
}
export default function About({ about }) {
  const [figRef, figIn] = useInView({ threshold: 0.25 });
  const notes = about.notes || [];
  const links = about.socials?.links || [];

  return (
    <section className="section about" aria-labelledby="about-heading">
      <div className="about__grid">
        <Reveal className="about__copy">
          <h2 id="about-heading" className="about__title">
            {about.titleTop && <span className="about__title-top">{about.titleTop}</span>}
            <span className="about__title-big">{about.titleBig}</span>
          </h2>
          {about.body.map((p, i) => (
            <p key={i} className="about__text">
              {p}
            </p>
          ))}
        </Reveal>

        <figure ref={figRef} className={`annot ${figIn ? 'annot--in' : ''}`}>
          <div
            className={`annot__frame ${
              about.imageStyle === 'illustration'
                ? 'annot__frame--plain'
                : about.imageStyle === 'logo'
                  ? 'annot__frame--logo'
                  : about.imageStyle === 'clear'
                    ? 'annot__frame--clear'
                    : ''
            }`}
          >
            <img src={about.image} alt={about.imageAlt || ''} loading="lazy" />
          </div>

          {/* leader lines */}
          <svg className="annot__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {notes.map((n, i) => (
              <line
                key={i}
                x1={n.x}
                y1={n.y}
                x2={n.toX}
                y2={n.toY}
                style={{ transitionDelay: `${300 + i * 160}ms` }}
              />
            ))}
          </svg>

          {notes.map((n, i) => (
            <span
              key={`dot${i}`}
              className="annot__dot"
              aria-hidden="true"
              style={{ left: `${n.toX}%`, top: `${n.toY}%`, transitionDelay: `${600 + i * 160}ms` }}
            />
          ))}

          {notes.map((n, i) => (
            <span
              key={`label${i}`}
              className={`annot__label ${n.x < 50 ? 'annot__label--left' : 'annot__label--right'}`}
              style={{ left: `${n.x}%`, top: `${n.y}%`, transitionDelay: `${150 + i * 160}ms` }}
            >
              {n.text}
            </span>
          ))}

          {/* on phones the notes become a simple list under the picture */}
          {notes.length > 0 && (
            <figcaption className="annot__list">
              <ul>
                {notes.map((n, i) => (
                  <li key={i}>{n.text}</li>
                ))}
              </ul>
            </figcaption>
          )}
        </figure>
      </div>

      {links.length > 0 && (
        <Reveal className="socials">
          {about.socials.heading && <h3 className="socials__heading">{about.socials.heading}</h3>}
          <ul className="socials__list">
            {links.map((l, i) => {
              const external = l.href && l.href.startsWith('http');
              return (
                <li key={i}>
                  <a
                    className="social"
                    href={l.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={`${l.label}: ${l.handle}${external ? ' (opens in a new tab)' : ''}`}
                  >
                    <span className="social__icon" aria-hidden="true">
                      <SocialIcon type={l.type} />
                    </span>
                    <span className="social__text">
                      <span className="social__label">{l.label}</span>
                      <span className="social__handle">{l.handle}</span>
                    </span>
                    <span className="social__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      )}
      <SocialFeeds feeds={about.feeds} />
    </section>
  );
}
