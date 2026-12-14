import { ArrowUpRight } from 'lucide-react';
import { manifesto } from '../data/portfolio';

export default function Manifesto() {
  return (
    <section className="manifesto section-shell" id="identidade" aria-labelledby="manifesto-title" data-reveal>
      <div>
        <p className="section-kicker">Manifesto</p>
        <h2 id="manifesto-title">A Paraíba com olhar de cinema.</h2>
        <p className="manifesto-copy">
          De cima, a curva da orla. De perto, duas mãos que se encontram.
          É entre esses dois planos que a gente conta histórias.
        </p>
        <p className="manifesto-copy">
          Somos a Edvaldo Films, produtora audiovisual de João Pessoa.
          Do roteiro à edição, fazemos filmes para marcas, instituições e
          projetos culturais na Paraíba.
        </p>
        <a className="director" href={manifesto.profile} target="_blank" rel="noreferrer">
          <span>Direção</span>
          {manifesto.director}
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <figure>
        <img src={manifesto.image} alt="Duas pessoas de mãos dadas à beira-mar" loading="lazy" />
        <figcaption>
          <span>Criar</span>{' '}
          <span>Registrar</span>{' '}
          <span>Marcar</span>
        </figcaption>
      </figure>
    </section>
  );
}
