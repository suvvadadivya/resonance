import Phaser from "phaser";

export default class WorldSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: "WorldSelectScene" });
  }

  create() {
    const { width, height } = this.scale;
    const cx = width / 2;

    this.add.rectangle(0, 0, width, height, 0x050508).setOrigin(0, 0);

    // Header
    this.add.text(cx, 60, "SELECT WORLD", {
      fontSize: "28px",
      fontFamily: "Orbitron, monospace",
      color: "#ffffff",
      letterSpacing: 6,
    }).setOrigin(0.5);

    // World 1: Neon Pulse City
    this.createWorldCard(
      cx / 2,
      height / 2,
      "NEON PULSE CITY",
      "RHYTHM COMBAT",
      "Fast-paced combat & beat-synced\nabilities in a cyberpunk metropolis",
      0x00f5ff,
      "⚡",
      ["Combat", "Rhythm", "Boss: Distortion King"],
      "NeonPulseCityScene"
    );

    // World 2: Dreamveil Forest
    this.createWorldCard(
      (cx * 3) / 2,
      height / 2,
      "DREAMVEIL FOREST",
      "EMOTIONAL EXPLORATION",
      "Explore, puzzle-solve & restore\nspirits in a dreamlike forest",
      0xc77dff,
      "🌿",
      ["Exploration", "Puzzles", "Boss: Hollow Conductor"],
      "DreamveilForestScene"
    );

    // Back button
    const backBtn = this.add.text(60, 40, "← BACK", {
      fontSize: "12px",
      fontFamily: "JetBrains Mono, monospace",
      color: "#ffffff44",
    }).setInteractive({ cursor: "pointer" });

    backBtn.on("pointerover", () => backBtn.setColor("#ffffff99"));
    backBtn.on("pointerout", () => backBtn.setColor("#ffffff44"));
    backBtn.on("pointerdown", () => this.scene.start("MainMenuScene"));
  }

  private createWorldCard(
    x: number,
    y: number,
    title: string,
    subtitle: string,
    description: string,
    color: number,
    icon: string,
    tags: string[],
    targetScene: string
  ) {
    const cardW = 340;
    const cardH = 360;
    const container = this.add.container(x, y);

    // Card background
    const bg = this.add.rectangle(0, 0, cardW, cardH, color, 0.05);
    bg.setStrokeStyle(1, color, 0.4);

    // Icon
    const iconText = this.add.text(0, -120, icon, { fontSize: "52px" }).setOrigin(0.5);

    // Title
    const titleText = this.add.text(0, -60, title, {
      fontSize: "18px",
      fontFamily: "Orbitron, monospace",
      color: "#" + color.toString(16).padStart(6, "0"),
      align: "center",
      letterSpacing: 2,
    }).setOrigin(0.5);

    // Subtitle
    const subtitleText = this.add.text(0, -30, subtitle, {
      fontSize: "10px",
      fontFamily: "JetBrains Mono, monospace",
      color: "#ffffff55",
      letterSpacing: 3,
    }).setOrigin(0.5);

    // Description
    const descText = this.add.text(0, 20, description, {
      fontSize: "13px",
      fontFamily: "Inter, sans-serif",
      color: "#ffffff77",
      align: "center",
      wordWrap: { width: cardW - 40 },
    }).setOrigin(0.5);

    // Tags
    const tagY = 90;
    tags.forEach((tag, i) => {
      const tagX = (i - (tags.length - 1) / 2) * 110;
      const tagBg = this.add.rectangle(tagX, tagY, 100, 24, color, 0.1);
      tagBg.setStrokeStyle(1, color, 0.3);
      this.add.text(tagX, tagY, tag, {
        fontSize: "9px",
        fontFamily: "JetBrains Mono, monospace",
        color: "#" + color.toString(16).padStart(6, "0"),
        align: "center",
      }).setOrigin(0.5);
      container.add([tagBg]);
    });

    // Enter button
    const enterBg = this.add.rectangle(0, 145, 200, 40, color, 0.2);
    enterBg.setStrokeStyle(1, color, 0.8);
    const enterText = this.add.text(0, 145, "ENTER WORLD", {
      fontSize: "12px",
      fontFamily: "Orbitron, monospace",
      color: "#" + color.toString(16).padStart(6, "0"),
      letterSpacing: 2,
    }).setOrigin(0.5);

    container.add([bg, iconText, titleText, subtitleText, descText, enterBg, enterText]);
    container.setSize(cardW, cardH);
    container.setInteractive({ cursor: "pointer" });

    container.on("pointerover", () => {
      bg.setFillStyle(color, 0.12);
      this.tweens.add({ targets: container, scaleX: 1.03, scaleY: 1.03, duration: 150 });
    });

    container.on("pointerout", () => {
      bg.setFillStyle(color, 0.05);
      this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 150 });
    });

    container.on("pointerdown", () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.cameras.main.once("camerafadeoutcomplete", () => {
        this.scene.start(targetScene);
        this.scene.launch("UIScene");
      });
    });
  }
}
