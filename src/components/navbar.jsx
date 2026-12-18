import { useEffect, useState } from 'react';
import { motion as M } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { easeOutExpo } from '../lib/motion';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#project' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cvHref = `${import.meta.env.BASE_URL}cv/cv.pdf`;

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.05, rootMargin: '-20% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <a href="#home" className="nav__brand" aria-label="Dhabit — back to top">
            <img className="nav__brand-logo" src="/picsvg.svg" alt="" aria-hidden="true" />
            Dhabit
          </a>

          <nav className="nav__links" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav__link ${active === link.href.slice(1) ? 'is-active' : ''}`}
                aria-current={active === link.href.slice(1) ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href={cvHref} target="_blank" rel="noopener noreferrer" className="nav__cta">
            Download CV
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="nav__toggle"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      {open && (
        <M.div
          className="menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            <div className="menu__head">
              <span className="mono accent">Menu</span>
              <button type="button" className="menu__close" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="menu__nav" aria-label="Mobile">
              {links.map((link, i) => (
                <M.a
                  key={link.href}
                  href={link.href}
                  className="menu__link"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06 * i + 0.08, ease: easeOutExpo }}
                >
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {link.label}
                </M.a>
              ))}
            </nav>

            <div className="menu__foot">
              <a href="mailto:dhabitmuhammadfaqih@gmail.com">Email me</a>
              <a href={cvHref} target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
              <a href="https://github.com/Voltsat" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com/in/dh" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </M.div>
      )}
    </>
  );
}