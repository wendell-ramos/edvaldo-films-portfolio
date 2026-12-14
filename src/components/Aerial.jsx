import { ArrowUpRight } from 'lucide-react';
import { droneProjects } from '../data/portfolio';

export default function Aerial({ onSelect }) {
  return (
    <>
      <section id="identidade" className="intro section-shell" data-reveal>
        <div>
          <p className="section-kicker">Identidade</p>
          <h2>Um portfólio feito para valorizar cada imagem.</h2>
        </div>
        <p>
          Cada projeto combina intenção, ritmo e estética para apresentar marcas,
          pessoas e lugares com clareza. Do drone ao Reel, o objetivo é transformar
          boas ideias em imagens que permanecem.
        </p>
      </section>

      <section className="aerial-section" id="aerial">
        <div className="section-shell aerial-heading" data-reveal>
          <div>
            <p className="section-kicker">Captação aérea</p>
            <h2>Uma nova perspectiva muda toda a história.</h2>
          </div>
          <p>
            Do litoral a uma propriedade, o drone apresenta escala, localização
            e atmosfera em poucos segundos.
          </p>
        </div>
        <div className="aerial-grid">
          {droneProjects.map((project, index) => (
            <article className="aerial-card" key={project.title} data-reveal>
              <button type="button" onClick={() => onSelect(project)}>
                <video
                  src={project.video}
                  poster={project.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`Trecho aéreo do projeto ${project.title}`}
                  onMouseEnter={(event) => event.currentTarget.play()}
                  onMouseLeave={(event) => {
                    event.currentTarget.pause();
                    event.currentTarget.currentTime = 0;
                  }}
                />
                <div className="aerial-overlay">
                  <span>0{index + 1} / DRONE 4K</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <strong>
                    Assistir projeto
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </strong>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
