import { useState } from 'react';
import Sparkle from './Sparkle';

/* Plays a YouTube video (loaded only after you press play, so the page stays
   fast), a local video file, or shows a "coming soon" poster if neither is set. */
export default function VideoPlayer({ video }) {
  const [playing, setPlaying] = useState(false);
  const { youtube, src, poster, title } = video;

  if (src) {
    return (
      <div className="player">
        <video className="player__media" controls preload="metadata" poster={poster} playsInline>
          <source src={src} />
          Your browser can’t play this video.
        </video>
      </div>
    );
  }

  if (youtube && playing) {
    return (
      <div className="player">
        <iframe
          className="player__media"
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  const thumb = poster || (youtube ? `https://i.ytimg.com/vi/${youtube}/hqdefault.jpg` : undefined);

  return (
    <div className="player player--poster" style={thumb ? { backgroundImage: `url(${thumb})` } : undefined}>
      {youtube ? (
        <button type="button" className="player__play" onClick={() => setPlaying(true)} aria-label={`Play “${title}”`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </button>
      ) : (
        <span className="player__soon">
          <Sparkle size={12} /> Video coming soon <Sparkle size={12} />
        </span>
      )}
    </div>
  );
}
