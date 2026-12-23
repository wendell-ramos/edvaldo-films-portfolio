import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { capela, clients, services, timeline } from '../data/portfolio';

function FilmResult() {
  const counter = useRef(null);
  const [value, setValue] = useState(capela.viewsInThousands);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function count(now) {
        const progress = Math.min(1, Math.max(0, (now - start) / 1200));
        setValue(capela.viewsInThousands * (1 - (1 - progress) ** 3));
        if (progress < 1) frame = requestAnimationFrame(count);
      }
      frame = requestAnimationFrame(count);
    }, { threshold: 0.4 });
    observer.observe(counter.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article className="film-result" aria-labelledby="capela-title">
      <p className="section-kicker">Filme aéreo · Agreste paraibano</p>
      <h2 id="capela-title">Capela de Esperança</h2>
      <div className="film-metric">
        <strong ref={counter} aria-hidden="true">
          {value.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mil
        </strong>
        <span className="visually-hidden">{capela.viewsInThousands.toLocaleString('pt-BR')} mil </span>
        <span>visualizações no Instagram</span>
      </div>
      <div className="result-links">
        <a href={capela.film} target="_blank" rel="noreferrer">
          Assistir ao filme <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a href={capela.source} target="_blank" rel="noreferrer">Fonte: Edvaldo Films</a>
      </div>
    </article>
  );
}

export default function Services({ onFilter }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(true);

  return (
    <>
      <section className="services section-shell" id="services" aria-labelledby="services-title">
        <p className="section-kicker">Serviços</p>
        <h2 id="services-title">O que fazemos</h2>
        <div className="service-layout">
          <div className="service-images">
            {services.map(({ image, alt, position }, index) => (
              <img key={image} src={image} alt={alt} loading="lazy" aria-hidden={index !== selected}
                style={{ objectPosition: position }} />
            ))}
          </div>
          <div className="service-list">
            {services.map(({ title, copy, filter, behindScenes }, index) => {
              const active = expanded && selected === index;
              const Icon = active ? Minus : Plus;
              return (
                <Fragment key={title}>
                  <h3 style={{ gridRow: index + 1 + Number(index > selected) }}>
                    <button type="button" aria-expanded={active}
                      aria-controls={`service-${index}`} onClick={() => {
                        setSelected(index);
                        setExpanded(!active);
                      }}>
                      <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      {title}
                      <Icon size={20} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`service-${index}`} className="service-detail" hidden={!expanded}
                    aria-hidden={!active} style={{ gridRow: selected + 2 }}>
                    <p>{copy}</p>
                    {filter && (
                      <a href="#works" onClick={() => onFilter(filter)}>
                        Ver trabalhos relacionados <ArrowUp size={16} aria-hidden="true" />
                      </a>
                    )}
                    {behindScenes && (
                      <a href="#bastidores">Ver bastidores <ArrowUp size={16} aria-hidden="true" /></a>
                    )}
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process section-shell" id="process">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Da ideia à entrega</p>
          <h2>Como trabalhamos</h2>
        </div>
        <ol className="timeline">
          {timeline.map(([number, title, copy]) => (
            <li key={number} data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="clients section-shell" id="clientes" aria-label="Clientes e resultados">
        <div>
          <h2 className="section-kicker">Quem já filmou com a gente</h2>
          <ul>{clients.map((client) => <li key={client}>{client}</li>)}</ul>
        </div>
        <FilmResult />
      </section>
    </>
  );
}
