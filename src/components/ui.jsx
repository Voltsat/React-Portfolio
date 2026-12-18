import { useEffect, useRef } from 'react';
import { motion as M, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { easeOutExpo } from '../lib/motion';

/* Scroll-triggered reveal, skipped entirely when the OS asks for less motion. */
export function Reveal({ children, delay = 0, y = 26, className = '' }) {
  const reduce = useReducedMotion();

  return (
    <M.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.85, delay, ease: easeOutExpo }}
    >
      {children}
    </M.div>
  );
}

/* Line-by-line mask reveal for the hero headline. */
export function MaskLine({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion();

  return (
    <span className={`hero__line ${className}`}>
      <M.span
        style={{ display: 'block' }}
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.05, delay, ease: easeOutExpo }}
      >
        {children}
      </M.span>
    </span>
  );
}

/* CSS-only infinite ticker (duplicated half for a seamless loop). */
export function Marquee({ items, className = '' }) {
  const row = [...items, ...items];

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
            <span className="marquee__dot">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function SectionHeader({ index, label, title, meta }) {
  return (
    <header className="section-head">
      <div className="section-head__meta mono">
        <span className="accent">{index}</span>
        <span>{label}</span>
        <span className="section-head__rule" aria-hidden="true" />
        {meta ? <span>{meta}</span> : null}
      </div>
      <Reveal>
        <h2 className="display-xl">{title}</h2>
      </Reveal>
    </header>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return <M.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* Trailing ring cursor — decoration only, native cursor stays visible. */
export function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let frame;

    const onMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      dot.classList.add('is-on');
      ring.classList.add('is-on');
    };

    const onOver = (event) => {
      ring.classList.toggle('is-active', Boolean(event.target.closest('a, button, input, textarea, [data-cursor]')));
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <span ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <span ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
