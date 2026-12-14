import { Check, X, Zap } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className={`project-modal ${project.orientation === 'landscape' ? 'is-landscape' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={`Detalhes do projeto ${project.title}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-modal" type="button" onClick={onClose} aria-label="Fechar">
          <X size={22} aria-hidden="true" />
        </button>
        <video
          src={project.video}
          poster={project.poster}
          controls
          autoPlay
          muted
          playsInline
          aria-label={`Vídeo do projeto ${project.title}`}
        />
        <div className="modal-copy">
          <p className="section-kicker">{project.category}</p>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <ul>
            <li>
              <Check size={18} aria-hidden="true" />
              {project.result}
            </li>
            <li>
              <Zap size={18} aria-hidden="true" />
              Formato pensado para impacto visual nos primeiros segundos.
            </li>
          </ul>
          <button className="primary-button" type="button" onClick={onClose}>
            Fechar case
          </button>
        </div>
      </section>
    </div>
  );
}
