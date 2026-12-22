import React, { useEffect, useRef } from 'react';

/**
 * WebShotOverlay
 * Progressive full-screen organic silk web expansion overlay triggered right
 * after the 3D web shoots from the character's hand toward the camera.
 * Covers the entire viewport cleanly to serve as the transition into /dashboard.
 */
function WebShotOverlay({ active }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Deterministic organic radial angles
    const spokeCount = 26;
    const spokes = Array.from({ length: spokeCount }, (_, i) => {
      const base = (i / spokeCount) * Math.PI * 2;
      const jitter = Math.sin(i * 19.3) * 0.08;
      return {
        angle: base + jitter,
        width: 1.8 + (Math.sin(i * 7.1) * 0.5 + 0.5) * 3.4,
      };
    });

    const ringCount = 15;
    const startTime = performance.now();
    const duration = 980;

    const renderFrame = (now) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      // Fast snap outward, thick silk blanket fill near completion
      const expand = 1 - Math.pow(1 - rawT, 3.2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.hypot(cx, cy) * 1.18;

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric translucent silk haze spreading from center
      const haze = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(10, maxR * expand));
      haze.addColorStop(0, `rgba(232, 238, 248, ${0.22 + rawT * 0.78})`);
      haze.addColorStop(0.55, `rgba(218, 226, 240, ${rawT * 0.88})`);
      haze.addColorStop(1, `rgba(20, 24, 34, ${Math.max(0, rawT - 0.15) * 0.96})`);
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.lineCap = 'round';

      // Draw expanding radial primary silk strands
      for (let i = 0; i < spokeCount; i += 1) {
        const s = spokes[i];
        const r = maxR * expand;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const ctrlR = r * 0.52;
        const ctrlA = s.angle + Math.sin(i * 4.7) * 0.045;
        ctx.quadraticCurveTo(
          Math.cos(ctrlA) * ctrlR,
          Math.sin(ctrlA) * ctrlR,
          Math.cos(s.angle) * r,
          Math.sin(s.angle) * r
        );
        ctx.strokeStyle = `rgba(248, 250, 255, ${0.55 + expand * 0.42})`;
        ctx.lineWidth = s.width * (0.8 + rawT * 1.9);
        ctx.stroke();
      }

      // Draw curved concentric web capture spirals between spokes
      for (let rIdx = 1; rIdx <= ringCount; rIdx += 1) {
        const ringNorm = rIdx / ringCount;
        if (ringNorm > expand * 1.06) continue;
        const localR = maxR * ringNorm;
        const ringAlpha = Math.min(1, (expand - ringNorm * 0.75) * 2.8);

        ctx.beginPath();
        for (let i = 0; i <= spokeCount; i += 1) {
          const sCurr = spokes[i % spokeCount];
          const sPrev = spokes[(i - 1 + spokeCount) % spokeCount];
          const wobble = 0.94 + Math.sin(rIdx * 5.2 + i * 3.1) * 0.08;
          const px = Math.cos(sCurr.angle) * localR * wobble;
          const py = Math.sin(sCurr.angle) * localR * wobble;

          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            const midA = (sPrev.angle + sCurr.angle) * 0.5 + (i === spokeCount ? Math.PI : 0);
            const sag = localR * 0.87;
            ctx.quadraticCurveTo(
              Math.cos(midA) * sag,
              Math.sin(midA) * sag,
              px,
              py
            );
          }
        }
        ctx.strokeStyle = `rgba(242, 246, 255, ${Math.max(0.2, ringAlpha * 0.92)})`;
        ctx.lineWidth = 1.4 + ringNorm * 3.2 + rawT * 2.2;
        ctx.stroke();
      }

      // Bright silk impact burst core at center
      const coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, Math.max(12, maxR * 0.38 * expand));
      coreGrad.addColorStop(0, `rgba(255, 255, 255, ${0.85 * Math.min(1, rawT * 2.2)})`);
      coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(12, maxR * 0.38 * expand), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Final smooth cover veil into /dashboard
      if (rawT > 0.72) {
        const veil = (rawT - 0.72) / 0.28;
        ctx.fillStyle = `rgba(242, 245, 250, ${veil * 0.96})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(renderFrame);
      }
    };

    rafRef.current = requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="web-shot-overlay"
      aria-hidden="true"
    />
  );
}

export default WebShotOverlay;
