import Phaser from "phaser";

export class Thronglet extends Phaser.Physics.Arcade.Sprite {
  private map!: Phaser.Tilemaps.Tilemap;
  private moveTimer?: Phaser.Time.TimerEvent;

  constructor(scene: Phaser.Scene, map: Phaser.Tilemaps.Tilemap, position?: { x: number; y: number }) {
    if (position) {
      const { x, y } = position;
      super(scene, x, y, "thronglet");
    } else {
      // Place on center tile by default
      const centerTileX = Math.floor(map.width / 2);
      const centerTileY = Math.floor(map.height / 2);
      const centerTile = map.getTileAt(centerTileX, centerTileY, true, "floor") as Phaser.Tilemaps.Tile;
      super(scene, centerTile.getCenterX(), centerTile.getCenterY(), "thronglet");
    }

    this.map = map;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setOrigin(0.5, 1);
    this.setDisplaySize(44, 44);
    this.setCollideWorldBounds(true);

    // Random wandering
    this.moveTimer = scene.time.addEvent({
      delay: 1000,
      loop: true,
      callback: this.randomMove,
      callbackScope: this,
    });
  }

  setupAnimations() {
    this.scene.anims.create({
      key: "walk",
      frames: this.scene.anims.generateFrameNumbers("thronglet", { start: 1, end: 3 }),
      frameRate: 8,
      repeat: -1,
    });
    this.scene.anims.create({
      key: "walk_back",
      frames: this.scene.anims.generateFrameNumbers("thronglet", { start: 4, end: 5 }),
      frameRate: 8,
      repeat: -1,
    });
    this.scene.anims.create({
      key: "idle",
      frames: [{ key: "thronglet", frame: 1 }],
    });
  }

  randomMove() {
    if (!this.map) return;

    const currentTile = this.map.getTileAtWorldXY(this.x, this.y, true, this.scene.cameras.main, "floor");
    if (!currentTile) return;

    const tileX = currentTile.x;
    const tileY = currentTile.y;

    const neighbors = [
      { dx: -1, dy: 0, name: "up-left" },
      { dx: 0, dy: -1, name: "up-right" },
      { dx: 0, dy: +1, name: "down-left" },
      { dx: +1, dy: 0, name: "down-right" },
      { dx: 0, dy: 0, name: "idle" },
    ];

    const validMoves = neighbors.filter(n => {
      const nx = tileX + n.dx;
      const ny = tileY + n.dy;
      const tile = this.map.getTileAt(nx, ny, false, "floor");
      return tile != null;
    });

    if (!validMoves.length) return;

    const choice = Phaser.Utils.Array.GetRandom(validMoves);
    const targetTile = this.map.getTileAt(tileX + choice.dx, tileY + choice.dy, true, "floor");
    if (!targetTile) return;

    const worldX = targetTile.getCenterX();
    const worldY = targetTile.getCenterY();

    this.scene.tweens.add({
      targets: this,
      x: worldX,
      y: worldY,
      duration: 500,
      ease: "Sine.easeInOut",
      onStart: () => {
        if (choice.name === "idle") this.play("idle", true);
        else if (choice.name.includes("up")) this.play("walk_back", true);
        else this.play("walk", true);

        if (choice.name.includes("left")) this.setFlipX(true);
        else if (choice.name.includes("right")) this.setFlipX(false);
      },
      onComplete: () => this.play("idle", true),
    });
  }
}