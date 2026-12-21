import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Instagram, Pause, Play, Volume2, VolumeX, Youtube } from 'lucide-react';
import { opening, instagramUrl, logo, youtubeUrl } from '../data/portfolio';

export default function Hero({ activeSection }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    setRequested(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const video = videoRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.25);
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!inView || !requested) {
      video.pause();
      return;
    }
    let cancelled = false;
    video.play().catch(() => {
      if (!cancelled) setRequested(false);
    });
    return () => { cancelled = true; };
  }, [inView, requested]);

  const playbackLabel = playing ? 'Pausar abertura' : 'Reproduzir abertura';
  const soundLabel = muted ? 'Ativar som' : 'Silenciar';

  return (
    <>
      <header className={activeSection ? 'site-header is-scrolled' : 'site-header'}>
        <a className="brand" href="#top" aria-label="Início - Edvaldo Films">
          <img src={logo} alt="Edvaldo Films" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#works" aria-current={activeSection === 'works' ? 'location' : undefined}>Trabalhos</a>
          <a href="#process" aria-current={activeSection === 'process' ? 'location' : undefined}>Processo</a>
          <a href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>Contato</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <video
            ref={videoRef}
            src={opening.video}
            poster={opening.poster}
            preload="none"
            muted={muted}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
            loop
            playsInline
          />
        </div>
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1 className="eyebrow">
            <span className="brand-name">Edvaldo Films | </span>Produtora audiovisual · João Pessoa, PB
          </h1>
          <p className="slogan-title">
            <span>A vida</span>{' '}
            <span>é um filme<i aria-hidden="true">.</i></span>
          </p>
          <div className="hero-actions">
            <a className="primary-button magnetic" href="#works">
              <Play fill="currentColor" size={16} aria-hidden="true" />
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

        <div className="hero-panel">
          <a className="profile-link" href={instagramUrl} target="_blank" rel="noreferrer">
            <Instagram size={16} aria-hidden="true" />
            @edvaldofilms
          </a>
          <a className="scroll-cue" href="#identidade" aria-label="Conheça a produtora">
            <ArrowDown size={20} aria-hidden="true" />
          </a>
          <div className="hero-controls">
            <button type="button" aria-label={playbackLabel} title={playbackLabel}
              onClick={() => setRequested(!playing)}>
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button type="button" aria-label={soundLabel} title={soundLabel}
              onClick={() => {
                videoRef.current.muted = !muted;
                if (muted) setRequested(true);
              }}>
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </div>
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
