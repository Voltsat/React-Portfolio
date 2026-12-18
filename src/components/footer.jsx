import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="footer__brand">
          Dhabit<span>.</span>
        </a>

        <span className="mono footer__meta">Mobile Developer — Gunung Putri, West Java, Indonesia</span>

        <div className="footer__links">
          <a href="https://github.com/Voltsat" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/dh" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://instagram.com/dhabitmfaqih" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="mailto:dhabitmuhammadfaqih@gmail.com">Email</a>
        </div>

        <a href="#home" className="footer__top">
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
