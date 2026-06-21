import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../../data/portfolioData';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{profile.name}</p>
          <p className="footer__role">{profile.role}</p>
        </div>

        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-icon">
            <FiGithub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="social-icon">
            <FiMail />
          </a>
        </div>
      </div>
      <p className="footer__copy">© 2026 {profile.name}. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
