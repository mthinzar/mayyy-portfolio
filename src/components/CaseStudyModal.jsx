import Modal from './Modal.jsx';

const isTodo = (text) => text.startsWith('Add ');

export default function CaseStudyModal({ project, onClose }) {
  if (!project) return null;
  const { contribution: c } = project;

  return (
    <Modal open onClose={onClose} labelledBy="cs-title">
      <p className="modal__eyebrow">{project.type}</p>
      <h2 id="cs-title" className="modal__title">
        {project.title}
      </h2>
      <img className="modal__image" src={`/assets/${project.image}`} alt={`${project.title} screenshot`} />
      <p className="modal__text">{project.text}</p>

      <div className="modal__block">
        <p className="modal__label">BUILT WITH</p>
        <ul className="chips">
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="modal__block">
        <p className="modal__label">MY CONTRIBUTION</p>
        <div className="contribution">
          {[
            ['What I built', c.built],
            ['Challenge I solved', c.challenge],
            ['What I learned', c.learned],
          ].map(([h, text]) => (
            <div key={h}>
              <h4>{h}</h4>
              <p className={isTodo(text) ? 'placeholder' : undefined}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="modal__actions">
        <a className="btn-sm" href={project.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <button type="button" className="btn-sm btn-sm--dark" onClick={onClose}>
          Close
        </button>
      </div>
    </Modal>
  );
}
