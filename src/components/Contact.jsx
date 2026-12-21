import { ArrowUpRight, Clapperboard, Instagram, MapPin, Youtube } from 'lucide-react';
import { budget, instagramUrl, logo, youtubeUrl } from '../data/portfolio';

export default function Contact() {
  return (
    <>
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="section-shell contact-inner" data-reveal>
          <div>
            <p className="section-kicker">Orçamentos</p>
            <h2 id="contact-title">Vamos filmar<br />a sua história<span>?</span></h2>
            <div className="budget-links">
              <a className="primary-button" href={budget.url} target="_blank" rel="noreferrer">
                Solicitar orçamento
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a href={budget.reel} target="_blank" rel="noreferrer">
                <Clapperboard size={18} aria-hidden="true" />
                Ver Reel no Instagram
              </a>
            </div>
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
        <a className="footer-logo" href="#top" aria-label="Voltar ao início">
          <img src={logo} alt="Edvaldo Films" width="106" height="48" />
        </a>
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
    </>
  );
}
