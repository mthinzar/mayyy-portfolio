import { useState } from 'react';
import { href } from '../router.js';
import './Nav.css';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ active = 'home' }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a href={href('home')} className="nav__logo" aria-label="May Thinzar Htet — home">
        <img src="/assets/logo.png" alt="" width="58" height="40" />
      </a>

      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="visually-hidden">Menu</span>
        <span aria-hidden="true">{open ? '✕' : '☰'}</span>
      </button>

      <nav id="nav-links" className={`nav__links ${open ? 'is-open' : ''}`}>
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={href(link.id)}
            className={`nav__link ${active === link.id ? 'is-active' : ''}`}
            aria-current={active === link.id ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
