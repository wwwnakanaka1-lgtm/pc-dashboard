export const CYBER_COLORS = {
  cyan: '#00f0ff',
  magenta: '#ff00ff',
  green: '#39ff14',
  yellow: '#ffff00',
  orange: '#ff6600',
  red: '#ff0040',
} as const;

export const POLLING = {
  CPU_MS: 1500,
  MEMORY_MS: 2000,
  NETWORK_MS: 1000,
  DISK_MS: 10000,
  PROCESS_MS: 3000,
  SYSTEM_MS: 60000,
} as const;

export const MAX_HISTORY = 60;
