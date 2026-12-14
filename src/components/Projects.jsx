import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { filters, projects } from '../data/portfolio';

export default function Projects({ onSelect }) {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Todos') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="work-section" id="works">
      <div className="section-shell section-heading" data-reveal>
        <p className="section-kicker">Portfólio</p>
        <h2>Projetos em destaque</h2>
        <div className="filter-bar" aria-label="Filtro de projetos">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? 'is-active' : ''}
              type="button"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project, index) => (
          <article
            className="project-card is-visible"
            key={project.title}
            data-reveal
            style={{ '--delay': `${index * 90}ms` }}
          >
            <button type="button" onClick={() => onSelect(project)}>
              <video
                src={project.video}
                poster={project.poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`Trecho do projeto ${project.title}`}
                onMouseEnter={(event) => event.currentTarget.play()}
                onMouseLeave={(event) => {
                  event.currentTarget.pause();
                  event.currentTarget.currentTime = 0;
                }}
              />
              <span className="play-badge">
                <Play size={18} fill="currentColor" aria-hidden="true" />
                Ver case
              </span>
              <div className="project-info">
                <span>0{index + 1}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <footer>
                  <small>{project.type}</small>
                  <small>{project.duration}</small>
                </footer>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
