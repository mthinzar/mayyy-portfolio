import { useEffect, useState } from 'react';

// Tiny hash router: #/about, #/portfolio … No extra library needed, and it works
// on any static host (Vercel, Netlify, GitHub Pages) without server config.
export const PAGES = ['home', 'about', 'portfolio', 'achievements', 'contact'];

function readRoute() {
  const name = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return PAGES.includes(name) ? name : 'home';
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export const href = (page) => (page === 'home' ? '#/' : `#/${page}`);

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
