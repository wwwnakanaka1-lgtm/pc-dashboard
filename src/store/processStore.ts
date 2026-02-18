import { create } from 'zustand';
import type { ProcessInfo } from '../types/system';

type SortField = 'name' | 'pid' | 'cpuUsage' | 'memoryBytes';
type SortDirection = 'asc' | 'desc';

interface ProcessState {
  processes: ProcessInfo[];
  searchQuery: string;
  sortField: SortField;
  sortDirection: SortDirection;

  setProcesses: (procs: ProcessInfo[]) => void;
  setSearchQuery: (query: string) => void;
  setSortField: (field: SortField) => void;
  toggleSortDirection: () => void;
}

export const useProcessStore = create<ProcessState>((set) => ({
  processes: [],
  searchQuery: '',
  sortField: 'cpuUsage',
  sortDirection: 'desc',

  setProcesses: (processes) => set({ processes }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSortField: (field) =>
    set((state) => ({
      sortField: field,
      sortDirection: state.sortField === field
        ? state.sortDirection === 'asc' ? 'desc' : 'asc'
        : 'desc',
    })),
  toggleSortDirection: () =>
    set((s) => ({ sortDirection: s.sortDirection === 'asc' ? 'desc' : 'asc' })),
}));
