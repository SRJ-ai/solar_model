import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-inner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-brand">
            <span style={{ fontSize: '1.3rem' }}>☀️</span>
            <span>
              Solar<span style={{ color: '#f59e0b' }}>Guard</span> AI
            </span>
          </div>

          <p className="footer-copy">
            © {new Date().getFullYear()} SolarGuard AI. Built with ❤️ for sustainable energy.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
