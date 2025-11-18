import { WorldItem } from "./WorldItem";
import type { Thronglet } from "../Thronglet/Thronglet";

export class Sponge extends WorldItem {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "item", "sponge/clean/sponge-clean-0001.png", "sponge");
    this.playSpawnAnimation();
  }

  playSpawnAnimation() {
    this.sceneRef.anims.play("sponge_spawn", this);
  }

  interact(thronglet: Thronglet) {
    // thronglet.cleanSelf(this);
  }
}