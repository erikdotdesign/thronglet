import Phaser from "phaser";
import { ThrongletStats } from "./ThrongletStats";
import { ThrongletAppearance } from "./ThrongletAppearance";
import { ThrongletMovement } from "./ThrongletMovement";
import { WorldItem } from "../items/WorldItem";

export class Thronglet extends Phaser.Physics.Arcade.Sprite {
  private map!: Phaser.Tilemaps.Tilemap;
  private stats!: ThrongletStats;
  private appearance!: ThrongletAppearance;
  private movement!: ThrongletMovement;

  constructor(scene: Phaser.Scene, map: Phaser.Tilemaps.Tilemap, position?: { x: number; y: number }) {
    const { x, y } = position ?? {
      x: map.getTileAt(Math.floor(map.width / 2), Math.floor(map.height / 2), true, "floor")!.getCenterX(),
      y: map.getTileAt(Math.floor(map.width / 2), Math.floor(map.height / 2), true, "floor")!.getCenterY(),
    };
    super(scene, x, y, "thronglet", "thronglet-clean/walk/walk-0002.png");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.map = map;
    this.setOrigin(0.5, 1).setDisplaySize(44, 44).setCollideWorldBounds(true);

    // Submodules
    this.stats = new ThrongletStats(this);
    this.appearance = new ThrongletAppearance(this);
    this.movement = new ThrongletMovement(this, map);
  }

  public onItemSpawned(item: WorldItem) {
    const itemTile = this.map.getTileAtWorldXY(item.x, item.y);

    this.movement.pauseRandomMove();

    // Play jump as a temporary animation
    this.appearance.playTemporaryAnimation("thronglet_happy-jump-clean", () => {
      // Once jump finishes, move to the item
      this.movement.moveTo(itemTile.x, itemTile.y, () => {
        item.interact(this);
        this.movement.resumeRandomMove();
      });
    });
  }

  public eatApple(apple: Phaser.GameObjects.Sprite) {
    apple.destroy();

    const fed = this.data.get("fed") || 0;
    this.data.set("fed", Math.min(100, fed + 20));
  }

  public playWithBall(ball: Phaser.GameObjects.Sprite) {
    ball.destroy();

    const amused = this.data.get("amused") || 0;
    this.data.set("amused", Math.min(100, amused + 20));
  }

  update(time: number, delta: number) {
    this.stats.update(delta);
  }
}