import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";

export class ThrongletStats {
  private thronglet: Thronglet;
  private decayTimer = 0;

  constructor(thronglet: Thronglet) {
    this.thronglet = thronglet;
    thronglet.setDataEnabled();
    thronglet.data.set({ amused: 100, fed: 100, clean: 100 });

    thronglet.data.events.on("changedata", (_: any, key: any, value: any) => {
      thronglet.scene.events.emit("thronglet:update", { id: thronglet.name, key, value });
      thronglet["appearance"].updateAppearance();
    });
  }

  update(delta: number) {
    this.decayTimer += delta;
    if (this.decayTimer >= 1000) {
      this.decayTimer = 0;
      this.decay('amused', 1);
      this.decay('fed', 1);
      this.decay("clean", 1);
    }
  }

  private decay(key: string, rate: number) {
    const newValue = Phaser.Math.Clamp(this.thronglet.data.get(key) - rate, 0, 100);
    this.thronglet.data.set(key, newValue);
  }
}