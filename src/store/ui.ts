import { create } from 'zustand';

interface UIState {
  pendingScrollTo: string | null;
  setPendingScrollTo: (id: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  pendingScrollTo: null,
  setPendingScrollTo: (id) => set({ pendingScrollTo: id }),
}));
