import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";

export class ThrongletStats {
  private thronglet: Thronglet;
  private decayTimer = 0;

  constructor(thronglet: Thronglet) {
    this.thronglet = thronglet;
    thronglet.setDataEnabled();
    thronglet.data.set({ 
      birth: Date.now(),
      death: null,
      amused: 100, 
      fed: 100, 
      clean: 100 
    });
  }

  update(delta: number) {
    if (this.thronglet.currentAction === "dead") return;

    this.decayTimer += delta;
    if (this.decayTimer >= 1000) {
      this.decayTimer = 0;
      this.decay("amused", 1);
      this.decay("fed", 1);
      this.decay("clean", 1);
    }

    // Update state flags based on thresholds
    const fed = this.thronglet.data.get("fed");
    const amused = this.thronglet.data.get("amused");

    if (["seeking", "playing", "eating", "cleaning"].includes(this.thronglet.currentAction)) return;

    if (fed <= 0) {
      this.thronglet.setAction("dead");
      this.thronglet.data.set("death", Date.now());
    } else if (fed < 30) {
      this.thronglet.setAction("hungry");
    };

    if (amused < 30 && this.thronglet.currentAction !== "hungry") {
      this.thronglet.setAction("bored");
    }
  }

  private decay(key: string, rate: number) {
    const newValue = Phaser.Math.Clamp(this.thronglet.data.get(key) - rate, 0, 100);
    this.thronglet.data.set(key, newValue);
  }

  public getHygiene(): "clean" | "dirty" {
    return this.thronglet.data.get("clean") < 50 ? "dirty" : "clean";
  }
}