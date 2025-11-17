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

    // Don't move if hungry
    const fed = thronglet.data.get('fed');
    const clean = thronglet.data.get('clean');
    const amused = thronglet.data.get('amused');
    const hygiene = clean < 50 ? "dirty" : "clean";
    if (fed < 30) {
      // Optionally, play a “hungry idle” animation
      thronglet.play(`thronglet_hungry-${hygiene}`, true);
      return;
    } else if (amused < 30) {
      // Optionally, play a “hungry idle” animation
      thronglet.play(`thronglet_bored-${hygiene}`, true);
      return;
    }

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
        const clean = thronglet.data.get('clean');
        const hygiene = clean < 50 ? "dirty" : "clean";
        if (choice.name === "idle") thronglet.play(`thronglet_idle-${hygiene}`, true);
        else if (choice.name.includes("up")) thronglet.play(`thronglet_walk_back-${hygiene}`, true);
        else thronglet.play(`thronglet_walk-${hygiene}`, true);

        thronglet.setFlipX(choice.name.includes("left"));
      },
      onComplete: () => {
        const clean = thronglet.data.get('clean');
        const hygiene = clean < 50 ? "dirty" : "clean";
        thronglet.play(`thronglet_idle-${hygiene}`, true);
      },
    });
  }
}