import RevealOnScroll from './RevealOnScroll';
import '../../styles/global.css';

/**
 * Consistent eyebrow + title + subtitle block used at the top of every section.
 */
const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <RevealOnScroll className="section-head">
    <span className="section-eyebrow">{eyebrow}</span>
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="section-sub">{subtitle}</p>}
  </RevealOnScroll>
);

export default SectionHeader;
