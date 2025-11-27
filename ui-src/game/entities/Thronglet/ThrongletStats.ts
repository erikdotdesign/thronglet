import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";

export class ThrongletStats {
  private thronglet: Thronglet;
  private decayTimer = 0;

  constructor(thronglet: Thronglet) {
    const cache = thronglet.scene.registry.get("initialState");
    this.thronglet = thronglet;

    thronglet.setDataEnabled();

    if (cache) {
      const thrCache = cache.thronglet;
      console.log(thrCache);
      thronglet.data.set({
        birth: thrCache.birth,
        death: thrCache.death,
        amused: thrCache.death ? 0 : 100,
        fed: thrCache.death ? 0 : 100,
        clean: thrCache.death ? 0 : 100
      });
    } else {
      const birth = Date.now();
      const death = null;

      thronglet.data.set({
        birth,
        death,
        amused: 100,
        fed: 100,
        clean: 100
      });

      // Only write once during creation
      this.saveCache(birth, death);
    }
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

    // Dont set next action until current action is finished
    if (["seeking", "playing", "eating", "cleaning"].includes(this.thronglet.currentAction)) return;

    if (fed <= 0) {
      this.thronglet.setAction("dead");

      if (!this.thronglet.data.get("death")) {
        const death = Date.now();
        this.thronglet.data.set("death", death);
        this.saveCache(this.thronglet.data.get("birth"), death);
      }
    } else if (fed < 30) {
      this.thronglet.setAction("hungry");
    };

    if (amused < 30 && this.thronglet.currentAction !== "hungry") {
      this.thronglet.setAction("bored");
    }
  }

  private saveCache(birth: number, death: number | null) {
    parent.postMessage(
      {
        pluginMessage: {
          type: "save-storage",
          key: "cache",
          value: JSON.stringify({
            thronglet: { birth, death }
          })
        }
      },
      "*"
    );
  }

  private decay(key: string, rate: number) {
    const newValue = Phaser.Math.Clamp(this.thronglet.data.get(key) - rate, 0, 100);
    this.thronglet.data.set(key, newValue);
  }

  public getHygiene(): "clean" | "dirty" {
    return this.thronglet.data.get("clean") < 50 ? "dirty" : "clean";
  }

  public getAgeDays(): number {
    const birth = this.thronglet.data.get("birth");
    const death = this.thronglet.data.get("death");

    const end = death ?? Date.now();
    const ms = end - birth;

    return Math.floor(ms / (1000 * 60 * 60 * 24));
  }
}