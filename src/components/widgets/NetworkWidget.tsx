import { NeonCard } from '../ui/NeonCard';
import { SparklineChart } from '../ui/SparklineChart';
import { CYBER_COLORS } from '../../lib/constants';
import { formatSpeed } from '../../lib/format';
import type { NetworkInfo } from '../../types/system';

interface NetworkWidgetProps {
  network: NetworkInfo | null;
  rxHistory: number[];
  txHistory: number[];
}

export function NetworkWidget({ network, rxHistory, txHistory }: NetworkWidgetProps) {
  return (
    <NeonCard title="Network" color="green" className="h-full">
      <div className="flex gap-6 h-full">
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xs" style={{ color: '#8888aa' }}>Download</span>
            <span className="text-sm font-mono" style={{ color: CYBER_COLORS.green }}>
              ↓ {network ? formatSpeed(network.totalReceivedBytes) : '--'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <SparklineChart data={rxHistory} color={CYBER_COLORS.green} height={70} />
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xs" style={{ color: '#8888aa' }}>Upload</span>
            <span className="text-sm font-mono" style={{ color: CYBER_COLORS.orange }}>
              ↑ {network ? formatSpeed(network.totalTransmittedBytes) : '--'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <SparklineChart data={txHistory} color={CYBER_COLORS.orange} height={70} />
          </div>
        </div>
        <div className="flex items-end">
          <span className="text-xs" style={{ color: '#555570' }}>
            {network ? `${network.interfaces.filter(i => i.receivedBytes > 0 || i.transmittedBytes > 0).length} IF` : ''}
          </span>
        </div>
      </div>
    </NeonCard>
  );
}
