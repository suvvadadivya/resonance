import type { PlayerClass } from "@/types";

export const PLAYER_CLASSES: Record<string, PlayerClass> = {
  "cyber-bard": {
    id: "cyber-bard",
    name: "Cyber Bard",
    icon: "⚡",
    affinity: "Neon Pulse City",
    description:
      "A digital troubadour who channels electronic frequencies into devastating sonic attacks. Master of beat-synced combos and neon-infused abilities.",
    abilities: ["Bass Strike", "Echo Dash", "Tempo Burst", "Resonance Cannon"],
    aura: { id: "neon-surge", name: "Neon Surge", color: "#00f5ff", particleEffect: "neon" },
    genres: ["electronic", "synthwave", "edm"],
  },
  "dreamwalker": {
    id: "dreamwalker",
    name: "Dreamwalker",
    icon: "🌿",
    affinity: "Dreamveil Forest",
    description:
      "A mystical wanderer attuned to the forest's ancient melodies. Excels at exploration, spirit communion, and passive healing abilities.",
    abilities: ["Spirit Link", "Dream Step", "Harmony Pulse", "Memory Echo"],
    aura: { id: "forest-glow", name: "Forest Glow", color: "#80ffdb", particleEffect: "flow" },
    genres: ["indie", "lofi", "ambient"],
  },
  "rhythm-rogue": {
    id: "rhythm-rogue",
    name: "Rhythm Rogue",
    icon: "🎤",
    affinity: "Neon Pulse City",
    description:
      "A high-speed street fighter who flows between beats like liquid lightning. Devastating damage output but fragile under sustained fire.",
    abilities: ["Flow State", "Cipher Slash", "Drop Beat", "Freestyle Fury"],
    aura: { id: "beat-wave", name: "Beat Wave", color: "#ff006e", particleEffect: "pulse" },
    genres: ["hip-hop", "rap", "trap"],
  },
  "harmony-dancer": {
    id: "harmony-dancer",
    name: "Harmony Dancer",
    icon: "✨",
    affinity: "Both",
    description:
      "A versatile performer who adapts to any rhythm. Balanced stats with unique ability to thrive in both worlds equally.",
    abilities: ["Melody Burst", "Sync Dance", "Pop Shield", "Encore Strike"],
    aura: { id: "shimmer", name: "Shimmer", color: "#ffbe0b", particleEffect: "neon" },
    genres: ["pop", "k-pop", "dance"],
  },
  "bass-titan": {
    id: "bass-titan",
    name: "Bass Titan",
    icon: "🔥",
    affinity: "Neon Pulse City",
    description:
      "A heavy armored warrior powered by crushing bass frequencies. Incredibly durable with earth-shaking area attacks.",
    abilities: ["Bass Slam", "Shockwave", "Iron Riff", "Sonic Crush"],
    aura: { id: "thunder-aura", name: "Thunder Aura", color: "#8338ec", particleEffect: "pulse" },
    genres: ["metal", "rock", "punk"],
  },
  "melody-sage": {
    id: "melody-sage",
    name: "Melody Sage",
    icon: "🎻",
    affinity: "Dreamveil Forest",
    description:
      "An ancient scholar of harmonic magic. Summons musical constructs, heals allies, and unravels the forest's deepest mysteries.",
    abilities: ["Harmonic Ward", "Spirit Summon", "Crescendo", "Eternal Melody"],
    aura: { id: "golden-notes", name: "Golden Notes", color: "#ffd700", particleEffect: "flow" },
    genres: ["classical", "jazz", "orchestral"],
  },
};

export const WORLDS = {
  neonPulse: {
    id: "neon-pulse-city",
    name: "Neon Pulse City",
    theme: "cyberpunk" as const,
    primaryColor: "#00f5ff",
    secondaryColor: "#ff006e",
    boss: "The Distortion King",
  },
  dreamveil: {
    id: "dreamveil-forest",
    name: "Dreamveil Forest",
    theme: "fantasy" as const,
    primaryColor: "#c77dff",
    secondaryColor: "#80ffdb",
    boss: "The Hollow Conductor",
  },
};

export const ABILITIES = {
  bassStrike: { name: "Bass Strike", damage: 1.5, energyCost: 15, cooldown: 800 },
  echoDash: { name: "Echo Dash", damage: 0.8, energyCost: 10, cooldown: 600 },
  tempoBurst: { name: "Tempo Burst", damage: 2.0, energyCost: 25, cooldown: 1500 },
  resonanceCannon: { name: "Resonance Cannon", damage: 4.0, energyCost: 50, cooldown: 5000 },
};
