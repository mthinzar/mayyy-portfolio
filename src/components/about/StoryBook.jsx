import { useState } from 'react';
import { href } from '../../router.js';
import './StoryBook.css';

const CHAPTERS = [
  {
    label: 'MY STORY · 01 — THE EGG',
    title: 'The Beginning',
    caption: 'Everything begins with curiosity.',
    image: 'story-1.jpg',
    lead: 'My journey into technology began at Republic Polytechnic, where I discovered a world of possibilities through programming and design.',
    body: 'What started as curiosity gradually became a passion for understanding how technology works and how simple ideas can be transformed into meaningful experiences.',
  },
  {
    label: 'MY STORY · 02 — THE CATERPILLAR',
    title: 'Learning to Grow',
    caption: 'Growth happens one step at a time.',
    image: 'story-2.jpg',
    lead: 'Learning to code wasn’t always easy. There were moments of confusion, countless errors and ideas that didn’t work as expected.',
    body: 'However, every challenge taught me something new. As I explored web development, mobile applications and UI/UX design, I discovered how much I enjoy combining logical thinking with creativity.',
  },
  {
    label: 'MY STORY · 03 — THE CHRYSALIS',
    title: 'The Transformation',
    caption: 'Change begins beyond the comfort zone.',
    image: 'story-3.jpg',
    lead: 'My growth extended beyond the classroom. Participating in competitions, taking on leadership responsibilities and organising school events encouraged me to step outside my comfort zone.',
    body: 'These experiences taught me the importance of collaboration, resilience and empathy. I began to understand that creating meaningful solutions is as much about people as it is about technology.',
  },
  {
    label: 'MY STORY · 04 — THE BUTTERFLY',
    title: 'Finding My Wings',
    caption: 'Becoming is a journey, not a destination.',
    image: 'story-4.jpg',
    lead: 'Today, I bring together my passion for software development, design and creative problem-solving to create thoughtful digital experiences.',
    body: 'I am still learning, experimenting and discovering who I want to become. My aspiration is to build solutions that make a difference while never losing the curiosity that started it all.',
    closing: 'And this is only the beginning…',
  },
];

const TURN_MS = 750;

function LeftPage({ ch }) {
  return (
    <div className="page page--left">
      <p className="page__label">{ch.label}</p>
      <h3 className="page__title">{ch.title}</h3>
      <img className="page__art" src={`/assets/${ch.image}`} alt="" />
      <p className="page__caption">{ch.caption}</p>
    </div>
  );
}

function RightPage({ ch, index, total, onPrev, onNext, busy }) {
  const last = index === total - 1;
  return (
    <div className="page page--right">
      <p className="page__lead">{ch.lead}</p>
      <p className="page__body">{ch.body}</p>
      {ch.closing && <p className="page__closing">{ch.closing}</p>}
      <div className="page__foot">
        <span className="page__num">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <div className="page__btns">
          {index > 0 && (
            <button type="button" className="book-btn" onClick={onPrev} disabled={busy}>
              ← Previous
            </button>
          )}
          {last ? (
            <a className="book-btn book-btn--gold" href={href('portfolio')}>
              Explore my work ↗
            </a>
          ) : (
            <button type="button" className="book-btn book-btn--gold" onClick={onNext} disabled={busy}>
              Turn page →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function StoryBook() {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(null); // 'fwd' | 'back' | null
  const total = CHAPTERS.length;

  const go = (dir) => {
    if (turn) return;
    const next = dir === 'fwd' ? index + 1 : index - 1;
    if (next < 0 || next >= total) return;
    setTurn(dir);
    setTimeout(() => {
      setIndex(next);
      setTurn(null);
    }, TURN_MS);
  };

  const cur = CHAPTERS[index];
  const nxt = CHAPTERS[index + 1];
  const prv = CHAPTERS[index - 1];

  // What sits under the turning leaf
  const leftCh = turn === 'back' ? prv : cur;
  const rightCh = turn === 'fwd' ? nxt : cur;
  const rightIdx = turn === 'fwd' ? index + 1 : index;

  const pageProps = { total, onPrev: () => go('back'), onNext: () => go('fwd'), busy: !!turn };

  return (
    <section className="section story" aria-label="My story">
      <div
        className={`book ${turn ? `is-turning is-${turn}` : ''}`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go('fwd');
          if (e.key === 'ArrowLeft') go('back');
        }}
      >
        <LeftPage ch={leftCh} />
        <RightPage ch={rightCh} index={rightIdx} {...pageProps} />
        <span className="book__spine" aria-hidden="true" />

        {turn === 'fwd' && (
          <div className="leaf leaf--fwd" aria-hidden="true">
            <div className="leaf__face leaf__front">
              <RightPage ch={cur} index={index} {...pageProps} />
            </div>
            <div className="leaf__face leaf__back">
              <LeftPage ch={nxt} />
            </div>
          </div>
        )}
        {turn === 'back' && (
          <div className="leaf leaf--back" aria-hidden="true">
            <div className="leaf__face leaf__front">
              <LeftPage ch={cur} />
            </div>
            <div className="leaf__face leaf__back">
              <RightPage ch={prv} index={index - 1} {...pageProps} />
            </div>
          </div>
        )}
      </div>

      <div className="story__dots" role="tablist" aria-label="Chapters">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Chapter ${i + 1}: ${c.title}`}
            className={`story__dot ${i === index ? 'is-active' : ''}`}
            onClick={() => !turn && i !== index && setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
