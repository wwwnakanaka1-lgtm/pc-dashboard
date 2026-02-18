import { NeonCard } from '../ui/NeonCard';
import { NeonBadge } from '../ui/NeonBadge';
import { formatBytes, formatUptime } from '../../lib/format';
import type { SystemOverview } from '../../types/system';

interface SystemInfoWidgetProps {
  systemInfo: SystemOverview | null;
}

export function SystemInfoWidget({ systemInfo }: SystemInfoWidgetProps) {
  if (!systemInfo) {
    return (
      <NeonCard title="System" color="cyan">
        <div className="text-xs" style={{ color: '#555570' }}>Loading...</div>
      </NeonCard>
    );
  }

  const items = [
    { label: 'OS', value: `${systemInfo.osName} ${systemInfo.osVersion}` },
    { label: 'Host', value: systemInfo.hostname },
    { label: 'CPU', value: systemInfo.cpuBrand },
    { label: 'Cores', value: `${systemInfo.cpuCoreCount}` },
    { label: 'RAM', value: formatBytes(systemInfo.totalMemoryBytes) },
    { label: 'Uptime', value: formatUptime(systemInfo.uptimeSecs) },
  ];

  return (
    <NeonCard title="System" color="cyan">
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <NeonBadge color="#00f0ff">{item.label}</NeonBadge>
            <span className="text-xs truncate" style={{ color: '#e0e0f0' }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </NeonCard>
  );
}
