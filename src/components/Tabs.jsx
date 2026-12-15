import { useEffect, useState } from 'react';
import { site } from '../content';

const TABS = [
  { id: 'pictures', label: 'Pictures', to: '/pictures' },
  { id: 'text', label: 'Text', to: '/text' },
  { id: 'video', label: 'Video', to: '/video' },
  { id: 'podcast', label: 'Podcast', to: '/podcast' },
];

/* Site header: one bar that looks the same everywhere and stays pinned to
   the top — logo + title on the left, Pictures / Text / Video / Podcast in the middle.
   The page you're on is shown in gold, a little larger, with a gold line.
   A "Back to top" button fades in on the right once you scroll down. */
export default function Tabs({ active, navigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goHome = (e) => {
    e.preventDefault();
    navigate('/');
  };

  const toTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <>
      <nav className={`tabs ${scrolled ? 'tabs--scrolled' : ''}`} aria-label="Site">
        <a className="tabs__brand" href="#/" onClick={goHome}>
          {site.logo && <img className="tabs__logo" src={site.logo} alt="" width="30" height="30" />}
          <span>{site.name}</span>
        </a>

        <ul className="tabs__list">
          {TABS.map((t) => {
            const isActive = active === t.id;
            return (
              <li key={t.id}>
                <a
                  href={`#${t.to}`}
                  className={`tab ${isActive ? 'tab--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(t.to);
                  }}
                >
                  {t.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="tabs__top"
          onClick={toTop}
          tabIndex={scrolled ? undefined : -1}
          aria-hidden={scrolled ? undefined : true}
          aria-label="Back to top"
        >
          <span className="tabs__top-text">Back to top</span>
          <span aria-hidden="true">↑</span>
        </button>
      </nav>
    </>
  );
}
