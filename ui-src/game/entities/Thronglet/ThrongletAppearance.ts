import type { Thronglet } from "./Thronglet";

export class ThrongletAppearance {
  private thronglet: Thronglet;

  constructor(thronglet: Thronglet) {
    this.thronglet = thronglet;
    this.setupAnimations();
  }

  private getCurrentStateTexture(): string {
    const amused = this.thronglet.data.get("amused");
    const fed = this.thronglet.data.get("fed");
    const clean = this.thronglet.data.get("clean");

    let mood = "normal";
    if (fed < 30) mood = "hungry";
    else if (amused < 30) mood = "bored";

    const hygiene = clean < 50 ? "dirty" : "clean";
    return `thronglet_${mood}-${hygiene}`;
  }

  updateAppearance() {
    const sprite = this.thronglet;
    const newTexture = this.getCurrentStateTexture();

    if (sprite.texture.key !== newTexture) {
      sprite.setTexture(newTexture);
      this.setupAnimations(newTexture);
      sprite.play(`${newTexture}_idle`, true);
    }
  }

  setupAnimations(textureKey = this.thronglet.texture.key) {
    const scene = this.thronglet.scene;
    const walkKey = `${textureKey}_walk`;
    const walkBackKey = `${textureKey}_walk_back`;
    const idleKey = `${textureKey}_idle`;

    if (scene.anims.exists(walkKey)) return;

    scene.anims.create({
      key: walkKey,
      frames: scene.anims.generateFrameNumbers(textureKey, { start: 1, end: 3 }),
      frameRate: 8,
      repeat: -1,
    });

    scene.anims.create({
      key: walkBackKey,
      frames: scene.anims.generateFrameNumbers(textureKey, { start: 4, end: 5 }),
      frameRate: 8,
      repeat: -1,
    });

    scene.anims.create({
      key: idleKey,
      frames: [{ key: textureKey, frame: 1 }],
    });
  }
}