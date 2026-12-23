"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getDefaultTiers } from "@/lib/data";
import { TIERS } from "@/data/roles";
import type { Tier } from "@/types";

interface TierListStore {
  tiers: Record<Tier, string[]>;
  move: (champId: string, toTier: Tier, toIndex?: number) => void;
  reset: () => void;
}

export const useTierListStore = create<TierListStore>()(
  persist(
    (set) => ({
      tiers: getDefaultTiers(),
      move: (champId, toTier, toIndex) =>
        set((state) => {
          const next: Record<Tier, string[]> = {
            S: state.tiers.S.filter((id) => id !== champId),
            A: state.tiers.A.filter((id) => id !== champId),
            B: state.tiers.B.filter((id) => id !== champId),
            C: state.tiers.C.filter((id) => id !== champId),
          };
          const targetList = [...next[toTier]];
          const insertAt =
            typeof toIndex === "number"
              ? Math.max(0, Math.min(targetList.length, toIndex))
              : targetList.length;
          targetList.splice(insertAt, 0, champId);
          next[toTier] = targetList;
          return { tiers: next };
        }),
      reset: () => set({ tiers: getDefaultTiers() }),
    }),
    {
      name: "lqt-tierlist-v3",
      skipHydration: true,
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<TierListStore> | undefined;
        if (!persisted?.tiers) return currentState;
        const defaults = getDefaultTiers();
        const validIds = new Set(Object.values(defaults).flat());
        const seen = new Set<string>();
        const merged: Record<Tier, string[]> = { S: [], A: [], B: [], C: [] };
        for (const tier of TIERS) {
          const arr = Array.isArray(persisted.tiers[tier]) ? persisted.tiers[tier] : [];
          for (const id of arr) {
            if (typeof id === "string" && validIds.has(id) && !seen.has(id)) {
              merged[tier].push(id);
              seen.add(id);
            }
          }
        }
        // Append any missing champions to their default tier
        for (const tier of TIERS) {
          for (const id of defaults[tier]) {
            if (!seen.has(id)) {
              merged[tier].push(id);
              seen.add(id);
            }
          }
        }
        return { ...currentState, tiers: merged };
      },
    }
  )
);
