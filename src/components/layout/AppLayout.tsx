import { type ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { StatusBar } from './StatusBar';
import { ScanlineOverlay } from '../ui/ScanlineOverlay';
import type { CpuInfo, MemoryInfo, NetworkInfo, SystemOverview } from '../../types/system';

interface AppLayoutProps {
  activePage: string;
  onPageChange: (page: string) => void;
  systemInfo: SystemOverview | null;
  cpu: CpuInfo | null;
  memory: MemoryInfo | null;
  network: NetworkInfo | null;
  children: ReactNode;
}

export function AppLayout({
  activePage,
  onPageChange,
  systemInfo,
  cpu,
  memory,
  network,
  children,
}: AppLayoutProps) {
  return (
    <div className="flex flex-col h-screen">
      <ScanlineOverlay />
      <Header systemInfo={systemInfo} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activePage={activePage} onPageChange={onPageChange} />
        <main className="flex-1 overflow-auto p-4" style={{ backgroundColor: 'var(--bg-primary)' }}>
          {children}
        </main>
      </div>
      <StatusBar cpu={cpu} memory={memory} network={network} />
    </div>
  );
}
