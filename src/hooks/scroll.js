import { useEffect, useRef, useState } from 'react';

export function useScrollProgress() {
  const progressRef = useRef(null);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const sections = ['works', 'services', 'contact'].map((id) => document.getElementById(id));
    let frame;
    const updateProgress = () => {
      frame = null;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
      // The contact section can be shorter than the viewport.
      if (progress === 0) setActiveSection(null);
      else if (window.scrollY >= maxScroll - 1) setActiveSection('contact');
      else setActiveSection(current?.id ?? 'intro');
    };

    const schedule = () => {
      if (frame == null) frame = requestAnimationFrame(updateProgress);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    updateProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return { progressRef, activeSection };
}

export function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
