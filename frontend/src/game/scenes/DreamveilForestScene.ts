import Phaser from "phaser";
import Player from "@/game/entities/Player";
import { ProgressionSystem } from "@/game/systems/ProgressionSystem";

interface Spirit {
  x: number;
  y: number;
  color: number;
  restored: boolean;
  circle?: Phaser.GameObjects.Arc;
  glow?: Phaser.GameObjects.Arc;
}

export default class DreamveilForestScene extends Phaser.Scene {
  player!: Player;
  progressionSystem!: ProgressionSystem;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  wasd!: { up: Phaser.Input.Keyboard.Key; down: Phaser.Input.Keyboard.Key; left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key };
  private spirits: Spirit[] = [];
  private memoryFragments: Phaser.GameObjects.Arc[] = [];
  private restoredCount = 0;

  constructor() {
    super({ key: "DreamveilForestScene" });
  }

  create() {
    const { width, height } = this.scale;
    this.cameras.main.fadeIn(800, 0, 0, 0);

    // Background
    this.drawForestBackground();

    // Systems
    this.progressionSystem = new ProgressionSystem(this);

    // Player
    const playerClass = this.registry.get("playerClass");
    this.player = new Player(this, width / 2, height * 0.7, playerClass);

    // Spirits to restore
    this.spawnSpirits();

    // Memory fragments
    this.spawnMemoryFragments();

    // Input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = {
      up: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };

    // Interact key
    this.input.keyboard!.on("keydown-E", () => {
      this.interactWithNearby();
    });

    // World label
    this.add.text(20, 20, "DREAMVEIL FOREST", {
      fontSize: "11px",
      fontFamily: "Orbitron, monospace",
      color: "#c77dff44",
      letterSpacing: 4,
    });
  }

  private drawForestBackground() {
    const { width, height } = this.scale;

    // Deep forest sky
    const sky = this.add.graphics();
    sky.fillGradientStyle(0x0a0015, 0x0a0015, 0x050508, 0x050508, 1);
    sky.fillRect(0, 0, width, height);

    // Dream gradient overlay
    const glow = this.add.graphics();
    glow.fillStyle(0xc77dff, 0.03);
    glow.fillCircle(width / 2, height / 3, height * 0.8);

    // Ground
    const ground = this.add.graphics();
    ground.fillGradientStyle(0x0d1a0d, 0x0d1a0d, 0x050508, 0x050508, 1);
    ground.fillRect(0, height * 0.65, width, height * 0.35);

    // Tree silhouettes
    this.drawTrees();

    // Floating particles / fireflies
    this.spawnFireflies();

    // Glowing flora
    this.drawFlora();
  }

  private drawTrees() {
    const { width, height } = this.scale;
    const gfx = this.add.graphics();

    const treePositions = [0, 100, 200, 380, 500, 650, 750, 900, 1050, 1180];
    treePositions.forEach((tx) => {
      const treeH = Phaser.Math.Between(120, 280);
      const treeW = Phaser.Math.Between(30, 60);
      const baseY = height * 0.65;

      // Trunk
      gfx.fillStyle(0x0d1a0d, 1);
      gfx.fillRect(tx + treeW / 2 - 6, baseY - treeH * 0.3, 12, treeH * 0.3);

      // Canopy layers
      [1.0, 0.75, 0.5].forEach((scale, i) => {
        gfx.fillStyle(0x0d1a0d, 0.9 - i * 0.1);
        gfx.fillTriangle(
          tx + treeW / 2, baseY - treeH * (0.3 + i * 0.25) - treeH * 0.25 * scale,
          tx, baseY - treeH * (0.3 + i * 0.2),
          tx + treeW, baseY - treeH * (0.3 + i * 0.2)
        );
      });

      // Dream accent glow
      gfx.lineStyle(1, 0xc77dff, 0.15);
      gfx.strokeTriangle(
        tx + treeW / 2, baseY - treeH * 0.9,
        tx, baseY - treeH * 0.3,
        tx + treeW, baseY - treeH * 0.3
      );
    });
  }

  private spawnFireflies() {
    const { width, height } = this.scale;

    for (let i = 0; i < 40; i++) {
      const x = Phaser.Math.Between(0, width);
      const y = Phaser.Math.Between(height * 0.2, height * 0.7);
      const colors = [0xc77dff, 0x80ffdb, 0xffd700, 0xff6b9d];
      const color = colors[Phaser.Math.Between(0, colors.length - 1)];
      const size = Phaser.Math.FloatBetween(1, 2.5);

      const firefly = this.add.circle(x, y, size, color, 0.7);

      this.tweens.add({
        targets: firefly,
        x: x + Phaser.Math.Between(-40, 40),
        y: y + Phaser.Math.Between(-20, 20),
        alpha: { from: 0.7, to: 0 },
        duration: Phaser.Math.Between(2000, 5000),
        delay: Phaser.Math.Between(0, 4000),
        repeat: -1,
        yoyo: true,
        ease: "Sine.easeInOut",
      });
    }
  }

  private drawFlora() {
    const { width, height } = this.scale;
    const gfx = this.add.graphics();

    // Glowing mushrooms
    for (let i = 0; i < 8; i++) {
      const mx = Phaser.Math.Between(50, width - 50);
      const my = height * 0.65 + Phaser.Math.Between(5, 40);
      gfx.fillStyle(0xc77dff, 0.3);
      gfx.fillCircle(mx, my, 8);
      gfx.fillStyle(0x80ffdb, 0.5);
      gfx.fillCircle(mx, my + 8, 3);
    }
  }

  private spawnSpirits() {
    const { width, height } = this.scale;

    const spiritData: Spirit[] = [
      { x: width * 0.2, y: height * 0.5, color: 0x80ffdb, restored: false },
      { x: width * 0.5, y: height * 0.35, color: 0xc77dff, restored: false },
      { x: width * 0.8, y: height * 0.45, color: 0xffd700, restored: false },
      { x: width * 0.35, y: height * 0.6, color: 0xff6b9d, restored: false },
      { x: width * 0.65, y: height * 0.55, color: 0x80ffdb, restored: false },
    ];

    spiritData.forEach((spirit, i) => {
      // Glow ring
      const glow = this.add.circle(spirit.x, spirit.y, 18, spirit.color, 0.08);
      // Spirit circle
      const circle = this.add.circle(spirit.x, spirit.y, 10, spirit.color, 0.5);

      // Floating animation
      this.tweens.add({
        targets: [circle, glow],
        y: spirit.y - 12,
        alpha: { from: 0.5, to: 0.9 },
        duration: 2000 + i * 300,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
      });

      this.spirits.push({ ...spirit, circle, glow });
    });
  }

  private spawnMemoryFragments() {
    const { width, height } = this.scale;

    for (let i = 0; i < 8; i++) {
      const x = Phaser.Math.Between(80, width - 80);
      const y = Phaser.Math.Between(height * 0.3, height * 0.7);
      const fragment = this.add.circle(x, y, 5, 0xffd700, 0.8);
      this.memoryFragments.push(fragment);

      this.tweens.add({
        targets: fragment,
        angle: 360,
        scaleX: { from: 0.8, to: 1.2 },
        scaleY: { from: 0.8, to: 1.2 },
        duration: 2500,
        repeat: -1,
        ease: "Sine.easeInOut",
      });
    }
  }

  private interactWithNearby() {
    if (!this.player) return;
    const { x, y } = this.player;
    const range = 60;

    // Check spirits
    this.spirits.forEach((spirit) => {
      if (!spirit.restored && spirit.circle) {
        const dist = Phaser.Math.Distance.Between(x, y, spirit.x, spirit.y);
        if (dist < range) {
          this.restoreSpirit(spirit);
        }
      }
    });

    // Check memory fragments
    this.memoryFragments.forEach((fragment, i) => {
      if (fragment.active) {
        const dist = Phaser.Math.Distance.Between(x, y, fragment.x, fragment.y);
        if (dist < range) {
          this.collectMemoryFragment(fragment, i);
        }
      }
    });
  }

  private restoreSpirit(spirit: Spirit) {
    if (!spirit.circle || !spirit.glow) return;
    spirit.restored = true;
    this.restoredCount++;

    // Burst effect
    this.tweens.add({
      targets: [spirit.circle, spirit.glow],
      scaleX: 4,
      scaleY: 4,
      alpha: 0,
      duration: 600,
      ease: "Quad.easeOut",
      onComplete: () => {
        spirit.circle?.destroy();
        spirit.glow?.destroy();
      },
    });

    this.progressionSystem.awardSpiritRestore();
    this.registry.events.emit("spiritRestored", { count: this.restoredCount });

    // Check if all restored → boss
    if (this.restoredCount >= this.spirits.length) {
      this.time.delayedCall(2000, () => {
        this.registry.events.emit("bossSpawn", { name: "The Hollow Conductor" });
      });
    }
  }

  private collectMemoryFragment(fragment: Phaser.GameObjects.Arc, _index: number) {
    this.tweens.add({
      targets: fragment,
      y: fragment.y - 30,
      alpha: 0,
      duration: 400,
      onComplete: () => fragment.destroy(),
    });

    this.progressionSystem.awardMemoryFragment();
  }

  update(_time: number, delta: number) {
    if (!this.player || !this.player.active) return;

    const speed = this.player.stats.speed * 0.8; // Slower in forest
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.wasd.left.isDown) vx = -speed;
    if (this.cursors.right.isDown || this.wasd.right.isDown) vx = speed;
    if (this.cursors.up.isDown || this.wasd.up.isDown) vy = -speed;
    if (this.cursors.down.isDown || this.wasd.down.isDown) vy = speed;

    this.player.move(vx, vy, delta);
  }
}
