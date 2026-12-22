import React, { useEffect, useRef } from 'react';

/**
 * MountedLantern
 * Detailed wrought-iron lantern mounted at the exact center of the basalt rock wall.
 * Loops continuously in an irregular on-off-on-off electrical flicker sequence
 * (never settling into a steady glow), driving real-time warm amber light-falloff
 * and shadow shifts across the surrounding stone texture.
 */
function MountedLantern({ lanternPowerRef, litWallRef, glowOverlayRef }) {
  const glassRef = useRef(null);
  const coreRef = useRef(null);
  const haloRef = useRef(null);
  const shadowRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const startTime = performance.now();

    // Continuous looping electrical flicker pattern (seconds -> power 0..1.16)
    const cycleDuration = 3.4;
    const keyframes = [
      [0.0, 0.04],   // Off
      [0.14, 0.04],
      [0.2, 0.96],   // Sharp burst ON
      [0.28, 0.06],  // Hard OFF
      [0.39, 0.05],
      [0.45, 0.88],  // Sputter ON
      [0.52, 0.14],  // Dip OFF
      [0.58, 1.14],  // Bright electrical surge ON
      [0.66, 0.05],  // Blackout
      [0.88, 0.04],
      [0.95, 0.78],  // Catch ON
      [1.12, 0.92],  // Brief hold
      [1.22, 0.1],   // Drop OFF
      [1.3, 1.06],   // Re-ignite ON
      [1.56, 0.86],  // Flickering hold
      [1.64, 0.08],  // Hard OFF
      [1.82, 0.06],
      [1.9, 1.0],    // ON burst
      [1.98, 0.22],  // Dip
      [2.06, 1.12],  // Peak surge
      [2.32, 0.88],  // Dimming
      [2.4, 0.05],   // Snap OFF
      [2.64, 0.05],
      [2.72, 0.82],  // Brief catch
      [2.82, 0.16],  // Drop
      [2.9, 0.98],   // ON
      [3.12, 0.74],  // Sputter
      [3.22, 0.04],  // Hard OFF back into loop
      [3.4, 0.04],
    ];

    const sampleFlicker = (sec) => {
      const t = sec % cycleDuration;
      for (let i = 0; i < keyframes.length - 1; i += 1) {
        const [t0, v0] = keyframes[i];
        const [t1, v1] = keyframes[i + 1];
        if (t >= t0 && t <= t1) {
          const u = (t - t0) / Math.max(0.001, t1 - t0);
          return v0 + (v1 - v0) * u;
        }
      }
      return 0.04;
    };

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000;
      const microNoise = Math.sin(elapsed * 47.0) * 0.025 + Math.cos(elapsed * 29.0) * 0.02;
      const raw = sampleFlicker(elapsed);
      // Keep deep blacks clean when bulb is off
      const power = raw < 0.12 ? raw : Math.max(0.04, Math.min(1.18, raw + microNoise));
      lanternPowerRef.current = power;

      // Sync real-time amber stone relief lighting layer with electrical flicker
      if (litWallRef?.current) {
        litWallRef.current.style.opacity = `${Math.max(0.0, Math.min(1, power))}`;
      }
      if (glowOverlayRef?.current) {
        glowOverlayRef.current.style.opacity = `${Math.max(0.0, Math.min(1, power * 1.05))}`;
      }

      if (glassRef.current) {
        glassRef.current.style.opacity = `${Math.max(0.1, Math.min(1, power))}`;
      }
      if (coreRef.current) {
        coreRef.current.style.opacity = `${Math.max(0.0, Math.min(1, power * 1.12))}`;
      }
      if (haloRef.current) {
        const s = 0.8 + power * 0.24;
        haloRef.current.style.opacity = `${Math.max(0.0, Math.min(0.96, power * 0.92))}`;
        haloRef.current.style.transform = `translate(-50%, -50%) scale(${s.toFixed(3)})`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.opacity = `${0.4 + Math.min(0.58, power * 0.56)}`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [lanternPowerRef, litWallRef, glowOverlayRef]);

  return (
    <div className="mounted-lantern" aria-hidden="true">
      <div ref={shadowRef} className="lantern-wall-shadow" />
      <div ref={haloRef} className="lantern-halo" />

      <svg className="lantern-svg" viewBox="0 0 110 156" fill="none">
        <defs>
          <radialGradient id="lanternGlassGrad" cx="50%" cy="48%" r="58%">
            <stop offset="0%" stopColor="#fff9e2" />
            <stop offset="40%" stopColor="#ffd26e" />
            <stop offset="76%" stopColor="#be721f" />
            <stop offset="100%" stopColor="#4c260a" />
          </radialGradient>
          <linearGradient id="ironGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f1013" />
            <stop offset="38%" stopColor="#35322e" />
            <stop offset="68%" stopColor="#1c1a18" />
            <stop offset="100%" stopColor="#0a0b0d" />
          </linearGradient>
        </defs>

        <path
          d="M 55 8 L 55 34 M 48 16 C 48 8, 62 8, 62 16"
          stroke="url(#ironGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M 46 38 C 46 28, 64 28, 64 38 Z" fill="url(#ironGrad)" />
        <path
          d="M 55 34 L 22 58 L 88 58 Z"
          fill="url(#ironGrad)"
          stroke="#08080a"
          strokeWidth="1.2"
        />
        <rect x="20" y="57" width="70" height="5" rx="2" fill="#141313" />

        <g ref={glassRef}>
          <path
            d="M 30 62 L 80 62 L 71 114 L 39 114 Z"
            fill="url(#lanternGlassGrad)"
          />
          <ellipse
            ref={coreRef}
            cx="55"
            cy="88"
            rx="12"
            ry="18"
            fill="#fffbe8"
            opacity="0.92"
          />
        </g>

        <path
          d="M 30 62 L 39 114 M 80 62 L 71 114 M 45 62 L 48 114 M 65 62 L 62 114"
          stroke="#151414"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M 34 114 L 76 114 L 66 126 L 44 126 Z" fill="url(#ironGrad)" />
        <path d="M 49 126 L 61 126 L 55 144 Z" fill="url(#ironGrad)" />
      </svg>
    </div>
  );
}

export default MountedLantern;
