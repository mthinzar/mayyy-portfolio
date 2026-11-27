import { useState } from 'react';
import SpinArc from '../components/achievements/SpinArc.jsx';
import Modal from '../components/Modal.jsx';
import { ACHIEVEMENTS } from '../data/achievements.js';
import './Achievements.css';

const FILTERS = ['All', 'Competitions', 'Leadership'];
const isTodo = (t) => t.startsWith('Add ') || t === '20XX';

function Facts({ facts }) {
  return (
    <dl className="facts">
      {facts.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd className={isTodo(v) ? 'placeholder' : undefined}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function TrophyIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
    </svg>
  );
}

function AchievementCard({ item, onOpen, featured }) {
  return (
    <article className={`card ach ${featured ? 'ach--featured' : ''}`}>
      <div className="ach__media">
        {item.photo ? (
          <img src={`/assets/${item.photo}`} alt={`${item.title} photo`} loading="lazy" />
        ) : (
          <div className="ach__placeholder">
            <span className="ach__icon">
              <TrophyIcon />
            </span>
            <p className="ach__ph-title">{item.title}</p>
            {item.subtitle && <p className="ach__ph-sub">{item.subtitle}</p>}
          </div>
        )}
      </div>
      <div className="ach__body">
        {featured ? <span className="ach__badge">● Featured achievement</span> : <p className="ach__cat">{item.eyebrow}</p>}
        <h3>{item.title}</h3>
        <Facts facts={item.facts} />
        <p className="ach__text">{item.text}</p>
        <ul className="chips">
          {item.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <button type="button" className="text-link link-btn ach__more" onClick={() => onOpen(item)}>
          View Details →
        </button>
      </div>
    </article>
  );
}

export default function Achievements() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);

  const list = filter === 'All' ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === filter);
  const featured = list.find((a) => a.featured);
  const rest = list.filter((a) => !a.featured);
  const count = (f) => (f === 'All' ? ACHIEVEMENTS.length : ACHIEVEMENTS.filter((a) => a.category === f).length);

  return (
    <>
      <SpinArc />

      <header className="page-header">
        <div className="section-heading">
          <p className="eyebrow">Achievements</p>
          <h1>Achievements</h1>
          <p>A collection of milestones, competitions, and leadership experiences that have shaped my growth.</p>
        </div>
        <div className="pills" role="group" aria-label="Filter achievements">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`pill ${filter === f ? 'is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f} <span className="pill__count">{count(f)}</span>
            </button>
          ))}
        </div>
      </header>

      <section className="section ach-list" key={filter} aria-live="polite">
        {featured && <AchievementCard item={featured} onOpen={setOpen} featured />}
        {rest.length > 0 && (
          <div className="ach-grid">
            {rest.map((item) => (
              <AchievementCard key={item.id} item={item} onOpen={setOpen} />
            ))}
          </div>
        )}
      </section>

      {open && (
        <Modal open onClose={() => setOpen(null)} labelledBy="ach-title">
          <p className="modal__eyebrow">{open.eyebrow}</p>
          <h2 id="ach-title" className="modal__title">
            {open.title}
          </h2>
          {open.photo && <img className="modal__image" src={`/assets/${open.photo}`} alt={`${open.title} photo`} />}
          <div className="modal__block">
            <Facts facts={open.facts} />
          </div>
          <p className="modal__text">{open.text}</p>
          <div className="modal__block">
            <p className="modal__label">MY CONTRIBUTION</p>
            <div className="contribution">
              <p className={isTodo(open.contribution) ? 'placeholder' : undefined}>{open.contribution}</p>
            </div>
          </div>
          <ul className="chips modal__block">
            {open.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="modal__actions">
            <button type="button" className="btn-sm btn-sm--dark" onClick={() => setOpen(null)}>
              Close
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
