import { useEffect, useState } from 'react';
import './Loading.css';

// Total length of the intro, matching the 4.6s Loading frame in Figma.
const DURATION_MS = 4600;
const FADE_MS = 600;

// Little butterflies that spiral out of the big one.
const SWIRL = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 220 + (i % 4) * 70;
  return {
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist * 0.75,
    size: 20 + (i % 5) * 7,
    delay: 1.3 + (i % 7) * 0.08,
    rot: (angle * 180) / Math.PI + 90,
  };
});

export default function Loading({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setLeaving(true), DURATION_MS - FADE_MS);
    const doneTimer = setTimeout(onDone, DURATION_MS);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  const skip = () => {
    setLeaving(true);
    setTimeout(onDone, FADE_MS);
  };

  return (
    <div
      className={`loading ${leaving ? 'is-leaving' : ''}`}
      role="dialog"
      aria-label="Welcome to May's Portfolio"
    >
      <div className="loading__stage">
        <div className="loading__glow" />
        <div className="loading__streaks">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="loading__streak" style={{ '--i': i }} />
          ))}
        </div>

        <div className="loading__butterfly">
          <img src="/assets/loading-butterfly.png" alt="" />
        </div>

        <div className="loading__swirl" aria-hidden="true">
          {SWIRL.map((b, i) => (
            <img
              key={i}
              src="/assets/accent-butterfly.png"
              alt=""
              style={{
                '--dx': `${b.dx}px`,
                '--dy': `${b.dy}px`,
                '--rot': `${b.rot}deg`,
                '--delay': `${b.delay}s`,
                width: b.size,
              }}
            />
          ))}
        </div>

        <div className="loading__title">
          <p className="loading__welcome">WELCOME TO</p>
          <h1>
            <span className="loading__name">May&apos;s</span>{' '}
            <span className="loading__portfolio">Portfolio</span>
          </h1>
          <span className="loading__underline" />
        </div>

        <div className="loading__flash" />
      </div>

      <button className="loading__skip" onClick={skip}>
        Skip intro →
      </button>
    </div>
  );
}
