import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";
import { EventBus } from "../../EventBus";

export class ThrongletStats {
  private thronglet: Thronglet;
  private decayTimer = 0;

  constructor(thronglet: Thronglet) {
    const cache = thronglet.scene.registry.get("initialState");
    this.thronglet = thronglet;

    thronglet.setDataEnabled();

    if (cache) {
      const thrCache = cache.thronglet;

      // 1. Restore birth/death/lastCare
      thronglet.data.set({
        birth: thrCache.birth,
        death: thrCache.death,
        lastCaredFor: thrCache.lastCaredFor
      });

      // 2. Calculate days neglected
      const daysNeglected = this.getDaysSinceLastCare();

      // 3. HARD 3-DAY DEATH CHECK (instant death)
      if (daysNeglected >= 3 && !thrCache.death) {
        const now = Date.now();

        thronglet.data.set({
          amused: 0,
          fed: 0,
          clean: 0,
          death: now
        });

        this.thronglet.setAction("dead");
        EventBus.emit("thronglet-died");

        this.saveCache(thrCache.birth, now, thrCache.lastCaredFor);
        return; // Stop constructor — no need to compute aged stats
      }

      // 4. If not dead, apply aged stats
      const agedStats = this.getAgedStats();

      thronglet.data.set({
        amused: thrCache.death ? 0 : agedStats,
        fed:    thrCache.death ? 0 : agedStats,
        clean:  thrCache.death ? 0 : agedStats
      });

    } else {
      // First-time creation
      const birth = Date.now();
      const death = null;
      const lastCaredFor = birth;

      thronglet.data.set({
        birth,
        death,
        lastCaredFor,
        amused: 100,
        fed: 100,
        clean: 100
      });

      this.saveCache(birth, death, lastCaredFor);
    }
  }

  update(delta: number) {
    this.decayTimer += delta;
    if (this.decayTimer >= 1000) {
      this.decayTimer = 0;
      this.decay("fed", 1);
      this.decay("amused", 0.75);
      this.decay("clean", 0.5);
    }

    // Dont set next action until current action is finished
    if (["seeking", "playing", "eating", "cleaning"].includes(this.thronglet.currentAction)) return;

    const fed = this.thronglet.data.get("fed");
    const amused = this.thronglet.data.get("amused");

    if (fed <= 0) {
      this.thronglet.setAction("dead");
      EventBus.emit("thronglet-died");

      if (!this.thronglet.data.get("death")) {
        const death = Date.now();
        this.thronglet.data.set("death", death);
        this.saveCache(
          this.thronglet.data.get("birth"), 
          death, 
          this.thronglet.data.get("lastCaredFor")
        );
      }
    } else if (fed < 30) {
      this.thronglet.setAction("hungry");
    };

    if (amused < 30 && this.thronglet.currentAction !== "hungry") {
      this.thronglet.setAction("bored");
    }
  }

  private saveCache(birth: number, death: number | null, lastCaredFor?: number) {
    parent.postMessage(
      {
        pluginMessage: {
          type: "save-storage",
          key: "cache",
          value: JSON.stringify({
            thronglet: { birth, death, lastCaredFor }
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

  private getAgedStats(daysSinceCare = this.getDaysSinceLastCare()) {
    switch(daysSinceCare) {
      case 0:
        return 75;
      case 1:
        return 50;
      case 2:
        return 25;
      case 3:
        return 0;
    }
  }

  public getHygiene(): "clean" | "dirty" {
    return this.thronglet.data.get("clean") < 50 ? "dirty" : "clean";
  }

  public getMood() {
    const fed = this.thronglet.data.get("fed");
    const amused = this.thronglet.data.get("amused");

    if (fed <= 0) {
      return "dead";
    } else if (fed < 30) {
      return "hungry";
    } else if (amused < 30) {
      return "bored";
    } else {
      return "normal";
    }
  }

  public getAgeDays(): number {
    const birth = this.thronglet.data.get("birth");
    const death = this.thronglet.data.get("death");

    const end = death ?? Date.now();
    const ms = end - birth;

    return Math.floor(ms / (1000 * 60 * 60 * 24));
  }

  public getDaysSinceLastCare(): number {
    const lastCaredFor = this.thronglet.data.get("lastCaredFor");
    return Math.floor((Date.now() - lastCaredFor) / (1000 * 60 * 60 * 24));
  }

  public markCaredFor() {
    const now = Date.now();
    this.thronglet.data.set("lastCaredFor", now);
    this.saveCache(
      this.thronglet.data.get("birth"),
      this.thronglet.data.get("death"),
      now
    );
  }
}