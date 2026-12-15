import { useEffect, useState, useCallback } from 'react';

/* A tiny hash router: #/ , #/pictures , #/text , #/video
   Hash URLs work on any static host (GitHub Pages, Netlify, a school server)
   without extra server configuration, and refreshing a page never 404s. */

const read = () => {
  const path = window.location.hash.replace(/^#/, '') || '/';
  return path.startsWith('/') ? path : `/${path}`;
};

export function useHashRoute() {
  const [path, setPath] = useState(read);

  useEffect(() => {
    const onChange = () => setPath(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((to) => {
    if (read() === to) {
      // Same route clicked again — still let pages react (e.g. scroll to gallery).
      window.dispatchEvent(new CustomEvent('uhw:reroute', { detail: to }));
      return;
    }
    window.location.hash = to;
  }, []);

  return [path, navigate];
}
