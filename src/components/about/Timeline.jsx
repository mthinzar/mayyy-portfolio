import './Timeline.css';

// Replace "20XX" with the real years.
const MILESTONES = [
  {
    year: 'Now',
    title: 'Diploma in Information Technology',
    role: 'Student',
    org: 'Republic Polytechnic',
    text: 'Discovered my passion for web development, explored programming languages and tools, and started designing interfaces in Figma.',
  },
  {
    year: '2026',
    title: 'BrainHack',
    role: '1st Runner-Up',
    org: 'Team competition',
    text: 'Worked with my team under pressure to tackle challenges and turn our ideas into solutions, which strengthened my teamwork and adaptability.',
  },
  {
    year: '20XX',
    title: 'School of Infocomm (SOI) Club',
    role: 'Vice President',
    org: 'Republic Polytechnic',
    text: 'Supported the planning and organisation of student activities and events, building my leadership, communication and event management skills.',
  },
  {
    year: '20XX',
    title: 'Tech4Good',
    role: 'Participant',
    org: 'NTU College of Computing and Data Science',
    text: 'Took on technical challenges and new approaches to problem-solving, which pushed me beyond my comfort zone.',
  },
];

export default function Timeline() {
  return (
    <section className="section timeline" aria-labelledby="timeline-title">
      <div className="section-heading">
        <p className="eyebrow">Journey</p>
        <h2 id="timeline-title">Timeline</h2>
        <p>Milestones that shaped how I build, design and lead.</p>
      </div>

      <div className="timeline__scroll" tabIndex={0} aria-label="Timeline, scroll to see more">
        <ol className="timeline__track">
          {MILESTONES.map((m, i) => (
            <li key={m.title} className={`timeline__item ${i % 2 ? 'is-right' : 'is-left'}`}>
              <span className="timeline__dot" aria-hidden="true" />
              <article className="card timeline__card">
                <span className="timeline__year">{m.year}</span>
                <h3>{m.title}</h3>
                <p className="timeline__role">
                  <strong>{m.role}</strong> · {m.org}
                </p>
                <p className="timeline__text">{m.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
      <p className="timeline__hint" aria-hidden="true">
        Scroll to explore ↓
      </p>
    </section>
  );
}
