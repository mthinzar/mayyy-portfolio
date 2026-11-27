import { href } from '../../router.js';
import './Expertise.css';

// Simple line icons (same shapes as the Figma icon set).
const Icon = ({ name }) => {
  const paths = {
    code: (
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
    layout: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </>
    ),
    game: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="4" />
        <line x1="6" y1="12" x2="10" y2="12" />
        <line x1="8" y1="10" x2="8" y2="14" />
        <circle cx="15" cy="13" r="1" />
        <circle cx="18" cy="11" r="1" />
      </>
    ),
    pen: (
      <>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </>
    ),
  };
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

const AREAS = [
  {
    icon: 'code',
    title: 'Full-Stack Development',
    text: 'Web apps built with Node.js, Express and MySQL or MongoDB, from the database to the interface.',
  },
  {
    icon: 'layout',
    title: 'UI/UX Design',
    text: 'Wireframes, prototypes and interfaces in Figma, shaped around how people actually use them.',
  },
  {
    icon: 'game',
    title: 'Game Development',
    text: 'Interactive games built in Unity and C#, from escape-room puzzles to story-driven play.',
  },
  {
    icon: 'pen',
    title: 'Graphic Design',
    text: 'Event booklets and visuals made with Adobe Illustrator and Photoshop.',
  },
];

export default function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <div className="section-heading">
        <p className="eyebrow">What I do</p>
        <h2>Areas of expertise</h2>
        <p>The kinds of work I enjoy most and keep getting better at.</p>
      </div>

      <div className="expertise__grid">
        {AREAS.map((area) => (
          <article key={area.title} className="card expertise__card">
            <span className="expertise__icon">
              <Icon name={area.icon} />
            </span>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
            <a className="text-link expertise__link" href={href('portfolio')}>
              Explore projects →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
