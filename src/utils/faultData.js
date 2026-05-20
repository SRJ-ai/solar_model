/**
 * Fault classification data — severity, colors, descriptions, recommendations.
 * Classes: Clean, Dusty, Bird-drop, Snow-covered, Electrical-damage, Physical-Damage
 */

export const FAULT_DATA = {
  Clean: {
    severity: 'none',
    severityLabel: 'Healthy',
    color: '#22c55e',
    colorLight: '#bbf7d0',
    bgColor: 'rgba(34, 197, 94, 0.12)',
    gradient: 'linear-gradient(135deg, #22c55e, #4ade80)',
    icon: '✅',
    emoji: '☀️',
    description:
      'Solar panel is operating in optimal condition. No visible defects, obstructions, or damage detected on the panel surface.',
    recommendation:
      'No action required. Continue regular monitoring schedule to maintain peak performance.',
    alertLevel: 0,
  },
  Dusty: {
    severity: 'low',
    severityLabel: 'Low Risk',
    color: '#eab308',
    colorLight: '#fef08a',
    bgColor: 'rgba(234, 179, 8, 0.12)',
    gradient: 'linear-gradient(135deg, #eab308, #facc15)',
    icon: '⚠️',
    emoji: '🌫️',
    description:
      'Significant dust accumulation detected on the panel surface. This reduces light absorption and can decrease energy output by 15-30%.',
    recommendation:
      'Schedule panel cleaning within the next 1-2 weeks. Use soft brushes or water jets — avoid abrasive materials.',
    alertLevel: 1,
  },
  'Bird-drop': {
    severity: 'medium',
    severityLabel: 'Medium Risk',
    color: '#f97316',
    colorLight: '#fed7aa',
    bgColor: 'rgba(249, 115, 22, 0.12)',
    gradient: 'linear-gradient(135deg, #f97316, #fb923c)',
    icon: '🟠',
    emoji: '🐦',
    description:
      'Bird droppings detected on the panel. These create localized hotspots that can damage cells and reduce panel efficiency by up to 40%.',
    recommendation:
      'Clean affected panels within 3-5 days. Inspect for cell damage underneath. Consider installing bird deterrents.',
    alertLevel: 2,
  },
  'Snow-covered': {
    severity: 'low',
    severityLabel: 'Low Risk',
    color: '#22d3ee',
    colorLight: '#a5f3fc',
    bgColor: 'rgba(34, 211, 238, 0.12)',
    gradient: 'linear-gradient(135deg, #06b6d4, #22d3ee)',
    icon: '❄️',
    emoji: '🌨️',
    description:
      'Snow coverage detected on panel surface. Panels are partially or fully obstructed, resulting in near-zero energy generation.',
    recommendation:
      'Remove snow carefully using a soft roof rake. If panels are roof-mounted, wait for natural melting if safe to do so.',
    alertLevel: 1,
  },
  'Electrical-damage': {
    severity: 'high',
    severityLabel: 'Critical',
    color: '#ef4444',
    colorLight: '#fecaca',
    bgColor: 'rgba(239, 68, 68, 0.12)',
    gradient: 'linear-gradient(135deg, #dc2626, #ef4444)',
    icon: '🔴',
    emoji: '⚡',
    description:
      'Electrical damage detected — potential burn marks, discoloration, or wiring faults. Risk of short circuits, arcing, and fire hazards.',
    recommendation:
      'URGENT: Disconnect the panel from the array immediately. Do NOT attempt repairs yourself. Contact a certified solar technician.',
    alertLevel: 3,
  },
  'Physical-Damage': {
    severity: 'high',
    severityLabel: 'Critical',
    color: '#ef4444',
    colorLight: '#fecaca',
    bgColor: 'rgba(239, 68, 68, 0.12)',
    gradient: 'linear-gradient(135deg, #dc2626, #ef4444)',
    icon: '🔴',
    emoji: '💥',
    description:
      'Physical damage detected — cracks, chips, fractures, or delamination on the panel surface. Structural integrity is compromised.',
    recommendation:
      'URGENT: Inspect panel for safety hazards. Cracked panels can expose internal wiring to moisture. Replacement is likely required.',
    alertLevel: 3,
  },
};

export const CLASS_NAMES = [
  'Clean',
  'Dusty',
  'Bird-drop',
  'Snow-covered',
  'Electrical-damage',
  'Physical-Damage',
];

export const SEVERITY_CONFIG = {
  none:   { label: 'Healthy',  color: '#22c55e', bg: 'rgba(34,197,94,0.1)',  pulse: false },
  low:    { label: 'Low Risk', color: '#eab308', bg: 'rgba(234,179,8,0.1)', pulse: false },
  medium: { label: 'Medium',   color: '#f97316', bg: 'rgba(249,115,22,0.1)', pulse: true  },
  high:   { label: 'Critical', color: '#ef4444', bg: 'rgba(239,68,68,0.1)',  pulse: true  },
};

export const isFault = (className) => className !== 'Clean';
