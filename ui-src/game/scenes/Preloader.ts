import { Scene } from 'phaser';

// Thronglet sprites
import THRONGLET_SPRITE from "../assets/images/thronglet/normal.png";
import THRONGLET_DIRTY_SPRITE from "../assets/images/thronglet/normal_dirty.png";
import THRONGLET_HUNGRY_SPRITE from "../assets/images/thronglet/hungry.png";
import THRONGLET_HUNGRY_DIRTY_SPRITE from "../assets/images/thronglet/hungry_dirty.png";
// import THRONGLET_BORED_SPRITE from "../assets/images/thronglet/bored.png";
// import THRONGLET_BORED_DIRTY_SPRITE from "../assets/images/thronglet/bored_dirty.png";
import THRONGLET_CLEANING_SPRITE from "../assets/images/thronglet/cleaning.png";
import THRONGLET_CLEANING_DIRTY_SPRITE from "../assets/images/thronglet/cleaning_dirty.png";
import THRONGLET_EATING_SPRITE from "../assets/images/thronglet/eating.png";
import THRONGLET_EATING_DIRTY_SPRITE from "../assets/images/thronglet/eating_dirty.png";
// Item sprites
import APPLE_SPRITE from "../assets/images/items/apple.png";
import BALL_SPRITE from "../assets/images/items/ball.png";
import SPONGE_SPRITE from "../assets/images/items/sponge.png";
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
    this.load.spritesheet("thronglet", THRONGLET_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_dirty", THRONGLET_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_hungry", THRONGLET_HUNGRY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_hungry-dirty", THRONGLET_HUNGRY_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_cleaning", THRONGLET_CLEANING_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_cleaning-dirty", THRONGLET_CLEANING_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_eating", THRONGLET_EATING_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("thronglet_eating-dirty", THRONGLET_EATING_DIRTY_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("apple", APPLE_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("ball", BALL_SPRITE, { frameWidth: 440, frameHeight: 440 });
    this.load.spritesheet("sponge", SPONGE_SPRITE, { frameWidth: 440, frameHeight: 440 });
  }

  create () {
    //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
    //  For example, you can define global animations here, so we can use them in other scenes.

    //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
    this.scene.start('Game');
  }
}