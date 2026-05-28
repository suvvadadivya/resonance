import Phaser from "phaser";
import type Player from "./Player";

type EnemyType = "glitch" | "static" | "drone" | "boss";

interface EnemyConfig {
  color: number;
  size: number;
  hp: number;
  speed: number;
  attack: number;
  xp: number;
}

const ENEMY_CONFIGS: Record<EnemyType, EnemyConfig> = {
  glitch: { color: 0xff006e, size: 12, hp: 30, speed: 100, attack: 10, xp: 10 },
  static: { color: 0x8338ec, size: 10, hp: 20, speed: 140, attack: 8, xp: 8 },
  drone: { color: 0xffbe0b, size: 8, hp: 15, speed: 180, attack: 6, xp: 6 },
  boss: { color: 0xff0000, size: 30, hp: 500, speed: 60, attack: 25, xp: 200 },
};

export default class Enemy {
  scene: Phaser.Scene;
  x: number;
  y: number;
  active: boolean = true;
  type: EnemyType;
  config: EnemyConfig;

  private hp: number;
  private maxHp: number;
  private body!: Phaser.GameObjects.Arc;
  private healthBarBg!: Phaser.GameObjects.Rectangle;
  private healthBarFill!: Phaser.GameObjects.Rectangle;
  private attackCooldown = 0;
  private wave: number;

  constructor(scene: Phaser.Scene, x: number, y: number, type: EnemyType, wave: number) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.type = type;
    this.wave = wave;

    const config = { ...ENEMY_CONFIGS[type] };
    // Scale with wave
    config.hp = Math.round(config.hp * (1 + wave * 0.3));
    config.attack = Math.round(config.attack * (1 + wave * 0.2));
    this.config = config;
    this.hp = config.hp;
    this.maxHp = config.hp;

    this.createVisual();
  }

  private createVisual() {
    this.body = this.scene.add.circle(this.x, this.y, this.config.size, this.config.color, 0.9);

    // Glitch effect for certain types
    if (this.type === "glitch" || this.type === "boss") {
      this.scene.tweens.add({
        targets: this.body,
        alpha: { from: 0.9, to: 0.5 },
        scaleX: { from: 1, to: 1.1 },
        duration: 200,
        yoyo: true,
        repeat: -1,
      });
    }

    // Health bar (only for boss and tougher enemies)
    if (this.type === "boss" || this.config.hp > 50) {
      const barW = this.config.size * 3;
      this.healthBarBg = this.scene.add.rectangle(this.x, this.y - this.config.size - 8, barW, 4, 0x1a1a2e);
      this.healthBarFill = this.scene.add.rectangle(this.x, this.y - this.config.size - 8, barW, 4, this.config.color);
      this.healthBarFill.setOrigin(0.5, 0.5);
    }
  }

  update(_time: number, delta: number, player: Player) {
    if (!this.active || !player.active) return;

    const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
    const dt = delta / 1000;

    // Chase player
    if (dist > 20) {
      const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
      this.x += Math.cos(angle) * this.config.speed * dt;
      this.y += Math.sin(angle) * this.config.speed * dt;
    }

    // Attack player
    this.attackCooldown = Math.max(0, this.attackCooldown - delta);
    if (dist < 25 + this.config.size && this.attackCooldown === 0) {
      player.takeDamage(this.config.attack);
      this.attackCooldown = 1200;
    }

    // Update visual
    this.body.setPosition(this.x, this.y);
    if (this.healthBarBg) {
      this.healthBarBg.setPosition(this.x, this.y - this.config.size - 8);
      this.healthBarFill.setPosition(this.x, this.y - this.config.size - 8);
      const pct = this.hp / this.maxHp;
      this.healthBarFill.setScale(pct, 1);
    }
  }

  takeDamage(amount: number): boolean {
    this.hp = Math.max(0, this.hp - amount);

    // Flash
    this.scene.tweens.add({
      targets: this.body,
      alpha: 0.2,
      duration: 60,
      yoyo: true,
    });

    if (this.healthBarFill) {
      const pct = this.hp / this.maxHp;
      this.scene.tweens.add({
        targets: this.healthBarFill,
        scaleX: pct,
        duration: 100,
      });
    }

    if (this.hp <= 0) {
      this.die();
      return true;
    }
    return false;
  }

  private die() {
    this.active = false;

    // Death explosion
    const burst = this.scene.add.circle(this.x, this.y, this.config.size, this.config.color, 0.8);
    this.scene.tweens.add({
      targets: burst,
      scaleX: 4, scaleY: 4,
      alpha: 0,
      duration: 300,
      onComplete: () => burst.destroy(),
    });

    // Drop resonance energy
    this.scene.registry.events.emit("resonanceGain", { amount: this.config.xp });

    this.body.destroy();
    if (this.healthBarBg) this.healthBarBg.destroy();
    if (this.healthBarFill) this.healthBarFill.destroy();
  }

  setScale(scale: number) {
    this.body.setScale(scale);
    return this;
  }
}
