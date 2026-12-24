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
            fill="rgba(30, 41, 59, 0.34)"
            stroke="rgba(15, 23, 42, 0.62)"
            strokeWidth="1.5"
          />
          {/* Window strip */}
          <path
            d="M36 14 L50 11 Q66 9.5 82 14 L91 18 H32 Z"
            fill="rgba(249, 249, 247, 0.78)"
          />
          {/* Rooftop solar panel */}
          <path
            d="M46 8.5 L80 9.5 L78 13 L45 12 Z"
            fill="rgba(245, 158, 11, 0.72)"
            stroke="rgba(180, 83, 9, 0.85)"
            strokeWidth="1.15"
          />
          {/* Wheels */}
          <circle cx="34" cy="35" r="7.5" fill="rgba(15, 23, 42, 0.56)" stroke="rgba(15, 23, 42, 0.68)" strokeWidth="1.4" />
          <circle cx="34" cy="35" r="3" fill="rgba(249, 249, 247, 0.88)" />
          <circle cx="98" cy="35" r="7.5" fill="rgba(15, 23, 42, 0.56)" stroke="rgba(15, 23, 42, 0.68)" strokeWidth="1.4" />
          <circle cx="98" cy="35" r="3" fill="rgba(249, 249, 247, 0.88)" />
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
        <line x1="0" y1="138" x2="920" y2="138" stroke="rgba(15, 23, 42, 0.28)" strokeWidth="1.5" />

        {/* Minimalist swaying forest foliage behind the fence (sage-green / olive-slate) */}
        <g className="ag-foliage">
          {/* Small tree 1 (behind fence post x=710..760) */}
          <g className="foliage-sway-slow" style={{ animationDelay: '-0.6s' }}>
            <line x1="742" y1="138" x2="742" y2="76" stroke="rgba(74, 93, 78, 0.54)" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="742" cy="64" rx="22" ry="28" fill="rgba(116, 140, 118, 0.48)" />
            <ellipse cx="732" cy="70" rx="14" ry="18" fill="rgba(96, 120, 99, 0.42)" />
          </g>

          {/* Small tree 2 (taller, behind far-right fence x=840..895) */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-1.4s' }}>
            <line x1="862" y1="138" x2="862" y2="62" stroke="rgba(74, 93, 78, 0.56)" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="862" cy="48" rx="26" ry="34" fill="rgba(104, 130, 108, 0.52)" />
            <ellipse cx="874" cy="58" rx="15" ry="20" fill="rgba(85, 108, 90, 0.42)" />
          </g>

          {/* Small tree 3 (slender sapling between x=785..820) */}
          <g className="foliage-sway-slow" style={{ animationDelay: '-2.1s' }}>
            <line x1="802" y1="138" x2="802" y2="88" stroke="rgba(74, 93, 78, 0.5)" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="802" cy="78" rx="16" ry="22" fill="rgba(128, 150, 128, 0.48)" />
          </g>

          {/* Rounded shrub 1 (behind fence x=692..738) */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-0.9s' }}>
            <path d="M694 138 Q696 114 716 116 Q734 114 738 138 Z" fill="rgba(116, 140, 118, 0.52)" />
          </g>

          {/* Rounded shrub 2 (behind fence x=756..816) */}
          <g className="foliage-sway-slow" style={{ animationDelay: '-1.8s' }}>
            <path d="M756 138 Q760 112 784 114 Q808 110 816 138 Z" fill="rgba(96, 120, 99, 0.48)" />
          </g>

          {/* Rounded shrub 3 (right edge x=848..906) */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-0.3s' }}>
            <path d="M848 138 Q854 116 878 118 Q900 112 908 138 Z" fill="rgba(112, 136, 114, 0.5)" />
          </g>

          {/* Minimalist tall grass tufts */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-1.1s' }} stroke="rgba(85, 108, 90, 0.58)" strokeWidth="1.8" strokeLinecap="round" fill="none">
            <path d="M726 138 Q722 122 718 116" />
            <path d="M730 138 Q731 120 734 112" />
            <path d="M734 138 Q740 124 745 118" />
          </g>
          <g className="foliage-sway-slow" style={{ animationDelay: '-2.7s' }} stroke="rgba(85, 108, 90, 0.56)" strokeWidth="1.8" strokeLinecap="round" fill="none">
            <path d="M826 138 Q822 120 816 112" />
            <path d="M830 138 Q831 118 834 108" />
            <path d="M835 138 Q842 122 848 115" />
          </g>
        </g>

        {/* Forest boundary fence line on the right */}
        <g stroke="rgba(15, 23, 42, 0.38)" strokeWidth="1.8" strokeLinecap="round">
          <line x1="650" y1="138" x2="650" y2="92" />
          <line x1="710" y1="138" x2="710" y2="92" />
          <line x1="770" y1="138" x2="770" y2="92" />
          <line x1="830" y1="138" x2="830" y2="92" />
          <line x1="890" y1="138" x2="890" y2="92" />
          <line x1="642" y1="104" x2="905" y2="104" strokeWidth="1.3" />
          <line x1="642" y1="120" x2="905" y2="120" strokeWidth="1.3" />
        </g>

        {/* Edge-AI sensor pole mounted at the boundary */}
        <g>
          <line x1="680" y1="138" x2="680" y2="54" stroke="rgba(15, 23, 42, 0.56)" strokeWidth="2.6" strokeLinecap="round" />
          {/* Solar cap */}
          <rect x="668" y="47" width="24" height="5" rx="1.5" fill="rgba(15, 23, 42, 0.58)" />
          {/* Sensor node head */}
          <circle cx="680" cy="60" r="4.5" fill="rgba(2, 132, 199, 0.82)" className="ag-node-led" />

          {/* Radiating acoustic deterrent soundwave ripples */}
          <circle cx="680" cy="60" r="10" className="ag-ripple ag-ripple--1" />
          <circle cx="680" cy="60" r="10" className="ag-ripple ag-ripple--2" />
          <circle cx="680" cy="60" r="10" className="ag-ripple ag-ripple--3" />
        </g>

        {/* Minimalist wild elephant silhouette subtly stepping closer to fence */}
        <g className="ag-elephant">
          <g fill="rgba(30, 41, 59, 0.48)">
            {/* Body */}
            <ellipse cx="536" cy="103" rx="28" ry="18" />
            {/* Head */}
            <circle cx="566" cy="94" r="12.5" />
            {/* Ear */}
            <ellipse cx="558" cy="94" rx="7.5" ry="10.5" fill="rgba(30, 41, 59, 0.36)" />
            {/* Trunk */}
            <path
              d="M576 96 Q586 102 584 118 Q583 125 577 125"
              stroke="rgba(30, 41, 59, 0.54)"
              strokeWidth="5.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Tusk */}
            <path d="M574 102 Q582 106 588 103" stroke="rgba(249, 249, 247, 0.88)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Legs */}
            <rect x="516" y="114" width="8.5" height="24" rx="3.5" />
            <rect x="530" y="116" width="8" height="22" rx="3.5" />
            <rect x="546" y="114" width="8.5" height="24" rx="3.5" />
            <rect x="557" y="116" width="7.5" height="22" rx="3.5" />
            {/* Tail */}
            <path d="M509 102 Q502 108 504 118" stroke="rgba(30, 41, 59, 0.5)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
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

export function OrbitalSmartEnvVisual() {
  return (
    <div className="orb-vis orb-vis--smart-env" aria-hidden="true">
      {/* Scene 1 (0s–2s): Rain droplets & soft puddle ripples */}
      <svg
        className="orb-env-scene orb-env-scene--rain"
        viewBox="0 0 220 140"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g className="orb-rain-drops" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round">
          <line x1="58" y1="14" x2="50" y2="38" className="orb-drop orb-drop--1" />
          <line x1="92" y1="6" x2="84" y2="30" className="orb-drop orb-drop--2" />
          <line x1="126" y1="18" x2="118" y2="42" className="orb-drop orb-drop--3" />
          <line x1="158" y1="8" x2="150" y2="32" className="orb-drop orb-drop--4" />
          <line x1="188" y1="22" x2="180" y2="46" className="orb-drop orb-drop--5" />
          <line x1="74" y1="36" x2="66" y2="58" className="orb-drop orb-drop--6" />
          <line x1="142" y1="38" x2="134" y2="60" className="orb-drop orb-drop--7" />
        </g>
        {/* Puddle ripples */}
        <g stroke="#0369a1" strokeWidth="1.8" fill="none">
          <ellipse cx="78" cy="108" rx="22" ry="6" className="orb-puddle orb-puddle--1" />
          <ellipse cx="148" cy="112" rx="26" ry="7" className="orb-puddle orb-puddle--2" />
          <ellipse cx="114" cy="120" rx="18" ry="5" className="orb-puddle orb-puddle--3" />
        </g>
      </svg>

      {/* Scene 2 (2s–4s): Power / current passing */}
      <svg
        className="orb-env-scene orb-env-scene--power"
        viewBox="0 0 220 140"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Subtle base wire */}
        <path
          d="M16 86 H68 L84 58 L104 104 L122 66 L136 86 H208"
          stroke="rgba(2, 132, 199, 0.34)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Animated dashed current line */}
        <path
          d="M16 86 H68 L84 58 L104 104 L122 66 L136 86 H208"
          stroke="#f59e0b"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="16 14"
          className="orb-current-flow"
        />
        {/* Glowing amber/blue electric bolt */}
        <path
          d="M150 18 L128 54 H144 L137 82 L166 44 H149 L150 18 Z"
          fill="rgba(245, 158, 11, 0.65)"
          stroke="#0284c7"
          strokeWidth="2.2"
          strokeLinejoin="round"
          className="orb-bolt-pulse"
        />
      </svg>

      {/* Scene 3 (4s–6s): Pollution / smoke rising from exhaust chimney */}
      <svg
        className="orb-env-scene orb-env-scene--smoke"
        viewBox="0 0 220 140"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Chimney / exhaust stack */}
        <path
          d="M128 128 L134 78 H160 L166 128 Z"
          fill="rgba(51, 65, 85, 0.62)"
          stroke="rgba(30, 41, 59, 0.8)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="131" y="72" width="32" height="7" rx="2" fill="rgba(30, 41, 59, 0.78)" />
        {/* Rising dark charcoal smoke puffs */}
        <circle cx="147" cy="64" r="10" fill="rgba(71, 85, 105, 0.68)" className="orb-puff orb-puff--1" />
        <circle cx="158" cy="54" r="13" fill="rgba(51, 65, 85, 0.6)" className="orb-puff orb-puff--2" />
        <circle cx="142" cy="44" r="15" fill="rgba(71, 85, 105, 0.52)" className="orb-puff orb-puff--3" />
        <circle cx="164" cy="34" r="12" fill="rgba(100, 116, 139, 0.45)" className="orb-puff orb-puff--4" />
      </svg>

      {/* Scene 4 (6s–8s): Drainage water level gauge / pipe */}
      <svg
        className="orb-env-scene orb-env-scene--drainage"
        viewBox="0 0 220 140"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Horizontal drainage pipe outline */}
        <rect
          x="32"
          y="58"
          width="162"
          height="54"
          rx="12"
          fill="rgba(226, 232, 240, 0.55)"
          stroke="rgba(30, 41, 59, 0.58)"
          strokeWidth="2.4"
        />
        {/* Rising teal-blue water level clip */}
        <defs>
          <clipPath id="orbDrainClip">
            <rect x="34" y="60" width="158" height="50" rx="10" />
          </clipPath>
        </defs>
        <g clipPath="url(#orbDrainClip)">
          <g className="orb-water-rise">
            <path
              d="M24 90 Q46 82 68 90 T112 90 T156 90 T200 90 V130 H24 Z"
              fill="rgba(14, 165, 233, 0.62)"
            />
            <path
              d="M24 92 Q46 86 68 92 T112 92 T156 92 T200 92"
              stroke="#0d9488"
              strokeWidth="2.4"
              fill="none"
            />
          </g>
        </g>
        {/* Threshold gauge ticks */}
        <line x1="176" y1="68" x2="188" y2="68" stroke="rgba(15, 23, 42, 0.62)" strokeWidth="2" strokeLinecap="round" />
        <line x1="176" y1="84" x2="188" y2="84" stroke="rgba(15, 23, 42, 0.62)" strokeWidth="2" strokeLinecap="round" />
        <line x1="176" y1="100" x2="188" y2="100" stroke="rgba(15, 23, 42, 0.62)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function OrbitalEasyEvVisual() {
  return (
    <div className="orb-vis orb-vis--easy-ev" aria-hidden="true">
      {/* Richer warm amber/gold sun */}
      <div className="orb-ev-sun">
        <span className="orb-ev-sun__halo" />
        <span className="orb-ev-sun__core" />
      </div>

      {/* Crisp dashed sun rays streaming toward the rooftop solar car */}
      <svg
        className="orb-ev-rays"
        viewBox="0 0 330 242"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <line x1="274" y1="58" x2="152" y2="164" className="orb-ev-ray orb-ev-ray--1" />
        <line x1="282" y1="66" x2="196" y2="164" className="orb-ev-ray orb-ev-ray--2" />
        <line x1="264" y1="62" x2="112" y2="164" className="orb-ev-ray orb-ev-ray--3" />
      </svg>

      {/* Road track line */}
      <div className="orb-ev-track" />

      {/* Higher-contrast solar EV car */}
      <div className="orb-ev-car-runner">
        <svg className="orb-ev-car-svg" viewBox="0 0 132 48" fill="none">
          <ellipse cx="62" cy="11" rx="28" ry="7" fill="rgba(245, 158, 11, 0.62)" className="orb-ev-roof-glow" />
          <path
            d="M12 32 L17 20 Q22 14 34 13 L50 9 Q69 7 86 13 L104 19 Q118 22 120 29 L120 34 H12 Z"
            fill="rgba(30, 41, 59, 0.42)"
            stroke="rgba(15, 23, 42, 0.85)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M36 14 L50 11 Q66 9.5 82 14 L91 18 H32 Z"
            fill="rgba(255, 255, 255, 0.86)"
            stroke="rgba(15, 23, 42, 0.32)"
            strokeWidth="1"
          />
          <path
            d="M46 8.5 L80 9.5 L78 13 L45 12 Z"
            fill="rgba(245, 158, 11, 0.92)"
            stroke="#b45309"
            strokeWidth="1.2"
          />
          <circle cx="34" cy="35" r="7.5" fill="rgba(15, 23, 42, 0.78)" stroke="#0f172a" strokeWidth="1.6" />
          <circle cx="34" cy="35" r="3" fill="#f8fafc" />
          <circle cx="98" cy="35" r="7.5" fill="rgba(15, 23, 42, 0.78)" stroke="#0f172a" strokeWidth="1.6" />
          <circle cx="98" cy="35" r="3" fill="#f8fafc" />
        </svg>
      </div>
    </div>
  );
}

export function OrbitalAcoustiGuardVisual() {
  return (
    <div className="orb-vis orb-vis--acoustiguard" aria-hidden="true">
      <svg
        className="orb-ag-svg"
        viewBox="0 0 330 242"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Ground horizon */}
        <line x1="22" y1="196" x2="314" y2="196" stroke="rgba(15, 23, 42, 0.34)" strokeWidth="2" strokeLinecap="round" />

        {/* Minimalist swaying forest foliage behind the fence (sage-green / olive-slate) */}
        <g className="orb-ag-foliage">
          {/* Small tree 1 behind fence */}
          <g className="foliage-sway-slow" style={{ animationDelay: '-0.8s' }}>
            <line x1="274" y1="196" x2="274" y2="134" stroke="rgba(74, 93, 78, 0.56)" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="274" cy="122" rx="18" ry="26" fill="rgba(116, 140, 118, 0.5)" />
            <ellipse cx="265" cy="129" rx="11" ry="15" fill="rgba(96, 120, 99, 0.42)" />
          </g>

          {/* Small tree 2 on far right */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-1.6s' }}>
            <line x1="304" y1="196" x2="304" y2="122" stroke="rgba(74, 93, 78, 0.56)" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="304" cy="108" rx="18" ry="28" fill="rgba(104, 130, 108, 0.52)" />
          </g>

          {/* Shrubs behind fence */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-0.4s' }}>
            <path d="M250 196 Q254 174 270 176 Q284 174 288 196 Z" fill="rgba(116, 140, 118, 0.54)" />
          </g>
          <g className="foliage-sway-slow" style={{ animationDelay: '-2.0s' }}>
            <path d="M278 196 Q284 176 298 178 Q312 174 316 196 Z" fill="rgba(96, 120, 99, 0.48)" />
          </g>

          {/* Tall grass tuft */}
          <g className="foliage-sway-alt" style={{ animationDelay: '-1.2s' }} stroke="rgba(85, 108, 90, 0.58)" strokeWidth="1.8" strokeLinecap="round" fill="none">
            <path d="M262 196 Q258 180 254 172" />
            <path d="M266 196 Q267 178 270 170" />
            <path d="M270 196 Q275 182 279 175" />
          </g>
        </g>

        {/* Boundary fence line on the right */}
        <g stroke="rgba(30, 41, 59, 0.56)" strokeWidth="2.4" strokeLinecap="round">
          <line x1="226" y1="196" x2="226" y2="132" />
          <line x1="262" y1="196" x2="262" y2="132" />
          <line x1="298" y1="196" x2="298" y2="132" />
          <line x1="216" y1="150" x2="308" y2="150" strokeWidth="1.8" />
          <line x1="216" y1="172" x2="308" y2="172" strokeWidth="1.8" />
        </g>

        {/* Acoustic deterrent sensor pole right beside the fence */}
        <g>
          <line x1="244" y1="196" x2="244" y2="86" stroke="rgba(15, 23, 42, 0.78)" strokeWidth="3.2" strokeLinecap="round" />
          {/* Solar cap */}
          <rect x="228" y="76" width="32" height="7" rx="2" fill="rgba(15, 23, 42, 0.8)" />
          {/* Sensor node head */}
          <circle cx="244" cy="96" r="6" fill="#0284c7" className="orb-ag-led" />

          {/* Pulsing blue ripple rings */}
          <circle cx="244" cy="96" r="10" className="orb-ag-ripple orb-ag-ripple--1" />
          <circle cx="244" cy="96" r="10" className="orb-ag-ripple orb-ag-ripple--2" />
          <circle cx="244" cy="96" r="10" className="orb-ag-ripple orb-ag-ripple--3" />
        </g>

        {/* Prominent, centered-right wild elephant (~1.4× larger, high contrast, never clipped) */}
        <g className="orb-ag-elephant" transform="translate(86, 86) scale(1.4)">
          <g fill="rgba(30, 41, 59, 0.82)">
            {/* Body */}
            <ellipse cx="44" cy="48" rx="28" ry="18" />
            {/* Head */}
            <circle cx="72" cy="39" r="13" />
            {/* Ear (subtle contrast cutout) */}
            <ellipse cx="63" cy="40" rx="8" ry="11" fill="rgba(51, 65, 85, 0.9)" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="1" />
            {/* Trunk */}
            <path
              d="M82 41 Q92 47 90 62 Q89 68 83 68"
              stroke="rgba(30, 41, 59, 0.88)"
              strokeWidth="5.4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Crisp white tusk */}
            <path d="M80 46 Q89 51 95 47" stroke="#f8fafc" strokeWidth="2.1" strokeLinecap="round" fill="none" />
            {/* Legs */}
            <rect x="24" y="57" width="8.5" height="22" rx="3.5" />
            <rect x="38" y="59" width="8" height="20" rx="3.5" />
            <rect x="54" y="57" width="8.5" height="22" rx="3.5" />
            <rect x="65" y="59" width="7.5" height="20" rx="3.5" />
            {/* Tail */}
            <path d="M17 47 Q10 53 12 62" stroke="rgba(30, 41, 59, 0.8)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            {/* Eye */}
            <circle cx="76" cy="35" r="1.4" fill="#f8fafc" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function OrbitalProjectVisual({ projectId }) {
  if (projectId === 'smart-environment') return <OrbitalSmartEnvVisual />;
  if (projectId === 'easy-ev') return <OrbitalEasyEvVisual />;
  if (projectId === 'acoustiguard-ai') return <OrbitalAcoustiGuardVisual />;
  return null;
}

export function ProjectVisual({ projectId }) {
  if (projectId === 'easy-ev') return <EasyEvVisual />;
  if (projectId === 'acoustiguard-ai') return <AcoustiGuardVisual />;
  return null;
}

export default ProjectVisual;
