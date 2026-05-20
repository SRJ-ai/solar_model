import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SAMPLE_IMAGES, getSampleImageUrl } from '../utils/sampleImages';
import { FAULT_DATA } from '../utils/faultData';

const CLASS_ORDER = [
  'Clean',
  'Dusty',
  'Bird-drop',
  'Snow-covered',
  'Electrical-damage',
  'Physical-Damage',
];

export default function SampleGallery({ onSelectSample }) {
  const [activeClass, setActiveClass] = useState('Clean');
  const images = SAMPLE_IMAGES[activeClass] || [];

  const handleClick = (className, fileName) => {
    const url = getSampleImageUrl(className, fileName);
    onSelectSample?.(url, className);
  };

  return (
    <section className="section" id="samples">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">🖼️ Gallery</div>
          <h2 className="section-title">
            Sample <span className="gradient-text">Images</span>
          </h2>
          <p className="section-subtitle">
            Click any sample image to instantly run fault detection analysis on it.
          </p>
        </motion.div>

        {/* Class Tabs */}
        <motion.div
          className="gallery-tabs"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {CLASS_ORDER.map((cls) => {
            const d = FAULT_DATA[cls];
            const isActive = activeClass === cls;
            return (
              <motion.button
                key={cls}
                className={`gallery-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveClass(cls)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  '--tab-color': d.color,
                  borderColor: isActive ? d.color : undefined,
                  background: isActive ? d.bgColor : undefined,
                  color: isActive ? d.color : undefined,
                }}
              >
                <span>{d.emoji}</span>
                <span>{cls}</span>
                <span className="gallery-tab-badge" style={{ background: d.bgColor, color: d.color }}>
                  {d.severityLabel}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Image Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeClass}
            className="gallery-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {images.map((fileName, i) => {
              const url = getSampleImageUrl(activeClass, fileName);
              const d = FAULT_DATA[activeClass];
              return (
                <motion.div
                  key={fileName}
                  className="gallery-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  whileHover={{ scale: 1.04, zIndex: 2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleClick(activeClass, fileName)}
                  style={{ '--item-color': d.color }}
                >
                  <div className="gallery-img-wrapper">
                    <img
                      src={url}
                      alt={`${activeClass} sample ${i + 1}`}
                      loading="lazy"
                    />
                    <div className="gallery-img-overlay">
                      <span>⚡ Analyze</span>
                    </div>
                  </div>
                  <div className="gallery-item-label">
                    <span className="gallery-item-emoji">{d.emoji}</span>
                    <span>Sample {i + 1}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
