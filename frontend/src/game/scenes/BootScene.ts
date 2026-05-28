import Phaser from "phaser";

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: "BootScene" });
  }

  async create() {
    const getScenes = this.registry.get("getScenes");

    try {
      const scenes = await getScenes();
      scenes.forEach((SceneClass: new () => Phaser.Scene) => {
        this.scene.add(SceneClass.name || SceneClass.prototype.constructor.name, SceneClass, false);
      });

      this.scene.start("PreloadScene");
    } catch (err) {
      console.error("Failed to load game scenes:", err);
      // Fallback: start a minimal scene
      this.add.text(
        this.scale.width / 2,
        this.scale.height / 2,
        "Failed to load game engine.\nPlease refresh.",
        { color: "#ff006e", fontSize: "18px", align: "center" }
      ).setOrigin(0.5);
    }
  }
}
