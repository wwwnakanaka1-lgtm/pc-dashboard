import { create } from 'zustand';

type PageId = 'dashboard' | 'processes';

interface UIState {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activePage: 'dashboard',
  setActivePage: (activePage) => set({ activePage }),
}));
