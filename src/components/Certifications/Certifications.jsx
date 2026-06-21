import { FiAward } from 'react-icons/fi';
import SectionHeader from '../Shared/SectionHeader';
import RevealOnScroll from '../Shared/RevealOnScroll';
import { certifications } from '../../data/portfolioData';
import './Certifications.css';

const Certifications = () => {
  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <SectionHeader eyebrow="Certifications" title="Certifications" />

        <div className="cert__grid">
          {certifications.map((cert, i) => (
            <RevealOnScroll key={cert.title} delay={i * 0.08}>
              <div className="cert-card">
                <div className="cert-card__icon">
                  <FiAward aria-hidden="true" />
                </div>
                <div>
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__issuer">{cert.issuer}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
