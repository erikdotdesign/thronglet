import Phaser from "phaser";
import { createIsoMap } from "../assets/maps/IsoMap";
import { Thronglet } from "../entities/Thronglet/Thronglet";

export class Game extends Phaser.Scene {
  private map!: Phaser.Tilemaps.Tilemap;
  private thronglet!: Thronglet;

  constructor() {
    super("Game");
  }

  create() {
    const { map } = createIsoMap(this);

    this.thronglet = new Thronglet(this, map);
  }

  update(time: number, delta: number) {
    this.thronglet.update(time, delta);
  }
}