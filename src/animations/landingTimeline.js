import gsap from 'gsap';

/**
 * Shared mutable animation rig state mutated by GSAP timelines and read in useFrame
 * (zero React re-renders per frame).
 */
export function createLandingRigState() {
  return {
    lampPower: 0,           // 0..1 warm lamp fade-in
    crawlProgress: 0,       // 0..1 normalized position along zigzag spline
    crouchWeight: 0,        // 0..1 blend from crawling stride to wall-cling crouch
    headTurn: 0,            // 0..1 turn head slowly toward camera
    maskOpen: 0,            // 0..1 retract mask plates for face reveal
    faceGlow: 0,            // 0..1 subtle internal rim light on reveal cavity
    cameraPush: 0,          // 0..1 gentle cinematic camera push-in
    webArmRaise: 0,         // 0..1 raise right arm into web-shooting gesture
    webShoot: 0,            // 0..1 3D silk strand traveling toward camera
    webShake: 0,            // 0..1 subtle camera recoil impulse on shot
  };
}

/**
 * Creates the main opening cinematic GSAP timeline:
 * intro (lamp illuminates rock wall)
 * -> crawling (zigzag crawl from far-left to center beneath lamp)
 * -> arrival (settle into crouched cling)
 * -> headTurn (slowly look toward camera + subtle push-in)
 * -> faceReveal (mask retracts + pause)
 * -> calls onPhaseChange('ready') to show WEB SHOT button.
 */
export function buildOpeningTimeline(rigState, onPhaseChange) {
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
  });

  // Phase 1: Intro — dark rock wall emerges under a single warm lamp
  tl.call(() => onPhaseChange?.('intro'))
    .to(rigState, {
      lampPower: 1.0,
      duration: 1.35,
      ease: 'power2.out',
    });

  // Phase 2: Zigzag crawl from far-left to directly beneath the lamp
  tl.call(() => onPhaseChange?.('crawling'))
    .to(rigState, {
      crawlProgress: 1.0,
      duration: 7.4,
      ease: 'power1.inOut',
    });

  // Blend smoothly into crouched wall-cling on final approach
  tl.to(
    rigState,
    {
      crouchWeight: 1.0,
      duration: 0.95,
      ease: 'power2.out',
    },
    '-=0.85'
  );

  // Phase 3: Brief cinematic stillness beneath the lamp
  tl.call(() => onPhaseChange?.('arrival'))
    .to(rigState, { duration: 0.55 });

  // Phase 4: Slowly turn head toward the camera + subtle push-in
  tl.call(() => onPhaseChange?.('headTurn'))
    .to(rigState, {
      headTurn: 1.0,
      duration: 1.15,
      ease: 'power2.inOut',
    })
    .to(
      rigState,
      {
        cameraPush: 1.0,
        duration: 1.55,
        ease: 'power2.out',
      },
      '<'
    );

  // Dramatic pause before mask opens
  tl.to(rigState, { duration: 0.45 });

  // Phase 5: Mask opens / retracts for the Face Reveal
  tl.call(() => onPhaseChange?.('faceReveal'))
    .to(rigState, {
      maskOpen: 1.0,
      duration: 1.45,
      ease: 'power3.inOut',
    })
    .to(
      rigState,
      {
        faceGlow: 1.0,
        duration: 1.1,
        ease: 'power2.out',
      },
      '-=0.9'
    );

  // Brief hold after reveal, then show WEB SHOT button
  tl.to(rigState, { duration: 0.5 })
    .call(() => onPhaseChange?.('ready'));

  return tl;
}

/**
 * Plays the interactive WEB SHOT sequence:
 * raises right arm -> shoots web toward camera -> triggers screen-cover overlay -> navigates.
 */
export function buildWebShotTimeline(rigState, { onShootStart, onComplete }) {
  const tl = gsap.timeline();

  tl.to(rigState, {
    webArmRaise: 1.0,
    duration: 0.52,
    ease: 'power3.out',
  })
    .call(() => onShootStart?.())
    .to(rigState, {
      webShoot: 1.0,
      duration: 0.62,
      ease: 'expo.in',
    })
    .to(
      rigState,
      {
        webShake: 1.0,
        duration: 0.14,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
      },
      '<0.08'
    )
    .to(rigState, { duration: 0.42 })
    .call(() => onComplete?.());

  return tl;
}
