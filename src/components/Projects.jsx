import { useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { campaign, filters, projects } from '../data/portfolio';
import ProjectModal from './ProjectModal';

function Film({ project, featured, onOpen }) {
  const video = useRef(null);

  function preview(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.current.play().catch(() => {});
  }

  function reset() {
    if (!video.current.paused || video.current.currentTime) {
      video.current.pause();
      video.current.load();
    }
  }

  return (
    <button
      type="button"
      className={project.orientation === 'landscape' ? 'film film-wide' : 'film'}
      aria-label={`Assistir: ${project.title}`}
      aria-haspopup="dialog"
      onPointerEnter={preview}
      onPointerLeave={reset}
      onClick={() => {
        reset();
        onOpen();
      }}
    >
      <span className="film-image">
        <video
          ref={video}
          src={project.video}
          poster={project.poster}
          style={{ objectPosition: project.posterPosition }}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <span className="film-play"><Play size={16} fill="currentColor" aria-hidden="true" /></span>
        <span className="film-duration">{project.duration}</span>
      </span>
      <span className="film-caption">
        <span className="film-type">{project.type}</span>
        <strong>{project.title}</strong>
        {featured && <span className="film-description">{project.description}</span>}
      </span>
    </button>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('Todos');
  const [index, setIndex] = useState(null);
  const films = projects.filter((film) =>
    filter === 'Todos' || film.category === filter || film.tags?.includes(filter)
  );

  return (
    <section className="work-section section-shell" id="works" aria-labelledby="works-title">
      <div className="work-heading" data-reveal>
        <div>
          <p className="section-kicker">Portfólio</p>
          <h2 id="works-title">Filmes selecionados</h2>
        </div>
        <div className="filter-bar" role="group" aria-label="Filtro de filmes">
          {filters.map((name) => (
            <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {(filter === 'Todos' || filter === campaign.category) && (
        <a className="campaign" href={campaign.url} target="_blank" rel="noreferrer">
          <div>
            <span className="film-type">{campaign.category} em destaque</span>
            <h3>{campaign.title}</h3>
          </div>
          <p>{campaign.description}</p>
          <span>Ver Reel no Instagram <ArrowUpRight size={19} aria-hidden="true" /></span>
        </a>
      )}
      <div className="film-grid" key={filter}>
        {films.map((project, position) => (
          <Film project={project} featured={films.length === 1} key={project.video} onOpen={() => setIndex(position)} />
        ))}
      </div>
      {index !== null && (
        <ProjectModal
          films={films}
          index={index}
          onStep={(step) => setIndex((current) => (current + step + films.length) % films.length)}
          onClose={() => setIndex(null)}
        />
      )}
    </section>
  );
}
