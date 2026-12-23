"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FavoriteBuildEntry {
  champId: string;
  buildId: string;
}

interface FavoritesStore {
  items: FavoriteBuildEntry[];
  toggle: (champId: string, buildId: string) => void;
  isFav: (champId: string, buildId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (champId, buildId) =>
        set((state) => {
          const exists = state.items.some(
            (x) => x.champId === champId && x.buildId === buildId
          );
          if (exists) {
            return {
              items: state.items.filter(
                (x) => !(x.champId === champId && x.buildId === buildId)
              ),
            };
          }
          return { items: [{ champId, buildId }, ...state.items] };
        }),
      isFav: (champId, buildId) =>
        get().items.some((x) => x.champId === champId && x.buildId === buildId),
    }),
    {
      name: "lqt-favorites",
      skipHydration: true,
    }
  )
);
