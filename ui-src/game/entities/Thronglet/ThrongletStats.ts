import Phaser from "phaser";
import type { Thronglet } from "./Thronglet";

export class ThrongletStats {
  private thronglet: Thronglet;
  private decayTimer = 0;

  constructor(thronglet: Thronglet) {
    this.thronglet = thronglet;
    thronglet.setDataEnabled();
    thronglet.data.set({ amused: 100, fed: 100, clean: 100 });
  }

  update(delta: number) {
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
    const clean = this.thronglet.data.get("clean");

    if (fed <= 0) this.thronglet.setAction("dead");
    else if (fed < 30) this.thronglet.setAction("hungry");

    if (amused < 30 && this.thronglet.currentAction !== "hungry" && this.thronglet.currentAction !== "dead") {
      this.thronglet.setAction("bored");
    }

    if (clean < 50 && this.thronglet.currentAction === "idle") {
      // could trigger cleaning action if needed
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

// import Phaser from "phaser";
// import type { Thronglet } from "./Thronglet";

// export class ThrongletStats {
//   private thronglet: Thronglet;
//   private decayTimer = 0;

//   constructor(thronglet: Thronglet) {
//     this.thronglet = thronglet;
//     thronglet.setDataEnabled();
//     thronglet.data.set({ amused: 100, fed: 100, clean: 100 });

//     thronglet.data.events.on("changedata", (_: any, key: any, value: any) => {
//       thronglet.scene.events.emit("thronglet:update", { id: thronglet.name, key, value });
//     });
//   }

//   // Computed flags
//   get hungry() { return this.thronglet.data.get('fed') < 30; }
//   get sad() { return this.thronglet.data.get('amused') < 30; }
//   get dirty() { return this.thronglet.data.get('clean') < 50; }
//   get dead() { return this.thronglet.data.get('fed') === 0; }

//   // Derived for animation variants
//   getHygiene(): 'dirty' | 'clean' {
//     return this.dirty ? 'dirty' : 'clean';
//   }

//   // Determine the current animation key based on state
//   getStateAnimation(choice?: { name: string }): string {
//     const hygiene = this.getHygiene();

//     if (this.dead) return 'thronglet_death';
//     if (this.hungry) return `thronglet_hungry-${hygiene}`;
//     if (this.sad) return `thronglet_bored-${hygiene}`;

//     if (!choice || choice.name === 'idle') return `thronglet_idle-${hygiene}`;
//     if (choice.name.includes('up')) return `thronglet_walkBack-${hygiene}`;
//     return `thronglet_walk-${hygiene}`;
//   }

//   update(delta: number) {
//     this.decayTimer += delta;
//     if (this.decayTimer >= 1000) {
//       this.decayTimer = 0;
//       this.decay('amused', 1);
//       this.decay('fed', 10);
//       this.decay("clean", 1);
//     }
//   }

//   private decay(key: string, rate: number) {
//     const newValue = Phaser.Math.Clamp(this.thronglet.data.get(key) - rate, 0, 100);
//     this.thronglet.data.set(key, newValue);
//   }
// }