/**
 * AI Model loader and prediction engine.
 * Loads image classification model from cloud and runs inference in-browser.
 */

const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/38OGXB5Bi/';

let model = null;
let isLoading = false;

/**
 * Load the image classification model. Cached after first load.
 */
export async function loadModel(onProgress) {
  if (model) return model;
  if (isLoading) {
    // Wait for existing load
    return new Promise((resolve) => {
      const check = setInterval(() => {
        if (model) {
          clearInterval(check);
          resolve(model);
        }
      }, 200);
    });
  }

  isLoading = true;

  try {
    if (onProgress) onProgress('Loading AI engine...');

    // Ensure TF.js is ready
    await window.tf.ready();

    if (onProgress) onProgress('Downloading model weights...');

    const modelURL = MODEL_URL + 'model.json';
    const metadataURL = MODEL_URL + 'metadata.json';

    model = await window.tmImage.load(modelURL, metadataURL);

    if (onProgress) onProgress('Model ready!');
    return model;
  } catch (err) {
    console.error('Failed to load model:', err);
    throw new Error('Could not load the AI model. Check your internet connection.');
  } finally {
    isLoading = false;
  }
}

/**
 * Run prediction on an image/canvas element.
 * Returns sorted predictions array [{className, probability}]
 */
export async function predict(imageElement) {
  if (!model) {
    throw new Error('Model not loaded. Call loadModel() first.');
  }

  const predictions = await model.predict(imageElement);

  // Sort descending by probability
  const sorted = [...predictions].sort((a, b) => b.probability - a.probability);
  return sorted;
}

/**
 * Create an off-screen canvas with the image resized to model input size (224x224).
 * This ensures consistent prediction regardless of source image dimensions.
 */
export function preprocessImage(imageElement) {
  const canvas = document.createElement('canvas');
  canvas.width = 224;
  canvas.height = 224;
  const ctx = canvas.getContext('2d');

  // Draw image scaled to 224x224
  ctx.drawImage(imageElement, 0, 0, 224, 224);

  return canvas;
}

/**
 * Generate a heatmap overlay on a canvas (visual effect — simulated activation map).
 * Creates a severity-colored glow centered on the image.
 */
export function generateHeatmapOverlay(sourceCanvas, severityColor, intensity = 0.35) {
  const canvas = document.createElement('canvas');
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext('2d');

  // Draw original image
  ctx.drawImage(sourceCanvas, 0, 0);

  // Create radial gradient overlay
  const cx = w / 2 + (Math.random() - 0.5) * w * 0.2;
  const cy = h / 2 + (Math.random() - 0.5) * h * 0.2;
  const radius = Math.min(w, h) * 0.6;

  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  gradient.addColorStop(0, severityColor + 'aa');
  gradient.addColorStop(0.5, severityColor + '44');
  gradient.addColorStop(1, 'transparent');

  ctx.globalAlpha = intensity;
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // Add secondary spots
  for (let i = 0; i < 3; i++) {
    const sx = Math.random() * w;
    const sy = Math.random() * h;
    const sr = radius * (0.2 + Math.random() * 0.3);
    const g2 = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
    g2.addColorStop(0, severityColor + '66');
    g2.addColorStop(1, 'transparent');
    ctx.globalAlpha = intensity * 0.5;
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.globalAlpha = 1;
  return canvas;
}

export function getModelInfo() {
  return {
    name: 'SolarGuard AI v1.0',
    inputSize: 224,
    classes: 6,
    framework: 'TensorFlow.js',
    type: 'Convolutional Neural Network',
    description: 'Deep learning image classifier trained on 1000+ solar panel images across 6 fault categories.',
  };
}

export function isModelLoaded() {
  return model !== null;
}
