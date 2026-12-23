"use client";

import { create } from "zustand";

interface ChampionModalStore {
  championId: string | null;
  open: (id: string) => void;
  close: () => void;
}

export const useChampionModalStore = create<ChampionModalStore>((set) => ({
  championId: null,
  open: (championId) => set({ championId }),
  close: () => set({ championId: null }),
}));
