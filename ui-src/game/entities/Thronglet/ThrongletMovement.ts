import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";

export class ThrongletMovement {
  private thronglet: Thronglet;
  private map: Phaser.Tilemaps.Tilemap;
  private randomMoveEvent: Phaser.Time.TimerEvent;

  constructor(thronglet: Thronglet, map: Phaser.Tilemaps.Tilemap) {
    this.thronglet = thronglet;
    this.map = map;

    this.randomMoveEvent = thronglet.scene.time.addEvent({
      delay: 1000,
      loop: true,
      callback: this.randomMove,
      callbackScope: this,
    });
  }

  getIsoPath(current: Phaser.Tilemaps.Tile, target: Phaser.Tilemaps.Tile) {
    const path: { x: number; y: number; direction: string }[] = [];
    let x = current.x;
    let y = current.y;

    let safety = 0;
    while ((x !== target.x || y !== target.y) && safety < 1000) {
      safety++;

      let dx = 0;
      let dy = 0;
      let direction = "idle";

      const xDiff = target.x - x;
      const yDiff = target.y - y;

      // diagonal step if both axes differ
      if (xDiff > 0 && yDiff > 0)      { dx = 1; dy = 0; direction = "down-right"; }
      else if (xDiff > 0 && yDiff < 0) { dx = 0; dy = -1; direction = "up-right"; }
      else if (xDiff < 0 && yDiff > 0) { dx = 0; dy = 1; direction = "down-left"; }
      else if (xDiff < 0 && yDiff < 0) { dx = -1; dy = 0; direction = "up-left"; }

      // only one axis differs, move along that axis using the closest diagonal
      else if (xDiff > 0)              { dx = 1; dy = 0; direction = "down-right"; }
      else if (xDiff < 0)              { dx = -1; dy = 0; direction = "up-left"; }
      else if (yDiff > 0)              { dx = 0; dy = 1; direction = "down-left"; }
      else if (yDiff < 0)              { dx = 0; dy = -1; direction = "up-right"; }

      // safety break
      if (dx === 0 && dy === 0) break;

      x += dx;
      y += dy;
      path.push({ x, y, direction });
    }

    return path;
  }

  public moveTo(targetTileX: number, targetTileY: number, onComplete?: () => void) {
    const { thronglet, map } = this;
    const appearance = thronglet.appearance;

    const startTile = map.getTileAtWorldXY(thronglet.x, thronglet.y, true, thronglet.scene.cameras.main, "floor");
    const targetTile = map.getTileAt(targetTileX, targetTileY, true, "floor");
    if (!startTile || !targetTile) return;

    const path = this.getIsoPath(startTile, targetTile);

    const step = (index: number) => {
      if (index >= path.length) {
        appearance.playAnimationBasedOnState({ name: "idle" });
        if (onComplete) onComplete();
        return;
      }

      const next = path[index];
      const worldX = map.getTileAt(next.x, next.y)!.getCenterX();
      const worldY = map.getTileAt(next.x, next.y)!.getCenterY();

      appearance.playAnimationBasedOnState({ name: next.direction });

      thronglet.scene.tweens.add({
        targets: thronglet,
        x: worldX,
        y: worldY,
        duration: 300,
        ease: "Sine.easeInOut",
        onComplete: () => step(index + 1),
      });
    };

    step(0);
  }

  public pauseRandomMove() {
    this.randomMoveEvent.paused = true;
  }

  public resumeRandomMove() {
    this.randomMoveEvent.paused = false;
  }

  private randomMove() {
    const { thronglet, map } = this;
    const appearance = thronglet.appearance;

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

    this.moveTo(currentTile.x + choice.dx, currentTile.y + choice.dy);
  }
}