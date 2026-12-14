import { ArrowUpRight, Instagram, MapPin, MousePointer2, Youtube } from 'lucide-react';
import { instagramUrl, youtubeUrl } from '../data/portfolio';

export default function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="section-shell contact-inner" data-reveal>
          <div>
            <p className="section-kicker">Contato</p>
            <h2>Vamos transformar a ideia em conteúdo?</h2>
            <p>
              Edvaldo Films atende em João Pessoa/PB com drone, Reels,
              comerciais, lifestyle, YouTube e campanhas digitais.
            </p>
          </div>
          <div className="contact-actions">
            <a href={instagramUrl} target="_blank" rel="noreferrer">
              <Instagram size={20} aria-hidden="true" />
              Instagram
            </a>
            <a href={youtubeUrl} target="_blank" rel="noreferrer">
              <Youtube size={20} aria-hidden="true" />
              YouTube
            </a>
            <span>
              <MapPin size={20} aria-hidden="true" />
              João Pessoa/PB
            </span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>Desenvolvido por</span>
        <a
          href="https://wendell-ramos.github.io/portfolio-wendell-ramos/"
          target="_blank"
          rel="noreferrer"
        >
          Wendell Ramos
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </footer>

      <aside className="floating-brief" aria-label="Resumo rápido do projeto">
        <MousePointer2 size={16} aria-hidden="true" />
        <span>Edvaldo Films | Drone, Reels e Comerciais | @edvaldofilms</span>
      </aside>
    </>
  );
}
