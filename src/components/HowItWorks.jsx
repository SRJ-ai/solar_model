import { motion } from 'framer-motion';

const steps = [
  {
    num: '1',
    icon: '📤',
    iconBg: 'rgba(59, 130, 246, 0.15)',
    title: 'Upload Image',
    desc: 'Drag & drop a solar panel photo, click to browse, or capture directly from your webcam.',
  },
  {
    num: '2',
    icon: '🧠',
    iconBg: 'rgba(168, 85, 247, 0.15)',
    title: 'AI Analysis',
    desc: 'Our deep learning model analyzes the image in under a second, classifying across 6 fault categories.',
  },
  {
    num: '3',
    icon: '🔔',
    iconBg: 'rgba(245, 158, 11, 0.15)',
    title: 'Instant Alerts',
    desc: 'If a fault is detected, an alert is automatically sent to your Telegram or WhatsApp with full details.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">⚙️ Process</div>
          <h2 className="section-title">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="section-subtitle">
            Three simple steps to detect faults and protect your solar investment.
          </p>
        </motion.div>

        <div className="hiw-grid">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="hiw-card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className="hiw-step-num">{step.num}</div>
              <div className="hiw-icon" style={{ background: step.iconBg }}>
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
