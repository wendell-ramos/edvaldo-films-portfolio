import { useEffect, useRef, useState } from 'react';
import { Instagram, Pause, Play, Sparkles, Youtube } from 'lucide-react';
import { droneProjects, instagramUrl, logo, stats, youtubeUrl } from '../data/portfolio';

export default function Hero() {
  const [featured] = droneProjects;
  const [isPlaying, setIsPlaying] = useState(true);
  const heroVideoRef = useRef(null);

  useEffect(() => {
    if (!heroVideoRef.current) return;
    if (isPlaying) {
      heroVideoRef.current.play().catch(() => {});
    } else {
      heroVideoRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Início - Edvaldo Films">
          <img src={logo} alt="Edvaldo Films" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#works">Trabalhos</a>
          <a href="#process">Processo</a>
          <a href="#contact">Contato</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <video
            ref={heroVideoRef}
            src={featured.video}
            poster={featured.poster}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
        <div className="hero-overlay" />

        <div className="hero-content" data-reveal>
          <p className="eyebrow">
            <Sparkles size={16} aria-hidden="true" />
            Drone • Reels • Comerciais • Lifestyle
          </p>
          <h1 className="slogan-title">
            <span>Criar</span>
            <i aria-hidden="true">/</i>
            <span>Registrar</span>
            <i aria-hidden="true">/</i>
            <span>Marcar</span>
          </h1>
          <p className="hero-copy">
            Filmes que fazem parar o scroll. A Edvaldo Films cria imagens aéreas,
            conteúdos verticais, comerciais e filmes lifestyle, unindo escala
            cinematográfica com ritmo feito para redes sociais.
          </p>
          <div className="hero-actions">
            <a className="primary-button magnetic" href="#works">
              <Play size={18} aria-hidden="true" />
              Ver trabalhos
            </a>
            <a
              className="ghost-button magnetic"
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Canal no YouTube
              <Youtube size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Destaques do trabalho" data-reveal>
          <a className="profile-link" href={instagramUrl} target="_blank" rel="noreferrer">
            <Instagram size={16} aria-hidden="true" />
            @edvaldofilms
          </a>
          {stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
          <button
            className="motion-toggle"
            type="button"
            onClick={() => setIsPlaying((current) => !current)}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? 'Pausar movimento' : 'Retomar movimento'}
          </button>
        </aside>
      </section>

      <div className="kinetic-strip" aria-hidden="true">
        <div className="kinetic-track">
          {[0, 1].map((group) => (
            <div className="kinetic-group" key={group}>
              <span>DRONE</span><i>01</i><span>REELS</span><i>02</i>
              <span>COMERCIAIS</span><i>03</i><span>LIFESTYLE</span><i>04</i>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
