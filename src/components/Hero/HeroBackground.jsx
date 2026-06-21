import { useMemo } from 'react';
import './HeroBackground.css';

/**
 * Pure CSS/SVG ambient background for the hero:
 * subtle grid, two soft glow orbs, a sweeping comet streak,
 * and a scattering of drifting particles.
 */
const HeroBackground = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 6,
        duration: Math.random() * 6 + 6,
      })),
    []
  );

  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-bg__grid" />
      <div className="hero-bg__orb hero-bg__orb--blue" />
      <div className="hero-bg__orb hero-bg__orb--purple" />

      <svg className="hero-bg__comet" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="cometTrail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="-100" y1="120" x2="900" y2="40" stroke="url(#cometTrail)" strokeWidth="1.5" />
        <line x1="-100" y1="480" x2="950" y2="560" stroke="url(#cometTrail)" strokeWidth="1" />
      </svg>

      <div className="hero-bg__particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="hero-bg__particle"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBackground;
