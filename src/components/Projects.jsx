import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { filters, projects } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import { canAutoplay, useNearbyMedia } from '../hooks/media';

function Film({ project, featured, onOpen }) {
  const [video, nearby] = useNearbyMedia();
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function preview(event) {
    if (event.pointerType !== 'mouse' || !canAutoplay()) return;
    timer.current = setTimeout(() => video.current?.play().catch(() => {}), 250);
  }

  function reset() {
    clearTimeout(timer.current);
    if (!video.current.paused || video.current.currentTime) {
      video.current.pause();
      video.current.load();
    }
  }

  return (
    <button
      type="button"
      className={project.orientation === 'landscape' ? 'film film-wide' : 'film'}
      aria-haspopup="dialog"
      onPointerEnter={preview}
      onPointerLeave={reset}
      onClick={() => {
        reset();
        onOpen();
      }}
    >
      <span className="visually-hidden">Assistir: </span>
      <span className="film-image">
        <video
          ref={video}
          src={project.video}
          poster={nearby ? project.poster : undefined}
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

export default function Projects({ filter, setFilter, selected, setSelected }) {
  const films = projects.filter((film) =>
    filter === 'Todos' || film.category === filter || film.tags?.includes(filter)
  );
  const playlist = films.includes(selected) ? films : projects;
  const index = playlist.indexOf(selected);

  useEffect(() => {
    function syncLocation() {
      setSelected(projects.find(film => location.hash === '#projeto/' + film.slug) ?? null);
    }
    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, [setSelected]);

  function showFilm(film) {
    // One history entry per player session, even after stepping through films.
    const hash = '#projeto/' + film.slug;
    if (selected) history.replaceState(history.state, '', hash);
    else history.pushState({ fromGallery: true }, '', hash);
    setSelected(film);
  }

  function closeFilm() {
    if (history.state?.fromGallery) {
      history.back();
      return;
    }
    history.replaceState(null, '', '#works');
    const gallery = document.getElementById('works');
    gallery.scrollIntoView({ behavior: 'instant' });
    setSelected(null);
    requestAnimationFrame(() => gallery.focus({ preventScroll: true }));
  }

  return (
    <section className="work-section section-shell" id="works" tabIndex={-1} aria-labelledby="works-title">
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
      <span className="visually-hidden" role="status">
        {filter}: {films.length === 1 ? '1 filme' : films.length + ' filmes'}
      </span>
      <div className={filter === 'Todos' ? 'film-grid film-collection' : 'film-grid'} key={filter}>
        {films.map((project) => (
          <Film project={project} featured={films.length === 1} key={project.video} onOpen={() => showFilm(project)} />
        ))}
      </div>
      {selected && (
        <ProjectModal
          films={playlist}
          index={index}
          onStep={(step) => showFilm(playlist[(index + step + playlist.length) % playlist.length])}
          onClose={closeFilm}
        />
      )}
    </section>
  );
}
