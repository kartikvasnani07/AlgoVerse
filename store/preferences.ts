"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type VisualTheme = "nebula" | "aurora" | "cyber" | "midnight";

interface PreferencesState {
  speed: number;
  arraySize: number;
  theme: VisualTheme;
  highContrast: boolean;
  autoReplay: boolean;
  setSpeed: (speed: number) => void;
  setArraySize: (arraySize: number) => void;
  setTheme: (theme: VisualTheme) => void;
  toggleContrast: () => void;
  toggleAutoReplay: () => void;
}

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      speed: 420,
      arraySize: 34,
      theme: "nebula",
      highContrast: false,
      autoReplay: false,
      setSpeed: (speed) => set({ speed }),
      setArraySize: (arraySize) => set({ arraySize }),
      setTheme: (theme) => set({ theme }),
      toggleContrast: () => set((state) => ({ highContrast: !state.highContrast })),
      toggleAutoReplay: () => set((state) => ({ autoReplay: !state.autoReplay }))
    }),
    {
      name: "algoverse-preferences"
    }
  )
);
