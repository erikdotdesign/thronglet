import type { Thronglet } from "./Thronglet";

export class ThrongletAppearance {
  private thronglet: Thronglet;
  private temporaryAnimation: boolean = false;

  constructor(thronglet: Thronglet) {
    this.thronglet = thronglet;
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
    if (this.thronglet.stats.dead) return;

    const fed = this.thronglet.data.get('fed');
    const clean = this.thronglet.data.get('clean');
    const amused = this.thronglet.data.get('amused');
    const hygiene = clean < 50 ? 'dirty' : 'clean';

    if (fed < 30) {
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
}