import { motion } from 'framer-motion';
import SectionHeader from '../Shared/SectionHeader';
import { experience } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've Worked"
          subtitle="A timeline of roles where I shipped real features and learned how production systems are built."
        />

        <div className="timeline">
          <span className="timeline__spine" aria-hidden="true" />
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              className={`timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="timeline__node" aria-hidden="true" />
              <div className="timeline-card">
                <span className="timeline-card__period">{job.period}</span>
                <h3 className="timeline-card__role">{job.role}</h3>
                <p className="timeline-card__company">{job.company}</p>
                <ul className="timeline-card__list">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
