import Phaser from "phaser";

export class RhythmSystem {
  private scene: Phaser.Scene;
  private bpm = 128; // Default BPM
  private beatInterval: number;
  private lastBeat = 0;
  private beatActive = false;
  private beatWindow = 150; // ms to hit a beat (forgiving)
  private pulseVisual?: Phaser.GameObjects.Arc;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.beatInterval = (60 / this.bpm) * 1000;
  }

  start() {
    // Create beat pulse visual indicator
    const { width, height } = this.scene.scale;
    this.pulseVisual = this.scene.add.circle(width - 40, height - 40, 12, 0x00f5ff, 0.6);
    this.pulseVisual.setDepth(100);
  }

  update(time: number, _delta: number) {
    if (!this.pulseVisual) return;

    const timeSinceBeat = (time - this.lastBeat) % this.beatInterval;
    const beatProgress = timeSinceBeat / this.beatInterval;

    // Pulse visual
    const scale = 1 + Math.sin(beatProgress * Math.PI * 2) * 0.3;
    this.pulseVisual.setScale(scale);

    // Mark beat active window
    if (timeSinceBeat < this.beatWindow || timeSinceBeat > this.beatInterval - this.beatWindow) {
      this.beatActive = true;
      this.pulseVisual.setAlpha(1);
    } else {
      this.beatActive = false;
      this.pulseVisual.setAlpha(0.4);
    }

    // Update last beat
    if (timeSinceBeat < _delta) {
      this.lastBeat = time;
      this.onBeat();
    }
  }

  private onBeat() {
    // Emit beat event for other systems to react to
    this.scene.registry.events.emit("rhythmBeat", { active: true });
  }

  isOnBeat(): boolean {
    return this.beatActive;
  }

  getBeatMultiplier(): number {
    return this.beatActive ? 1.5 : 1.0;
  }

  setBPM(bpm: number) {
    this.bpm = bpm;
    this.beatInterval = (60 / bpm) * 1000;
  }
}
