import Phaser from "phaser";
import { createIsoMap } from "../assets/maps/IsoMap";
import { Thronglet } from "../entities/Thronglet/Thronglet";

export class Game extends Phaser.Scene {
  private map!: Phaser.Tilemaps.Tilemap;
  private thronglet!: Thronglet;

  constructor() {
    super("Game");
  }

  private createToolbar(map: Phaser.Tilemaps.Tilemap) {
    const toolbar = this.add.container(0, 0)
      .setScrollFactor(0)
      .setDepth(9999);

    // Toolbar frame: use frame index 2 (3-button frame)
    const frame = this.add.image(0, 0, 'toolbar', 2)
      .setOrigin(0)
      .setDisplaySize(346,112);

    toolbar.add(frame);

    // Add buttons
    const appleBtn = this.createToolbarButton(0, map);  // frames 0,1,2
    const ballBtn = this.createToolbarButton(1, map);   // frames 3,4,5
    const spongeBtn = this.createToolbarButton(2, map); // frames 6,7,8

    appleBtn.x = 10;
    appleBtn.y = frame.displayHeight / 2;

    ballBtn.x = 10 + 68 + 2;
    ballBtn.y = frame.displayHeight / 2;

    spongeBtn.x = 10 + (68 + 2) * 2;
    spongeBtn.y = frame.displayHeight / 2;

    toolbar.add([appleBtn, ballBtn, spongeBtn]);

    // Position in bottom-right
    this.scale.on('resize', () => this.positionToolbar(toolbar, frame));
    this.positionToolbar(toolbar, frame);
  }

  private createToolbarButton(startFrame: number, map: Phaser.Tilemaps.Tilemap) {
    const btn = this.add.image(0, 0, 'toolbar-buttons', startFrame)
      .setOrigin(0, 0.5)
      .setDisplaySize(68,68)
      .setInteractive({ cursor: 'pointer' });

    const normal = startFrame;
    const hover  = startFrame + 3;
    const down   = startFrame + 6;

    // Hover
    btn.on('pointerover', () => btn.setFrame(hover));
    btn.on('pointerout',  () => btn.setFrame(normal));

    // Press visual + clone for dragging
    btn.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      btn.setFrame(down);
      this.startDraggingTool(btn, startFrame, pointer, map);
    });

    // Restore on release
    btn.on('pointerup', () => btn.setFrame(hover));

    return btn;
  }

  private getButtonItem(startFrame: number) {
    switch(startFrame) {
      case 0:
        return "apple/spawn/apple-spawn-0001.png";
      case 1:
        return "ball/spawn/ball-spawn-0001.png";
      case 2:
        return "sponge/clean/sponge-clean-0001.png";
    }
  }

  private startDraggingTool(btn: Phaser.GameObjects.Image, startFrame: number, pointer: Phaser.Input.Pointer, map: Phaser.Tilemaps.Tilemap) {
    // 1) Convert toolbar-local coordinates to world coords
    const matrix = btn.getWorldTransformMatrix();
    const worldX = matrix.tx;
    const worldY = matrix.ty;

    // 2) Make clone that will follow the pointer
    const itemKey = this.getButtonItem(startFrame); // 'apple' | 'ball' | 'sponge'
    const clone = this.add.sprite(worldX, worldY, 'item', itemKey)
      .setOrigin(0.5, 1)
      .setDisplaySize(44, startFrame === 2 ? 44 : 88)
      .setDepth(5000)
      .setAlpha(0.95);

    // store metadata
    clone.setData('itemIndex', startFrame);
    clone.setData('itemKey', itemKey);

    // 3) Manual drag state and handlers (so we can remove them later)
    const onMove = (ptr: Phaser.Input.Pointer) => {
      // pointer.worldX / worldY are the world-space coordinates
      clone.x = ptr.worldX;
      clone.y = ptr.worldY;
    };

    const onUp = (ptr: Phaser.Input.Pointer) => {
      // Stop following the pointer
      this.input.off('pointermove', onMove);
      this.input.off('pointerup', onUp);

      // If you have logic to check whether drop is valid, call it here
      this.tryDropTool(clone, ptr, map);

      // If tryDropTool doesn't destroy the clone, destroy it now
      if (!clone.scene) return; // already destroyed
      clone.destroy();
    };

    // 4) Start immediately: move clone to the pointer's current world position
    clone.x = pointer.worldX;
    clone.y = pointer.worldY;

    // 5) Attach handlers to follow pointer and finish on up
    this.input.on('pointermove', onMove);
    this.input.on('pointerup', onUp);

    // Optional: For accessibility / safety, if pointer cancels (pointerout, lostpointercapture),
    // also ensure cleanup. Phaser doesn't always fire pointerup in weird cases, so add a timeout
    // guard if you need it. For typical desktop/mobile input this is fine.
  }

  private tryDropTool(clone: Phaser.GameObjects.Image, pointer: Phaser.Input.Pointer, map: Phaser.Tilemaps.Tilemap) {
    const worldX = pointer.worldX;
    const worldY = pointer.worldY;

    console.log(map.getTileAtWorldXY(worldX, worldY));

    // Example check: don't drop when pointer is still over the UI container.
    // If you want to be more precise, use container.getBounds() and camera
    // coordinates to check if pointer is inside the toolbar area.
    const cam = this.cameras.main;
    const uiY = cam.height - 150; // example: toolbar area Y threshold
    if (pointer.y > uiY) {
      // pointer still inside UI area — treat as canceled
      return;
    }

    const type = this.getButtonItem(clone.getData('itemIndex'));
    // this.spawnWorldItem(type as any, worldX, worldY);

    // clone will be destroyed by caller (see startDraggingTool onUp)
  }

  private positionToolbar(toolbar: Phaser.GameObjects.Container, frame: Phaser.GameObjects.Image) {
    const cam = this.cameras.main;

    // Get the size of the toolbar contents
    const bounds = toolbar.getBounds();
    const width = bounds.width;
    const height = bounds.height;

    const padding = 20;

    // Position relative to camera viewport, not the world
    toolbar.setPosition(
      cam.width - width - padding,
      cam.height - height - padding
    );
  }

  create() {
    const { map } = createIsoMap(this);

    this.thronglet = new Thronglet(this, map);
    this.createToolbar(map);
  }

  update(time: number, delta: number) {
    this.thronglet.update(time, delta);
  }
}