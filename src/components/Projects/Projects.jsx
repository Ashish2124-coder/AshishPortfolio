import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionHeader from '../Shared/SectionHeader';
import RevealOnScroll from '../Shared/RevealOnScroll';
import { projects } from '../../data/portfolioData';
import './Projects.css';

const initials = (title) =>
  title
    .split(' ')
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Projects"
          subtitle="A couple of projects where I went from problem statement to a working, deployed pipeline."
        />

        <div className="projects__grid">
          {projects.map((project, i) => (
            <RevealOnScroll key={project.title} delay={i * 0.1}>
              <article className="project-card">
                <div className="project-card__media">
                  <span className="project-card__initials">{initials(project.title)}</span>
                  <div className="project-card__overlay">
                    <div className="project-card__overlay-actions">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__icon-btn"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <FiGithub />
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__icon-btn"
                        aria-label={`${project.title} live demo`}
                      >
                        <FiExternalLink />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="project-card__body">
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>
                  <div className="project-card__stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="project-card__badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
