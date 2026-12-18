import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

import Navbar from './components/navbar';
import Hero from './components/hero';
import About from './components/about';
import Project from './components/project';
import Skills from './components/skill';
import Contact from './components/contact';
import Footer from './components/footer';
import ClickSpark from './components/animation/clickSpark';
import { Cursor, ScrollProgress } from './components/ui';

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.2,
    });

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Route in-page anchors through Lenis so jumps ease instead of teleporting.
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
      window.history.replaceState(null, '', hash);
    };

    document.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app grain">
      <div className="page-lines" aria-hidden="true" />
      <ScrollProgress />
      <Cursor />
      <Navbar />

      <ClickSpark sparkColor="#4da3ff" sparkSize={8} sparkRadius={18} sparkCount={10} duration={500}>
        <main>
          <Hero />
          <About />
          <Project />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </ClickSpark>
    </div>
  );
}
