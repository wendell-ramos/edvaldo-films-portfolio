import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, Share2, X } from 'lucide-react';
import { budgetUrl } from '../data/portfolio';

function ProjectActions({ project }) {
  const [status, setStatus] = useState('');
  const url = new URL('#projeto/' + project.slug, location.origin + location.pathname).href;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copiado');
    } catch {
      setStatus('manual');
    }
  }

  async function share() {
    try {
      await navigator.share({ title: project.title + ' | Edvaldo Films', url });
    } catch (error) {
      if (error.name !== 'AbortError') setStatus('Use a opção de copiar link.');
    }
  }

  return (
    <div className="project-actions">
      <a className="primary-button" href={budgetUrl} target="_blank" rel="noreferrer">
        Pedir orçamento <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <button type="button" title="Copiar link" aria-label="Copiar link" onClick={copyLink}>
        <Copy size={18} />
      </button>
      {navigator.share && (
        <button type="button" title="Compartilhar" aria-label="Compartilhar" onClick={share}>
          <Share2 size={18} />
        </button>
      )}
      {status === 'manual' ? (
        <input readOnly autoFocus aria-label="Link do filme" value={url} onFocus={e => e.target.select()} />
      ) : <span role="status">{status}</span>}
    </div>
  );
}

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
    if (!multiple || event.target.matches('video, input')) return;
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
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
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
          controlsList="nodownload"
          autoPlay
          muted
          playsInline
          aria-label={project.title}
        />
        <div className="modal-copy" key={project.title} tabIndex={0}>
          <p className="section-kicker">{project.category} · {project.year}</p>
          <h2 id="film-title">{project.title}</h2>
          <ProjectActions project={project} />
          <p>{project.description}</p>
          <p>{project.result}</p>
          <footer>{project.type} · {wide ? '16:9' : '9:16'} · {project.duration}</footer>
        </div>
      </div>
    </dialog>
  );
}
