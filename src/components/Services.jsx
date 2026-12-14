import { BadgeDollarSign, Camera, Smartphone, Video } from 'lucide-react';
import { services, timeline } from '../data/portfolio';

const icons = { BadgeDollarSign, Camera, Smartphone, Video };

export default function Services() {
  return (
    <>
      <section className="services section-shell" id="services" data-reveal>
        <div className="section-heading">
          <p className="section-kicker">Produção</p>
          <h2>Do nível da rua ao olhar de cima</h2>
        </div>
        <div className="service-grid">
          {services.map(({ icon, title, copy }) => {
            const Icon = icons[icon];
            return (
              <article className="service-card" key={title}>
                <div className="icon-box"><Icon aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="process section-shell" id="process">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Fluxo</p>
          <h2>Como a ideia vira conteúdo publicado</h2>
        </div>
        <div className="timeline">
          {timeline.map(([number, title, copy]) => (
            <article key={number} data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
