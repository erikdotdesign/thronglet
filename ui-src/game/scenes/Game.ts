import Phaser from "phaser";
import { createIsoMap } from "../assets/maps/IsoMap";
import { Thronglet } from "../entities/Thronglet/Thronglet";
import { Egg } from "../entities/Thronglet/Egg";
import { ToolbarUI } from "../ui/toolbar/ToolbarUI";
import { StatsUI } from "../ui/stats/StatsUI";
import { ShareUI } from "../ui/share/ShareUI";
import { GameOverModalUI } from "../ui/game-over-modal/GameOverModalUI";
import { Apple } from "../entities/items/Apple";
import { Ball } from "../entities/items/Ball";
import { registerItemAnimations } from "../entities/items/ItemAnimations";
import { registerThrongletAnimations } from "../entities/Thronglet/ThrongletAnimations";
import { WorldItem } from "../entities/items/WorldItem";
import { EventBus } from "../EventBus";

export class Game extends Phaser.Scene {
  public map!: Phaser.Tilemaps.Tilemap;
  public thronglet!: Thronglet;
  public toolbar!: ToolbarUI;
  public gameOverModal!: GameOverModalUI;
  public share!: ShareUI;
  public stats!: StatsUI;

  public worldItems: WorldItem[] = [];

  constructor() {
    super("Game");
    EventBus.on("thronglet-died", () => {
      this.handleGameOver();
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

  public createUI() {
    const toolbar = new ToolbarUI(this);
    this.toolbar = toolbar;
    const stats = new StatsUI(this);
    this.stats = stats;
    const share = new ShareUI(this);
    this.share = share;
    const gameOverModal = new GameOverModalUI(this);
    this.gameOverModal = gameOverModal;
  }

  public destroyUI() {
    this.toolbar.destroy();
    this.stats.destroy();
    this.share.destroy();
    this.gameOverModal.destroy();
  }

  public spawnThronglet() {
    const thronglet = new Thronglet(this);
    this.thronglet = thronglet;
    thronglet.setAction("pathing");
    this.createUI();
  }

  private handleGameOver() {
    this.gameOverModal.show();
  }

  create() {
    registerThrongletAnimations(this);
    registerItemAnimations(this);
    createIsoMap(this);
    if (this.registry.get("initialState")) {
      this.spawnThronglet();
    } else {
      new Egg(this);
    }
    EventBus.emit('current-scene-ready', this);
  }
}