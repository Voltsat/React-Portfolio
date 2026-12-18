import TextType from './animation/textType';
import Muka from '../assets/face.png';
import { Reveal, SectionHeader } from './ui';

const stats = [
  {
    label: 'Created Project',
    value: 1,
    suffix: '',
    description:
      'Projects that I have created show my journey of learning and building useful applications.',
  },
  {
    label: 'Owned Certificate',
    value: 5,
    suffix: '',
    description:
      'Certificates that I have earned reflect the skills and knowledge I have achieved so far.',
  },
  {
    label: 'Years of Experience',
    value: 1,
    suffix: '+',
    description:
      'My experience in programming represents the growth and challenges I have faced while improving my skills.',
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeader
          index="01"
          label="About"
          meta="Profile"
          title={
            <>
              About <em className="serif accent">Me</em>
            </>
          }
        />

        <div className="about__stage">
          <Reveal className="about__visual">
            <figure className="portrait">
              <div className="portrait__topline mono">
                <span>Field note / 001</span>
                <span>03° 22′ S</span>
              </div>
              <img src={Muka} alt="Portrait of Dhabit Muhammad Faqih" />
              <figcaption className="portrait__caption">
                <span className="mono">Dhabit M. Faqih</span>
                <span className="portrait__arrow" aria-hidden="true">↗</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="about__manifesto">
            <div className="about__hello mono">
              <span className="about__hello-mark" aria-hidden="true">↳</span>
              <TextType
                as="span"
                text={['Hey there!', "What's up?", 'Welcome!']}
                textColors={['#4da3ff', '#edeae3', '#edeae3']}
                typingSpeed={65}
                pauseDuration={1750}
                showCursor={true}
                cursorCharacter="|"
              />
            </div>

            <Reveal className="about__statement" delay={0.1}>
              <p>
                My name is <strong>Dhabit Muhammad Faqih</strong>, a passionate software developer who loves
                exploring new technologies and turning ideas into real, working solutions.
              </p>
            </Reveal>

            <Reveal className="about__body" delay={0.18}>
              <p>
                With a strong curiosity for learning, I constantly challenge myself to improve in mobile
                development, making sure the projects I build are efficient, modern, and scalable.
              </p>
              <p>
                Beyond coding, I enjoy solving problems and finding the most effective way to deliver clean,
                maintainable solutions. For me, technology is not just a tool, but also a way to create
                meaningful impact and help people through innovative applications.
              </p>
            </Reveal>

            <Reveal className="about__quote" delay={0.25}>
              <span className="mono">A working philosophy</span>
              <p>Curiosity in. <em>Useful things</em> out.</p>
            </Reveal>
          </div>
        </div>

        <div className="stats" aria-label="About me facts">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} className="stat" delay={index * 0.08}>
              <div className="stat__head">
                <span className="stat__index mono">0{index + 1}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
              <p className="stat__value">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="stat__desc">{stat.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
