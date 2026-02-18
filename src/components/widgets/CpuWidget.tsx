import { NeonCard } from '../ui/NeonCard';
import { GaugeChart } from '../ui/GaugeChart';
import { NeonProgress } from '../ui/NeonProgress';
import { SparklineChart } from '../ui/SparklineChart';
import { CYBER_COLORS } from '../../lib/constants';
import type { CpuInfo } from '../../types/system';

interface CpuWidgetProps {
  cpu: CpuInfo | null;
  history: number[];
}

export function CpuWidget({ cpu, history }: CpuWidgetProps) {
  return (
    <NeonCard title="CPU" color="cyan" className="h-full">
      <div className="flex items-start gap-4">
        <GaugeChart
          value={cpu?.globalUsage ?? 0}
          label="Usage"
          color={CYBER_COLORS.cyan}
        />
        <div className="flex-1 min-w-0">
          <div className="text-xs mb-2" style={{ color: '#8888aa' }}>
            {cpu?.brand ?? 'Loading...'}
          </div>
          <div className="text-xs mb-2" style={{ color: '#555570' }}>
            {cpu?.coreCount ?? 0} cores · {cpu?.frequencyMhz ?? 0} MHz
          </div>
          <SparklineChart data={history} color={CYBER_COLORS.cyan} height={40} />
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {cpu?.cores.slice(0, 16).map((core) => (
              <NeonProgress
                key={core.index}
                value={core.usage}
                color={core.usage > 80 ? '#ff0040' : CYBER_COLORS.cyan}
                label={`C${core.index}`}
                showPercent={false}
                height={4}
              />
            ))}
          </div>
        </div>
      </div>
    </NeonCard>
  );
}
