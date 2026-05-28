import Phaser from "phaser";

export default class UIScene extends Phaser.Scene {
  private healthBar!: Phaser.GameObjects.Graphics;
  private energyBar!: Phaser.GameObjects.Graphics;
  private comboText!: Phaser.GameObjects.Text;
  private waveText!: Phaser.GameObjects.Text;
  private resonanceText!: Phaser.GameObjects.Text;
  private bossHealthBar?: Phaser.GameObjects.Graphics;
  private bossNameText?: Phaser.GameObjects.Text;

  private currentHealth = 100;
  private maxHealth = 100;
  private currentEnergy = 100;
  private maxEnergy = 100;
  private comboCount = 0;
  private resonance = 0;

  constructor() {
    super({ key: "UIScene" });
  }

  create() {
    const { width } = this.scale;

    // Health bar
    this.add.text(20, 20, "HP", {
      fontSize: "10px",
      fontFamily: "Orbitron, monospace",
      color: "#ff006e",
    });
    this.healthBar = this.add.graphics();
    this.drawBar(this.healthBar, 44, 20, 160, 12, this.currentHealth, this.maxHealth, 0xff006e);

    // Energy bar
    this.add.text(20, 38, "EN", {
      fontSize: "10px",
      fontFamily: "Orbitron, monospace",
      color: "#00f5ff",
    });
    this.energyBar = this.add.graphics();
    this.drawBar(this.energyBar, 44, 38, 160, 12, this.currentEnergy, this.maxEnergy, 0x00f5ff);

    // Combo display
    this.comboText = this.add.text(width / 2, 30, "", {
      fontSize: "28px",
      fontFamily: "Orbitron, monospace",
      color: "#ffbe0b",
      align: "center",
    }).setOrigin(0.5);

    // Wave display
    this.waveText = this.add.text(width - 20, 20, "WAVE 1", {
      fontSize: "11px",
      fontFamily: "Orbitron, monospace",
      color: "#ffffff44",
      align: "right",
    }).setOrigin(1, 0);

    // Resonance energy
    this.resonanceText = this.add.text(width - 20, 38, "◆ 0 RE", {
      fontSize: "11px",
      fontFamily: "JetBrains Mono, monospace",
      color: "#8338ec",
      align: "right",
    }).setOrigin(1, 0);

    // Ability icons (placeholder)
    this.drawAbilityBar();

    // Controls hint
    this.add.text(20, this.scale.height - 20, "WASD: Move  |  SPACE: Attack  |  SHIFT: Dash  |  Q: Ultimate  |  E: Interact", {
      fontSize: "9px",
      fontFamily: "JetBrains Mono, monospace",
      color: "#ffffff22",
    }).setOrigin(0, 1);

    // Listen to game events
    this.setupEventListeners();
  }

  private setupEventListeners() {
    this.registry.events.on("playerHealth", ({ hp, maxHp }: { hp: number; maxHp: number }) => {
      this.currentHealth = hp;
      this.maxHealth = maxHp;
      this.drawBar(this.healthBar, 44, 20, 160, 12, hp, maxHp, 0xff006e);
    });

    this.registry.events.on("playerEnergy", ({ energy, maxEnergy }: { energy: number; maxEnergy: number }) => {
      this.currentEnergy = energy;
      this.maxEnergy = maxEnergy;
      this.drawBar(this.energyBar, 44, 38, 160, 12, energy, maxEnergy, 0x00f5ff);
    });

    this.registry.events.on("combo", ({ count }: { count: number }) => {
      this.comboCount = count;
      if (count > 1) {
        this.comboText.setText(`${count}x COMBO!`);
        this.tweens.add({
          targets: this.comboText,
          scaleX: 1.3, scaleY: 1.3,
          duration: 100,
          yoyo: true,
        });
      } else {
        this.comboText.setText("");
      }
    });

    this.registry.events.on("waveStart", ({ wave }: { wave: number }) => {
      this.waveText.setText(`WAVE ${wave}`);
      this.showNotification(`WAVE ${wave}`, "#00f5ff");
    });

    this.registry.events.on("resonanceGain", ({ amount }: { amount: number }) => {
      this.resonance += amount;
      this.resonanceText.setText(`◆ ${this.resonance} RE`);
    });

    this.registry.events.on("bossSpawn", ({ name }: { name: string }) => {
      this.showBossHealthBar(name);
    });

    this.registry.events.on("spiritRestored", ({ count }: { count: number }) => {
      this.showNotification(`Spirit Restored! (${count})`, "#80ffdb");
    });
  }

  private drawBar(
    gfx: Phaser.GameObjects.Graphics,
    x: number,
    y: number,
    width: number,
    height: number,
    current: number,
    max: number,
    color: number
  ) {
    const pct = Math.max(0, current / max);
    gfx.clear();

    // Background
    gfx.fillStyle(0x1a1a2e, 0.8);
    gfx.fillRect(x, y, width, height);

    // Fill
    gfx.fillStyle(color, 0.8);
    gfx.fillRect(x + 1, y + 1, (width - 2) * pct, height - 2);

    // Border
    gfx.lineStyle(1, color, 0.3);
    gfx.strokeRect(x, y, width, height);
  }

  private drawAbilityBar() {
    const { width, height } = this.scale;
    const abilities = ["BASS", "ECHO", "TEMPO", "RESO"];
    const keys = ["1", "2", "3", "4"];
    const startX = width / 2 - 120;
    const y = height - 50;

    abilities.forEach((ability, i) => {
      const ax = startX + i * 65;
      const gfx = this.add.graphics();
      gfx.fillStyle(0x1a1a2e, 0.8);
      gfx.fillRect(ax, y, 56, 56);
      gfx.lineStyle(1, 0x00f5ff, 0.3);
      gfx.strokeRect(ax, y, 56, 56);

      this.add.text(ax + 28, y + 20, ability, {
        fontSize: "8px",
        fontFamily: "Orbitron, monospace",
        color: "#00f5ff88",
        align: "center",
      }).setOrigin(0.5);

      this.add.text(ax + 4, y + 40, keys[i], {
        fontSize: "9px",
        fontFamily: "JetBrains Mono, monospace",
        color: "#ffffff33",
      });
    });
  }

  private showBossHealthBar(name: string) {
    const { width, height } = this.scale;

    this.bossNameText = this.add.text(width / 2, height - 100, `⚡ ${name.toUpperCase()} ⚡`, {
      fontSize: "14px",
      fontFamily: "Orbitron, monospace",
      color: "#ff006e",
      align: "center",
    }).setOrigin(0.5);

    this.bossHealthBar = this.add.graphics();
    this.drawBar(this.bossHealthBar, width / 2 - 200, height - 80, 400, 16, 100, 100, 0xff006e);
  }

  private showNotification(message: string, color: string) {
    const { width, height } = this.scale;
    const text = this.add.text(width / 2, height / 3, message, {
      fontSize: "22px",
      fontFamily: "Orbitron, monospace",
      color,
      align: "center",
    }).setOrigin(0.5).setAlpha(0);

    this.tweens.add({
      targets: text,
      alpha: { from: 0, to: 1 },
      y: { from: height / 3 + 20, to: height / 3 },
      duration: 300,
      onComplete: () => {
        this.tweens.add({
          targets: text,
          alpha: 0,
          y: height / 3 - 30,
          delay: 1500,
          duration: 500,
          onComplete: () => text.destroy(),
        });
      },
    });
  }
}
