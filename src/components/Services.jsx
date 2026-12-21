import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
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
    <div className="film-result">
      <p className="section-kicker">Capela de Esperança</p>
      <strong ref={counter}>
        {value.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mil
      </strong>
      <p>visualizações no filme aéreo da Capela de Esperança, no Agreste paraibano.</p>
      <div className="result-links">
        <a href={capela.film} target="_blank" rel="noreferrer">
          Assistir ao filme <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a href={capela.source} target="_blank" rel="noreferrer">Dados da Edvaldo Films</a>
      </div>
    </div>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const current = services[selected];

  return (
    <>
      <section className="services section-shell" id="services" aria-labelledby="services-title">
        <p className="section-kicker">Serviços</p>
        <h2 id="services-title">O que fazemos</h2>
        <div className="service-layout">
          <img key={current.image} src={current.image} alt={current.alt} loading="lazy" />
          <div className="service-list">
            {services.map(({ title, copy }, index) => {
              const active = expanded && selected === index;
              const Icon = active ? Minus : Plus;
              return (
                <div key={title}>
                  <h3>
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
                  <p id={`service-${index}`} hidden={!active}>{copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process section-shell" id="process">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Processo</p>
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
          <h2 className="section-kicker">Quem já confiou</h2>
          <ul>{clients.map((client) => <li key={client}>{client}</li>)}</ul>
        </div>
        <FilmResult />
      </section>
    </>
  );
}
