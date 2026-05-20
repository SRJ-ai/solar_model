import { motion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const stats = [
  { value: '6', label: 'Fault Types', color: '#f59e0b' },
  { value: '99%', label: 'Accuracy', color: '#22c55e' },
  { value: '<1s', label: 'Detection', color: '#3b82f6' },
];

export default function Hero({ onScanClick }) {
  return (
    <section className="hero" id="home">
      <ParticleBackground />

      <motion.div
        className="hero-content"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div className="hero-badge" variants={fadeUp} custom={0}>
          <span className="pulse-dot" />
          AI-Powered Detection Engine
        </motion.div>

        <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
          Solar Panel{' '}
          <span className="gradient-text">Fault Detection</span>
          <br />
          System
        </motion.h1>

        <motion.p className="hero-subtitle" variants={fadeUp} custom={2}>
          Upload a solar panel image and our deep learning model instantly
          identifies faults, assesses severity, and sends real-time alerts
          to your Telegram or WhatsApp.
        </motion.p>

        <motion.div className="hero-cta-group" variants={fadeUp} custom={3}>
          <motion.button
            className="btn btn-primary"
            onClick={onScanClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            ⚡ Start Scanning
          </motion.button>
          <motion.a
            href="#how-it-works"
            className="btn btn-secondary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            How It Works →
          </motion.a>
        </motion.div>

        <motion.div className="hero-stats" variants={fadeUp} custom={4}>
          {stats.map(({ value, label, color }) => (
            <motion.div
              key={label}
              className="hero-stat"
              whileHover={{ scale: 1.05, borderColor: color }}
            >
              <div className="hero-stat-value" style={{ color }}>
                {value}
              </div>
              <div className="hero-stat-label">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
