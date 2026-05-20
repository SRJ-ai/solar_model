/**
 * Notification utilities — Telegram Bot API & WhatsApp deep-links.
 *
 * Telegram: sends messages via HTTPS (Bot API supports browser CORS).
 * WhatsApp: opens wa.me link with pre-filled message.
 */

// ─── Telegram ────────────────────────────────────────────────────────────────

export async function sendTelegramAlert(botToken, chatId, message) {
  if (!botToken || !chatId) {
    throw new Error('Telegram bot token and chat ID are required.');
  }

  const url = `https://api.telegram.org/bot${botToken.trim()}/sendMessage`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId.trim(),
      text: message,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  const data = await res.json();

  if (!data.ok) {
    throw new Error(data.description || 'Telegram API error');
  }

  return data;
}

// ─── WhatsApp ────────────────────────────────────────────────────────────────

export function openWhatsAppAlert(phoneNumber, message) {
  if (!phoneNumber) {
    throw new Error('WhatsApp phone number is required.');
  }

  // Strip everything except digits and leading +
  const cleaned = phoneNumber.replace(/[^+\d]/g, '').replace(/^\+/, '');
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${cleaned}?text=${encoded}`;

  window.open(url, '_blank', 'noopener,noreferrer');
}

// ─── Message Formatter ──────────────────────────────────────────────────────

export function formatAlertMessage({ faultClass, severity, confidence, timestamp }) {
  const bar = '━'.repeat(20);

  return (
    `🚨 <b>SOLAR PANEL ALERT</b> 🚨\n` +
    `${bar}\n\n` +
    `⚡ <b>Fault Detected:</b> ${faultClass}\n` +
    `📊 <b>Severity:</b> ${severity}\n` +
    `🎯 <b>Confidence:</b> ${(confidence * 100).toFixed(1)}%\n` +
    `🕐 <b>Detected at:</b> ${timestamp}\n\n` +
    `⚠️ Please inspect the solar panel immediately.\n\n` +
    `— SolarGuard AI 🔆`
  );
}

export function formatAlertPlain({ faultClass, severity, confidence, timestamp }) {
  return (
    `🚨 SOLAR PANEL ALERT 🚨\n\n` +
    `⚡ Fault: ${faultClass}\n` +
    `📊 Severity: ${severity}\n` +
    `🎯 Confidence: ${(confidence * 100).toFixed(1)}%\n` +
    `🕐 Time: ${timestamp}\n\n` +
    `⚠️ Please inspect the solar panel immediately.\n\n` +
    `— SolarGuard AI`
  );
}

// ─── Settings Persistence ────────────────────────────────────────────────────

const SETTINGS_KEY = 'solarguard_notification_settings_v2';

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      // Clear old version if exists
      localStorage.removeItem('solarguard_notification_settings');
      const defaults = getDefaultSettings();
      saveSettings(defaults);
      return defaults;
    }
    return { ...getDefaultSettings(), ...JSON.parse(raw) };
  } catch {
    return getDefaultSettings();
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function getDefaultSettings() {
  return {
    telegramEnabled: true,
    telegramBotToken: '8876152331:AAF-Y9b4FrC0vXll-ydPswjdxYFyeyoC5LQ',
    telegramChatId: '5913966531',
    whatsappEnabled: false,
    whatsappPhone: '',
    autoAlert: true,
  };
}

// ─── Dispatch Alert ──────────────────────────────────────────────────────────

export async function dispatchAlerts(predictionResult, settings) {
  const { faultClass, severity, confidence } = predictionResult;
  const timestamp = new Date().toLocaleString();

  const results = { telegram: null, whatsapp: null, errors: [] };

  // Telegram
  if (settings.telegramEnabled && settings.telegramBotToken && settings.telegramChatId) {
    try {
      const msg = formatAlertMessage({ faultClass, severity, confidence, timestamp });
      await sendTelegramAlert(settings.telegramBotToken, settings.telegramChatId, msg);
      results.telegram = 'sent';
    } catch (err) {
      results.errors.push(`Telegram: ${err.message}`);
      results.telegram = 'failed';
    }
  }

  // WhatsApp
  if (settings.whatsappEnabled && settings.whatsappPhone) {
    try {
      const msg = formatAlertPlain({ faultClass, severity, confidence, timestamp });
      openWhatsAppAlert(settings.whatsappPhone, msg);
      results.whatsapp = 'opened';
    } catch (err) {
      results.errors.push(`WhatsApp: ${err.message}`);
      results.whatsapp = 'failed';
    }
  }

  return results;
}
