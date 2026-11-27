import { useRef, useState } from 'react';
import { ARC_CARDS } from '../../data/achievements.js';
import './SpinArc.css';

const N = ARC_CARDS.length;
const START = 7; // BrainHack photo starts in the middle

// k = how many places a card is away from the centre (−8 … +8), wrapping around.
const offsetOf = (i, active) => {
  let k = (((i - active) % N) + N) % N;
  if (k > N / 2) k -= N;
  return k;
};

function ArcCard({ card }) {
  if (card.kind === 'award') {
    return (
      <div className={`arc-card arc-card--award ${card.tone ? `arc-card--${card.tone}` : ''}`}>
        <span className="arc-card__label">{card.label}</span>
        <span className="arc-card__big">{card.big}</span>
        <span className="arc-card__line" />
        <span className="arc-card__sub">{card.sub}</span>
      </div>
    );
  }
  return (
    <div className="arc-card arc-card--photo">
      {card.photo ? (
        <img src={`/assets/${card.photo}`} alt="" draggable="false" />
      ) : (
        <span className="arc-card__empty">＋ Add photo</span>
      )}
      <span className="arc-card__shade" />
      <span className="arc-card__label">{card.label}</span>
      <span className="arc-card__title">{card.title}</span>
    </div>
  );
}

export default function SpinArc() {
  const [active, setActive] = useState(START);
  const drag = useRef(null);

  const spin = (dir) => setActive((a) => (a + dir + N) % N);

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 60) {
      spin(dx < 0 ? 1 : -1);
      drag.current = { x: e.clientX, moved: true };
    }
  };
  const endDrag = () => {
    setTimeout(() => (drag.current = null), 0);
  };

  const current = ARC_CARDS[active];

  return (
    <section className="arc-section" aria-roledescription="carousel" aria-label="Milestones and moments">
      <div
        className="arc"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') spin(1);
          if (e.key === 'ArrowLeft') spin(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <span className="arc__sun" aria-hidden="true" />
        <span className="arc__orbit arc__orbit--1" aria-hidden="true" />
        <span className="arc__orbit arc__orbit--2" aria-hidden="true" />
        <span className="arc__orbit arc__orbit--3" aria-hidden="true" />
        {[
          ['8%', '14%', 34, -12],
          ['17%', '28%', 22, 8],
          ['86%', '10%', 28, 14],
          ['92%', '22%', 20, -6],
        ].map(([l, t, w, r], i) => (
          <img
            key={i}
            className="arc__fly motion-ok"
            src="/assets/accent-butterfly.png"
            alt=""
            style={{ left: l, top: t, width: w, '--r': `${r}deg`, animationDelay: `${i * 0.3}s` }}
          />
        ))}

        <p className="arc__eyebrow">SPIN THE ARC</p>

        <ul className="arc__cards">
          {ARC_CARDS.map((card, i) => {
            const k = offsetOf(i, active);
            const abs = Math.abs(k);
            return (
              <li
                key={i}
                className={`arc__slot ${k === 0 ? 'is-active' : ''}`}
                style={{
                  '--k': k,
                  '--scale': k === 0 ? 1.15 : Math.max(0.78, 1 - abs * 0.05),
                  opacity: abs > 4 ? 0 : 1 - abs * 0.12,
                  zIndex: 20 - abs,
                  pointerEvents: abs > 4 ? 'none' : 'auto',
                }}
                aria-hidden={k !== 0}
                onClick={() => {
                  if (drag.current?.moved || k === 0) return;
                  setActive(i);
                }}
              >
                <ArcCard card={card} />
              </li>
            );
          })}
        </ul>

        <div className="arc__controls">
          <button type="button" onClick={() => spin(-1)} aria-label="Previous">
            ←
          </button>
          <span aria-live="polite">
            {String(active + 1).padStart(2, '0')} / {N}
            <span className="visually-hidden">: {current.title || `${current.big} ${current.sub}`}</span>
          </span>
          <button type="button" onClick={() => spin(1)} aria-label="Next">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
