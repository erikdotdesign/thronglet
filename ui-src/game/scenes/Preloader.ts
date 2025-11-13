import { Scene } from 'phaser';

// Thronglet sprites
import THRONGLET_NORMAL_CLEAN_SPRITE from "../assets/images/thronglet/normal-clean.png";
import THRONGLET_NORMAL_DIRTY_SPRITE from "../assets/images/thronglet/normal-dirty.png";
import THRONGLET_HUNGRY_CLEAN_SPRITE from "../assets/images/thronglet/hungry-clean.png";
import THRONGLET_HUNGRY_DIRTY_SPRITE from "../assets/images/thronglet/hungry-dirty.png";
import THRONGLET_BORED_CLEAN_SPRITE from "../assets/images/thronglet/bored-clean.png";
import THRONGLET_BORED_DIRTY_SPRITE from "../assets/images/thronglet/bored-dirty.png";
import THRONGLET_HAPPY_CLEAN_SPRITE from "../assets/images/thronglet/happy-clean.png";
import THRONGLET_HAPPY_DIRTY_SPRITE from "../assets/images/thronglet/happy-dirty.png";
import THRONGLET_CLEANING_CLEAN_SPRITE from "../assets/images/thronglet/cleaning-clean.png";
import THRONGLET_CLEANING_DIRTY_SPRITE from "../assets/images/thronglet/cleaning-dirty.png";
import THRONGLET_EATING_CLEAN_SPRITE from "../assets/images/thronglet/eating-clean.png";
import THRONGLET_EATING_DIRTY_SPRITE from "../assets/images/thronglet/eating-dirty.png";
// Item sprites
import APPLE_SPRITE from "../assets/images/items/apple.png";
import BALL_SPRITE from "../assets/images/items/ball.png";
import SPONGE_SPRITE from "../assets/images/items/sponge.png";
// UI sprites
import TOOLBAR_SPRITE from "../assets/images/ui/toolbar.png";
import TOOLBAR_BUTTONS_SPRITE from "../assets/images/ui/toolbar-buttons.png";
// Map
import TILES from "../assets/images/tiles.png";
import TILE_JSON from "../assets/maps/tilemap.json";

export class Preloader extends Scene {
  constructor () {
    super('Preloader');
  }

  init () {
    //  A simple progress bar. This is the outline of the bar.
    this.add.rectangle(704/2, 704/2, 468, 32).setStrokeStyle(1, 0xffffff);

    //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
    const bar = this.add.rectangle((704/2)-230, 704/2, 4, 28, 0xffffff);

    //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
    this.load.on('progress', (progress: number) => {
      //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
      bar.width = 4 + (460 * progress);
    });
  }

  preload () {
    // --- Load all your real assets here ---
    this.load.image("tiles", TILES);
    this.load.tilemapTiledJSON("map", TILE_JSON);
    // Thronglet sprites
    this.load.spritesheet("thronglet_normal-clean", THRONGLET_NORMAL_CLEAN_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_normal-dirty", THRONGLET_NORMAL_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_hungry-clean", THRONGLET_HUNGRY_CLEAN_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_hungry-dirty", THRONGLET_HUNGRY_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_bored-clean", THRONGLET_BORED_CLEAN_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_bored-dirty", THRONGLET_BORED_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_happy-clean", THRONGLET_HAPPY_CLEAN_SPRITE, { frameWidth: 440, frameHeight: 480 });
    this.load.spritesheet("thronglet_happy-dirty", THRONGLET_HAPPY_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 480 });
    this.load.spritesheet("thronglet_cleaning-clean", THRONGLET_CLEANING_CLEAN_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_cleaning-dirty", THRONGLET_CLEANING_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_eating-clean", THRONGLET_EATING_CLEAN_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_eating-dirty", THRONGLET_EATING_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    // Item sprites
    this.load.spritesheet("apple", APPLE_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("ball", BALL_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("sponge", SPONGE_SPRITE, { frameWidth: 440, frameHeight: 440 });
    // UI sprites
    this.load.spritesheet("toolbar", TOOLBAR_SPRITE, { frameWidth: 1664, frameHeight: 448 });
    this.load.spritesheet("toolbar-buttons", TOOLBAR_BUTTONS_SPRITE, { frameWidth: 272, frameHeight: 272 });
  }

  create () {
    //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
    //  For example, you can define global animations here, so we can use them in other scenes.

    //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
    this.scene.start('Game');
  }
}