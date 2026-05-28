import Phaser from "phaser";

interface PlayerProgress {
  level: number;
  xp: number;
  xpToNext: number;
  resonanceEnergy: number;
  spiritEssence: number;
  kills: number;
  wavesCleared: number;
}

export class ProgressionSystem {
  private scene: Phaser.Scene;
  private progress: PlayerProgress;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.progress = {
      level: 1,
      xp: 0,
      xpToNext: 100,
      resonanceEnergy: 0,
      spiritEssence: 0,
      kills: 0,
      wavesCleared: 0,
    };
  }

  awardWaveRewards(wave: number) {
    const xpGain = wave * 50;
    const resonanceGain = wave * 20;

    this.addXP(xpGain);
    this.addResonanceEnergy(resonanceGain);
    this.progress.wavesCleared++;
  }

  awardSpiritRestore() {
    this.progress.spiritEssence += 30;
    this.addXP(40);
    this.scene.registry.events.emit("spiritEssenceGain", { amount: 30 });
  }

  awardMemoryFragment() {
    this.addXP(15);
    this.addResonanceEnergy(10);
  }

  private addXP(amount: number) {
    this.progress.xp += amount;

    while (this.progress.xp >= this.progress.xpToNext) {
      this.progress.xp -= this.progress.xpToNext;
      this.levelUp();
    }

    this.scene.registry.events.emit("xpGain", { xp: this.progress.xp, xpToNext: this.progress.xpToNext, level: this.progress.level });
  }

  private addResonanceEnergy(amount: number) {
    this.progress.resonanceEnergy += amount;
    this.scene.registry.events.emit("resonanceGain", { amount });
  }

  private levelUp() {
    this.progress.level++;
    this.progress.xpToNext = Math.round(this.progress.xpToNext * 1.4);
    this.scene.registry.events.emit("levelUp", { level: this.progress.level });
  }

  getProgress(): PlayerProgress {
    return { ...this.progress };
  }
}
