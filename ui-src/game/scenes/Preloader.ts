import { Scene } from 'phaser';

// Thronglet sprites
import THRONGLET_SPRITES from "../assets/images/thronglet/thronglet-sprites.png";
import THRONGLET_SPRITES_JSON from "../assets/images/thronglet/thronglet-sprites.json";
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
    // multi-atlas does not work in figma sandbox
    // this.load.multiatlas(
    //   "thronglet",
    //   "/thronglet/thronglet-sprites.json",
    //   "/thronglet/"
    // );
    this.load.atlas('thronglet', THRONGLET_SPRITES, THRONGLET_SPRITES_JSON);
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