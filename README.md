# SolarGuard AI ☀️

**AI-Powered Solar Panel Fault Detection System**

![SolarGuard AI](https://img.shields.io/badge/SolarGuard-AI-f59e0b?style=for-the-badge&logo=tensorflow&logoColor=white)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white)
![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-Latest-ff6f00?style=for-the-badge&logo=tensorflow&logoColor=white)

A stunning web application that uses deep learning to instantly detect faults in solar panels from uploaded images. Supports 6 fault categories with real-time Telegram and WhatsApp alerts.

## 🔥 Features

- ⚡ **6 Fault Classes**: Clean, Dusty, Bird-drop, Snow-covered, Electrical-damage, Physical-Damage
- 🧠 **Client-side AI**: Runs entirely in the browser — no server needed
- 📸 **Multiple Input Methods**: Drag & drop, file upload, or webcam capture
- 🖼️ **60 Sample Images**: 10 per class — click to instantly test
- 📊 **Detailed Results**: Confidence bars, severity badges, recommendations
- 🔔 **Auto-Alerts**: Telegram (auto-send) + WhatsApp (pre-filled message)
- 🎨 **Premium UI**: Dark theme, glassmorphism, Framer Motion animations
- 📱 **Fully Responsive**: Works on desktop, tablet, and mobile

## 🚀 Live Demo

**[→ Open SolarGuard AI](https://srj-ai.github.io/solar_model/)**

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Animations | Framer Motion 11 |
| AI Engine | TensorFlow.js (CDN) |
| Styling | Vanilla CSS (glassmorphism, dark theme) |
| Notifications | Telegram Bot API + WhatsApp URL scheme |
| Fonts | Inter + JetBrains Mono (Google Fonts) |

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔔 Notification Setup

### Telegram
1. Create a bot via [@BotFather](https://t.me/BotFather) on Telegram
2. Get your Chat ID from [@userinfobot](https://t.me/userinfobot)
3. Enter both in the **Alerts** section of the app
4. Faults are automatically sent to your Telegram

### WhatsApp
1. Enter your phone number with country code
2. When a fault is detected, WhatsApp opens with a pre-filled alert message

## 📁 Project Structure

```
solar_model/
├── index.html                    # Entry HTML with TF.js CDN
├── package.json                  # Dependencies
├── vite.config.js                # Vite configuration
├── public/samples/               # 60 sample images (10 per class)
├── src/
│   ├── main.jsx                  # React entry point
│   ├── App.jsx                   # Root component + toast system
│   ├── index.css                 # Complete design system
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky navigation
│   │   ├── Hero.jsx              # Animated hero section
│   │   ├── Scanner.jsx           # Upload → Predict → Results
│   │   ├── SampleGallery.jsx     # Sample image gallery
│   │   ├── HowItWorks.jsx        # 3-step guide
│   │   ├── AlertSettings.jsx     # Telegram/WhatsApp config
│   │   ├── About.jsx             # Model info + credits
│   │   ├── Footer.jsx            # Footer
│   │   └── ParticleBackground.jsx # Canvas particle animation
│   └── utils/
│       ├── model.js              # AI model loader + prediction
│       ├── notifications.js      # Alert dispatch logic
│       ├── faultData.js          # Class metadata + severity
│       └── sampleImages.js       # Sample image registry
```

## 📜 License

MIT License — Built with ❤️ for sustainable energy.
