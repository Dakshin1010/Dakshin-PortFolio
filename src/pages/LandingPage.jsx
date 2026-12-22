import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CrawlingSpider from '../components/effects/CrawlingSpider';
import '../assets/styles/landing.css';

/**
 * Continuous looping on-off-on-off electrical flicker keyframes
 * (never settles into a steady glow).
 */
const FLICKER_CYCLE_DURATION = 3.4;
const FLICKER_KEYFRAMES = [
  [0.0, 0.05],
  [0.14, 0.05],
  [0.2, 0.96],
  [0.28, 0.06],
  [0.39, 0.05],
  [0.45, 0.88],
  [0.52, 0.14],
  [0.58, 1.08],
  [0.66, 0.06],
  [0.88, 0.04],
  [0.95, 0.8],
  [1.12, 0.94],
  [1.22, 0.1],
  [1.3, 1.04],
  [1.56, 0.86],
  [1.64, 0.08],
  [1.82, 0.06],
  [1.9, 1.0],
  [1.98, 0.22],
  [2.06, 1.1],
  [2.32, 0.88],
  [2.4, 0.05],
  [2.64, 0.05],
  [2.72, 0.84],
  [2.82, 0.16],
  [2.9, 0.98],
  [3.12, 0.74],
  [3.22, 0.05],
  [3.4, 0.05],
];

function sampleFlicker(sec) {
  const t = sec % FLICKER_CYCLE_DURATION;
  for (let i = 0; i < FLICKER_KEYFRAMES.length - 1; i += 1) {
    const [t0, v0] = FLICKER_KEYFRAMES[i];
    const [t1, v1] = FLICKER_KEYFRAMES[i + 1];
    if (t >= t0 && t <= t1) {
      const u = (t - t0) / Math.max(0.001, t1 - t0);
      return v0 + (v1 - v0) * u;
    }
  }
  return 0.05;
}

/**
 * LandingPage
 * Uses the cleaned, watermark-free photorealistic basalt rock wall image
 * (`public/images/basalt-hero-bg.jpg`) with:
 * - Continuous looping electrical flicker modulating the center lantern & stone relief
 * - Large, aggressive dark spider crawling live across the rock crevices
 * - Interactive spiderweb "ENTER PORTFOLIO" hotspot near bottom center
 */
function LandingPage() {
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);

  const lanternPowerRef = useRef(0.08);
  const litMaskRef = useRef(null);
  const haloRef = useRef(null);
  const exitTimerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000;
      const microNoise =
        Math.sin(elapsed * 47.0) * 0.025 + Math.cos(elapsed * 29.0) * 0.02;
      const raw = sampleFlicker(elapsed);
      const power =
        raw < 0.12 ? raw : Math.max(0.04, Math.min(1.12, raw + microNoise));

      lanternPowerRef.current = power;

      // Darken / brighten the lantern & surrounding warm rock pool in sync
      if (litMaskRef.current) {
        litMaskRef.current.style.opacity = `${Math.max(0, Math.min(0.92, 1 - power))}`;
      }
      if (haloRef.current) {
        haloRef.current.style.opacity = `${Math.max(0, Math.min(0.9, power * 0.72))}`;
        const s = 0.86 + power * 0.2;
        haloRef.current.style.transform = `translate(-50%, -50%) scale(${s.toFixed(3)})`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const handleEnterClick = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    exitTimerRef.current = setTimeout(() => {
      navigate('/dashboard', { replace: true });
    }, 660);
  }, [isExiting, navigate]);

  return (
    <main className="landing-hero">
      {/* Full-bleed watermark-free photorealistic basalt rock wall */}
      <div className="hero-bg-image" aria-hidden="true" />

      {/* Dynamic shadow mask over the center lantern synced to continuous flicker */}
      <div ref={litMaskRef} className="lantern-flicker-mask" aria-hidden="true" />

      {/* Subtle warm amber bloom surge on electrical ON bursts */}
      <div ref={haloRef} className="lantern-flicker-halo" aria-hidden="true" />

      {/* Large, aggressive live dark spider crawling across rock crevices */}
      <CrawlingSpider lanternPowerRef={lanternPowerRef} />

      {/* Interactive ENTER PORTFOLIO hotspot aligned over the glowing bottom web */}
      <button
        type="button"
        className="web-enter-hotspot"
        onClick={handleEnterClick}
        disabled={isExiting}
        aria-label="Enter portfolio"
      >
        <span className="web-enter-hotspot__glow" aria-hidden="true" />
      </button>

      {/* Smooth exit fade veil into /dashboard */}
      <div
        className={`hero-exit-veil${isExiting ? ' is-active' : ''}`}
        aria-hidden="true"
      />
    </main>
  );
}

export default LandingPage;
