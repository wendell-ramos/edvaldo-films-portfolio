import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export default function ProjectModal({ films, index, onStep, onClose }) {
  const dialog = useRef(null);
  const project = films[index];
  const wide = project.orientation === 'landscape';
  const multiple = films.length > 1;

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  function handleKey(event) {
    // Keep native seeking and volume shortcuts available inside the video.
    if (!multiple || event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      onStep(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <dialog
      ref={dialog}
      className={wide ? 'project-modal is-landscape' : 'project-modal'}
      aria-labelledby="film-title"
      onCancel={onClose}
      onKeyDown={handleKey}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="player-toolbar">
        <span aria-live="polite">
          Filme {index + 1} / {films.length}
        </span>
        {multiple && (
          <>
            <button type="button" title="Filme anterior" aria-label="Filme anterior" onClick={() => onStep(-1)}>
              <ArrowLeft size={20} />
            </button>
            <button type="button" title="Próximo filme" aria-label="Próximo filme" onClick={() => onStep(1)}>
              <ArrowRight size={20} />
            </button>
          </>
        )}
        <button type="button" title="Fechar" aria-label="Fechar" onClick={onClose}>
          <X size={21} />
        </button>
      </div>
      <div className="player-body">
        <video
          key={project.video}
          src={project.video}
          poster={project.poster}
          controls
          autoPlay
          muted
          playsInline
          aria-label={project.title}
        />
        <div className="modal-copy" key={project.title} tabIndex={0}>
          <p className="section-kicker">{project.category} · {project.year}</p>
          <h2 id="film-title">{project.title}</h2>
          <p>{project.description}</p>
          <p>{project.result}</p>
          <footer>{project.type} · {wide ? '16:9' : '9:16'} · {project.duration}</footer>
        </div>
      </div>
    </dialog>
  );
}
