import { NeonCard } from '../ui/NeonCard';
import { NeonProgress } from '../ui/NeonProgress';
import { CYBER_COLORS } from '../../lib/constants';
import { formatBytes } from '../../lib/format';
import type { DiskInfo } from '../../types/system';

interface DiskWidgetProps {
  disks: DiskInfo[];
}

export function DiskWidget({ disks }: DiskWidgetProps) {
  return (
    <NeonCard title="Disk" color="yellow" className="h-full">
      <div className="space-y-3">
        {disks.length === 0 && (
          <div className="text-xs" style={{ color: '#555570' }}>Loading...</div>
        )}
        {disks.map((disk) => (
          <div key={disk.mountPoint}>
            <div className="flex justify-between text-xs mb-1">
              <span style={{ color: '#e0e0f0' }}>
                {disk.mountPoint} ({disk.fileSystem})
              </span>
              <span style={{ color: '#8888aa' }}>
                {formatBytes(disk.usedBytes)} / {formatBytes(disk.totalBytes)}
              </span>
            </div>
            <NeonProgress
              value={disk.usagePercent}
              color={disk.usagePercent > 90 ? '#ff0040' : CYBER_COLORS.yellow}
              showPercent
              height={6}
            />
          </div>
        ))}
      </div>
    </NeonCard>
  );
}
