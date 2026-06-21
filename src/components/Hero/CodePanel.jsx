import { motion } from 'framer-motion';
import './CodePanel.css';

const lines = [
  { indent: 0, tokens: [{ t: 'const', c: 'kw' }, { t: ' developer = {', c: 'plain' }] },
  { indent: 1, tokens: [{ t: 'name:', c: 'key' }, { t: ' "Ashish B",', c: 'str' }] },
  { indent: 1, tokens: [{ t: 'stack:', c: 'key' }, { t: ' ["React", "Node", "FastAPI"],', c: 'str' }] },
  { indent: 1, tokens: [{ t: 'focus:', c: 'key' }, { t: ' "scalable systems",', c: 'str' }] },
  { indent: 1, tokens: [{ t: 'available:', c: 'key' }, { t: ' true,', c: 'num' }] },
  { indent: 0, tokens: [{ t: '};', c: 'plain' }] },
];

const CodePanel = () => {
  return (
    <div className="code-panel">
      <div className="code-panel__glow" />
      <div className="code-panel__chrome">
        <span className="code-panel__dot code-panel__dot--red" />
        <span className="code-panel__dot code-panel__dot--yellow" />
        <span className="code-panel__dot code-panel__dot--green" />
        <span className="code-panel__filename">portfolio.js</span>
      </div>

      <div className="code-panel__body">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="code-panel__line"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ paddingLeft: `${line.indent * 20}px` }}
          >
            <span className="code-panel__line-no">{i + 1}</span>
            <span>
              {line.tokens.map((tok, j) => (
                <span key={j} className={`code-panel__tok code-panel__tok--${tok.c}`}>
                  {tok.t}
                </span>
              ))}
            </span>
          </motion.div>
        ))}
        <motion.span
          className="code-panel__cursor"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
        />
      </div>
    </div>
  );
};

export default CodePanel;
