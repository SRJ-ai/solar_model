import { useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scanner from './components/Scanner';
import SampleGallery from './components/SampleGallery';
import HowItWorks from './components/HowItWorks';
import AlertSettings from './components/AlertSettings';
import About from './components/About';
import Footer from './components/Footer';

function Toast({ id, type, message, onClose }) {
  return (
    <motion.div
      layout
      className={`toast toast-${type}`}
      initial={{ opacity: 0, x: 60, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onClose(id)}
      style={{ cursor: 'pointer' }}
    >
      {type === 'success' && '✅'}
      {type === 'error' && '❌'}
      {type === 'info' && 'ℹ️'}
      {type === 'warning' && '⚠️'}
      <span>{message}</span>
    </motion.div>
  );
}

export default function App() {
  const [toasts, setToasts] = useState([]);
  const [sampleImage, setSampleImage] = useState(null); // {url, className}
  const toastIdRef = useRef(0);

  const addToast = useCallback((type, message) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, type, message }]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scrollToScanner = () => {
    document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectSample = useCallback((url, className) => {
    setSampleImage({ url, className });
    // Scroll to scanner
    setTimeout(() => {
      document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  // Clear sample after Scanner picks it up
  const clearSample = useCallback(() => {
    setSampleImage(null);
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero onScanClick={scrollToScanner} />
        <Scanner onToast={addToast} sampleImage={sampleImage} onSampleConsumed={clearSample} />
        <SampleGallery onSelectSample={handleSelectSample} />
        <HowItWorks />
        <AlertSettings onToast={addToast} />
        <About />
      </main>

      <Footer />

      {/* Toast Container */}
      <div className="toast-container">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <Toast key={toast.id} {...toast} onClose={removeToast} />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
