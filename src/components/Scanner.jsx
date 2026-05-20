import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadModel, predict, preprocessImage, generateHeatmapOverlay } from '../utils/model';
import { FAULT_DATA, SEVERITY_CONFIG, isFault } from '../utils/faultData';
import { dispatchAlerts, loadSettings } from '../utils/notifications';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const slideIn = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Scanner({ onToast, sampleImage, onSampleConsumed }) {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [predictions, setPredictions] = useState(null);
  const [topResult, setTopResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [modelStatus, setModelStatus] = useState('Loading AI model...');
  const [dragOver, setDragOver] = useState(false);
  const [heatmapUrl, setHeatmapUrl] = useState(null);
  const [notifResult, setNotifResult] = useState(null);
  const [webcamActive, setWebcamActive] = useState(false);
  const [pendingSampleAnalysis, setPendingSampleAnalysis] = useState(false);

  const fileInputRef = useRef(null);
  const imageRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Load model on mount
  useEffect(() => {
    loadModel(setModelStatus)
      .then(() => {
        setModelReady(true);
        setModelStatus('Model ready');
      })
      .catch((err) => {
        setModelStatus('Failed to load model');
        onToast?.('error', 'Failed to load AI model. Please refresh the page.');
      });
  }, []);

  // Handle sample image from gallery
  useEffect(() => {
    if (sampleImage && sampleImage.url) {
      // Clear previous state
      setPredictions(null);
      setTopResult(null);
      setHeatmapUrl(null);
      setNotifResult(null);
      stopWebcam();

      // Set the sample image as preview
      setImagePreview(sampleImage.url);
      setImageFile(null);
      setPendingSampleAnalysis(true);
      onSampleConsumed?.();
    }
  }, [sampleImage]);

  // Auto-analyze when sample image is loaded and model is ready
  useEffect(() => {
    if (pendingSampleAnalysis && imagePreview && modelReady && !isAnalyzing) {
      setPendingSampleAnalysis(false);
      // Small delay to let image render in DOM
      setTimeout(() => {
        handleAnalyze();
      }, 300);
    }
  }, [pendingSampleAnalysis, imagePreview, modelReady, isAnalyzing]);

  // Handle file selection
  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) {
      onToast?.('error', 'Please upload a valid image file (JPEG, PNG, WebP).');
      return;
    }

    setImageFile(file);
    setPredictions(null);
    setTopResult(null);
    setHeatmapUrl(null);
    setNotifResult(null);

    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  }, []);

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  // Run analysis
  const handleAnalyze = async () => {
    if (!modelReady || !imagePreview) return;

    setIsAnalyzing(true);
    setPredictions(null);
    setTopResult(null);
    setHeatmapUrl(null);
    setNotifResult(null);

    try {
      // Create image element for prediction
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imagePreview;
      });

      // Preprocess and predict
      const canvas = preprocessImage(img);
      const preds = await predict(canvas);

      setPredictions(preds);

      const top = preds[0];
      const faultInfo = FAULT_DATA[top.className] || FAULT_DATA['Clean'];
      setTopResult({ ...top, ...faultInfo });

      // Generate heatmap overlay if fault detected
      if (isFault(top.className)) {
        const heatCanvas = generateHeatmapOverlay(canvas, faultInfo.color, 0.4);
        setHeatmapUrl(heatCanvas.toDataURL());

        // Auto-send notifications
        const settings = loadSettings();
        if (settings.autoAlert && (settings.telegramEnabled || settings.whatsappEnabled)) {
          const result = await dispatchAlerts(
            {
              faultClass: top.className,
              severity: faultInfo.severityLabel,
              confidence: top.probability,
            },
            settings
          );
          setNotifResult(result);

          if (result.telegram === 'sent') {
            onToast?.('success', '✅ Alert sent to Telegram successfully!');
          }
          if (result.whatsapp === 'opened') {
            onToast?.('info', '📱 WhatsApp opened with alert message.');
          }
          if (result.errors.length > 0) {
            onToast?.('error', result.errors.join('; '));
          }
        }
      } else {
        onToast?.('success', '☀️ Panel is healthy! No faults detected.');
      }
    } catch (err) {
      console.error(err);
      onToast?.('error', 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Clear everything
  const handleClear = () => {
    setImageFile(null);
    setImagePreview(null);
    setPredictions(null);
    setTopResult(null);
    setHeatmapUrl(null);
    setNotifResult(null);
    stopWebcam();
  };

  // Webcam functions
  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: 640, height: 480 },
      });
      streamRef.current = stream;
      setWebcamActive(true);

      // Wait for next render to attach video
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }, 100);
    } catch (err) {
      onToast?.('error', 'Could not access webcam. Please allow camera permissions.');
    }
  };

  const captureFrame = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'webcam-capture.jpg', { type: 'image/jpeg' });
        handleFile(file);
        stopWebcam();
      }
    }, 'image/jpeg', 0.9);
  };

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setWebcamActive(false);
  };

  return (
    <section className="section scanner-section" id="scanner">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">🔍 Scanner</div>
          <h2 className="section-title">
            Analyze Your <span className="gradient-text">Panels</span>
          </h2>
          <p className="section-subtitle">
            Upload a solar panel image and get instant fault diagnosis with severity assessment.
          </p>
        </motion.div>

        {/* Model loading indicator */}
        {!modelReady && (
          <motion.div
            className="model-loading-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="model-loading-fill" />
          </motion.div>
        )}

        <div className="scanner-layout">
          {/* LEFT — Upload Panel */}
          <motion.div
            className="scanner-panel"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              📷 Input Image
              {!modelReady && (
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: '#f59e0b',
                    fontWeight: 500,
                    marginLeft: 'auto',
                  }}
                >
                  ⏳ {modelStatus}
                </span>
              )}
              {modelReady && (
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: '#22c55e',
                    fontWeight: 500,
                    marginLeft: 'auto',
                  }}
                >
                  ✅ Ready
                </span>
              )}
            </h3>

            {/* Upload zone (shown when no image and no webcam) */}
            {!imagePreview && !webcamActive && (
              <div
                className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="upload-zone-icon">☁️</div>
                <div className="upload-zone-text">
                  Drag & drop a solar panel image here
                </div>
                <div className="upload-zone-hint">
                  or click to browse · JPEG, PNG, WebP
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </div>
            )}

            {/* Webcam view */}
            {webcamActive && !imagePreview && (
              <motion.div
                className="webcam-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <video
                  ref={videoRef}
                  className="webcam-video"
                  autoPlay
                  playsInline
                  muted
                />
                <div className="webcam-controls">
                  <motion.button
                    className="capture-btn"
                    onClick={captureFrame}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Capture"
                  >
                    📸
                  </motion.button>
                  <motion.button
                    className="btn btn-sm btn-danger"
                    onClick={stopWebcam}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ✕ Close
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Image preview */}
            {imagePreview && (
              <motion.div
                className="preview-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  ref={imageRef}
                  src={heatmapUrl || imagePreview}
                  alt="Solar panel"
                  className="preview-image"
                />
                {topResult && isFault(topResult.className) && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      padding: '6px 12px',
                      background: 'rgba(0,0,0,0.7)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: 8,
                      fontSize: '0.75rem',
                      color: topResult.color,
                      fontWeight: 600,
                    }}
                  >
                    🔥 Fault Detected
                  </div>
                )}
              </motion.div>
            )}

            {/* Action buttons */}
            <div className="upload-actions" style={{ marginTop: 16 }}>
              {!imagePreview && !webcamActive && (
                <motion.button
                  className="btn btn-sm btn-secondary"
                  onClick={startWebcam}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📹 Use Webcam
                </motion.button>
              )}

              {imagePreview && (
                <>
                  <motion.button
                    className="btn btn-primary"
                    onClick={handleAnalyze}
                    disabled={!modelReady || isAnalyzing}
                    whileHover={modelReady ? { scale: 1.04 } : {}}
                    whileTap={modelReady ? { scale: 0.97 } : {}}
                    style={{ opacity: modelReady && !isAnalyzing ? 1 : 0.5 }}
                  >
                    {isAnalyzing ? '⏳ Analyzing...' : '⚡ Analyze Panel'}
                  </motion.button>
                  <motion.button
                    className="btn btn-sm btn-secondary"
                    onClick={handleClear}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🗑️ Clear
                  </motion.button>
                </>
              )}
            </div>
          </motion.div>

          {/* RIGHT — Results Panel */}
          <motion.div
            className="scanner-panel results-panel"
            variants={slideIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              📊 Analysis Results
            </h3>

            {/* Loading state */}
            <AnimatePresence mode="wait">
              {isAnalyzing && (
                <motion.div
                  key="loading"
                  className="spinner-container"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="spinner" />
                  <div className="spinner-text">Analyzing panel image...</div>
                </motion.div>
              )}

              {/* Empty state */}
              {!isAnalyzing && !topResult && (
                <motion.div
                  key="empty"
                  className="results-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="results-empty-icon">🔬</div>
                  <p>Upload an image and click<br /><strong>"Analyze Panel"</strong> to see results</p>
                </motion.div>
              )}

              {/* Results */}
              {!isAnalyzing && topResult && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Top Result Card */}
                  <div
                    className="result-card"
                    style={{ borderColor: topResult.color + '33' }}
                  >
                    <div className="result-header">
                      <div>
                        <div
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            marginBottom: 4,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            fontWeight: 600,
                          }}
                        >
                          Detected Fault
                        </div>
                        <div className="result-class-name" style={{ color: topResult.color }}>
                          {topResult.emoji} {topResult.className === 'Clean' ? 'No Fault' : topResult.className}
                        </div>
                      </div>
                      <div
                        className={`severity-badge ${SEVERITY_CONFIG[topResult.severity]?.pulse ? 'pulse' : ''}`}
                        style={{
                          background: topResult.bgColor,
                          color: topResult.color,
                          border: `1px solid ${topResult.color}33`,
                        }}
                      >
                        {topResult.icon} {topResult.severityLabel}
                      </div>
                    </div>

                    {/* Confidence */}
                    <div className="confidence-section">
                      <div className="confidence-label">
                        <span>Confidence</span>
                        <span className="confidence-value" style={{ color: topResult.color }}>
                          {(topResult.probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="confidence-bar">
                        <motion.div
                          className="confidence-fill"
                          style={{ background: topResult.gradient }}
                          initial={{ width: 0 }}
                          animate={{ width: `${topResult.probability * 100}%` }}
                          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div className="result-description">
                      <h4>Analysis</h4>
                      <p>{topResult.description}</p>
                    </div>

                    {/* Recommendation */}
                    <div
                      className="result-recommendation"
                      style={{
                        background: topResult.bgColor,
                        border: `1px solid ${topResult.color}22`,
                      }}
                    >
                      <h4 style={{ color: topResult.color }}>
                        💡 Recommendation
                      </h4>
                      <p style={{ color: topResult.colorLight }}>
                        {topResult.recommendation}
                      </p>
                    </div>
                  </div>

                  {/* All Class Probabilities */}
                  {predictions && (
                    <motion.div
                      className="all-classes"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h4>All Classifications</h4>
                      {predictions.map((pred, i) => {
                        const info = FAULT_DATA[pred.className] || FAULT_DATA['Clean'];
                        return (
                          <div className="class-bar-row" key={pred.className}>
                            <span className="class-bar-label">
                              {info.emoji} {pred.className}
                            </span>
                            <div className="class-bar-track">
                              <motion.div
                                className="class-bar-fill"
                                style={{ background: info.gradient }}
                                initial={{ width: 0 }}
                                animate={{ width: `${pred.probability * 100}%` }}
                                transition={{ duration: 1, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
                              />
                            </div>
                            <span className="class-bar-value">
                              {(pred.probability * 100).toFixed(1)}%
                            </span>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}

                  {/* Notification Status */}
                  {notifResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      {notifResult.telegram === 'sent' && (
                        <div className="notification-status">
                          ✈️ Alert sent to Telegram successfully
                        </div>
                      )}
                      {notifResult.whatsapp === 'opened' && (
                        <div className="notification-status">
                          📱 WhatsApp alert opened
                        </div>
                      )}
                      {notifResult.errors.length > 0 && (
                        <div className="notification-status error">
                          ❌ {notifResult.errors.join('; ')}
                        </div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
