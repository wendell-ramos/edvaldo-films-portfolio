import { useState } from 'react';
import { useRevealOnScroll, useScrollProgress } from './hooks/scroll';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import BehindScenes from './components/BehindScenes';
import Projects from './components/Projects';
import Photography from './components/Photography';
import Services from './components/Services';
import Contact from './components/Contact';

export default function App() {
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState(null);
  const { progressRef, activeSection } = useScrollProgress();
  useRevealOnScroll();

  return (
    <main>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <Hero activeSection={activeSection} playerOpen={!!selected} />
      <Manifesto />
      <Projects filter={filter} setFilter={setFilter} selected={selected} setSelected={setSelected} />
      <BehindScenes playerOpen={!!selected} />
      <Photography />
      <Services onFilter={setFilter} />
      <Contact />
    </main>
  );
}
