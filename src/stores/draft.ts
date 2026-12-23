"use client";

import { create } from "zustand";
import { champions } from "@/lib/data";
import {
  DRAFT_SEQUENCE,
  createEmptyDraftState,
  getUsedChampionIds,
  type DraftStateData,
} from "@/lib/draft";

interface DraftStore extends DraftStateData {
  timerEnabled: boolean;
  select: (championId: string) => void;
  reset: () => void;
  randomCurrent: () => void;
  randomDraft: () => void;
  load: (state: DraftStateData) => void;
  toggleTimer: () => void;
  setTimerEnabled: (enabled: boolean) => void;
}

function applySelection(state: DraftStateData, championId: string): DraftStateData {
  const currentStep = DRAFT_SEQUENCE[state.step];
  if (!currentStep) return state;
  const used = getUsedChampionIds(state);
  if (used.has(championId)) return state;

  const bans = {
    blue: [...state.bans.blue],
    red: [...state.bans.red],
  };
  const picks = {
    blue: [...state.picks.blue],
    red: [...state.picks.red],
  };

  if (currentStep.type === "ban") {
    bans[currentStep.team][currentStep.index] = championId;
  } else {
    picks[currentStep.team][currentStep.index] = championId;
  }

  return {
    bans,
    picks,
    step: state.step + 1,
  };
}

function pickRandomChampionId(used: Set<string>): string | null {
  const available = champions.filter((c) => !used.has(c.id));
  if (available.length === 0) return null;
  const idx = Math.floor(Math.random() * available.length);
  return available[idx].id;
}

export const useDraftStore = create<DraftStore>((set) => ({
  ...createEmptyDraftState(),
  timerEnabled: true,
  select: (championId) =>
    set((state) => applySelection(state, championId)),
  reset: () => set({ ...createEmptyDraftState() }),
  randomCurrent: () =>
    set((state) => {
      if (state.step >= DRAFT_SEQUENCE.length) return state;
      const randomId = pickRandomChampionId(getUsedChampionIds(state));
      if (!randomId) return state;
      return applySelection(state, randomId);
    }),
  randomDraft: () =>
    set((state) => {
      let next: DraftStateData = {
        bans: { blue: [...state.bans.blue], red: [...state.bans.red] },
        picks: { blue: [...state.picks.blue], red: [...state.picks.red] },
        step: state.step,
      };
      if (next.step >= DRAFT_SEQUENCE.length) {
        next = createEmptyDraftState();
      }
      while (next.step < DRAFT_SEQUENCE.length) {
        const randomId = pickRandomChampionId(getUsedChampionIds(next));
        if (!randomId) break;
        next = applySelection(next, randomId);
      }
      return next;
    }),
  load: (loaded) =>
    set({
      bans: { blue: [...loaded.bans.blue], red: [...loaded.bans.red] },
      picks: { blue: [...loaded.picks.blue], red: [...loaded.picks.red] },
      step: loaded.step,
    }),
  toggleTimer: () => set((state) => ({ timerEnabled: !state.timerEnabled })),
  setTimerEnabled: (enabled) => set({ timerEnabled: enabled }),
}));
