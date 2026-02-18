import { NeonCard } from '../ui/NeonCard';
import { GaugeChart } from '../ui/GaugeChart';
import { NeonProgress } from '../ui/NeonProgress';
import { SparklineChart } from '../ui/SparklineChart';
import { CYBER_COLORS } from '../../lib/constants';
import { formatBytes } from '../../lib/format';
import type { MemoryInfo } from '../../types/system';

interface MemoryWidgetProps {
  memory: MemoryInfo | null;
  history: number[];
}

export function MemoryWidget({ memory, history }: MemoryWidgetProps) {
  return (
    <NeonCard title="Memory" color="magenta" className="h-full">
      <div className="flex items-start gap-4">
        <GaugeChart
          value={memory?.usagePercent ?? 0}
          label="RAM"
          color={CYBER_COLORS.magenta}
        />
        <div className="flex-1 min-w-0">
          <div className="text-xs mb-1" style={{ color: '#8888aa' }}>
            {memory ? `${formatBytes(memory.usedBytes)} / ${formatBytes(memory.totalBytes)}` : 'Loading...'}
          </div>
          <SparklineChart data={history} color={CYBER_COLORS.magenta} height={40} />
          <div className="mt-3 space-y-2">
            <NeonProgress
              value={memory?.usagePercent ?? 0}
              color={CYBER_COLORS.magenta}
              label="RAM"
              height={6}
            />
            <NeonProgress
              value={memory?.swapUsagePercent ?? 0}
              color={CYBER_COLORS.yellow}
              label="Swap"
              height={4}
            />
          </div>
        </div>
      </div>
    </NeonCard>
  );
}
