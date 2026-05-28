import type { PlayerClass } from "@/types";
import { PLAYER_CLASSES } from "./constants";

/**
 * Generates a player class based on Spotify genres.
 * Falls back to a random class if no match is found.
 */
export function generateClassFromGenres(genres: string[]): PlayerClass {
  const normalizedGenres = genres.map((g) => g.toLowerCase());

  // Genre -> class mapping
  const genreMap: Record<string, string> = {
    electronic: "cyber-bard",
    synthwave: "cyber-bard",
    edm: "cyber-bard",
    techno: "cyber-bard",
    house: "cyber-bard",

    indie: "dreamwalker",
    "lo-fi": "dreamwalker",
    lofi: "dreamwalker",
    "lo fi": "dreamwalker",
    ambient: "dreamwalker",
    folk: "dreamwalker",
    acoustic: "dreamwalker",

    "hip-hop": "rhythm-rogue",
    hiphop: "rhythm-rogue",
    rap: "rhythm-rogue",
    trap: "rhythm-rogue",
    "r&b": "rhythm-rogue",

    pop: "harmony-dancer",
    "k-pop": "harmony-dancer",
    dance: "harmony-dancer",
    soul: "harmony-dancer",

    metal: "bass-titan",
    rock: "bass-titan",
    "hard rock": "bass-titan",
    punk: "bass-titan",
    hardcore: "bass-titan",

    classical: "melody-sage",
    jazz: "melody-sage",
    orchestral: "melody-sage",
    "new age": "melody-sage",
  };

  // Find best matching class
  let classId: string | null = null;
  for (const genre of normalizedGenres) {
    const match = genreMap[genre];
    if (match) {
      classId = match;
      break;
    }
  }

  // Partial match fallback
  if (!classId) {
    for (const genre of normalizedGenres) {
      for (const [key, value] of Object.entries(genreMap)) {
        if (genre.includes(key) || key.includes(genre)) {
          classId = value;
          break;
        }
      }
      if (classId) break;
    }
  }

  // Random fallback
  if (!classId) {
    const ids = Object.values(PLAYER_CLASSES).map((c) => c.id);
    classId = ids[Math.floor(Math.random() * ids.length)];
  }

  return PLAYER_CLASSES[classId] || PLAYER_CLASSES["cyber-bard"];
}
