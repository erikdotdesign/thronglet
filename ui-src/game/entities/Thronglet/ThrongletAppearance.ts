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

  setupAnimations() {
    const scene = this.thronglet.scene;
    const variants = ['clean', 'dirty'];
    for (let i = 0; i <= variants.length; i++) {
      const variant = variants[i];
      // IDLE
      const idleFrames = scene.anims.generateFrameNames('thronglet', {
        start: 2, end: 2, zeroPad: 4,
        prefix: `thronglet-${variant}/walk/walk-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_idle-${variant}`,
        frames: idleFrames,
        frameRate: 8,
        repeat: -1,
      });
      // WALKING ANIMATIONS
      const walkFrames = scene.anims.generateFrameNames('thronglet', {
        start: 2, end: 4, zeroPad: 4,
        prefix: `thronglet-${variant}/walk/walk-`, suffix: '.png'
      });
      const walkBackFrames = scene.anims.generateFrameNames('thronglet', {
        start: 5, end: 6, zeroPad: 4,
        prefix: `thronglet-${variant}/walk/walk-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_walk-${variant}`,
        frames: walkFrames,
        frameRate: 8,
        repeat: -1,
      });
      scene.anims.create({
        key: `thronglet_walk_back-${variant}`,
        frames: walkBackFrames,
        frameRate: 8,
        repeat: -1,
      });
      // HUNGRY ANIMATIONS
      const hungryFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 3, zeroPad: 4,
        prefix: `thronglet-${variant}/hungry/hungry-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_hungry-${variant}`,
        frames: hungryFrames,
        frameRate: 3,
        repeat: -1,
      });
      // BORED FRAMES
      const boredFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/bored/bored-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_bored-${variant}`,
        frames: boredFrames,
        frameRate: 4,
        repeat: -1,
      });
    }
  }
}