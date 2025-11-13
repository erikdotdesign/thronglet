import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";

export class ThrongletMovement {
  private thronglet: Thronglet;
  private map: Phaser.Tilemaps.Tilemap;

  constructor(thronglet: Thronglet, map: Phaser.Tilemaps.Tilemap) {
    this.thronglet = thronglet;
    this.map = map;

    thronglet.scene.time.addEvent({
      delay: 1000,
      loop: true,
      callback: this.randomMove,
      callbackScope: this,
    });
  }

  private randomMove() {
    const { thronglet, map } = this;
    const currentTile = map.getTileAtWorldXY(thronglet.x, thronglet.y, true, thronglet.scene.cameras.main, "floor");
    if (!currentTile) return;

    const neighbors = [
      { dx: -1, dy: 0, name: "up-left" },
      { dx: 0, dy: -1, name: "up-right" },
      { dx: 0, dy: +1, name: "down-left" },
      { dx: +1, dy: 0, name: "down-right" },
      { dx: 0, dy: 0, name: "idle" },
    ];

    const validMoves = neighbors.filter(n =>
      map.getTileAt(currentTile.x + n.dx, currentTile.y + n.dy, false, "floor")
    );

    const choice = Phaser.Utils.Array.GetRandom(validMoves);
    if (!choice) return;

    const targetTile = map.getTileAt(currentTile.x + choice.dx, currentTile.y + choice.dy, true, "floor");
    if (!targetTile) return;

    const worldX = targetTile.getCenterX();
    const worldY = targetTile.getCenterY();

    thronglet.scene.tweens.add({
      targets: thronglet,
      x: worldX,
      y: worldY,
      duration: 500,
      ease: "Sine.easeInOut",
      onStart: () => {
        const base = thronglet.texture.key; // read here, not earlier
        if (choice.name === "idle") thronglet.play(`${base}_idle`, true);
        else if (choice.name.includes("up")) thronglet.play(`${base}_walk_back`, true);
        else thronglet.play(`${base}_walk`, true);

        thronglet.setFlipX(choice.name.includes("left"));
      },
      onComplete: () => {
        const base = thronglet.texture.key; // also read here
        thronglet.play(`${base}_idle`, true);
      },
    });
  }
}