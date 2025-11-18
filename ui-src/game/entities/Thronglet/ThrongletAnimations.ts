type AnimationDef = {
  key: string;
  prefix: string;
  start: number;
  end: number;
  frameRate: number;
  repeat: number;
};

const THRONGLET_ANIMATIONS: Record<string, AnimationDef> = {
  idle: { key: 'idle', prefix: 'walk/walk-', start: 2, end: 2, frameRate: 8, repeat: -1 },
  walk: { key: 'walk', prefix: 'walk/walk-', start: 2, end: 4, frameRate: 8, repeat: -1 },
  walkBack: { key: 'walk-back', prefix: 'walk/walk-', start: 5, end: 6, frameRate: 8, repeat: -1 },
  hungry: { key: 'hungry', prefix: 'hungry/hungry-', start: 1, end: 3, frameRate: 3, repeat: -1 },
  bored: { key: 'bored', prefix: 'bored/bored-', start: 1, end: 8, frameRate: 6, repeat: -1 },
  eating: { key: 'eating', prefix: 'eating/eating-', start: 1, end: 2, frameRate: 2, repeat: -1 },
  cleaning: { key: 'cleaning', prefix: 'cleaning/cleaning-', start: 1, end: 4, frameRate: 6, repeat: -1 },
  happyJump: { key: 'happy-jump', prefix: 'happy/happy-', start: 1, end: 9, frameRate: 8, repeat: 0 },
  death: { key: 'death', prefix: 'thronglet-death/death-', start: 1, end: 14, frameRate: 6, repeat: 0 },
  singingToThrongA: { key: 'singing-to-throng-a', prefix: 'singing-a/side/singing-a-side-', start: 1, end: 6, frameRate: 8, repeat: 0 },
  singingToUserA: { key: 'singing-to-user-a', prefix: 'singing-a/front/singing-a-front-', start: 1, end: 6, frameRate: 8, repeat: 0 },
  singingToThrongB: { key: 'singing-to-throng-b', prefix: 'singing-b/side/singing-b-side-', start: 1, end: 8, frameRate: 8, repeat: 0 },
  singingToUserB: { key: 'singing-to-user-b', prefix: 'singing-b/front/singing-b-front-', start: 1, end: 8, frameRate: 8, repeat: 0 },
  singingToThrongC: { key: 'singing-to-throng-c', prefix: 'singing-c/side/singing-c-side-', start: 1, end: 8, frameRate: 8, repeat: 0 },
  singingToUserC: { key: 'singing-to-user-c', prefix: 'singing-c/front/singing-c-front-', start: 1, end: 8, frameRate: 8, repeat: 0 },
  singingToThrongD: { key: 'singing-to-throng-d', prefix: 'singing-d/side/singing-d-side-', start: 1, end: 8, frameRate: 8, repeat: 0 },
  singingToUserD: { key: 'singing-to-user-d', prefix: 'singing-d/front/singing-d-front-', start: 1, end: 8, frameRate: 8, repeat: 0 },
  singingToThrongE: { key: 'singing-to-throng-e', prefix: 'singing-e/side/singing-e-side-', start: 1, end: 7, frameRate: 8, repeat: 0 },
  singingToUserE: { key: 'singing-to-user-e', prefix: 'singing-e/front/singing-e-front-', start: 1, end: 7, frameRate: 8, repeat: 0 },
  // singing animations could be added similarly with arrays if needed
};

export function registerThrongletAnimations(scene: Phaser.Scene) {
  const variants = ['clean', 'dirty'];

  for (const variant of variants) {
    for (const [name, anim] of Object.entries(THRONGLET_ANIMATIONS)) {
      const frames = scene.anims.generateFrameNames('thronglet', { 
        start: anim.start, 
        end: anim.end, 
        zeroPad: 4, 
        prefix: name === 'death' ? anim.prefix : `thronglet-${variant}/${anim.prefix}`,
        suffix: '.png' 
      });

      scene.anims.create({
        key: name === 'death' ? `thronglet_${anim.key}` : `thronglet_${anim.key}-${variant}`,
        frames,
        frameRate: anim.frameRate,
        repeat: anim.repeat,
      });
    }
  }
}