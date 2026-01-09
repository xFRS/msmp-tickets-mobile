import { create } from "zustand";
import type { Inbox } from "@/types";

interface AppState {
  // Sidebar/drawer state
  isDrawerOpen: boolean;

  // Selected inbox filter
  selectedInboxId: string | null;

  // Cached inboxes for sidebar
  inboxes: Inbox[];

  // Actions
  setDrawerOpen: (open: boolean) => void;
  toggleDrawer: () => void;
  setSelectedInboxId: (id: string | null) => void;
  setInboxes: (inboxes: Inbox[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isDrawerOpen: false,
  selectedInboxId: null,
  inboxes: [],

  setDrawerOpen: (open) => set({ isDrawerOpen: open }),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
  setSelectedInboxId: (id) => set({ selectedInboxId: id }),
  setInboxes: (inboxes) => set({ inboxes }),
}));

// Selectors
export const useIsDrawerOpen = () => useAppStore((state) => state.isDrawerOpen);
export const useSelectedInboxId = () =>
  useAppStore((state) => state.selectedInboxId);
export const useInboxes = () => useAppStore((state) => state.inboxes);
