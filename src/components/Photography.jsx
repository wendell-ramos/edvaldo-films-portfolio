import { stills } from '../data/portfolio';

export default function Photography() {
  return (
    <section className="stills-section">
      <div className="section-shell stills-heading" data-reveal>
        <p className="section-kicker">Frames fotográficos</p>
        <h2>Algumas histórias cabem em um único instante.</h2>
        <p>
          Retrato, luz e composição também fazem parte do olhar por trás dos
          filmes.
        </p>
      </div>
      <div className="stills-grid section-shell">
        {stills.map((still, index) => (
          <figure
            className={`still-frame ${still.className}`}
            key={still.src}
            data-reveal
            style={{ '--delay': `${index * 100}ms` }}
          >
            <img src={still.src} alt={still.title} loading="lazy" />
            <figcaption>
              <span>{still.label}</span>
              <strong>{still.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
