import useHeroScale from '../../hooks/useHeroScale.js';
import { href } from '../../router.js';
import './Hero.css';

// Positions are the Figma coordinates (px) inside the 1440 × 840 hero frame.
const WINGS = [
  { id: 'lu', src: 'wing-lu.png', x: 478, y: 71, w: 485, h: 373 },
  { id: 'ru', src: 'wing-ru.png', x: 918, y: 71, w: 485, h: 373 },
  { id: 'll', src: 'wing-ll.png', x: 587, y: 385, w: 372, h: 389 },
  { id: 'rl', src: 'wing-rl.png', x: 922, y: 385, w: 377, h: 385 },
];

const TAGS = [
  { id: 'brainhack', alt: '1st Runner-Up, BrainHack 2026', x: 637, y: 406, w: 243, h: 100 },
  { id: 'honour', alt: 'Roll of Honour ×3', x: 589, y: 557, w: 266, h: 84 },
  { id: 'soi', alt: 'Vice President, SOI Club', x: 1120, y: 367, w: 244, h: 100 },
  { id: 'diploma', alt: 'Diploma in IT, Republic Polytechnic', x: 1139, y: 495, w: 254, h: 96 },
  { id: 'projects', alt: 'Projects: Web, Mobile, UI/UX', x: 980, y: 607, w: 255, h: 100 },
];

const box = ({ x, y, w, h }) => ({ left: x, top: y, width: w, height: h });

export default function Hero() {
  const ref = useHeroScale();

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      {/* ---------- Collage art (decorative) ---------- */}
      <div className="hero__art">
        <div className="hero__stage">
          <div className="hero__wings">
            {WINGS.map((wing) => (
              <img
                key={wing.id}
                className={`hero__wing hero__wing--${wing.id} motion-ok`}
                src={`/assets/${wing.src}`}
                alt=""
                style={box(wing)}
              />
            ))}
            <img className="hero__body motion-ok" src="/assets/wing-body.png" alt="" style={box({ x: 500, y: 70, w: 880, h: 680 })} />
          </div>

          <img className="hero__portrait" src="/assets/portrait.png" alt="" style={box({ x: 737, y: 170, w: 401, h: 656 })} />

          <img className="hero__strings" src="/assets/tag-strings.png" alt="" style={box({ x: 0, y: 0, w: 1440, h: 840 })} />

          <img className="hero__trail" src="/assets/trail-1.png" alt="" style={box({ x: 440, y: 40, w: 156, h: 120 })} />
          <img className="hero__trail" src="/assets/trail-2.png" alt="" style={box({ x: 1170, y: 580, w: 260, h: 200 })} />

          <img
            className="hero__accent motion-ok"
            src="/assets/accent-butterfly.png"
            alt=""
            style={{ ...box({ x: 455, y: 52, w: 122, h: 97 }), '--tilt': '-18deg' }}
          />
          <img
            className="hero__accent hero__accent--late motion-ok"
            src="/assets/accent-butterfly.png"
            alt=""
            style={{ ...box({ x: 1277, y: 578, w: 110, h: 87 }), '--tilt': '12deg' }}
          />

          {/* Hanging achievement tags */}
          <ul className="hero__tags" aria-label="Highlights">
            {TAGS.map((tag, i) => (
              <li key={tag.id} className="hero__tag" style={{ ...box(tag), '--d': `${i * 0.35}s` }}>
                <img src={`/assets/tag-${tag.id}.png`} alt={tag.alt} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Text ---------- */}
      <div className="hero__text">
        <p className="hero__eyebrow">
          HI, I’M MAY THINZAR HTET <span className="hero__eyebrow-line" />
        </p>
        <h1 id="hero-title" className="hero__headline">
          Building
          <br />
          experiences.
          <span className="hero__headline-accent">
            Beyond the ordinary.
            <img className="hero__brush" src="/assets/brush-underline.png" alt="" />
          </span>
        </h1>
        <p className="hero__intro">
          Turning ideas into thoughtful designs{' '}
          <br />
          and meaningful digital experiences.
        </p>
        <div className="hero__actions">
          <a className="btn btn--dark" href={href('portfolio')}>
            Explore my work ↗
          </a>
          <a className="btn btn--ghost" href={href('about')}>
            About me
          </a>
        </div>
      </div>
    </section>
  );
}
