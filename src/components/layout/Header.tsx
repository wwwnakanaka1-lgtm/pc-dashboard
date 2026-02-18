import { useEffect, useState } from 'react';
import type { SystemOverview } from '../../types/system';

interface HeaderProps {
  systemInfo: SystemOverview | null;
}

function formatUptime(secs: number): string {
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function Header({ systemInfo }: HeaderProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header
      className="flex items-center justify-between px-4 py-2"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-default)',
        height: '40px',
      }}
    >
      <div className="flex items-center gap-4">
        <span className="font-bold text-sm" style={{ color: 'var(--cyber-cyan)' }}>
          PC DASHBOARD
        </span>
        {systemInfo && (
          <>
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {systemInfo.hostname}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {systemInfo.osName} {systemInfo.osVersion}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {'\u2191'} {formatUptime(systemInfo.uptimeSecs)}
            </span>
          </>
        )}
      </div>
      <div className="text-xs font-mono" style={{ color: 'var(--cyber-cyan)' }}>
        {time.toLocaleTimeString('ja-JP', { hour12: false })}
      </div>
    </header>
  );
}
