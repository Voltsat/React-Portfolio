import { ArrowDown, ArrowRight, Github, Linkedin, Mail, PanelsTopLeft, UserStar } from 'lucide-react';
import TextType from './animation/textType';
import Magnet from './reactbits/Magnet';
import LightRays from './LightRays';
import { Marquee, MaskLine } from './ui';

const ticker = ['Flutter', 'Dart', 'React', 'JavaScript', 'Tailwind CSS', 'Vite', 'PHP', 'Python', 'Figma', 'Git & GitHub'];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__rays" aria-hidden="true">
        <LightRays
          raysOrigin="top-center"
          raysColor="#4da3ff"
          raysSpeed={1.1}
          lightSpread={0.7}
          rayLength={1.1}
          followMouse={true}
          mouseInfluence={0.08}
          noiseAmount={0.06}
          distortion={0.04}
        />
      </div>

      <div className="container hero__inner">
        <div className="hero__top mono">
          <span>Portfolio — Vol. 01</span>
          <span className="hero__top-mid">Mobile Developer</span>
          <span>Gunung Putri, West Java, ID</span>
        </div>

        <div className="hero__name-row">
          <div className="hero__name">
            <span className="hero__eyebrow">
            <span className="mono muted">Hi, I am</span>
            <TextType
              as="span"
              text={['Devaccto RPL', 'Dhabit Muhammad Faqih']}
              textColors={['#4da3ff', '#edeae3']}
              typingSpeed={70}
              pauseDuration={1750}
              showCursor={true}
              cursorCharacter="|"
              className="hero__type"
            />
          </span>

          <h1 className="hero__title">
            <MaskLine>
              <span className="display-hero">Dhabit</span>
            </MaskLine>
            <MaskLine delay={0.08}>
              <span className="display-hero">Muhammad</span>
            </MaskLine>
            <MaskLine delay={0.16}>
              <span className="display-hero hero__serif">
                Faqih<span className="accent">.</span>
              </span>
            </MaskLine>
          </h1>
          </div>

          <div className="hero__mark" aria-label="Dhabit personal mark">
            <img src="/picsvg.svg" alt="" aria-hidden="true" />
            <span className="mono">DMF / 01</span>
          </div>
        </div>

        <div className="hero__under">
          <div className="hero__role">
            <p className="hero__role-text">
              Mobile <em className="serif">Developer</em>
            </p>

            <div className="hero__socials">
              <a
                href="https://github.com/Voltsat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="hero__social"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/dh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                className="hero__social"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a href="mailto:dhabitmuhammadfaqih@gmail.com" aria-label="Send me an email" className="hero__social">
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>

            <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
              <ArrowDown size={15} aria-hidden="true" />
              <span className="mono">Scroll</span>
            </a>
          </div>

          <div className="hero__copy-block">
            <p className="hero__copy">
              Building products that matter. I am a Mobile Developer dedicated to designing and implementing
              high-performance, scalable systems that solve complex business challenges.
            </p>

            <div className="hero__actions">
              <Magnet padding={10} magnetStrength={6}>
                <a href="#contact" className="btn btn--solid">
                  <UserStar size={15} aria-hidden="true" />
                  <span>Get in Touch</span>
                </a>
              </Magnet>
              <Magnet padding={10} magnetStrength={6}>
                <a href="#project" className="btn btn--ghost">
                  <PanelsTopLeft size={15} aria-hidden="true" />
                  <span>View Projects</span>
                  <ArrowRight size={15} aria-hidden="true" className="btn__arrow" />
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__ticker">
        <Marquee items={ticker} />
      </div>
    </section>
  );
}