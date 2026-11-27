import { href, scrollToTop } from '../router.js';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../config.js';
import './Footer.css';

const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['portfolio', 'Portfolio'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
];

const CONNECT = [
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'Email', href: `mailto:${EMAIL}` },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__name">May Thinzar Htet</p>
          <p className="footer__role">Full-Stack Developer &amp; UI/UX Designer</p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <p className="footer__label">Navigate</p>
            {NAV.map(([id, label]) => (
              <a key={id} href={href(id)}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer__col">
            <p className="footer__label">Connect</p>
            {CONNECT.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <hr className="footer__rule" />

      <div className="footer__bottom">
        <span>© 2026 May Thinzar Htet</span>
        <button type="button" className="footer__top-btn" onClick={scrollToTop}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
