import type { Thronglet } from "./Thronglet";

export class ThrongletAppearance {
  private thronglet: Thronglet;
  public dead = false;
  private temporaryAnimation: boolean = false;

  constructor(thronglet: Thronglet) {
    this.thronglet = thronglet;
    this.setupAnimations();
  }


  public playTemporaryAnimation(key: string, onComplete?: () => void) {
    this.temporaryAnimation = true;
    this.thronglet.play(key, true);

    const handler = (anim: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame) => {
      if (anim.key === key) {
        this.thronglet.off(Phaser.Animations.Events.ANIMATION_COMPLETE, handler);
        this.temporaryAnimation = false;
        if (onComplete) onComplete();
      }
    };

    this.thronglet.on(Phaser.Animations.Events.ANIMATION_COMPLETE, handler);
  }

  public playAnimationBasedOnState(choice?: { name: string }) {
    if (this.temporaryAnimation) return;
    if (this.dead) return;

    const fed = this.thronglet.data.get('fed');
    const clean = this.thronglet.data.get('clean');
    const amused = this.thronglet.data.get('amused');
    const hygiene = clean < 50 ? 'dirty' : 'clean';

    if (fed === 0) {
      this.thronglet.play('thronglet_death', true);
      this.thronglet.once('animationcomplete-thronglet_death', () => {
        this.thronglet.setFrame("thronglet-death/death-0001.png");
      });
      this.dead = true;
      return;
    } else if (fed < 30) {
      this.thronglet.play(`thronglet_hungry-${hygiene}`, true);
      return;
    } else if (amused < 30) {
      this.thronglet.play(`thronglet_bored-${hygiene}`, true);
      return;
    }

    // Movement animations
    if (!choice || choice.name === 'idle') this.thronglet.play(`thronglet_idle-${hygiene}`, true);
    else if (choice.name.includes('up')) this.thronglet.play(`thronglet_walk-back-${hygiene}`, true);
    else this.thronglet.play(`thronglet_walk-${hygiene}`, true);

    if (choice && choice.name !== 'idle') this.thronglet.setFlipX(choice.name.includes('left'));
  }

  setupAnimations() {
    const scene = this.thronglet.scene;
    const variants = ['clean', 'dirty'];
    for (let i = 0; i < variants.length; i++) {
      const variant = variants[i];
      // IDLE ANIMATION
      const idleFrames = scene.anims.generateFrameNames('thronglet', {
        start: 2, end: 2, zeroPad: 4,
        prefix: `thronglet-${variant}/walk/walk-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_idle-${variant}`,
        frames: idleFrames,
        frameRate: 8,
        repeat: -1,
      });
      // WALKING ANIMATION
      const walkFrames = scene.anims.generateFrameNames('thronglet', {
        start: 2, end: 4, zeroPad: 4,
        prefix: `thronglet-${variant}/walk/walk-`, suffix: '.png'
      });
      const walkBackFrames = scene.anims.generateFrameNames('thronglet', {
        start: 5, end: 6, zeroPad: 4,
        prefix: `thronglet-${variant}/walk/walk-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_walk-${variant}`,
        frames: walkFrames,
        frameRate: 8,
        repeat: -1,
      });
      scene.anims.create({
        key: `thronglet_walk-back-${variant}`,
        frames: walkBackFrames,
        frameRate: 8,
        repeat: -1,
      });
      // HUNGRY ANIMATION
      const hungryFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 3, zeroPad: 4,
        prefix: `thronglet-${variant}/hungry/hungry-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_hungry-${variant}`,
        frames: hungryFrames,
        frameRate: 3,
        repeat: -1,
      });
      // BORED ANIMATION
      const boredFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/bored/bored-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_bored-${variant}`,
        frames: boredFrames,
        frameRate: 6,
        repeat: -1,
      });
      // SINGING A ANIMATION
      const singingToThrongAFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 6, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-a/side/singing-a-side-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-throng-a-${variant}`,
        frames: singingToThrongAFrames,
        frameRate: 4,
        repeat: -1,
      });
      const singingToUserAFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 6, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-a/front/singing-a-front-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-user-a-${variant}`,
        frames: singingToUserAFrames,
        frameRate: 6,
        repeat: -1,
      });
      // SINGING B ANIMATION
      const singingToThrongBFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-b/side/singing-b-side-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-throng-b-${variant}`,
        frames: singingToThrongBFrames,
        frameRate: 4,
        repeat: -1,
      });
      const singingToUserBFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-b/front/singing-b-front-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-user-b-${variant}`,
        frames: singingToUserBFrames,
        frameRate: 6,
        repeat: -1,
      });
      // SINGING C ANIMATION
      const singingToThrongCFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-c/side/singing-c-side-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-throng-c-${variant}`,
        frames: singingToThrongCFrames,
        frameRate: 4,
        repeat: -1,
      });
      const singingToUserCFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-c/front/singing-c-front-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-user-c-${variant}`,
        frames: singingToUserCFrames,
        frameRate: 6,
        repeat: -1,
      });
      // SINGING D ANIMATION
      const singingToThrongDFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-d/side/singing-d-side-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-throng-d-${variant}`,
        frames: singingToThrongDFrames,
        frameRate: 4,
        repeat: -1,
      });
      const singingToUserDFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 8, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-d/front/singing-d-front-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-user-d-${variant}`,
        frames: singingToUserDFrames,
        frameRate: 6,
        repeat: -1,
      });
      // SINGING E ANIMATION
      const singingToThrongEFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 7, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-e/side/singing-e-side-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-throng-e-${variant}`,
        frames: singingToThrongEFrames,
        frameRate: 4,
        repeat: -1,
      });
      const singingToUserEFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 7, zeroPad: 4,
        prefix: `thronglet-${variant}/singing-e/front/singing-e-front-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_singing-to-user-e-${variant}`,
        frames: singingToUserEFrames,
        frameRate: 6,
        repeat: -1,
      });
      // EATING ANIMATION
      const eatingFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 2, zeroPad: 4,
        prefix: `thronglet-${variant}/eating/eating-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_eating-${variant}`,
        frames: eatingFrames,
        frameRate: 2,
        repeat: -1,
      });
      // CLEANING ANIMATION
      const cleaningFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 4, zeroPad: 4,
        prefix: `thronglet-${variant}/cleaning/cleaning-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_cleaning-${variant}`,
        frames: cleaningFrames,
        frameRate: 6,
        repeat: -1,
      });
      // HAPPY JUMP ANIMATION
      const happyJumpFrames = scene.anims.generateFrameNames('thronglet', {
        start: 1, end: 9, zeroPad: 4,
        prefix: `thronglet-${variant}/happy/happy-`, suffix: '.png'
      });
      scene.anims.create({
        key: `thronglet_happy-jump-${variant}`,
        frames: happyJumpFrames,
        frameRate: 8,
        repeat: 0,
      });
    }
    // DEATH ANIMATION
    const deathFrames = scene.anims.generateFrameNames('thronglet', {
      start: 1, end: 14, zeroPad: 4,
      prefix: `thronglet-death/death-`, suffix: '.png'
    });
    scene.anims.create({
      key: `thronglet_death`,
      frames: deathFrames,
      frameRate: 6,
      repeat: 0,
    });
  }
}