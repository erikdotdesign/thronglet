import Phaser from "phaser";
import { createIsoMap } from "../assets/maps/IsoMap";
import { Thronglet } from "../entities/Thronglet/Thronglet";
import { ToolbarUI } from "../ui/toolbar/ToolbarUI";
import { Apple } from "../entities/items/Apple";
import { Ball } from "../entities/items/Ball";
import { Sponge } from "../entities/items/Sponge";
import { registerItemAnimations } from "../entities/items/ItemAnimations";
import { registerThrongletAnimations } from "../entities/Thronglet/ThrongletAnimations";
import { WorldItem } from "../entities/items/WorldItem";

export class Game extends Phaser.Scene {
  private map!: Phaser.Tilemaps.Tilemap;
  private thronglet!: Thronglet;
  private toolbar!: ToolbarUI;

  constructor() {
    super("Game");
  }

  public spawnWorldItem(type: string, x: number, y: number) {
    let item: WorldItem | null = null;
    switch (type) {
      case "apple":
        item = new Apple(this, x, y);
        break;
      case "ball":
        item = new Ball(this, x, y);
        break;
      // case "sponge": return new Sponge(this, x, y);
    }

    if (item !== null) {
      // Notify thronglet
      this.thronglet.onItemSpawned(item);

      return item;
    }
  }

  create() {
    registerThrongletAnimations(this);
    registerItemAnimations(this);

    const { map } = createIsoMap(this);

    this.thronglet = new Thronglet(this, map);
    this.toolbar = new ToolbarUI(this, map);
  }

  update(time: number, delta: number) {
    this.thronglet.update(time, delta);
  }
}