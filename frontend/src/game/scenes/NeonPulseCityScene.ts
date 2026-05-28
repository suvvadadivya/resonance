import Phaser from "phaser";
import Player from "@/game/entities/Player";
import Enemy from "@/game/entities/Enemy";
import { CombatSystem } from "@/game/systems/CombatSystem";
import { RhythmSystem } from "@/game/systems/RhythmSystem";
import { ProgressionSystem } from "@/game/systems/ProgressionSystem";

export default class NeonPulseCityScene extends Phaser.Scene {
  player!: Player;
  enemies!: Phaser.GameObjects.Group;
  combatSystem!: CombatSystem;
  rhythmSystem!: RhythmSystem;
  progressionSystem!: ProgressionSystem;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  wasd!: { up: Phaser.Input.Keyboard.Key; down: Phaser.Input.Keyboard.Key; left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key };
  private groundLayer!: Phaser.GameObjects.Graphics;
  private bgLayers: Phaser.GameObjects.Graphics[] = [];
  private enemySpawnTimer!: Phaser.Time.TimerEvent;
  private waveNumber = 1;

  constructor() {
    super({ key: "NeonPulseCityScene" });
  }

  create() {
    const { width, height } = this.scale;

    this.cameras.main.fadeIn(600, 0, 0, 0);

    // Draw procedural cyberpunk background
    this.drawCyberpunkBackground();

    // Systems
    this.combatSystem = new CombatSystem(this);
    this.rhythmSystem = new RhythmSystem(this);
    this.progressionSystem = new ProgressionSystem(this);

    // Player
    const playerClass = this.registry.get("playerClass");
    this.player = new Player(this, width / 2, height / 2, playerClass);

    // Enemies group
    this.enemies = this.add.group();

    // Input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = {
      up: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };

    // Attack key
    this.input.keyboard!.on("keydown-SPACE", () => {
      this.combatSystem.playerAttack(this.player, this.enemies);
    });

    // Dash key
    this.input.keyboard!.on("keydown-SHIFT", () => {
      this.player.dash();
    });

    // Ultimate
    this.input.keyboard!.on("keydown-Q", () => {
      this.combatSystem.playerUltimate(this.player, this.enemies);
    });

    // Spawn first wave
    this.spawnWave(this.waveNumber);

    // Wave timer
    this.enemySpawnTimer = this.time.addEvent({
      delay: 15000,
      callback: this.nextWave,
      callbackScope: this,
      loop: true,
    });

    // Rhythm pulses
    this.rhythmSystem.start();

    // World label
    this.add.text(20, 20, "NEON PULSE CITY", {
      fontSize: "11px",
      fontFamily: "Orbitron, monospace",
      color: "#00f5ff44",
      letterSpacing: 4,
    });
  }

  private drawCyberpunkBackground() {
    const { width, height } = this.scale;

    // Sky gradient (simulated with layered rects)
    const sky = this.add.graphics();
    sky.fillGradientStyle(0x050508, 0x050508, 0x0d0d1a, 0x0d0d1a, 1);
    sky.fillRect(0, 0, width, height * 0.6);

    // Ground
    const ground = this.add.graphics();
    ground.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x050508, 0x050508, 1);
    ground.fillRect(0, height * 0.6, width, height * 0.4);
    this.groundLayer = ground;

    // Grid floor
    const grid = this.add.graphics();
    grid.lineStyle(1, 0x00f5ff, 0.08);
    const gridSize = 40;
    for (let x = 0; x < width; x += gridSize) {
      grid.moveTo(x, height * 0.6);
      grid.lineTo(x + width * 0.2, height);
    }
    for (let gx = 0; gx < width; gx += gridSize * 2) {
      grid.moveTo(0, height * 0.6 + (gx / width) * height * 0.4);
      grid.lineTo(width, height * 0.6 + (gx / width) * height * 0.4);
    }
    grid.strokePath();

    // Background buildings (silhouettes)
    this.drawBuildings();

    // Neon light strips
    this.drawNeonStrips();

    this.bgLayers.push(sky, ground, grid);
  }

  private drawBuildings() {
    const { width, height } = this.scale;
    const gfx = this.add.graphics();

    const buildings = [
      { x: 0, w: 80, h: 200 },
      { x: 90, w: 120, h: 300 },
      { x: 220, w: 60, h: 180 },
      { x: 290, w: 150, h: 350 },
      { x: 460, w: 80, h: 250 },
      { x: 550, w: 200, h: 280 },
      { x: 760, w: 90, h: 320 },
      { x: 860, w: 130, h: 200 },
      { x: 1000, w: 100, h: 380 },
      { x: 1110, w: 170, h: 240 },
    ];

    buildings.forEach((b) => {
      // Main building
      gfx.fillStyle(0x0d0d1a, 1);
      gfx.fillRect(b.x, height * 0.6 - b.h, b.w, b.h);

      // Window grid
      gfx.fillStyle(0x1a1a2e, 0.5);
      for (let wy = b.h - 20; wy > 10; wy -= 18) {
        for (let wx = 5; wx < b.w - 10; wx += 14) {
          if (Math.random() > 0.3) {
            const lit = Math.random() > 0.5;
            if (lit) {
              gfx.fillStyle(Phaser.Math.Between(0, 1) ? 0x00f5ff : 0xc77dff, 0.4);
            } else {
              gfx.fillStyle(0x1a1a2e, 0.5);
            }
            gfx.fillRect(b.x + wx, height * 0.6 - wy, 8, 10);
          }
        }
      }

      // Neon accent on top
      gfx.lineStyle(2, Phaser.Math.Between(0, 1) ? 0x00f5ff : 0xff006e, 0.8);
      gfx.moveTo(b.x, height * 0.6 - b.h);
      gfx.lineTo(b.x + b.w, height * 0.6 - b.h);
      gfx.strokePath();
    });
  }

  private drawNeonStrips() {
    const { width, height } = this.scale;
    const gfx = this.add.graphics();

    // Horizontal neon strips
    [[0x00f5ff, 0.3], [0xff006e, 0.2], [0x8338ec, 0.15]].forEach(([color, alpha], i) => {
      const y = height * 0.58 + i * 4;
      gfx.lineStyle(2, color as number, alpha as number);
      gfx.moveTo(0, y);
      gfx.lineTo(width, y);
    });
    gfx.strokePath();
  }

  update(_time: number, delta: number) {
    if (!this.player || !this.player.active) return;

    // Player movement
    const speed = this.player.stats.speed;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.wasd.left.isDown) vx = -speed;
    if (this.cursors.right.isDown || this.wasd.right.isDown) vx = speed;
    if (this.cursors.up.isDown || this.wasd.up.isDown) vy = -speed;
    if (this.cursors.down.isDown || this.wasd.down.isDown) vy = speed;

    this.player.move(vx, vy, delta);

    // Update systems
    this.combatSystem.update(delta);
    this.rhythmSystem.update(_time, delta);

    // Update enemies
    (this.enemies.getChildren() as Enemy[]).forEach((enemy) => {
      if (enemy.active) {
        enemy.update(_time, delta, this.player);
      }
    });

    // Check win condition
    if (this.enemies.countActive() === 0) {
      this.onWaveCleared();
    }
  }

  private spawnWave(wave: number) {
    const { width, height } = this.scale;
    const enemyCount = 3 + wave * 2;
    const enemyTypes: Array<"glitch" | "static" | "drone"> = ["glitch", "static", "drone"];

    for (let i = 0; i < enemyCount; i++) {
      const type = enemyTypes[i % enemyTypes.length];
      const side = Phaser.Math.Between(0, 3);
      let ex: number, ey: number;

      switch (side) {
        case 0: ex = Phaser.Math.Between(50, width - 50); ey = 50; break;
        case 1: ex = width - 50; ey = Phaser.Math.Between(50, height - 50); break;
        case 2: ex = Phaser.Math.Between(50, width - 50); ey = height - 50; break;
        default: ex = 50; ey = Phaser.Math.Between(50, height - 50);
      }

      const enemy = new Enemy(this, ex, ey, type, wave);
      this.enemies.add(enemy);
    }

    // Wave notification via registry event
    this.registry.events.emit("waveStart", { wave, count: enemyCount });
  }

  private nextWave() {
    if (this.enemies.countActive() === 0) {
      this.waveNumber++;
      this.spawnWave(this.waveNumber);
    }
  }

  private onWaveCleared() {
    this.progressionSystem.awardWaveRewards(this.waveNumber);

    // Spawn boss on wave 5
    if (this.waveNumber >= 5) {
      this.time.delayedCall(2000, () => {
        this.spawnBoss();
      });
    }
  }

  private spawnBoss() {
    const { width, height } = this.scale;
    const boss = new Enemy(this, width / 2, height / 4, "boss", this.waveNumber);
    boss.setScale(2);
    this.enemies.add(boss);
    this.registry.events.emit("bossSpawn", { name: "The Distortion King" });
  }
}
