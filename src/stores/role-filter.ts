"use client";

import { create } from "zustand";
import type { Role } from "@/types";

interface RoleFilterStore {
  role: Role | null;
  setRole: (role: Role | null) => void;
  toggleRole: (role: Role) => void;
}

export const useRoleFilterStore = create<RoleFilterStore>((set) => ({
  role: null,
  setRole: (role) => set({ role }),
  toggleRole: (role) =>
    set((state) => ({
      role: state.role === role ? null : role,
    })),
}));
