import React, { useEffect, useRef } from 'react';
import { createKraftPaperCanvas } from '../../utils/paperTextures';

/**
 * Deterministic irregular contour shape for a hand-ripped paper hole.
 * Combines coarse organic lobes (elongated roughly diagonally like a real tear)
 * with medium jagged rips and fine fibrous edge notches — never a circle or door.
 */
function buildContourSeeds(vertexCount = 160) {
  const seeds = [];
  for (let i = 0; i < vertexCount; i += 1) {
    const theta = (i / vertexCount) * Math.PI * 2;

    // Asymmetric hand-ripped silhouette (wider across diagonal axis with uneven lobes)
    const lobe =
      1.0 +
      0.18 * Math.cos(theta * 2 - 0.35) +
      0.13 * Math.sin(theta * 3 + 0.72) +
      0.09 * Math.cos(theta * 5 - 1.1) +
      0.06 * Math.sin(theta * 7 + 2.05);

    // Sharp irregular paper tear jaggedness
    const n1 = Math.sin(i * 1.87 + 0.4) * 0.055;
    const n2 = Math.sin(i * 4.93 + 1.8) * 0.036;
    const n3 = Math.cos(i * 11.31 + 2.9) * 0.024;
    const n4 = Math.sin(i * 23.17 + 0.7) * 0.015;

    // Secondary offset for the exposed white/grey fibrous pulp layer
    const pulpJitter =
      Math.sin(i * 3.1 + 1.2) * 0.5 +
      Math.cos(i * 9.7 + 0.3) * 0.3 +
      Math.sin(i * 19.3) * 0.2;

    // Secondary offset for the grey-beige delaminated inner paper ply
    const plyJitter =
      Math.cos(i * 2.6 + 2.1) * 0.5 +
      Math.sin(i * 7.4 + 0.8) * 0.3 +
      Math.cos(i * 15.1) * 0.2;

    // Key curled flap zones around the perimeter where kraft paper bends outward
    const curlWave = Math.max(
      0,
      Math.sin(theta * 4 + 0.6) * 0.65 + Math.cos(theta * 3 - 0.9) * 0.35
    );

    seeds.push({
      theta,
      baseR: lobe + n1 + n2 + n3 + n4,
      outerR: lobe + n1 * 1.2 + n2 * 1.35 + n3 * 1.55 + n4 * 1.8,
      pulpOffset: 0.022 + (pulpJitter * 0.5 + 0.5) * 0.058,
      plyOffset: 0.01 + (plyJitter * 0.5 + 0.5) * 0.034,
      curlStrength: curlWave,
      fiberLen: 4 + (Math.sin(i * 7.7) * 0.5 + 0.5) * 14,
      fiberAngle: Math.sin(i * 13.1) * 0.55,
    });
  }
  return seeds;
}

/**
 * Traces a closed polygon path from polar radial points centered at (cx, cy).
 */
function tracePolygon(ctx, pts) {
  if (pts.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i += 1) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.closePath();
}

/**
 * Organic easing with slight hand-ripping burst feel (starts tightly, tears quickly,
 * settles smoothly as the jagged hole overtakes the edges of the viewport).
 */
function ripEase(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  // Subtle organic stutter near start as the paper first gives way
  const base = 1 - Math.pow(1 - t, 2.7);
  const pulse =
    Math.sin(t * Math.PI * 3.5) * 0.018 * Math.sin(t * Math.PI);
  return Math.max(0, Math.min(1.02, base + pulse));
}

/**
 * TearTransition
 * Renders a completely clean, intact beige/brown kraft paper sheet BEFORE clicking Start
 * (zero cracks, zero holes, zero torn edges).
 * Only AFTER `isTearing` becomes true, an organic irregular hand-ripped paper hole
 * tears outward from the exact center, revealing layered white/grey fibrous pulp edges,
 * curled kraft flaps with soft realistic shadows, and a bright white center opening
 * that seamlessly transitions into the next page.
 */
function TearTransition({ isTearing, onComplete }) {
  const canvasRef = useRef(null);
  const paperCanvasRef = useRef(null);
  const seedsRef = useRef(null);
  const rafRef = useRef(null);
  const completedRef = useRef(false);

  if (!seedsRef.current) {
    seedsRef.current = buildContourSeeds(164);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const drawIntactPaper = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (paperCanvasRef.current) {
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(paperCanvasRef.current, 0, 0, w, h);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Generate intact natural beige/brown kraft paper once per viewport size
      paperCanvasRef.current = createKraftPaperCanvas(
        Math.min(1152, Math.max(512, w)),
        Math.min(768, Math.max(384, h))
      );

      if (!isTearing) {
        drawIntactPaper();
      }
    };

    resize();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, [isTearing]);

  // Run the organic hand-ripping animation ONLY after Start is clicked
  useEffect(() => {
    if (!isTearing || completedRef.current) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const seeds = seedsRef.current;

    // Deterministic flying micro paper specks during the rip
    const specks = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + Math.sin(i * 5.7) * 0.25;
      return {
        angle,
        speed: 0.45 + (Math.sin(i * 11.3) * 0.5 + 0.5) * 0.9,
        size: 1.5 + (i % 4) * 1.1,
        rot: Math.sin(i * 3.9) * Math.PI,
      };
    });

    const startTime = performance.now();
    const duration = 2250; // Smooth ~2.25s hand-ripped reveal

    const renderRipFrame = (now) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const ease = ripEase(rawT);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxRadius = Math.hypot(cx, cy) * 1.24;

      // Subtle tactile hand-ripping micro tremble during the active tear burst
      const shakeDecay = Math.sin(rawT * Math.PI) * Math.max(0, 1 - rawT * 1.15);
      const shakeX = Math.sin(now * 0.062) * 2.4 * shakeDecay;
      const shakeY = Math.cos(now * 0.053) * 1.8 * shakeDecay;

      ctx.clearRect(0, 0, w, h);

      // Draw intact base kraft paper sheet first (never shows cracks before Start)
      if (paperCanvasRef.current) {
        ctx.drawImage(paperCanvasRef.current, shakeX, shakeY, w, h);
      }

      // Compute current organic torn hole radius
      const currentR = Math.max(4, maxRadius * Math.pow(ease, 1.08));
      // Slight natural horizontal elongation during the initial burst
      const aspectX = 1.0 + (1 - rawT) * 0.14;
      const aspectY = 1.0 - (1 - rawT) * 0.1;

      const whitePts = [];
      const plyPts = [];
      const kraftEdgePts = [];
      const curlOuterPts = [];

      for (let i = 0; i < seeds.length; i += 1) {
        const s = seeds[i];
        const cosA = Math.cos(s.theta);
        const sinA = Math.sin(s.theta);

        // Dynamic flutter on active tearing edge
        const flutter =
          Math.sin(rawT * 16 + i * 0.9) * 0.012 * Math.sin(rawT * Math.PI);

        const holeR = currentR * (s.baseR + flutter);
        const plyR = holeR + Math.min(34, currentR * s.plyOffset + 4 * ease);
        const pulpR = holeR + Math.min(58, currentR * s.pulpOffset + 9 * ease);
        const curlR =
          pulpR + s.curlStrength * Math.min(46, currentR * 0.095 + 10 * ease);

        whitePts.push({
          x: cx + shakeX + cosA * holeR * aspectX,
          y: cy + shakeY + sinA * holeR * aspectY,
        });
        plyPts.push({
          x: cx + shakeX + cosA * plyR * aspectX,
          y: cy + shakeY + sinA * plyR * aspectY,
        });
        kraftEdgePts.push({
          x: cx + shakeX + cosA * pulpR * aspectX,
          y: cy + shakeY + sinA * pulpR * aspectY,
        });
        curlOuterPts.push({
          x: cx + shakeX + cosA * curlR * aspectX,
          y: cy + shakeY + sinA * curlR * aspectY,
        });
      }

      // 1. Cast soft shadow onto the outer beige kraft paper from curled-back flaps
      ctx.save();
      tracePolygon(ctx, curlOuterPts);
      ctx.fillStyle = 'rgba(72, 48, 28, 0.22)';
      ctx.filter = `blur(${Math.round(8 + rawT * 10)}px)`;
      ctx.fill();
      ctx.restore();

      // 2. Slightly curled-back kraft paper lip layer (lighter sunlit beige gradient)
      ctx.save();
      tracePolygon(ctx, curlOuterPts);
      const lipGrad = ctx.createRadialGradient(
        cx,
        cy,
        currentR * 0.65,
        cx,
        cy,
        Math.max(12, currentR * 1.38)
      );
      lipGrad.addColorStop(0, '#c8ae8e');
      lipGrad.addColorStop(0.55, '#dfc9ad');
      lipGrad.addColorStop(1, '#a98967');
      ctx.fillStyle = lipGrad;
      ctx.shadowColor = 'rgba(42, 26, 14, 0.42)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 5;
      ctx.fill();
      ctx.restore();

      // 3. Exposed white/light-grey fibrous torn pulp rim (outer delamination layer)
      ctx.save();
      tracePolygon(ctx, kraftEdgePts);
      const pulpGrad = ctx.createRadialGradient(
        cx,
        cy,
        currentR * 0.72,
        cx,
        cy,
        Math.max(12, currentR * 1.24)
      );
      pulpGrad.addColorStop(0, '#f5f4f0');
      pulpGrad.addColorStop(0.7, '#e6e4de');
      pulpGrad.addColorStop(1, '#cbc6bc');
      ctx.fillStyle = pulpGrad;
      ctx.shadowColor = 'rgba(30, 22, 16, 0.36)';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();

      // 4. Secondary uneven grey-white torn inner paper ply
      ctx.save();
      tracePolygon(ctx, plyPts);
      ctx.fillStyle = '#d8d5ce';
      ctx.shadowColor = 'rgba(20, 16, 12, 0.25)';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.restore();

      // 5. Crisp hair-like paper fibers jutting outward along the torn inner edges
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < whitePts.length; i += 2) {
        const s = seeds[i];
        const pt = whitePts[i];
        const fLen = s.fiberLen * Math.min(1.4, 0.45 + ease * 1.0);
        const dirA = s.theta + Math.PI + s.fiberAngle;

        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(
          pt.x + Math.cos(dirA) * fLen,
          pt.y + Math.sin(dirA) * fLen
        );
        ctx.strokeStyle =
          i % 4 === 0 ? 'rgba(255, 255, 255, 0.92)' : 'rgba(218, 214, 206, 0.72)';
        ctx.lineWidth = i % 6 === 0 ? 1.4 : 0.85;
        ctx.stroke();
      }
      ctx.restore();

      // 6. Bright irregular white center opening with realistic recessed inner shadow
      ctx.save();
      tracePolygon(ctx, whitePts);
      const holeGrad = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.max(10, currentR * 1.08)
      );
      holeGrad.addColorStop(0, '#ffffff');
      holeGrad.addColorStop(0.76, '#fbfbfa');
      holeGrad.addColorStop(0.94, '#e5e3de');
      holeGrad.addColorStop(1, '#c8c4bc');
      ctx.fillStyle = holeGrad;
      ctx.fill();

      // Clip soft inner cast shadow falling inward from the upper-left torn kraft lip
      ctx.clip();
      ctx.strokeStyle = 'rgba(38, 28, 20, 0.34)';
      ctx.lineWidth = Math.max(8, 22 * (1 - rawT * 0.45));
      ctx.filter = 'blur(8px)';
      ctx.stroke();
      ctx.restore();

      // 7. Delicate torn paper flecks fluttering outward with the rip
      ctx.save();
      for (let i = 0; i < specks.length; i += 1) {
        const sp = specks[i];
        const dist = currentR * (0.4 + sp.speed * rawT * 0.95);
        const px = cx + Math.cos(sp.angle) * dist * aspectX;
        const py = cy + Math.sin(sp.angle) * dist * aspectY;
        const alpha = Math.sin(rawT * Math.PI) * 0.8;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(sp.rot + rawT * 4.2);
        ctx.fillStyle =
          i % 2 === 0
            ? `rgba(246, 244, 238, ${alpha})`
            : `rgba(210, 186, 154, ${alpha})`;
        ctx.fillRect(-sp.size * 0.5, -sp.size * 0.35, sp.size, sp.size * 0.7);
        ctx.restore();
      }
      ctx.restore();

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(renderRipFrame);
      } else {
        // Fill cleanly with white as the torn hole finishes overtaking the viewport
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        completedRef.current = true;
        onComplete?.();
      }
    };

    rafRef.current = requestAnimationFrame(renderRipFrame);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isTearing, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="paper-tear-canvas"
      aria-hidden="true"
    />
  );
}

export default TearTransition;
