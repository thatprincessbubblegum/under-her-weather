import Sparkle from './Sparkle';
import { site, heroImage } from '../content';

export default function Banner({ compact = false, onHome }) {
  return (
    <header className={`banner ${compact ? 'banner--compact' : ''}`}>
      <div className="banner__bg" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
      <div className="banner__veil" aria-hidden="true" />

      {/* drifting sparkles */}
      <div className="banner__stars" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="banner__star"
            style={{ left: `${(i * 37 + 7) % 96}%`, top: `${(i * 53 + 11) % 88}%`, animationDelay: `${(i * 0.7) % 5}s` }}
          >
            <Sparkle size={6 + ((i * 7) % 14)} />
          </span>
        ))}
      </div>

      <div className="banner__inner">
        <p className="banner__eyebrow">
          <Sparkle size={10} /> <span>Welcome to</span> <Sparkle size={10} />
        </p>
        <h1 className="banner__title">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onHome();
            }}
            aria-label={`${site.name} — home`}
          >
            <span className="banner__word">{site.name}</span>
            <svg className="banner__slash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <line x1="62" y1="-4" x2="38" y2="104" />
            </svg>
            <Sparkle size={34} className="banner__title-star" />
          </a>
        </h1>
        {!compact && <p className="banner__tagline">{site.tagline}</p>}
      </div>
    </header>
  );
}
