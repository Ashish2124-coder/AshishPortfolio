import { FiCode, FiServer, FiLink, FiGitMerge } from 'react-icons/fi';
import SectionHeader from '../Shared/SectionHeader';
import RevealOnScroll from '../Shared/RevealOnScroll';
import { highlights } from '../../data/portfolioData';
import './About.css';

const icons = [FiCode, FiServer, FiLink, FiGitMerge];

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <SectionHeader
          eyebrow="About"
          title="About Me"
          subtitle="Full Stack Developer with experience in React.js, Java, Node.js, FastAPI, Python, REST APIs, database integration, and CI/CD automation."
        />

        <div className="about__grid">
          {highlights.map((item, i) => {
            const Icon = icons[i];
            return (
              <RevealOnScroll key={item.title} delay={i * 0.08}>
                <div className="about-card">
                  <div className="about-card__icon">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3 className="about-card__title">{item.title}</h3>
                  <p className="about-card__desc">{item.description}</p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
