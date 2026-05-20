import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { loadSettings, saveSettings, getDefaultSettings, sendTelegramAlert, formatAlertMessage } from '../utils/notifications';

export default function AlertSettings({ onToast }) {
  const [settings, setSettings] = useState(getDefaultSettings);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const updateField = (key, value) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    saveSettings(next);
  };

  const testTelegram = async () => {
    if (!settings.telegramBotToken || !settings.telegramChatId) {
      onToast?.('error', 'Please enter both Bot Token and Chat ID.');
      return;
    }
    try {
      const msg = formatAlertMessage({
        faultClass: 'Test Alert',
        severity: 'Test',
        confidence: 0.95,
        timestamp: new Date().toLocaleString(),
      });
      await sendTelegramAlert(settings.telegramBotToken, settings.telegramChatId, msg);
      onToast?.('success', '✅ Telegram test message sent!');
    } catch (err) {
      onToast?.('error', `Telegram test failed: ${err.message}`);
    }
  };

  return (
    <section className="section" id="alerts">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-badge">🔔 Alerts</div>
          <h2 className="section-title">
            Notification <span className="gradient-text">Settings</span>
          </h2>
          <p className="section-subtitle">
            Configure automatic alerts — any fault detection triggers instant notifications.
          </p>
        </motion.div>

        {/* Auto-alert toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            marginBottom: 32,
            padding: '16px 24px',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-lg)',
            maxWidth: 500,
            margin: '0 auto 40px',
          }}
        >
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            ⚡ Auto-send alerts on fault detection
          </span>
          <div
            className={`toggle ${settings.autoAlert ? 'active' : ''}`}
            onClick={() => updateField('autoAlert', !settings.autoAlert)}
          >
            <div className="toggle-knob" />
          </div>
        </motion.div>

        <div className="alerts-layout">
          {/* Telegram Card */}
          <motion.div
            className="alert-card telegram"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="alert-card-header">
              <div className="alert-card-title">
                <div
                  className="alert-card-icon"
                  style={{ background: 'rgba(0, 136, 204, 0.15)', color: '#00aaff' }}
                >
                  ✈️
                </div>
                <h3>Telegram</h3>
              </div>
              <div
                className={`toggle ${settings.telegramEnabled ? 'active' : ''}`}
                onClick={() => updateField('telegramEnabled', !settings.telegramEnabled)}
              >
                <div className="toggle-knob" />
              </div>
            </div>

            <div style={{ opacity: settings.telegramEnabled ? 1 : 0.4, transition: 'opacity 0.3s', pointerEvents: settings.telegramEnabled ? 'auto' : 'none' }}>
              <div className="form-group">
                <label className="form-label">Bot Token</label>
                <input
                  className="form-input"
                  type="password"
                  placeholder="123456:ABC-DEF1234ghIkl..."
                  value={settings.telegramBotToken}
                  onChange={(e) => updateField('telegramBotToken', e.target.value)}
                />
                <p className="form-hint">
                  Get from <a href="https://t.me/BotFather" target="_blank" rel="noreferrer">@BotFather</a> on Telegram
                </p>
              </div>

              <div className="form-group">
                <label className="form-label">Chat ID</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Your chat ID or group ID"
                  value={settings.telegramChatId}
                  onChange={(e) => updateField('telegramChatId', e.target.value)}
                />
                <p className="form-hint">
                  Send /start to <a href="https://t.me/userinfobot" target="_blank" rel="noreferrer">@userinfobot</a> to get your ID
                </p>
              </div>

              <motion.button
                className="btn btn-sm btn-secondary"
                onClick={testTelegram}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                🧪 Send Test Message
              </motion.button>
            </div>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            className="alert-card whatsapp"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="alert-card-header">
              <div className="alert-card-title">
                <div
                  className="alert-card-icon"
                  style={{ background: 'rgba(37, 211, 102, 0.15)', color: '#25d366' }}
                >
                  📱
                </div>
                <h3>WhatsApp</h3>
              </div>
              <div
                className={`toggle ${settings.whatsappEnabled ? 'active' : ''}`}
                onClick={() => updateField('whatsappEnabled', !settings.whatsappEnabled)}
              >
                <div className="toggle-knob" />
              </div>
            </div>

            <div style={{ opacity: settings.whatsappEnabled ? 1 : 0.4, transition: 'opacity 0.3s', pointerEvents: settings.whatsappEnabled ? 'auto' : 'none' }}>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  className="form-input"
                  type="tel"
                  placeholder="+91 9876543210"
                  value={settings.whatsappPhone}
                  onChange={(e) => updateField('whatsappPhone', e.target.value)}
                />
                <p className="form-hint">
                  Include country code (e.g., +91 for India). Opens WhatsApp with pre-filled alert.
                </p>
              </div>

              <div
                style={{
                  padding: 16,
                  background: 'rgba(37, 211, 102, 0.06)',
                  border: '1px solid rgba(37, 211, 102, 0.15)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                }}
              >
                💡 <strong>How it works:</strong> When a fault is detected, WhatsApp Web
                opens with a pre-filled alert message that you can send to any contact or group.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
