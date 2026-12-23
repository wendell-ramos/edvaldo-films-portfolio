import { useEffect, useState } from 'react';
import { ChevronsLeftRight, Pause, Play } from 'lucide-react';
import { behindScenes } from '../data/portfolio';
import { canAutoplay, useNearbyMedia } from '../hooks/media';

const views = [
  ['Bastidor', 100],
  ['Comparar', 50],
  ['Resultado', 0],
];

export default function BehindScenes({ playerOpen }) {
  const [stage, nearby] = useNearbyMedia();
  const [split, setSplit] = useState(50);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(canAutoplay());
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [stage]);

  useEffect(() => {
    if (!visible || !playing || playerOpen) return;
    const [camera, film] = stage.current.querySelectorAll('video');
    let active = true;
    Promise.all([camera.play(), film.play()]).catch(() => {
      if (active) setPlaying(false);
    });

    function alignClips() {
      if (Math.abs(camera.currentTime - film.currentTime) > 0.15 && film.readyState >= 2) {
        film.currentTime = camera.currentTime;
      }
    }

    camera.addEventListener('timeupdate', alignClips);
    return () => {
      active = false;
      camera.removeEventListener('timeupdate', alignClips);
      camera.pause();
      film.pause();
    };
  }, [visible, playing, stage, playerOpen]);

  const action = playing ? 'Pausar comparação' : 'Reproduzir comparação';

  return (
    <section className="making-section" id="bastidores" tabIndex={-1} aria-labelledby="making-title">
      <div className="section-shell">
        <div className="making-heading" data-reveal>
          <div>
            <p className="section-kicker">Por trás da câmera</p>
            <h2 id="making-title">Do bastidor ao filme.</h2>
          </div>
          <p>
            Na areia, a câmera acompanha os passos do casal. No filme, a história
            começa quando as mãos se encontram.
          </p>
        </div>
        <div className="comparison" ref={stage} style={{ '--split': split + '%' }}>
          {behindScenes.map((clip) => (
            <video key={clip.video} src={clip.video} poster={nearby ? clip.poster : undefined}
              aria-label={clip.label} muted loop playsInline preload="none" />
          ))}
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Divisão entre bastidor e resultado"
            aria-valuetext={`${split}% bastidor, ${100 - split}% resultado`}
            value={split}
            onChange={(event) => setSplit(event.target.valueAsNumber)}
          />
          <div className="comparison-labels" aria-hidden="true">
            <div><span>Bastidor</span></div>
            <div><span>Resultado</span></div>
          </div>
          <div className="divider" aria-hidden="true">
            <ChevronsLeftRight size={24} />
          </div>
        </div>
        <div className="comparison-controls">
          <div role="group" aria-label="Visualização do ensaio">
            {views.map(([name, position]) => (
              <button type="button" key={name} onClick={() => setSplit(position)}
                aria-pressed={position === 50 ? split > 0 && split < 100 : split === position}>
                {name}
              </button>
            ))}
          </div>
          <button type="button" title={action} aria-label={action} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}
