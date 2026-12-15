import { useEffect, useLayoutEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute';
import Tabs from './components/Tabs';
import Footer from './components/Footer';
import Home from './pages/Home';
import TextPage from './pages/TextPage';
import VideoPage from './pages/VideoPage';
import PodcastPage from './pages/PodcastPage';
import { site } from './content';

const PAGES = {
  '/': { tab: 'pictures', Page: Home, title: '' },
  '/pictures': { tab: 'pictures', Page: Home, title: 'Pictures' },
  '/text': { tab: 'text', Page: TextPage, title: 'Text' },
  '/video': { tab: 'video', Page: VideoPage, title: 'Video' },
  '/podcast': { tab: 'podcast', Page: PodcastPage, title: 'Podcast' },
};

const scrollToGallery = () => {
  const el = document.getElementById('gallery');
  if (!el) return;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
};

export default function App() {
  const [path, navigate] = useHashRoute();
  const { tab, Page, title } = PAGES[path] || PAGES['/'];
  const isHome = Page === Home;

  // Page changes: go to the top — or, for the Pictures tab, glide down to the gallery.
  useLayoutEffect(() => {
    document.title = title ? `${title} · ${site.title}` : site.title;
    if (path === '/pictures') {
      requestAnimationFrame(() => requestAnimationFrame(scrollToGallery));
    } else {
      window.scrollTo(0, 0);
    }
  }, [path, title]);

  // Clicking the tab you're already on
  useEffect(() => {
    const onReroute = (e) => {
      if (e.detail === '/pictures') scrollToGallery();
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('uhw:reroute', onReroute);
    return () => window.removeEventListener('uhw:reroute', onReroute);
  }, []);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <Tabs active={tab} navigate={navigate} />
      <div key={isHome ? 'home' : path} className="page-enter">
        <Page />
      </div>
      <Footer />
    </>
  );
}
