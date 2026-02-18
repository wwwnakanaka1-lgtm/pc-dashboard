import { create } from 'zustand';
import type { CpuInfo, MemoryInfo, NetworkInfo, DiskInfo, SystemOverview } from '../types/system';
import { MAX_HISTORY } from '../lib/constants';

interface SystemState {
  cpu: CpuInfo | null;
  cpuHistory: number[];
  memory: MemoryInfo | null;
  memoryHistory: number[];
  network: NetworkInfo | null;
  networkRxHistory: number[];
  networkTxHistory: number[];
  disks: DiskInfo[];
  systemInfo: SystemOverview | null;

  setCpu: (cpu: CpuInfo) => void;
  setMemory: (mem: MemoryInfo) => void;
  setNetwork: (net: NetworkInfo) => void;
  setDisks: (disks: DiskInfo[]) => void;
  setSystemInfo: (info: SystemOverview) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  cpu: null,
  cpuHistory: [],
  memory: null,
  memoryHistory: [],
  network: null,
  networkRxHistory: [],
  networkTxHistory: [],
  disks: [],
  systemInfo: null,

  setCpu: (cpu) =>
    set((state) => ({
      cpu,
      cpuHistory: [...state.cpuHistory, cpu.globalUsage].slice(-MAX_HISTORY),
    })),

  setMemory: (memory) =>
    set((state) => ({
      memory,
      memoryHistory: [...state.memoryHistory, memory.usagePercent].slice(-MAX_HISTORY),
    })),

  setNetwork: (network) =>
    set((state) => ({
      network,
      networkRxHistory: [...state.networkRxHistory, network.totalReceivedBytes].slice(-MAX_HISTORY),
      networkTxHistory: [...state.networkTxHistory, network.totalTransmittedBytes].slice(-MAX_HISTORY),
    })),

  setDisks: (disks) => set({ disks }),
  setSystemInfo: (systemInfo) => set({ systemInfo }),
}));
