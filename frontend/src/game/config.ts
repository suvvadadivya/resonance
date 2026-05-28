import type { Types } from "phaser";
import type { PlayerClass } from "@/types";

// Scene imports (lazy loaded)
const getScenes = async () => {
  const [
    { default: BootScene },
    { default: PreloadScene },
    { default: MainMenuScene },
    { default: WorldSelectScene },
    { default: NeonPulseCityScene },
    { default: DreamveilForestScene },
    { default: UIScene },
  ] = await Promise.all([
    import("./scenes/BootScene"),
    import("./scenes/PreloadScene"),
    import("./scenes/MainMenuScene"),
    import("./scenes/WorldSelectScene"),
    import("./scenes/NeonPulseCityScene"),
    import("./scenes/DreamveilForestScene"),
    import("./scenes/UIScene"),
  ]);

  return [BootScene, PreloadScene, MainMenuScene, WorldSelectScene, NeonPulseCityScene, DreamveilForestScene, UIScene];
};

export default function GameConfig(
  parent: HTMLElement,
  playerClass: PlayerClass | null
): Types.Core.GameConfig {
  // Scenes will be dynamically loaded after boot
  return {
    type: Phaser.AUTO,
    parent,
    width: parent.clientWidth || 1280,
    height: parent.clientHeight || 720,
    backgroundColor: "#050508",
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
      default: "arcade",
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: process.env.NODE_ENV === "development",
      },
    },
    scene: [], // Scenes are loaded dynamically in BootScene
    callbacks: {
      preBoot: (game) => {
        // Store player class in game registry for scene access
        game.registry.set("playerClass", playerClass);
        game.registry.set("getScenes", getScenes);
      },
    },
  };
}
