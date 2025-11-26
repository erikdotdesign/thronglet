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
  public map!: Phaser.Tilemaps.Tilemap;
  private thronglet!: Thronglet;
  private toolbar!: ToolbarUI;

  public worldItems: WorldItem[] = [];

  constructor() {
    super("Game");
  }

  public removeWorldItem(item: WorldItem) {
    this.worldItems = this.worldItems.filter(i => i !== item);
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

    if (item) {
      // Notify thronglet
      // this.thronglet.onItemSpawned(item);
      this.worldItems.push(item);
      return item;
    }
  }

  create() {
    registerThrongletAnimations(this);
    registerItemAnimations(this);

    const { map } = createIsoMap(this);
    this.map = map;

    this.thronglet = new Thronglet(this);
    this.toolbar = new ToolbarUI(this);
  }

  update(time: number, delta: number) {
    this.thronglet.update(delta);
  }
}