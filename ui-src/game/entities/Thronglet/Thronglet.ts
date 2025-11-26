import Phaser from "phaser";
import { ThrongletStats } from "./ThrongletStats";
import { ThrongletAppearance } from "./ThrongletAppearance";
import { ThrongletMovement } from "./ThrongletMovement";
import { ThrongletBehavior } from "./ThrongletBehavior";
import { Game } from "../../scenes/Game";
import { WorldItem } from "../items/WorldItem";

export type ThrongletAction =
  | "idle"
  | "walking"
  | "hungry"
  | "bored"
  | "happy-jump"
  | "eating"
  | "cleaning"
  | "singing"
  | "dead";

export type ThrongletDirection =
  | "up-left"
  | "up-right"
  | "down-left"
  | "down-right"
  | "none";

export class Thronglet extends Phaser.GameObjects.Sprite {
  // private map!: Phaser.Tilemaps.Tilemap;
  public stats: ThrongletStats;
  public appearance: ThrongletAppearance;
  public movement!: ThrongletMovement;
  public behavior!: ThrongletBehavior;

  public currentAction: ThrongletAction = "idle";
  public direction: ThrongletDirection = "none";

  constructor(scene: Phaser.Scene, position?: { x: number; y: number }) {
    const map = (scene as Game).map;
    const { x, y } = position ?? {
      x: map.getTileAt(Math.floor(map.width / 2), Math.floor(map.height / 2), true, "floor")!.getCenterX(),
      y: map.getTileAt(Math.floor(map.width / 2), Math.floor(map.height / 2), true, "floor")!.getCenterY(),
    };
    super(scene, x, y, "thronglet", "thronglet-clean/walk/walk-0002.png");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setOrigin(0.5, 1).setDisplaySize(44, 44);

    // Submodules
    this.stats = new ThrongletStats(this);
    this.appearance = new ThrongletAppearance(this);
    this.movement = new ThrongletMovement(this);
    this.behavior = new ThrongletBehavior(this);
  }

  /**
   * Set the current action and optionally direction.
   * Higher-priority actions (like dead) cannot be overridden.
   */
  public setAction(action: ThrongletAction, direction: ThrongletDirection = "none") {
    if (this.currentAction === "dead" && action !== "dead") return; // dead always wins
    this.currentAction = action;
    this.direction = direction;
  }

  public eatApple(apple: WorldItem) {
    this.setAction("eating");
    // this.movement.pauseRandomMoveTimer();
    apple.playEatingAnimation(() => {
      // Cleanup apple
      (this.scene as Game).removeWorldItem(apple);
      apple.destroy();
      // Update stats
      const fed = this.data.get("fed") || 0;
      this.data.set("fed", Math.min(100, fed + 20));
      // Clear target
      // this.behavior.currentTarget = null;
      // Optionally reset to idle
      this.setAction("idle");
      this.movement.resumeRandomMoveTimer();
    });
    // this.movement.pauseRandomMoveTimer();

    // Play the thronglet's eating animation
    // this.anims.play("thronglet_eat");

    // Play the apple's "being eaten" animation
    // apple.playEatingAnimation();

    // Wait for either animation to finish, then finalize
    // const onComplete = () => {
    //   // Cleanup apple
    //   (this.scene as Game).removeWorldItem(apple);
    //   apple.destroy();

    //   // Update stats
    //   const fed = this.data.get("fed") || 0;
    //   this.data.set("fed", Math.min(100, fed + 20));

    //   // Optionally reset to idle
    //   this.setAction("idle");

    //   // Remove listeners
    //   this.off("animationcomplete", onComplete);
    // };

    // Listen for the thronglet's eating animation to complete
    // this.on("animationcomplete-thronglet_eat", onComplete);
  }

  public playWithBall(ball: WorldItem) {
    (this.scene as Game).removeWorldItem(ball);
    ball.destroy();

    const amused = this.data.get("amused") || 0;
    this.data.set("amused", Math.min(100, amused + 20));
  }

  /**
   * Update should be called every frame from the scene.
   */
  public update(delta: number) {
    this.stats.update(delta);
    this.appearance.update();
  }
}

// import Phaser from "phaser";
// import { ThrongletStats } from "./ThrongletStats";
// import { ThrongletAppearance } from "./ThrongletAppearance";
// import { ThrongletMovement } from "./ThrongletMovement";
// import { WorldItem } from "../items/WorldItem";

// export class Thronglet extends Phaser.Physics.Arcade.Sprite {
//   private map!: Phaser.Tilemaps.Tilemap;
//   private stats!: ThrongletStats;
//   private appearance!: ThrongletAppearance;
//   private movement!: ThrongletMovement;

//   constructor(scene: Phaser.Scene, map: Phaser.Tilemaps.Tilemap, position?: { x: number; y: number }) {
//     const { x, y } = position ?? {
//       x: map.getTileAt(Math.floor(map.width / 2), Math.floor(map.height / 2), true, "floor")!.getCenterX(),
//       y: map.getTileAt(Math.floor(map.width / 2), Math.floor(map.height / 2), true, "floor")!.getCenterY(),
//     };
//     super(scene, x, y, "thronglet", "thronglet-clean/walk/walk-0002.png");

//     scene.add.existing(this);
//     scene.physics.add.existing(this);

//     this.map = map;
//     this.setOrigin(0.5, 1).setDisplaySize(44, 44).setCollideWorldBounds(true);

//     // Submodules
//     this.stats = new ThrongletStats(this);
//     this.appearance = new ThrongletAppearance(this, this.stats);
//     this.movement = new ThrongletMovement(this, map);
//   }

//   public onItemSpawned(item: WorldItem) {
//     const itemTile = this.map.getTileAtWorldXY(item.x, item.y);

//     this.movement.pauseRandomMove();

//     // Play jump as a temporary animation
//     this.appearance.playTemporaryAnimation("thronglet_happyJump-clean", () => {
//       // Once jump finishes, move to the item
//       this.movement.moveTo(itemTile.x, itemTile.y, () => {
//         item.interact(this);
//         this.movement.resumeRandomMove();
//       });
//     });
//   }

//   public eatApple(apple: Phaser.GameObjects.Sprite) {
//     apple.destroy();

//     const fed = this.data.get("fed") || 0;
//     this.data.set("fed", Math.min(100, fed + 20));
//   }

//   public playWithBall(ball: Phaser.GameObjects.Sprite) {
//     ball.destroy();

//     const amused = this.data.get("amused") || 0;
//     this.data.set("amused", Math.min(100, amused + 20));
//   }

//   update(time: number, delta: number) {
//     this.stats.update(delta);
//   }
// }