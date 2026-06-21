import { motion } from 'framer-motion';

/**
 * Wraps children in a fade/slide-up reveal that triggers once,
 * when the element scrolls into view.
 */
const RevealOnScroll = ({
  children,
  delay = 0,
  y = 28,
  duration = 0.6,
  className = '',
  as: Tag = motion.div,
}) => {
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
};

export default RevealOnScroll;
