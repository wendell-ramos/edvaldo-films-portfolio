import { useState } from 'react';
import { useRevealOnScroll, useScrollProgress } from './hooks/scroll';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Aerial from './components/Aerial';
import BehindScenes from './components/BehindScenes';
import Projects from './components/Projects';
import Photography from './components/Photography';
import Services from './components/Services';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const progress = useScrollProgress();
  useRevealOnScroll();

  return (
    <main style={{ '--scroll-progress': progress }}>
      <div className="scroll-progress" aria-hidden="true" />
      <Hero scrolled={progress > 0} />
      <Manifesto />
      <Aerial onSelect={setSelectedProject} />
      <BehindScenes />
      <Projects onSelect={setSelectedProject} />
      <Photography />
      <Services />
      <Contact />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </main>
  );
}
