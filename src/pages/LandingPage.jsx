import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import IsometricPipeline from '../components/effects/IsometricPipeline';
import OrbitalRingsBackdrop from '../components/effects/OrbitalRingsBackdrop';
import '../assets/styles/landing.css';

/**
 * LandingPage
 * Clean isometric full-stack data pipeline landing page:
 *  - Deep obsidian background (#05070d -> #0a0f1f) with technical grid & (+) crosshairs
 *  - Upper two-thirds open & dark for crisp focus on typography
 *  - Single bold white "DAKSHIN" <h1> + single glowing "ENTER PORTFOLIO" pill <button>
 *  - Wide symmetrical glassmorphic isometric architecture pipeline along the bottom
 */
function LandingPage() {
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const handleEnterClick = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    exitTimerRef.current = setTimeout(() => {
      navigate('/dashboard', { replace: true });
    }, 460);
  }, [isExiting, navigate]);

  return (
    <main className={`pipeline-landing${isExiting ? ' is-exiting' : ''}`}>
      {/* Faint technical square grid & (+) crosshair markers at intersections */}
      <div className="tech-grid-bg" aria-hidden="true" />
      <div className="tech-crosshairs" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={`ch-${i}`} className={`tech-plus tech-plus--${i + 1}`} />
        ))}
      </div>

      {/* Live rotating concentric orbital rings, aurora glow & wireframe prisms */}
      <OrbitalRingsBackdrop />

      {/* Centered typography & single interactive pill button in open upper-mid space */}
      <header className="pipeline-hero-content">
        <h1 className="pipeline-title">DAKSHIN</h1>

        <button
          type="button"
          className="pipeline-enter-btn"
          onClick={handleEnterClick}
          disabled={isExiting}
          aria-label="Enter portfolio"
        >
          ENTER PORTFOLIO
        </button>
      </header>

      {/* Wide symmetrical 3D isometric glassmorphic full-stack pipeline */}
      <IsometricPipeline />

      {/* Smooth fade transition into /dashboard */}
      <div className="pipeline-exit-veil" aria-hidden="true" />
    </main>
  );
}

export default LandingPage;
