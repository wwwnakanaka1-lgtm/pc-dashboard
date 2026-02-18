import { CpuWidget } from '../widgets/CpuWidget';
import { MemoryWidget } from '../widgets/MemoryWidget';
import { DiskWidget } from '../widgets/DiskWidget';
import { NetworkWidget } from '../widgets/NetworkWidget';
import { SystemInfoWidget } from '../widgets/SystemInfoWidget';
import { useSystemStore } from '../../store/systemStore';

export function DashboardPage() {
  const cpu = useSystemStore((s) => s.cpu);
  const cpuHistory = useSystemStore((s) => s.cpuHistory);
  const memory = useSystemStore((s) => s.memory);
  const memoryHistory = useSystemStore((s) => s.memoryHistory);
  const network = useSystemStore((s) => s.network);
  const networkRxHistory = useSystemStore((s) => s.networkRxHistory);
  const networkTxHistory = useSystemStore((s) => s.networkTxHistory);
  const disks = useSystemStore((s) => s.disks);
  const systemInfo = useSystemStore((s) => s.systemInfo);

  return (
    <div
      className="h-full grid gap-3"
      style={{
        gridTemplateColumns: '1fr 1fr 1fr',
        gridTemplateRows: '1fr 1fr',
      }}
    >
      {/* Row 1: CPU | Memory | System + Disk */}
      <CpuWidget cpu={cpu} history={cpuHistory} />
      <MemoryWidget memory={memory} history={memoryHistory} />
      <div className="flex flex-col gap-3 min-h-0">
        <SystemInfoWidget systemInfo={systemInfo} />
        <div className="flex-1 min-h-0">
          <DiskWidget disks={disks} />
        </div>
      </div>

      {/* Row 2: Network full width */}
      <div style={{ gridColumn: 'span 3' }}>
        <NetworkWidget network={network} rxHistory={networkRxHistory} txHistory={networkTxHistory} />
      </div>
    </div>
  );
}
