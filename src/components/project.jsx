import { Github, ExternalLink } from 'lucide-react';
import portfolioIMG from '../assets/portfolio.png';
import mbitShopIMG from '../assets/mbitShop.png';
import learningnDevelopmentIMG from '../assets/learningnDevelopment.png';
import { Reveal, SectionHeader } from './ui';

// TODO: replace demo/repo with the real URLs for each project.
// A card's button is hidden automatically while its link stays null,
// so nothing broken ships if you haven't filled one in yet.
const projects = [
  {
    title: 'My Portfolio',
    desc: 'A personal portfolio website built with React, Tailwind CSS, and Vite to present my profile, skills, certificates, and selected work through an editorial interface.',
    stats: [
      { label: 'Views', value: '1K+' },
      { label: 'Completion', value: '100%' },
      { label: 'Sections', value: '6+' },
    ],
    tech: ['React', 'Tailwind CSS', 'Vite'],
    image: portfolioIMG,
    demo: 'https://dhabit.my.id/',
    repo: null,
  },
  {
    title: 'mbitShop',
    desc: 'A Laravel-based digital store for managing products, customers, and purchases, with an integrated AI chat feature for a more helpful shopping experience.',
    stats: [
      { label: 'Platform', value: 'Web' },
      { label: 'Commerce', value: 'Digital' },
      { label: 'AI Chat', value: 'Active' },
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    image: mbitShopIMG,
    demo: null,
    repo: null,
  },
  {
    title: 'LearningnDevelopment',
    desc: 'A Laravel learning and development platform for managing training requests, registrations, approvals, schedules, participants, and supervisor progress.',
    stats: [
      { label: 'Platform', value: 'Web' },
      { label: 'Workflow', value: 'HRD' },
      { label: 'Training', value: 'Managed' },
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    image: learningnDevelopmentIMG,
    demo: null,
    repo: null,
  },
];

export default function Projects() {
  return (
    <section id="project" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          label="Selected Work"
          meta={`(${String(projects.length).padStart(2, '0')})`}
          title={
            <>
              Featured <em className="serif">Projects</em>
            </>
          }
        />

        <p className="mono muted projects__sub">
          Showcasing impactful solutions that I&rsquo;ve built
        </p>

        <div>
          {projects.map((project, i) => (
            <Reveal key={project.title}>
              <article className={`project ${i % 2 === 1 ? 'project--flip' : ''}`}>
                <div className="project__media">
                  <span className="project__index">{String(i + 1).padStart(2, '0')}</span>
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>

                <div className="project__body">
                  <div className="project__kicker mono">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span>/ {String(projects.length).padStart(2, '0')}</span>
                  </div>

                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__desc">{project.desc}</p>

                  <dl className="project__stats">
                    {project.stats.map((stat) => (
                      <div key={stat.label}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="project__tech">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  {(project.demo || project.repo) && (
                    <div className="project__links">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View live demo of ${project.title}`}
                          className="project__link"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code of ${project.title} on GitHub`}
                          className="project__link"
                        >
                          <Github size={14} aria-hidden="true" />
                          View Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
