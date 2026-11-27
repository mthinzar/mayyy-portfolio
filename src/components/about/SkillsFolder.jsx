import { useState } from 'react';
import './SkillsFolder.css';

const icon = {
  code: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><line x1="7" y1="7.5" x2="7.01" y2="7.5" /><line x1="7" y1="16.5" x2="7.01" y2="16.5" /></>,
  layout: <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z" />,
};

const FOLDERS = [
  {
    tab: 'Frontend',
    icon: 'code',
    title: 'Frontend Development',
    desc: 'Building responsive, interactive interfaces with modern component-based frameworks.',
    tools: [['React', 'Library'], ['React Native', 'Mobile'], ['JavaScript', 'Language'], ['HTML', 'Markup'], ['CSS', 'Styling']],
  },
  {
    tab: 'Backend',
    icon: 'server',
    title: 'Backend Development',
    desc: 'Designing reliable REST APIs, authentication flows and structured relational or document databases.',
    tools: [['Node.js', 'Runtime'], ['Express.js', 'API'], ['MySQL', 'Relational'], ['MongoDB', 'NoSQL']],
  },
  {
    tab: 'UI/UX & Design',
    icon: 'layout',
    title: 'UI/UX & Design',
    desc: 'Translating ideas from early wireframes and interactive prototypes into cohesive visual systems.',
    tools: [['Figma', 'Systems'], ['Wireframing', 'UX Flow'], ['Prototyping', 'Interactive'], ['Adobe Illustrator', 'Vector'], ['Adobe Photoshop', 'Visuals']],
  },
  {
    tab: 'Dev Tools',
    icon: 'wrench',
    title: 'Development Tools',
    desc: 'Streamlining collaboration, containerisation and version control from local build to deployment.',
    tools: [['Git', 'Version Control'], ['GitHub', 'Collaboration'], ['Docker', 'Containers'], ['VS Code', 'Editor']],
  },
];

export default function SkillsFolder() {
  const [active, setActive] = useState(0);
  const f = FOLDERS[active];

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') setActive((a) => (a + 1) % FOLDERS.length);
    if (e.key === 'ArrowLeft') setActive((a) => (a + FOLDERS.length - 1) % FOLDERS.length);
  };

  return (
    <section className="section skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">
          My skills <span className="skills__accent">&amp; creative toolkit.</span>
        </h2>
        <p>Select a folder tab to see the tools I use in each area.</p>
      </div>

      <div className="folder">
        <div className="folder__tabs" role="tablist" aria-label="Skill areas" onKeyDown={onKeyDown}>
          {FOLDERS.map((folder, i) => (
            <button
              key={folder.tab}
              type="button"
              role="tab"
              id={`tab-${i}`}
              aria-selected={i === active}
              aria-controls="folder-panel"
              tabIndex={i === active ? 0 : -1}
              className={`folder__tab ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icon[folder.icon]}
              </svg>
              {folder.tab}
            </button>
          ))}
        </div>

        <div className="folder__panel" role="tabpanel" id="folder-panel" aria-labelledby={`tab-${active}`}>
          <div key={active} className="folder__content">
            <div className="folder__head">
              <div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
              <span className="folder__no">
                Folder {String(active + 1).padStart(2, '0')} / {String(FOLDERS.length).padStart(2, '0')}
              </span>
            </div>
            <hr />
            <ul className="folder__tools">
              {f.tools.map(([name, tag]) => (
                <li key={name}>
                  <span className="folder__dot" aria-hidden="true" />
                  <span className="folder__name">{name}</span>
                  <span className="folder__tag">{tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
