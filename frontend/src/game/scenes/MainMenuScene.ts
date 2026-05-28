import Phaser from "phaser";

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super({ key: "MainMenuScene" });
  }

  create() {
    const { width, height } = this.scale;
    const cx = width / 2;
    const cy = height / 2;

    // Background
    this.add.rectangle(0, 0, width, height, 0x050508).setOrigin(0, 0);
    this.drawGrid();

    // Title
    this.add.text(cx, cy - 120, "RESONANCE", {
      fontSize: "72px",
      fontFamily: "Orbitron, monospace",
      color: "#00f5ff",
      stroke: "#003344",
      strokeThickness: 6,
    }).setOrigin(0.5);

    this.add.text(cx, cy - 60, "Your Musical Soul Awaits", {
      fontSize: "16px",
      fontFamily: "JetBrains Mono, monospace",
      color: "#ffffff66",
      letterSpacing: 4,
    }).setOrigin(0.5);

    // Menu buttons
    const buttons = [
      { label: "▶  SELECT WORLD", scene: "WorldSelectScene" },
      { label: "⚙  SETTINGS", scene: null },
    ];

    buttons.forEach((btn, i) => {
      const y = cy + 20 + i * 60;
      const button = this.createMenuButton(cx, y, btn.label, btn.scene);
      this.add.existing(button);
    });

    // Player class display
    const playerClass = this.registry.get("playerClass");
    if (playerClass) {
      this.add.text(cx, cy + 180, `${playerClass.icon} ${playerClass.name}`, {
        fontSize: "14px",
        fontFamily: "JetBrains Mono, monospace",
        color: "#00f5ff88",
      }).setOrigin(0.5);
    }

    // Floating particles
    this.spawnParticles();
  }

  private createMenuButton(x: number, y: number, label: string, targetScene: string | null) {
    const container = this.add.container(x, y);

    const bg = this.add.rectangle(0, 0, 280, 48, 0x00f5ff, 0.05);
    bg.setStrokeStyle(1, 0x00f5ff, 0.5);

    const text = this.add.text(0, 0, label, {
      fontSize: "14px",
      fontFamily: "Orbitron, monospace",
      color: "#00f5ff",
      letterSpacing: 2,
    }).setOrigin(0.5);

    container.add([bg, text]);
    container.setSize(280, 48);
    container.setInteractive({ cursor: "pointer" });

    container.on("pointerover", () => {
      bg.setFillStyle(0x00f5ff, 0.15);
      this.tweens.add({ targets: container, scaleX: 1.04, scaleY: 1.04, duration: 100 });
    });

    container.on("pointerout", () => {
      bg.setFillStyle(0x00f5ff, 0.05);
      this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 100 });
    });

    container.on("pointerdown", () => {
      if (targetScene) {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => {
          this.scene.start(targetScene);
        });
      }
    });

    return container;
  }

  private drawGrid() {
    const { width, height } = this.scale;
    const graphics = this.add.graphics();
    graphics.lineStyle(1, 0x00f5ff, 0.05);

    for (let x = 0; x < width; x += 40) {
      graphics.moveTo(x, 0);
      graphics.lineTo(x, height);
    }
    for (let y = 0; y < height; y += 40) {
      graphics.moveTo(0, y);
      graphics.lineTo(width, y);
    }
    graphics.strokePath();
  }

  private spawnParticles() {
    const { width, height } = this.scale;
    for (let i = 0; i < 30; i++) {
      const x = Phaser.Math.Between(0, width);
      const y = Phaser.Math.Between(0, height);
      const size = Phaser.Math.Between(1, 3);
      const colors = [0x00f5ff, 0xc77dff, 0xff006e];
      const color = colors[Phaser.Math.Between(0, colors.length - 1)];

      const dot = this.add.circle(x, y, size, color, 0.6);

      this.tweens.add({
        targets: dot,
        y: y - Phaser.Math.Between(20, 60),
        alpha: { from: 0.6, to: 0 },
        duration: Phaser.Math.Between(3000, 6000),
        delay: Phaser.Math.Between(0, 3000),
        repeat: -1,
        yoyo: false,
        onRepeat: () => {
          dot.setPosition(Phaser.Math.Between(0, width), Phaser.Math.Between(height * 0.5, height));
          dot.setAlpha(0.6);
        },
      });
    }
  }
}
