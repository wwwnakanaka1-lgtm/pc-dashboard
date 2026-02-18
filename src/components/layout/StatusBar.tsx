import type { CpuInfo, MemoryInfo, NetworkInfo } from '../../types/system';

interface StatusBarProps {
  cpu: CpuInfo | null;
  memory: MemoryInfo | null;
  network: NetworkInfo | null;
}

function formatSpeed(bytes: number): string {
  if (bytes < 1024) return `${bytes} B/s`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB/s`;
  return `${(bytes / 1048576).toFixed(1)} MB/s`;
}

export function StatusBar({ cpu, memory, network }: StatusBarProps) {
  return (
    <footer
      className="flex items-center gap-6 px-4"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-default)',
        height: '28px',
        fontSize: '11px',
      }}
    >
      <div className="flex items-center gap-1.5">
        <span style={{ color: '#00f0ff' }}>{'\u25CF'}</span>
        <span style={{ color: 'var(--text-secondary)' }}>CPU</span>
        <span className="font-mono" style={{ color: '#00f0ff' }}>
          {cpu ? `${cpu.globalUsage.toFixed(1)}%` : '--'}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <span style={{ color: '#ff00ff' }}>{'\u25CF'}</span>
        <span style={{ color: 'var(--text-secondary)' }}>RAM</span>
        <span className="font-mono" style={{ color: '#ff00ff' }}>
          {memory ? `${memory.usagePercent.toFixed(1)}%` : '--'}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <span style={{ color: '#39ff14' }}>{'\u25CF'}</span>
        <span style={{ color: 'var(--text-secondary)' }}>NET</span>
        <span className="font-mono" style={{ color: '#39ff14' }}>
          {'\u2193'}{network ? formatSpeed(network.totalReceivedBytes) : '--'}
        </span>
        <span className="font-mono" style={{ color: '#ff6600' }}>
          {'\u2191'}{network ? formatSpeed(network.totalTransmittedBytes) : '--'}
        </span>
      </div>
    </footer>
  );
}
