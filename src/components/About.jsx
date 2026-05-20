import { motion } from 'framer-motion';
import { FAULT_DATA, CLASS_NAMES } from '../utils/faultData';
import { getModelInfo } from '../utils/model';

const info = getModelInfo();

export default function About() {
  return (
    <section className="section" id="about" style={{ background: 'var(--bg-deep)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">ℹ️ About</div>
          <h2 className="section-title">
            About <span className="gradient-text">SolarGuard AI</span>
          </h2>
          <p className="section-subtitle">
            Powered by deep learning for accurate solar panel fault detection.
          </p>
        </motion.div>

        {/* Fault Types Grid */}
        <div className="about-grid" style={{ marginBottom: 48 }}>
          {CLASS_NAMES.map((cls, i) => {
            const d = FAULT_DATA[cls];
            return (
              <motion.div
                key={cls}
                className="about-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4, borderColor: d.color + '44' }}
                style={{ borderColor: 'transparent' }}
              >
                <div className="about-card-icon">{d.emoji}</div>
                <h4 style={{ color: d.color }}>{cls}</h4>
                <p>{d.severityLabel}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Model Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3
            style={{
              textAlign: 'center',
              fontSize: '1.3rem',
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            Model Specifications
          </h3>
          <p
            style={{
              textAlign: 'center',
              color: 'var(--text-secondary)',
              marginBottom: 32,
              fontSize: '0.95rem',
            }}
          >
            Technical details of the underlying AI engine.
          </p>

          <div className="model-info-grid" style={{ maxWidth: 700, margin: '0 auto' }}>
            {[
              { label: 'Model Name', value: info.name },
              { label: 'Architecture', value: info.type },
              { label: 'Input Size', value: `${info.inputSize} × ${info.inputSize} px` },
              { label: 'Classes', value: `${info.classes} categories` },
              { label: 'Framework', value: info.framework },
              { label: 'Inference', value: 'Client-side (browser)' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="model-info-item"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="label">{item.label}</div>
                <div className="value">{item.value}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
