import Phaser from "phaser";
import type Player from "@/game/entities/Player";
import type Enemy from "@/game/entities/Enemy";

export class CombatSystem {
  private scene: Phaser.Scene;
  private comboCount = 0;
  private comboTimer = 0;
  private readonly COMBO_WINDOW = 2000;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  playerAttack(player: Player, enemies: Phaser.GameObjects.Group) {
    if (!player.canAttack()) return;

    const range = 80;
    const baseDamage = player.stats.attack;
    const comboMultiplier = 1 + this.comboCount * 0.1;
    const damage = Math.round(baseDamage * comboMultiplier);

    let hit = false;

    (enemies.getChildren() as unknown as Enemy[]).forEach((enemy) => {
      if (!enemy.active) return;
      const dist = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
      if (dist < range) {
        const killed = enemy.takeDamage(damage);
        hit = true;
        this.showDamageNumber(enemy.x, enemy.y, damage, killed);
        this.spawnHitEffect(enemy.x, enemy.y);
      }
    });

    if (hit) {
      this.incrementCombo();
    }

    player.onAttack(300);
  }

  playerUltimate(player: Player, enemies: Phaser.GameObjects.Group) {
    if (player.stats.energy < 50) return;

    player.stats.energy = Math.max(0, player.stats.energy - 50);
    this.scene.registry.events.emit("playerEnergy", {
      energy: player.stats.energy,
      maxEnergy: player.stats.maxEnergy,
    });

    // Screen flash
    const flash = this.scene.add.rectangle(
      this.scene.scale.width / 2,
      this.scene.scale.height / 2,
      this.scene.scale.width,
      this.scene.scale.height,
      0x00f5ff,
      0.3
    );
    this.scene.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 400,
      onComplete: () => flash.destroy(),
    });

    // Hit ALL enemies with massive damage
    (enemies.getChildren() as unknown as Enemy[]).forEach((enemy) => {
      if (!enemy.active) return;
      const dist = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
      if (dist < 250) {
        const killed = enemy.takeDamage(player.stats.attack * 3);
        this.showDamageNumber(enemy.x, enemy.y, player.stats.attack * 3, killed);
      }
    });

    // Big shockwave visual
    const ring = this.scene.add.circle(player.x, player.y, 10, 0x00f5ff, 0);
    ring.setStrokeStyle(3, 0x00f5ff, 0.8);
    this.scene.tweens.add({
      targets: ring,
      scaleX: 25, scaleY: 25,
      alpha: 0,
      duration: 500,
      onComplete: () => ring.destroy(),
    });
  }

  private incrementCombo() {
    this.comboCount++;
    this.comboTimer = this.COMBO_WINDOW;
    this.scene.registry.events.emit("combo", { count: this.comboCount });
  }

  private resetCombo() {
    if (this.comboCount > 0) {
      this.comboCount = 0;
      this.scene.registry.events.emit("combo", { count: 0 });
    }
  }

  private showDamageNumber(x: number, y: number, damage: number, critical: boolean) {
    const text = this.scene.add.text(x, y - 20, critical ? `💥${damage}` : `${damage}`, {
      fontSize: critical ? "20px" : "14px",
      fontFamily: "Orbitron, monospace",
      color: critical ? "#ffbe0b" : "#ff006e",
      stroke: "#000",
      strokeThickness: 3,
    }).setOrigin(0.5);

    this.scene.tweens.add({
      targets: text,
      y: y - 60,
      alpha: 0,
      duration: 800,
      ease: "Quad.easeOut",
      onComplete: () => text.destroy(),
    });
  }

  private spawnHitEffect(x: number, y: number) {
    const colors = [0x00f5ff, 0xff006e, 0xffbe0b];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const dot = this.scene.add.circle(x, y, 3, colors[i % colors.length], 0.9);
      this.scene.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * 30,
        y: y + Math.sin(angle) * 30,
        alpha: 0,
        duration: 300,
        onComplete: () => dot.destroy(),
      });
    }
  }

  update(delta: number) {
    if (this.comboTimer > 0) {
      this.comboTimer -= delta;
      if (this.comboTimer <= 0) {
        this.resetCombo();
      }
    }
  }
}
