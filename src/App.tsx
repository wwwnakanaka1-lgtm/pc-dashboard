import { useSystemMetrics } from './hooks/useSystemMetrics';
import { useSystemStore } from './store/systemStore';
import { useUIStore } from './store/uiStore';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './components/pages/DashboardPage';
import { ProcessPage } from './components/pages/ProcessPage';

export default function App() {
  useSystemMetrics();

  const activePage = useUIStore((s) => s.activePage);
  const setActivePage = useUIStore((s) => s.setActivePage);
  const cpu = useSystemStore((s) => s.cpu);
  const memory = useSystemStore((s) => s.memory);
  const network = useSystemStore((s) => s.network);
  const systemInfo = useSystemStore((s) => s.systemInfo);

  return (
    <AppLayout
      activePage={activePage}
      onPageChange={(page) => setActivePage(page as 'dashboard' | 'processes')}
      systemInfo={systemInfo}
      cpu={cpu}
      memory={memory}
      network={network}
    >
      {activePage === 'dashboard' && <DashboardPage />}
      {activePage === 'processes' && <ProcessPage />}
    </AppLayout>
  );
}
