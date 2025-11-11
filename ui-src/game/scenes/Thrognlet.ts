import Phaser from "phaser";

import WALK_SPRITE from "../images/walk.png";
import TILES from "../images/tiles.png";
import TILE_JSON from "../tilemap.json";


export default class Thronglet extends Phaser.Scene {
  private map!: Phaser.Tilemaps.Tilemap;
  private floorLayer!: Phaser.Tilemaps.TilemapLayer;
  private thronglet!: Phaser.Physics.Arcade.Sprite;
  private moveTimer?: Phaser.Time.TimerEvent;
  private lastDir: string = "down";

  constructor() {
    super("Thronglet");
  }

  preload() {
    // Use a placeholder image — replace with your own sprite later
    this.load.image('tiles', TILES);
    this.load.tilemapTiledJSON('map', TILE_JSON);
    this.load.spritesheet('thronglet', 
      WALK_SPRITE,
      { frameWidth: 440, frameHeight: 440 }
    );
  }

  create() {
    const windowWidth = 704;
    const windowHeight = 704;
    this.physics.world.setBounds(0, 0, windowWidth, windowHeight);

    this.map = this.make.tilemap({ key: 'map' });
    const tileWidth = this.map.tileWidth;   // e.g., 64
    const tileHeight = this.map.tileHeight; // e.g., 32
    const mapWidth = this.map.width;        // in tiles
    const mapHeight = this.map.height;      // in tiles

    // Offsets for centering
    const tileOffsetX = tileWidth / 2;
    const tileOffsetY = tileHeight / 2;
    const mapPixelWidth  = this.map.widthInPixels;
    const mapPixelHeight = this.map.heightInPixels;
    const mapOffsetX = windowWidth / 2;
    const mapOffsetY = (windowHeight / 2) - (mapPixelHeight / 2);

    const tileset = this.map.addTilesetImage('thronglet-tiles', 'tiles');
    this.floorLayer = this.map.createLayer('floor', tileset, mapOffsetX - tileOffsetX, mapOffsetY);

    // Animations
    this.anims.create({
      key: "walk",
      frames: this.anims.generateFrameNumbers("thronglet", { start: 1, end: 2 }),
      frameRate: 8,
      repeat: -1,
    });
    this.anims.create({
      key: "walk_back",
      frames: this.anims.generateFrameNumbers("thronglet", { start: 3, end: 4 }),
      frameRate: 8,
      repeat: -1,
    });
    this.anims.create({
      key: "idle",
      frames: [{ key: "thronglet", frame: 0 }],
    });

    // === PLACE THRONGLET ON CENTER TILE ===
    const centerTileX = Math.floor(mapWidth / 2);
    const centerTileY = Math.floor(mapHeight / 2);

    const centerTile = this.map.getTileAt(centerTileX, centerTileY, true, 'floor');

    // Bottom-center anchor
    this.thronglet = this.physics.add.sprite(
      centerTile.getCenterX(),
      centerTile.getCenterY(),
      "thronglet"
    );
    this.thronglet.setOrigin(0.5, 1);  // bottom-center
    this.thronglet.setCollideWorldBounds(true);
    this.thronglet.setDisplaySize(44, 44);

    // Optional: add a simple wandering movement
    this.moveTimer = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: this.randomMove,
      callbackScope: this,
    });

    // Optional: Y-sorting
    this.floorLayer.setDepth(0);
    this.thronglet.setDepth(this.thronglet.y);
  }

  randomMove() {
    const map = this.map;
    const floorLayer = this.floorLayer;
    const currentTile = this.map.getTileAtWorldXY(this.thronglet.x, this.thronglet.y, true, this.cameras.main, 'floor');
    if (!currentTile) return;

    const tileX = currentTile.x;
    const tileY = currentTile.y;

    // --- Isometric neighbors ---
    const neighbors = [
      // { dx: -1, dy: 1, name: 'left' },
      // { dx: +1, dy: -1, name: 'right' },
      // { dx: -1, dy: -1, name: 'up' },
      // { dx: +1, dy: +1, name: 'down' },
      { dx: -1, dy: 0, name: 'up-left' },
      { dx: 0, dy: -1, name: 'up-right' },
      { dx: 0, dy: +1, name: 'down-left' },
      { dx: +1, dy: 0, name: 'down-right' },
      { dx: 0, dy: 0, name: 'idle' }
    ];

    // --- Valid moves ---
    const validMoves = neighbors.filter(n => {
      const nx = tileX + n.dx;
      const ny = tileY + n.dy;
      const tile = map.getTileAt(nx, ny, false, 'floor');
      return tile != null;
    });

    if (!validMoves.length) return;

    // --- Random move ---
    const choice = Phaser.Utils.Array.GetRandom(validMoves);
    const targetTile = map.getTileAt(tileX + choice.dx, tileY + choice.dy, true, 'floor');
    if (!targetTile) return;

    const worldX = targetTile.getCenterX();
    const worldY = targetTile.getCenterY();

    // --- Move tween ---
    this.tweens.add({
      targets: this.thronglet,
      x: worldX,
      y: worldY,
      duration: 500,
      ease: 'Sine.easeInOut',
      onStart: () => {
        // Animation
        if (choice.name === 'idle') this.thronglet.play('idle', true);
        else if (choice.name.includes('up')) this.thronglet.play('walk_back', true);
        else this.thronglet.play('walk', true);

        // Flip sprite for left/right facing
        if (choice.name.includes('left')) this.thronglet.setFlipX(true);
        else if (choice.name.includes('right')) this.thronglet.setFlipX(false);
      },
      onComplete: () => {
        this.thronglet.play('idle', true);
      },
    });
  }

  update() {
    // Add future updates here (animations, mood decay, etc)
  }
}