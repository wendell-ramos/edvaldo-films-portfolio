import { useRevealOnScroll, useScrollProgress } from './hooks/scroll';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import BehindScenes from './components/BehindScenes';
import Projects from './components/Projects';
import Photography from './components/Photography';
import Services from './components/Services';
import Contact from './components/Contact';

export default function App() {
  const progress = useScrollProgress();
  useRevealOnScroll();

  return (
    <main style={{ '--scroll-progress': progress }}>
      <div className="scroll-progress" aria-hidden="true" />
      <Hero scrolled={progress > 0} />
      <Manifesto />
      <Projects />
      <BehindScenes />
      <Photography />
      <Services />
      <Contact />
    </main>
  );
}
