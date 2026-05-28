import Phaser from "phaser";
import type { PlayerClass } from "@/types";

export interface PlayerStats {
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  speed: number;
  energy: number;
  maxEnergy: number;
}

export default class Player {
  scene: Phaser.Scene;
  x: number;
  y: number;
  active: boolean = true;
  stats: PlayerStats;
  playerClass: PlayerClass | null;

  private visual!: Phaser.GameObjects.Container;
  private body!: Phaser.GameObjects.Arc;
  private aura!: Phaser.GameObjects.Arc;
  private trail: Phaser.GameObjects.Arc[] = [];

  private isDashing = false;
  private dashCooldown = 0;
  private invulnerable = false;
  private attackCooldown = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, playerClass: PlayerClass | null) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.playerClass = playerClass;

    // Stats based on class
    this.stats = this.buildStats(playerClass);

    this.createVisual();
    this.emitHealth();
  }

  private buildStats(cls: PlayerClass | null): PlayerStats {
    const base = { hp: 100, maxHp: 100, attack: 20, defense: 10, speed: 180, energy: 100, maxEnergy: 100 };
    if (!cls) return base;

    const modifiers: Record<string, Partial<PlayerStats>> = {
      "Cyber Bard": { attack: 25, speed: 200 },
      "Dreamwalker": { hp: 120, maxHp: 120, speed: 160 },
      "Rhythm Rogue": { attack: 30, speed: 220, hp: 80, maxHp: 80 },
      "Harmony Dancer": { hp: 110, maxHp: 110, attack: 22, speed: 190 },
      "Bass Titan": { attack: 35, defense: 20, speed: 140, hp: 130, maxHp: 130 },
      "Melody Sage": { attack: 18, defense: 15, energy: 150, maxEnergy: 150 },
    };

    return { ...base, ...(modifiers[cls.name] || {}) };
  }

  private createVisual() {
    const color = this.getClassColor();

    // Aura
    this.aura = this.scene.add.circle(this.x, this.y, 22, color, 0.1);
    this.scene.tweens.add({
      targets: this.aura,
      scaleX: 1.3, scaleY: 1.3,
      alpha: { from: 0.1, to: 0 },
      duration: 1500,
      repeat: -1,
      ease: "Sine.easeOut",
    });

    // Body
    this.body = this.scene.add.circle(this.x, this.y, 14, color, 1);

    // Inner detail
    const inner = this.scene.add.circle(this.x, this.y, 7, 0xffffff, 0.8);

    // Class icon text
    const icon = this.scene.add.text(this.x, this.y, this.playerClass?.icon || "●", {
      fontSize: "12px",
      align: "center",
    }).setOrigin(0.5);

    // Store reference for position updates
    this.visual = this.scene.add.container(this.x, this.y);
    this.visual.add([]);

    // Shadow
    this.scene.add.ellipse(this.x, this.y + 18, 24, 8, 0x000000, 0.3);
  }

  private getClassColor(): number {
    const colors: Record<string, number> = {
      "Cyber Bard": 0x00f5ff,
      "Dreamwalker": 0xc77dff,
      "Rhythm Rogue": 0xff006e,
      "Harmony Dancer": 0xffbe0b,
      "Bass Titan": 0x8338ec,
      "Melody Sage": 0x80ffdb,
    };
    return colors[this.playerClass?.name || ""] || 0x00f5ff;
  }

  move(vx: number, vy: number, delta: number) {
    if (this.isDashing) return;

    const dt = delta / 1000;
    const mag = Math.sqrt(vx * vx + vy * vy);

    if (mag > 0) {
      const nx = (vx / mag) * this.stats.speed;
      const ny = (vy / mag) * this.stats.speed;
      this.x += nx * dt;
      this.y += ny * dt;
    }

    // Clamp to screen
    const { width, height } = this.scene.scale;
    this.x = Phaser.Math.Clamp(this.x, 20, width - 20);
    this.y = Phaser.Math.Clamp(this.y, 20, height - 80);

    // Update visual
    this.updateVisualPosition();
    this.spawnTrail();

    // Update cooldowns
    this.dashCooldown = Math.max(0, this.dashCooldown - delta);
    this.attackCooldown = Math.max(0, this.attackCooldown - delta);
  }

  dash() {
    if (this.isDashing || this.dashCooldown > 0) return;
    this.isDashing = true;
    this.dashCooldown = 1000;
    this.invulnerable = true;

    const color = this.getClassColor();
    for (let i = 0; i < 8; i++) {
      this.scene.time.delayedCall(i * 30, () => {
        const trail = this.scene.add.circle(this.x, this.y, 10, color, 0.6);
        this.scene.tweens.add({
          targets: trail,
          alpha: 0,
          scaleX: 0.3, scaleY: 0.3,
          duration: 300,
          onComplete: () => trail.destroy(),
        });
      });
    }

    this.scene.time.delayedCall(300, () => {
      this.isDashing = false;
      this.invulnerable = false;
    });
  }

  takeDamage(amount: number) {
    if (this.invulnerable) return;

    const actualDmg = Math.max(1, amount - this.stats.defense / 2);
    this.stats.hp = Math.max(0, this.stats.hp - actualDmg);

    // Flash red
    this.scene.tweens.add({
      targets: this.body,
      alpha: 0.3,
      duration: 80,
      yoyo: true,
      repeat: 2,
    });

    this.invulnerable = true;
    this.scene.time.delayedCall(800, () => { this.invulnerable = false; });

    this.emitHealth();

    if (this.stats.hp <= 0) {
      this.die();
    }
  }

  private die() {
    this.active = false;
    this.scene.registry.events.emit("playerDied");
    this.scene.tweens.add({
      targets: [this.body, this.aura],
      scaleX: 0, scaleY: 0,
      alpha: 0,
      duration: 500,
    });
  }

  private spawnTrail() {
    const color = this.getClassColor();
    const dot = this.scene.add.circle(this.x, this.y, 4, color, 0.4);
    this.trail.push(dot);

    this.scene.tweens.add({
      targets: dot,
      alpha: 0,
      scaleX: 0.2, scaleY: 0.2,
      duration: 200,
      onComplete: () => {
        dot.destroy();
        this.trail = this.trail.filter((t) => t !== dot);
      },
    });
  }

  private updateVisualPosition() {
    this.body.setPosition(this.x, this.y);
    this.aura.setPosition(this.x, this.y);
  }

  private emitHealth() {
    this.scene.registry.events.emit("playerHealth", {
      hp: this.stats.hp,
      maxHp: this.stats.maxHp,
    });
  }

  canAttack(): boolean {
    return this.attackCooldown <= 0;
  }

  onAttack(cooldown: number) {
    this.attackCooldown = cooldown;
  }
}
