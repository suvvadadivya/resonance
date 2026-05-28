export interface PlayerClass {
  id: string;
  name: string;
  icon: string;
  affinity: "Neon Pulse City" | "Dreamveil Forest" | "Both";
  description: string;
  abilities: string[];
  aura: Aura;
  genres: string[];
}

export interface Aura {
  id: string;
  name: string;
  color: string;
  particleEffect: "neon" | "dream" | "pulse" | "flow";
}

export interface WorldConfig {
  id: string;
  name: string;
  theme: "cyberpunk" | "fantasy";
  primaryColor: string;
  secondaryColor: string;
  boss: string;
}

export interface PlayerStats {
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  speed: number;
  energy: number;
  maxEnergy: number;
}

export interface Enemy {
  id: string;
  type: "glitch" | "static" | "drone" | "bass_titan" | "boss";
  hp: number;
  attack: number;
  speed: number;
  xpReward: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: "daily" | "story" | "challenge";
  reward: {
    xp: number;
    resonanceEnergy?: number;
    cosmetic?: string;
  };
  completed: boolean;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  class: string;
  score: number;
  wave: number;
  world: string;
}

export interface SpotifyProfile {
  id: string;
  displayName: string;
  topGenres: string[];
  topArtists: string[];
  imageUrl?: string;
}
