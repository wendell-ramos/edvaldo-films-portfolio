import { behindScenes } from '../data/portfolio';

export default function BehindScenes() {
  return (
    <section className="making-section">
      <div className="section-shell making-heading" data-reveal>
        <div>
          <p className="section-kicker">Por trás da câmera</p>
          <h2>Do bastidor ao frame final.</h2>
        </div>
        <p>
          Direção, movimento e intenção antes da imagem pronta. Dois olhares
          sobre a mesma cena.
        </p>
      </div>
      <div className="making-grid section-shell">
        {behindScenes.map((clip, index) => (
          <figure key={clip.video} data-reveal style={{ '--delay': `${index * 120}ms` }}>
            <video src={clip.video} poster={clip.poster} autoPlay muted loop playsInline preload="metadata" />
            <figcaption>
              <span>0{index + 1}</span>
              <strong>{clip.label}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
