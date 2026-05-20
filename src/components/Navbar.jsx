import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SunIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="8" fill="url(#sunGrad)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <line
        key={angle}
        x1="18"
        y1="3"
        x2="18"
        y2="7"
        stroke="url(#sunGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        transform={`rotate(${angle} 18 18)`}
      />
    ))}
    <defs>
      <linearGradient id="sunGrad" x1="10" y1="10" x2="26" y2="26">
        <stop stopColor="#f59e0b" />
        <stop offset="1" stopColor="#ef4444" />
      </linearGradient>
    </defs>
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Scanner', href: '#scanner' },
    { label: 'Samples', href: '#samples' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Alerts', href: '#alerts' },
    { label: 'About', href: '#about' },
  ];

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo">
          <SunIcon />
          <div className="navbar-logo-text">
            Solar<span>Guard</span> AI
          </div>
        </a>

        <ul className="navbar-links">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(10, 15, 30, 0.95)',
              backdropFilter: 'blur(20px)',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div className="container" style={{ padding: '20px 24px' }}>
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 0',
                    color: '#94a3b8',
                    fontSize: '1rem',
                    fontWeight: 500,
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
