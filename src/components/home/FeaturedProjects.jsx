import { useState } from 'react';
import ProjectCard from '../ProjectCard.jsx';
import CaseStudyModal from '../CaseStudyModal.jsx';
import { PROJECTS } from '../../data/projects.js';
import { href } from '../../router.js';
import './FeaturedProjects.css';

export default function FeaturedProjects() {
  const [open, setOpen] = useState(null);
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="section featured" id="featured">
      <div className="featured__head">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Featured projects</h2>
          <p>A few projects that show how I approach building and designing.</p>
        </div>
        <a className="text-link featured__all" href={href('portfolio')}>
          View all projects →
        </a>
      </div>

      <div className="projects-grid">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setOpen} />
        ))}
      </div>

      <CaseStudyModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
