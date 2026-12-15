import { useEffect, useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import Reveal from './Reveal';

/* Live feeds from the team's Facebook Page and TikTok, using each platform's
   own official widget. They only start loading when a visitor scrolls close,
   so the rest of the site stays fast. A plain link sits under each widget in
   case a browser's ad or tracker blocker hides it. */

// every widget box is the same size; this height must match --feed-h in styles.css
const FEED_HEIGHT = 540;

/* Facebook Page Plugin (iframe version — no extra scripts needed).
   Facebook only allows widths between 180 and 500 px, so the frame is sized
   to fit its column and redrawn if the window is resized. */
function FacebookFeed({ pageUrl, height = FEED_HEIGHT }) {
  const box = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let t;
    const measure = () => {
      clearTimeout(t);
      t = setTimeout(() => setWidth(Math.max(180, Math.min(500, Math.floor(el.clientWidth)))), 150);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const src =
    'https://www.facebook.com/plugins/page.php?' +
    new URLSearchParams({
      href: pageUrl,
      tabs: 'timeline',
      width: String(width),
      height: String(height),
      small_header: 'false',
      adapt_container_width: 'true',
      hide_cover: 'false',
      show_facepile: 'false',
    }).toString();

  return (
    <div ref={box} className="feed__frame feed__frame--fb">
      {width > 0 && (
        <iframe
          key={width}
          title="Latest posts from our Facebook Page"
          src={src}
          width={width}
          height={height}
          style={{ border: 'none', overflow: 'hidden' }}
          scrolling="no"
          allow="clipboard-write; encrypted-media; picture-in-picture; web-share"
          loading="lazy"
        />
      )}
    </div>
  );
}

/* TikTok creator profile embed (official): profile card + up to 10 recent videos. */
function TikTokFeed({ username }) {
  const box = useRef(null);

  useEffect(() => {
    // TikTok's script turns the quote block below into the live widget.
    // Adding it fresh each time makes it pick up the block again after a page change.
    const s = document.createElement('script');
    s.src = 'https://www.tiktok.com/embed.js';
    s.async = true;
    box.current?.appendChild(s);
    return () => s.remove();
  }, [username]);

  const url = `https://www.tiktok.com/@${username}`;
  return (
    <div ref={box} className="feed__frame feed__frame--tt">
      <blockquote
        className="tiktok-embed"
        cite={url}
        data-unique-id={username}
        data-embed-type="creator"
        style={{ maxWidth: '780px', minWidth: '288px', margin: 0 }}
      >
        <section>
          <a target="_blank" rel="noopener noreferrer" href={`${url}?refer=creator_embed`}>
            @{username}
          </a>
        </section>
      </blockquote>
    </div>
  );
}

/* YouTube: the channel's uploads as a playlist, so it always opens on the newest video.
   (A channel's uploads playlist ID is its channel ID with UC swapped for UU.) */
function YouTubeFeed({ channelId }) {
  const list = channelId.replace(/^UC/, 'UU');
  return (
    <div className="feed__frame feed__frame--yt">
      <iframe
        title="Latest videos from our YouTube channel"
        src={`https://www.youtube-nocookie.com/embed/videoseries?list=${list}&rel=0`}
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

export default function SocialFeeds({ feeds }) {
  // start loading a little before the section scrolls into view
  const [ref, near] = useInView({ threshold: 0, rootMargin: '600px 0px 600px 0px' });
  if (!feeds || (!feeds.facebook && !feeds.tiktok && !feeds.youtube)) return null;

  return (
    <div ref={ref} className="feeds">
      {feeds.heading && <h3 className="feeds__heading">{feeds.heading}</h3>}
      <div className="feeds__grid">
        {feeds.youtube && (
          <Reveal className="feed">
            <p className="feed__label">YouTube</p>
            {near ? <YouTubeFeed channelId={feeds.youtube.channelId} /> : <div className="feed__frame feed__frame--yt feed__frame--wait" />}
            <a className="feed__link" href={feeds.youtube.url} target="_blank" rel="noopener noreferrer">
              Open our YouTube channel ↗
            </a>
          </Reveal>
        )}
        {feeds.tiktok && (
          <Reveal className="feed">
            <p className="feed__label">TikTok</p>
            {near ? <TikTokFeed username={feeds.tiktok} /> : <div className="feed__frame feed__frame--wait" />}
            <a className="feed__link" href={`https://www.tiktok.com/@${feeds.tiktok}`} target="_blank" rel="noopener noreferrer">
              Open @{feeds.tiktok} on TikTok ↗
            </a>
          </Reveal>
        )}
        {feeds.facebook && (
          <Reveal className="feed" delay={120}>
            <p className="feed__label">Facebook</p>
            {near ? <FacebookFeed pageUrl={feeds.facebook} /> : <div className="feed__frame feed__frame--wait" />}
            <a className="feed__link" href={feeds.facebook} target="_blank" rel="noopener noreferrer">
              Open our Facebook Page ↗
            </a>
          </Reveal>
        )}
      </div>
    </div>
  );
}
