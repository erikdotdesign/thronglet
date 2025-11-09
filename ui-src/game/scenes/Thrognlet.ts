import Phaser from "phaser";

import WALK_SPRITE from "../images/walk.png";

export default class Thronglet extends Phaser.Scene {
  private thronglet!: Phaser.Physics.Arcade.Sprite;
  private moveTimer?: Phaser.Time.TimerEvent;
  private lastDir: string = "down";

  constructor() {
    super("Thronglet");
  }

  preload() {
    // Use a placeholder image — replace with your own sprite later
    this.load.spritesheet('thronglet', 
      WALK_SPRITE,
      { frameWidth: 440, frameHeight: 440 }
    );
  }

  create() {
    this.physics.world.setBounds(0, 0, 592, 592);

    this.anims.create({
      key: "walk",
      frames: this.anims.generateFrameNumbers("thronglet", { start: 1, end: 2 }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: "walk_back",
      frames: this.anims.generateFrameNumbers("thronglet", { start: 3, end: 4 }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: "idle",
      frames: [{ key: "thronglet", frame: 0 }],
    });

    this.thronglet = this.physics.add.sprite(296, 296, "thronglet");
    this.thronglet.setCollideWorldBounds(true);
    this.thronglet.setDisplaySize(64, 64);

    // Simple wandering movement
    this.moveTimer = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: this.randomMove,
      callbackScope: this,
    });
  }

  randomMove() {
    const speed = 100;
    const dirs = [
      { name: "up", vx: 0, vy: -speed },
      { name: "down", vx: 0, vy: speed },
      { name: "left", vx: -speed, vy: 0 },
      { name: "right", vx: speed, vy: 0 },
      { name: "idle", vx: 0, vy: 0 },
    ];

    const choice = Phaser.Utils.Array.GetRandom(dirs);
    const { name, vx, vy } = choice;

    this.thronglet.setVelocity(vx, vy);

    if (name === "idle") {
      this.thronglet.play(`idle`);
    } else {
      if (name === "up") this.thronglet.play(`walk_back`, true);
      else this.thronglet.play(`walk`, true);

      this.lastDir = name;

      // 👇 Flip if moving left
      if (name === "left") this.thronglet.setFlipX(true);
      else if (name === "right") this.thronglet.setFlipX(false);
    }

    // Stop after a short time
    this.time.delayedCall(500, () => {
      this.thronglet.setVelocity(0);
      this.thronglet.play(`idle`);
    });
  }

  update() {
    // Add future updates here (animations, mood decay, etc)
  }
}