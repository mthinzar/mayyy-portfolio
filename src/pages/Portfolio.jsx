import { useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import CaseStudyModal from '../components/CaseStudyModal.jsx';
import { CATEGORIES, PROJECTS } from '../data/projects.js';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);

  const filters = ['All', ...CATEGORIES];
  const count = (f) => (f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length);
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <header className="page-header">
        <div className="section-heading">
          <p className="eyebrow">Portfolio</p>
          <h1>My projects</h1>
          <p>Web applications, games and design work: what each project does, the tools behind it and the part I played.</p>
        </div>
        <div className="pills" role="group" aria-label="Filter projects">
          {filters.map((f) => (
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

      <section className="section" style={{ paddingBottom: 112 }} aria-live="polite">
        <div className="projects-grid" key={filter}>
          {shown.map((project) => (
            <div key={project.id} className="grid-pop">
              <ProjectCard project={project} onOpen={setOpen} />
            </div>
          ))}
        </div>
      </section>

      <CaseStudyModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
