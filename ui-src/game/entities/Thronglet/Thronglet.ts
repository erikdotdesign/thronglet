import Phaser from "phaser";
import { ThrongletStats } from "./ThrongletStats";
import { ThrongletAppearance } from "./ThrongletAppearance";
import { ThrongletMovement } from "./ThrongletMovement";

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

  update(time: number, delta: number) {
    this.stats.update(delta);
  }
}