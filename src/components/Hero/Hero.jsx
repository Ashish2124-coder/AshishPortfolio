import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { profile } from '../../data/portfolioData';
import Button from '../Shared/Button';
import HeroBackground from './HeroBackground';
import CodePanel from './CodePanel';
import './Hero.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <HeroBackground />

      <div className="container hero__inner">
        <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="hero__tag">
            <span className="hero__tag-dot" />
            {profile.name} — {profile.role}
          </motion.span>

          <motion.h1 variants={item} className="hero__heading">
            {profile.heroHeading}
          </motion.h1>

          <motion.p variants={item} className="hero__subtitle">
            {profile.heroSubtitle}
          </motion.p>

          <motion.div variants={item} className="hero__actions">
            <Button onClick={() => scrollTo('projects')} icon={HiArrowRight}>
              View Projects
            </Button>
            <Button variant="secondary" onClick={() => scrollTo('contact')}>
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <CodePanel />
        </motion.div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
