import Phaser from "phaser";
import { createIsoMap } from "../assets/maps/IsoMap";
import { Thronglet } from "../entities/Thronglet/Thronglet";
import { ToolbarUI } from "../ui/toolbar/ToolbarUI";
import { StatsUI } from "../ui/stats/StatsUI";
import { Apple } from "../entities/items/Apple";
import { Ball } from "../entities/items/Ball";
import { registerItemAnimations } from "../entities/items/ItemAnimations";
import { registerThrongletAnimations } from "../entities/Thronglet/ThrongletAnimations";
import { WorldItem } from "../entities/items/WorldItem";
import { EventBus } from "../EventBus";

export class Game extends Phaser.Scene {
  public map!: Phaser.Tilemaps.Tilemap;
  public thronglet!: Thronglet;
  private toolbar!: ToolbarUI;
  private stats!: StatsUI;

  public worldItems: WorldItem[] = [];

  constructor() {
    super("Game");
    EventBus.on('hydrate-state', (data) => {
      console.log(data);
    });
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
    }

    if (item) {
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
    this.stats = new StatsUI(this);
    EventBus.emit('current-scene-ready', this);
  }

  update(time: number, delta: number) {
    this.thronglet.update(delta);
    this.stats.update();
  }
}