export class ToolbarUI {
  private scene: Phaser.Scene;
  private map: Phaser.Tilemaps.Tilemap;
  private container: Phaser.GameObjects.Container;
  private frame: Phaser.GameObjects.Image;

  constructor(scene: Phaser.Scene, map: Phaser.Tilemaps.Tilemap) {
    this.scene = scene;
    this.map = map;

    this.container = this.scene.add.container(0, 0)
      .setScrollFactor(0)
      .setDepth(9999);

    this.frame = this.scene.add.image(0, 0, "toolbar", 2)
      .setOrigin(0)
      .setDisplaySize(346, 112);

    this.container.add(this.frame);

    this.createButtons();
    this.setupResizeListener();
  }

  private createButtons() {
    const buttons = [
      this.createButton(0),
      this.createButton(1),
      this.createButton(2),
    ];

    // position buttons
    buttons.forEach((btn, i) => {
      btn.x = 10 + i * (68 + 2);
      btn.y = this.frame.displayHeight / 2;
      this.container.add(btn);
    });
  }

  private createButton(startFrame: number) {
    const btn = this.scene.add.image(0, 0, "toolbar-buttons", startFrame)
      .setOrigin(0, 0.5)
      .setDisplaySize(68, 68)
      .setInteractive({ cursor: "pointer" });

    const normal = startFrame;
    const hover = startFrame + 3;
    const down = startFrame + 6;

    btn.on("pointerover", () => btn.setFrame(hover));
    btn.on("pointerout", () => btn.setFrame(normal));

    btn.on("pointerdown", (pointer: any) => {
      btn.setFrame(down);
      this.startDraggingTool(btn, startFrame, pointer);
    });

    btn.on("pointerup", () => btn.setFrame(hover));

    return btn;
  }

  private getItemKey(startFrame: number) {
    switch (startFrame) {
      case 0: return "apple/spawn/apple-spawn-0001.png";
      case 1: return "ball/spawn/ball-spawn-0001.png";
      case 2: return "sponge/clean/sponge-clean-0001.png";
    }
  }

  private startDraggingTool(
    btn: Phaser.GameObjects.Image,
    startFrame: number,
    pointer: Phaser.Input.Pointer
  ) {
    const matrix = btn.getWorldTransformMatrix();
    const worldX = matrix.tx;
    const worldY = matrix.ty;

    const itemKey = this.getItemKey(startFrame);

    const clone = this.scene.add.sprite(worldX, worldY, "item", itemKey)
      .setOrigin(0.5, 1)
      .setDisplaySize(44, startFrame === 2 ? 44 : 88)
      .setDepth(5000)
      .setAlpha(0.95);

    clone.setData("itemIndex", startFrame);
    clone.setData("itemKey", itemKey);

    const onMove = (ptr: Phaser.Input.Pointer) => {
      clone.x = ptr.worldX;
      clone.y = ptr.worldY;
    };

    const onUp = (ptr: Phaser.Input.Pointer) => {
      this.scene.input.off("pointermove", onMove);
      this.scene.input.off("pointerup", onUp);

      this.tryDrop(clone, ptr);

      if (clone.scene) clone.destroy();
    };

    clone.x = pointer.worldX;
    clone.y = pointer.worldY;

    this.scene.input.on("pointermove", onMove);
    this.scene.input.on("pointerup", onUp);
  }

  private tryDrop(clone: Phaser.GameObjects.Image, pointer: Phaser.Input.Pointer) {
    const worldX = pointer.worldX;
    const worldY = pointer.worldY;

    const itemTile = this.map.getTileAtWorldXY(worldX, worldY);

    if (!itemTile) return;

    // Normalize into item type names
    const itemIndex = clone.getData("itemIndex"); 
    const itemType = itemIndex === 0 ? "apple" :
                    itemIndex === 1 ? "ball"  :
                    itemIndex === 2 ? "sponge" : "";

    (this.scene as any).spawnWorldItem(itemType, itemTile.getCenterX(), itemTile.getCenterY());
  }

  private setupResizeListener() {
    this.scene.scale.on("resize", () => this.position());
    this.position();
  }

  private position() {
    const cam = this.scene.cameras.main;
    const bounds = this.container.getBounds();

    const padding = 20;

    this.container.setPosition(
      cam.width - bounds.width - padding,
      cam.height - bounds.height - padding
    );
  }
}