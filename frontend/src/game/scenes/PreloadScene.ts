import Phaser from "phaser";

export default class PreloadScene extends Phaser.Scene {
  private loadingBar!: Phaser.GameObjects.Graphics;
  private loadingText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: "PreloadScene" });
  }

  preload() {
    this.createLoadingUI();
    this.loadAssets();
  }

  private createLoadingUI() {
    const { width, height } = this.scale;
    const cx = width / 2;
    const cy = height / 2;

    // Background
    this.add.rectangle(cx, cy, width, height, 0x050508);

    // Title
    this.add.text(cx, cy - 80, "RESONANCE", {
      fontSize: "48px",
      fontFamily: "Orbitron, monospace",
      color: "#00f5ff",
      stroke: "#003344",
      strokeThickness: 4,
    }).setOrigin(0.5);

    // Loading bar background
    const barW = 400;
    const barH = 6;
    this.add.rectangle(cx, cy + 20, barW, barH, 0x1a1a2e).setOrigin(0.5);

    // Loading bar fill
    this.loadingBar = this.add.graphics();

    // Progress text
    this.loadingText = this.add.text(cx, cy + 50, "Loading...", {
      fontSize: "14px",
      fontFamily: "JetBrains Mono, monospace",
      color: "#ffffff66",
    }).setOrigin(0.5);

    // Progress events
    this.load.on("progress", (value: number) => {
      this.loadingBar.clear();
      this.loadingBar.fillStyle(0x00f5ff, 1);
      this.loadingBar.fillRect(cx - barW / 2, cy + 20 - barH / 2, barW * value, barH);
      this.loadingText.setText(`${Math.round(value * 100)}%`);
    });

    this.load.on("filedomplete", (_key: string, _type: string, _data: unknown) => {
      // Could show asset name here
    });
  }

  private loadAssets() {
    // Placeholder assets — replace with real sprites
    // The game generates procedural graphics if assets are missing

    // UI assets
    this.load.image("logo", "/assets/ui/logo.png");

    // Neon Pulse City tileset (placeholder)
    // this.load.tilemapTiledJSON("neon-map", "/assets/maps/neon-city.json");
    // this.load.spritesheet("neon-tiles", "/assets/sprites/neon-tiles.png", { frameWidth: 32, frameHeight: 32 });

    // Player sprites (placeholder)
    // this.load.spritesheet("player-idle", "/assets/sprites/player-idle.png", { frameWidth: 48, frameHeight: 64 });
    // this.load.spritesheet("player-run", "/assets/sprites/player-run.png", { frameWidth: 48, frameHeight: 64 });
    // this.load.spritesheet("player-attack", "/assets/sprites/player-attack.png", { frameWidth: 64, frameHeight: 64 });

    // Audio (placeholder)
    // this.load.audio("neon-city-music", "/assets/audio/neon-city-theme.mp3");
    // this.load.audio("dreamveil-music", "/assets/audio/dreamveil-theme.mp3");
    // this.load.audio("hit-sfx", "/assets/audio/hit.wav");
    // this.load.audio("dash-sfx", "/assets/audio/dash.wav");
  }

  create() {
    this.scene.start("MainMenuScene");
  }
}
