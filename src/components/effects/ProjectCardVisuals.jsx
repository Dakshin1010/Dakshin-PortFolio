import React from 'react';

/**
 * ProjectCardVisuals
 * Subtle, editorial, GPU-accelerated SVG ambient animations clipped inside each
 * project card behind the typography (z-index: 0, pointer-events: none).
 * Animations run only while `.projects-section.is-visible` is active and pause
 * under `prefers-reduced-motion`.
 */
export function SmartEnvVisual() {
  const rainDrops = [
    { x: 58, delay: '0s', dur: '1.55s', len: 30 },
    { x: 63, delay: '-0.7s', dur: '1.75s', len: 26 },
    { x: 68, delay: '-0.25s', dur: '1.45s', len: 34 },
    { x: 72, delay: '-1.1s', dur: '1.85s', len: 28 },
    { x: 76, delay: '-0.45s', dur: '1.6s', len: 32 },
    { x: 80, delay: '-1.3s', dur: '1.7s', len: 26 },
    { x: 84, delay: '-0.85s', dur: '1.5s', len: 32 },
    { x: 88, delay: '-0.15s', dur: '1.65s', len: 28 },
    { x: 92, delay: '-1.05s', dur: '1.8s', len: 30 },
    { x: 96, delay: '-0.6s', dur: '1.55s', len: 26 },
    { x: 46, delay: '-0.9s', dur: '1.9s', len: 24 },
    { x: 52, delay: '-0.35s', dur: '1.7s', len: 28 },
    { x: 66, delay: '-1.45s', dur: '1.6s', len: 30 },
    { x: 78, delay: '-0.1s', dur: '1.5s', len: 34 },
    { x: 86, delay: '-1.25s', dur: '1.75s', len: 26 },
  ];

  return (
    <div className="proj-visual proj-visual--smart-env" aria-hidden="true">
      {/* 1. Distinct angled rain streaks (Weather Forecasting) */}
      <div className="rain-layer">
        {rainDrops.map((drop, i) => (
          <span
            key={`rain-${i}`}
            className="rain-streak"
            style={{
              left: `${drop.x}%`,
              height: `${drop.len}px`,
              animationDelay: drop.delay,
              animationDuration: drop.dur,
            }}
          />
        ))}
      </div>

      {/* 2. Richer slate-gray rising smoke wisps (Population Insights) */}
      <div className="smoke-layer">
        <span className="smoke-wisp smoke-wisp--1" />
        <span className="smoke-wisp smoke-wisp--2" />
        <span className="smoke-wisp smoke-wisp--3" />
        <span className="smoke-wisp smoke-wisp--4" />
      </div>

      {/* 3. Crisp glowing lightning bolts & electric arc (Power Fluctuation Monitor) */}
      <svg
        className="spark-bolt spark-bolt--1"
        viewBox="0 0 42 62"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M25 2 L8 33 H20 L15 60 L35 26 H23 L25 2 Z"
          stroke="#0284c7"
          strokeWidth="2.1"
          fill="rgba(245, 158, 11, 0.34)"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="spark-bolt spark-bolt--2"
        viewBox="0 0 36 52"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M21 2 L7 27 H17 L13 50 L29 22 H19 L21 2 Z"
          stroke="#f59e0b"
          strokeWidth="2"
          fill="rgba(14, 165, 233, 0.28)"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="spark-arc"
        viewBox="0 0 120 26"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <polyline
          points="2,14 20,6 34,20 52,5 68,21 86,8 102,17 118,10"
          stroke="#0284c7"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function EasyEvVisual() {
  return (
    <div className="proj-visual proj-visual--easy-ev" aria-hidden="true">
      {/* Glowing amber sun tucked cleanly below the "02" card index */}
      <div className="ev-sun">
        <span className="ev-sun__halo" />
        <span className="ev-sun__core" />
      </div>

      {/* Dotted golden solar energy rays streaming downward */}
      <svg
        className="ev-rays-svg"
        viewBox="0 0 1000 320"
        fill="none"
        preserveAspectRatio="none"
      >
        <line x1="885" y1="92" x2="640" y2="292" className="ev-ray ev-ray--1" />
        <line x1="896" y1="98" x2="725" y2="292" className="ev-ray ev-ray--2" />
        <line x1="874" y1="98" x2="545" y2="292" className="ev-ray ev-ray--3" />
      </svg>

      {/* Bottom track line */}
      <div className="ev-track" />

      {/* Full-width GPU runner lane so the EV car glides cleanly across any card width */}
      <div className="ev-car-runner">
        <svg className="ev-car-svg" viewBox="0 0 132 48" fill="none">
          {/* Subtle rooftop solar charge glow */}
          <ellipse cx="62" cy="11" rx="26" ry="6.5" fill="rgba(245, 158, 11, 0.42)" className="ev-roof-glow" />
          {/* Car body silhouette */}
          <path
            d="M12 32 L17 20 Q22 14 34 13 L50 9 Q69 7 86 13 L104 19 Q118 22 120 29 L120 34 H12 Z"
            fill="rgba(20, 20, 24, 0.18)"
            stroke="rgba(20, 20, 24, 0.36)"
            strokeWidth="1.25"
          />
          {/* Window strip */}
          <path
            d="M36 14 L50 11 Q66 9.5 82 14 L91 18 H32 Z"
            fill="rgba(249, 249, 247, 0.6)"
          />
          {/* Rooftop solar panel */}
          <path
            d="M46 8.5 L80 9.5 L78 13 L45 12 Z"
            fill="rgba(245, 158, 11, 0.5)"
            stroke="rgba(217, 119, 6, 0.68)"
            strokeWidth="1"
          />
          {/* Wheels */}
          <circle cx="34" cy="35" r="7.5" fill="rgba(20, 20, 24, 0.28)" stroke="rgba(20, 20, 24, 0.44)" strokeWidth="1.25" />
          <circle cx="34" cy="35" r="3" fill="rgba(249, 249, 247, 0.78)" />
          <circle cx="98" cy="35" r="7.5" fill="rgba(20, 20, 24, 0.28)" stroke="rgba(20, 20, 24, 0.44)" strokeWidth="1.25" />
          <circle cx="98" cy="35" r="3" fill="rgba(249, 249, 247, 0.78)" />
        </svg>
      </div>
    </div>
  );
}

export function AcoustiGuardVisual() {
  return (
    <div className="proj-visual proj-visual--acoustiguard" aria-hidden="true">
      <svg
        className="ag-scene-svg"
        viewBox="0 0 920 150"
        fill="none"
        preserveAspectRatio="xMaxYMax slice"
      >
        {/* Subtle ground horizon */}
        <line x1="0" y1="138" x2="920" y2="138" stroke="rgba(17, 17, 17, 0.1)" strokeWidth="1.2" />

        {/* Forest boundary fence line on the right */}
        <g stroke="rgba(17, 17, 17, 0.16)" strokeWidth="1.6" strokeLinecap="round">
          <line x1="650" y1="138" x2="650" y2="92" />
          <line x1="710" y1="138" x2="710" y2="92" />
          <line x1="770" y1="138" x2="770" y2="92" />
          <line x1="830" y1="138" x2="830" y2="92" />
          <line x1="890" y1="138" x2="890" y2="92" />
          <line x1="642" y1="104" x2="905" y2="104" strokeWidth="1.1" />
          <line x1="642" y1="120" x2="905" y2="120" strokeWidth="1.1" />
        </g>

        {/* Edge-AI sensor pole mounted at the boundary */}
        <g>
          <line x1="680" y1="138" x2="680" y2="54" stroke="rgba(17, 17, 17, 0.28)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Solar cap */}
          <rect x="668" y="47" width="24" height="5" rx="1.5" fill="rgba(20, 20, 24, 0.26)" />
          {/* Sensor node head */}
          <circle cx="680" cy="60" r="4.5" fill="rgba(14, 165, 233, 0.55)" className="ag-node-led" />

          {/* Radiating acoustic deterrent soundwave ripples */}
          <circle cx="680" cy="60" r="10" className="ag-ripple ag-ripple--1" />
          <circle cx="680" cy="60" r="10" className="ag-ripple ag-ripple--2" />
          <circle cx="680" cy="60" r="10" className="ag-ripple ag-ripple--3" />
        </g>

        {/* Minimalist wild elephant silhouette subtly stepping closer to fence */}
        <g className="ag-elephant">
          <g fill="rgba(20, 20, 24, 0.14)">
            {/* Body */}
            <ellipse cx="536" cy="103" rx="28" ry="18" />
            {/* Head */}
            <circle cx="566" cy="94" r="12.5" />
            {/* Ear */}
            <ellipse cx="558" cy="94" rx="7.5" ry="10.5" fill="rgba(20, 20, 24, 0.1)" />
            {/* Trunk */}
            <path
              d="M576 96 Q586 102 584 118 Q583 125 577 125"
              stroke="rgba(20, 20, 24, 0.16)"
              strokeWidth="5.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Tusk */}
            <path d="M574 102 Q582 106 588 103" stroke="rgba(249, 249, 247, 0.65)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {/* Legs */}
            <rect x="516" y="114" width="8.5" height="24" rx="3.5" />
            <rect x="530" y="116" width="8" height="22" rx="3.5" />
            <rect x="546" y="114" width="8.5" height="24" rx="3.5" />
            <rect x="557" y="116" width="7.5" height="22" rx="3.5" />
            {/* Tail */}
            <path d="M509 102 Q502 108 504 118" stroke="rgba(20, 20, 24, 0.15)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function SmartEnvMiniVisual({ kind }) {
  if (kind === 'weather') {
    const drops = [
      { x: 10, delay: '0s', dur: '1.25s', len: 24 },
      { x: 22, delay: '-0.55s', dur: '1.4s', len: 20 },
      { x: 35, delay: '-0.2s', dur: '1.15s', len: 26 },
      { x: 48, delay: '-0.85s', dur: '1.35s', len: 22 },
      { x: 61, delay: '-0.4s', dur: '1.2s', len: 28 },
      { x: 74, delay: '-1.0s', dur: '1.3s', len: 22 },
      { x: 86, delay: '-0.65s', dur: '1.18s', len: 26 },
      { x: 94, delay: '-0.12s', dur: '1.38s', len: 20 },
    ];
    return (
      <div className="mini-vis mini-vis--weather" aria-hidden="true">
        {drops.map((d, i) => (
          <span
            key={`md-${i}`}
            className="mini-rain-drop"
            style={{
              left: `${d.x}%`,
              height: `${d.len}px`,
              animationDelay: d.delay,
              animationDuration: d.dur,
            }}
          />
        ))}
      </div>
    );
  }

  if (kind === 'power') {
    return (
      <div className="mini-vis mini-vis--power" aria-hidden="true">
        {/* Horizontal electric wire with flowing current pulse */}
        <svg className="mini-wire-svg" viewBox="0 0 240 60" fill="none" preserveAspectRatio="none">
          <path
            d="M0 36 H54 L66 22 L80 46 L94 26 L106 36 H240"
            stroke="rgba(14, 165, 233, 0.25)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M0 36 H54 L66 22 L80 46 L94 26 L106 36 H240"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeLinejoin="round"
            className="mini-current-pulse mini-current-pulse--amber"
          />
          <path
            d="M0 36 H54 L66 22 L80 46 L94 26 L106 36 H240"
            stroke="#0284c7"
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="mini-current-pulse mini-current-pulse--cyan"
          />
        </svg>

        {/* Crisp periodic voltage spike lightning bolt */}
        <svg className="mini-bolt" viewBox="0 0 32 46" fill="none">
          <path
            d="M19 2 L6 24 H15 L12 44 L26 20 H17 L19 2 Z"
            stroke="#0284c7"
            strokeWidth="1.6"
            fill="rgba(245, 158, 11, 0.48)"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (kind === 'smoke') {
    return (
      <div className="mini-vis mini-vis--smoke" aria-hidden="true">
        <span className="mini-smoke-puff mini-smoke-puff--1" />
        <span className="mini-smoke-puff mini-smoke-puff--2" />
        <span className="mini-smoke-puff mini-smoke-puff--3" />
        <span className="mini-smoke-puff mini-smoke-puff--4" />
      </div>
    );
  }

  if (kind === 'drainage') {
    return (
      <div className="mini-vis mini-vis--drainage" aria-hidden="true">
        <div className="mini-tank-shell">
          <div className="mini-tank-fill">
            <span className="mini-tank-wave" />
          </div>
          <span className="mini-tank-threshold" />
        </div>
      </div>
    );
  }

  return null;
}

export function ProjectVisual({ projectId }) {
  if (projectId === 'easy-ev') return <EasyEvVisual />;
  if (projectId === 'acoustiguard-ai') return <AcoustiGuardVisual />;
  return null;
}

export default ProjectVisual;
