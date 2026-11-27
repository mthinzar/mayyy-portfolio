import './ProjectCard.css';

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="card project">
      <button type="button" className="project__image-btn" onClick={() => onOpen(project)} aria-label={`Open ${project.title} case study`}>
        <img className="project__image" src={`/assets/${project.card}`} alt="" loading="lazy" />
      </button>
      <div className="project__body">
        <p className="project__type">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project__text">{project.text}</p>
        <ul className="chips" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="project__links">
          <button type="button" className="text-link link-btn" onClick={() => onOpen(project)}>
            View Case Study →
          </button>
          <a className="text-link project__github" href={project.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </article>
  );
}
