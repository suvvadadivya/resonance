import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlayerClass, Aura } from "@/types";

interface GameStore {
  // Player identity
  playerClass: PlayerClass | null;
  aura: Aura | null;

  // Progress
  level: number;
  resonanceEnergy: number;
  spiritEssence: number;

  // Settings
  sfxVolume: number;
  musicVolume: number;

  // Actions
  setPlayerClass: (cls: PlayerClass) => void;
  setAura: (aura: Aura) => void;
  addResonanceEnergy: (amount: number) => void;
  setLevel: (level: number) => void;
  resetProgress: () => void;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      playerClass: null,
      aura: null,
      level: 1,
      resonanceEnergy: 0,
      spiritEssence: 0,
      sfxVolume: 0.8,
      musicVolume: 0.6,

      setPlayerClass: (cls) => set({ playerClass: cls }),
      setAura: (aura) => set({ aura }),
      addResonanceEnergy: (amount) =>
        set((state) => ({ resonanceEnergy: state.resonanceEnergy + amount })),
      setLevel: (level) => set({ level }),
      resetProgress: () =>
        set({ level: 1, resonanceEnergy: 0, spiritEssence: 0 }),
    }),
    {
      name: "resonance-game-store",
      partialize: (state) => ({
        playerClass: state.playerClass,
        aura: state.aura,
        level: state.level,
        resonanceEnergy: state.resonanceEnergy,
        spiritEssence: state.spiritEssence,
        sfxVolume: state.sfxVolume,
        musicVolume: state.musicVolume,
      }),
    }
  )
);
