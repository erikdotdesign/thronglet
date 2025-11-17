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
    const appearance = thronglet.appearance;

    // handle death / hungry / bored early
    const fed = thronglet.data.get('fed');
    const amused = thronglet.data.get('amused');
    if (fed <= 30 || amused < 30) {
      appearance.playAnimationBasedOnState(); // no choice needed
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
      onStart: () => appearance.playAnimationBasedOnState(choice),
      onComplete: () => appearance.playAnimationBasedOnState({ name: 'idle' }),
    });
  }
}