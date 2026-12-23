import React from 'react';

/**
 * Reusable 5-pass cylindrical 3D translucent glass pipe.
 * Renders soft outer bloom -> translucent glass body -> recessed hollow core ->
 * crisp top specular rim -> live flowing glowing energy pulse inside.
 */
function GlassPipe({ d, width = 34, pulseClass = '', pulseColor = '#00f5ff', returnClass = '', returnColor = '#8b5cf6' }) {
  return (
    <g strokeLinecap="round" fill="none">
      {/* 1. Wide ambient floor/air bloom */}
      <path d={d} stroke={pulseColor} strokeWidth={width * 1.48} opacity="0.12" filter="url(#heavyBloom)" />
      {/* 2. Main translucent glass cylinder body */}
      <path d={d} stroke="url(#pipeCylinderGrad)" strokeWidth={width} opacity="0.58" />
      {/* 3. Subtle dark recessed hollow interior for real 3D tube depth */}
      <path d={d} stroke="rgba(6, 16, 36, 0.56)" strokeWidth={width * 0.6} />
      {/* 4. Bright cyan/white outer glass rim borders */}
      <path d={d} stroke="rgba(165, 243, 252, 0.55)" strokeWidth={width} strokeDasharray="1 0" opacity="0.18" />
      <path d={d} transform="translate(0, -6)" stroke="rgba(232, 248, 255, 0.68)" strokeWidth="2.2" opacity="0.72" />
      <path d={d} transform="translate(0, 7)" stroke="rgba(139, 92, 246, 0.5)" strokeWidth="1.6" opacity="0.65" />
      {/* 5. Live glowing energy pulses flowing smoothly INSIDE the tube */}
      <path d={d} stroke={pulseColor} strokeWidth={Math.max(4, width * 0.16)} className={`pipe-pulse ${pulseClass}`} filter="url(#neonLineGlow)" />
      {returnClass && (
        <path d={d} stroke={returnColor} strokeWidth={Math.max(2.6, width * 0.1)} className={`pipe-pulse ${returnClass}`} filter="url(#neonLineGlow)" />
      )}
    </g>
  );
}

/**
 * Multi-ring 3D flange collar joint mounted onto curved glass pipes.
 */
function PipeCollar({ cx, cy, angle = 0, rx = 9, ry = 20, stroke = '#7dd3fc' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="rgba(18, 48, 88, 0.65)" stroke={stroke} strokeWidth="2.0" />
      <ellipse cx="-4" cy="0" rx={rx * 0.72} ry={ry * 0.88} fill="none" stroke="rgba(224, 248, 255, 0.7)" strokeWidth="1.2" />
    </g>
  );
}

/**
 * Frosted 3D isometric glass slab with deep bevel shading & crisp top specular rim.
 */
function IsoSlab({ cx, cy, rx = 64, ry = 32, depth = 14, fillTop = 'url(#slabTopGrad)', strokeTop = '#7ceeff', opacity = 1, className = '' }) {
  const top = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
  const left = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
  const right = `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + depth} ${cx},${cy + ry + depth}`;
  // Crisp front-leading specular highlight edge
  const rim = `${cx - rx},${cy} ${cx},${cy - ry} ${cx + rx},${cy}`;

  return (
    <g opacity={opacity} className={className}>
      <polygon points={left} fill="url(#slabLeftGrad)" stroke={strokeTop} strokeWidth="0.95" strokeOpacity="0.72" />
      <polygon points={right} fill="url(#slabRightGrad)" stroke="#a78bfa" strokeWidth="0.95" strokeOpacity="0.72" />
      <polygon points={top} fill={fillTop} stroke={strokeTop} strokeWidth="1.45" />
      {/* Bright upper specular bevel highlight */}
      <polyline points={rim} fill="none" stroke="rgba(232, 252, 255, 0.88)" strokeWidth="1.4" />
      {/* Inner frosted sheen line */}
      <line x1={cx - rx * 0.58} y1={cy - ry * 0.1} x2={cx + rx * 0.25} y2={cy - ry * 0.52} stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.2" />
    </g>
  );
}

/**
 * Stacked multi-tier frosted glass database/server tower casting a rich
 * ambient drop-glow onto the obsidian floor grid + subtle vertical light shaft.
 */
function GlassSlabStack({ cx, cy, rx = 64, ry = 32, tiers = 3, gap = 15, nodeClass = '' }) {
  return (
    <g className={`iso-node ${nodeClass}`}>
      {/* Strong soft ambient drop-glow cast onto floor grid */}
      <ellipse
        cx={cx}
        cy={cy + 36}
        rx={rx * 1.48}
        ry={ry * 1.28}
        fill="url(#stackGlow)"
        filter="url(#heavyBloom)"
        className="iso-node__floor-glow"
      />
      {/* Subtle vertical luminous light shaft rising behind stack */}
      <rect
        x={cx - rx * 0.72}
        y={cy - 110}
        width={rx * 1.44}
        height={118}
        fill="url(#verticalBeamGrad)"
        opacity="0.45"
      />
      {Array.from({ length: tiers }, (_, i) => {
        const y = cy + (tiers - 1 - i) * gap - (tiers - 1) * gap * 0.5;
        const isTop = i === tiers - 1;
        return (
          <IsoSlab
            key={`tier-${i}`}
            cx={cx}
            cy={y}
            rx={rx}
            ry={ry}
            depth={10}
            fillTop={isTop ? 'url(#slabTopBrightGrad)' : 'url(#slabTopGrad)'}
            strokeTop={isTop ? '#8ff4ff' : '#7b8dff'}
            opacity={0.78 + i * 0.11}
            className={isTop ? 'iso-slab-top' : ''}
          />
        );
      })}
    </g>
  );
}

/**
 * Hyper-detailed isometric microchip processor with glowing IC pins along
 * ALL FOUR angled edges, inner etched die traces, and strong contact glow.
 */
function IsoMicrochip({ cx, cy, mirror = false, nodeClass = '' }) {
  const rx = 56;
  const ry = 28;
  const steps = [-0.66, -0.4, -0.14, 0.14, 0.4, 0.66];
  const pinColor = mirror ? '#a78bfa' : '#38f0ff';

  return (
    <g className={`iso-node ${nodeClass}`}>
      <ellipse cx={cx} cy={cy + 16} rx="92" ry="44" fill="url(#chipGlow)" filter="url(#heavyBloom)" className="iso-node__floor-glow" />

      {/* All 4 edges IC metallic pin legs */}
      {steps.map((p, i) => {
        // Front-left edge
        const flx = cx - rx * (0.5 - p * 0.48);
        const fly = cy + ry * (0.5 + p * 0.48);
        // Front-right edge
        const frx = cx + rx * (0.5 - p * 0.48);
        const fry = cy + ry * (0.5 + p * 0.48);
        // Back-left edge
        const blx = cx - rx * (0.5 + p * 0.48);
        const bly = cy - ry * (0.5 - p * 0.48);
        // Back-right edge
        const brx = cx + rx * (0.5 + p * 0.48);
        const bry = cy - ry * (0.5 - p * 0.48);

        return (
          <g key={`pin-${i}`} stroke={pinColor} strokeWidth="2.3" strokeLinecap="round" opacity="0.9">
            <line x1={flx} y1={fly} x2={flx - 10} y2={fly + 7} />
            <line x1={frx} y1={fry} x2={frx + 10} y2={fry + 7} />
            <line x1={blx} y1={bly} x2={blx - 8} y2={bly - 5} opacity="0.65" />
            <line x1={brx} y1={bry} x2={brx + 8} y2={bry - 5} opacity="0.65" />
          </g>
        );
      })}

      {/* Outer dark-glass IC package slab */}
      <IsoSlab
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        depth={13}
        fillTop="url(#chipTopGrad)"
        strokeTop={mirror ? '#b4a2ff' : '#58f2ff'}
      />

      {/* Glowing silicon core die */}
      <IsoSlab
        cx={cx}
        cy={cy - 1}
        rx={rx * 0.54}
        ry={ry * 0.54}
        depth={5}
        fillTop={mirror ? 'rgba(139, 92, 246, 0.42)' : 'rgba(0, 245, 255, 0.36)'}
        strokeTop={mirror ? '#e2d6ff' : '#c8f8ff'}
        className="iso-slab-top"
      />

      {/* Etched inner silicon circuit lines */}
      <g stroke="rgba(220, 248, 255, 0.65)" strokeWidth="0.9">
        <line x1={cx - 12} y1={cy - 2} x2={cx + 12} y2={cy - 2} />
        <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 6} />
      </g>
    </g>
  );
}

/**
 * Rich translucent glass browser/UI wireframe pane with luminous backlight,
 * triple-pane depth, crisp chrome dots, and detailed inner flowchart cards.
 */
function IsoBrowserPane({ x, y, scale = 1, mirror = false, nodeClass = '' }) {
  const dir = mirror ? -1 : 1;
  const accent = mirror ? '#a78bfa' : '#38f0ff';

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${dir * scale}, ${scale})`}
      className={`iso-node iso-browser-pane ${nodeClass}`}
    >
      {/* Backlight glow halo behind floating pane */}
      <ellipse cx="78" cy="30" rx="115" ry="90" fill={mirror ? 'url(#violetPaneGlow)' : 'url(#cyanPaneGlow)'} filter="url(#heavyBloom)" />

      {/* Deep ghost pane #2 */}
      <g transform="translate(-30, -24) skewY(-24)" opacity="0.34">
        <rect x="0" y="0" width="146" height="106" rx="9" fill="rgba(16, 28, 56, 0.45)" stroke={accent} strokeWidth="1.2" />
      </g>

      {/* Mid ghost pane #1 */}
      <g transform="translate(-14, -12) skewY(-24)" opacity="0.62">
        <rect x="0" y="0" width="150" height="110" rx="9" fill="rgba(22, 42, 78, 0.42)" stroke={accent} strokeWidth="1.4" />
      </g>

      {/* Main translucent glass browser pane */}
      <g transform="skewY(-24)">
        <rect x="0" y="0" width="156" height="116" rx="10" fill="url(#paneGlassGrad)" stroke={mirror ? '#c4b5fd' : '#7ef4ff'} strokeWidth="1.75" />
        {/* Crisp top specular edge */}
        <line x1="12" y1="1.5" x2="144" y2="1.5" stroke="rgba(255, 255, 255, 0.72)" strokeWidth="1.4" />
        {/* Chrome header bar & dots */}
        <circle cx="16" cy="15" r="3.4" fill={accent} />
        <circle cx="28" cy="15" r="3.4" fill="rgba(148, 198, 255, 0.68)" />
        <circle cx="40" cy="15" r="3.4" fill="rgba(148, 163, 184, 0.45)" />
        <line x1="0" y1="28" x2="156" y2="28" stroke="rgba(125, 211, 252, 0.34)" strokeWidth="1.1" />

        {/* Rich inner UI flowchart cards & connector lines */}
        <rect x="16" y="42" width="42" height="28" rx="4" fill="rgba(56, 189, 248, 0.2)" stroke="rgba(125, 240, 255, 0.62)" strokeWidth="1.15" />
        <line x1="24" y1="53" x2="48" y2="53" stroke="rgba(224, 248, 255, 0.7)" strokeWidth="1.6" />
        <line x1="24" y1="61" x2="42" y2="61" stroke="rgba(125, 211, 252, 0.45)" strokeWidth="1.2" />

        <rect x="80" y="39" width="58" height="20" rx="4" fill="rgba(139, 92, 246, 0.24)" stroke="rgba(196, 181, 253, 0.65)" strokeWidth="1.15" />
        <rect x="80" y="67" width="58" height="34" rx="4" fill="rgba(0, 245, 255, 0.14)" stroke="rgba(56, 189, 248, 0.52)" strokeWidth="1.15" />
        <line x1="90" y1="80" x2="128" y2="80" stroke="rgba(165, 243, 252, 0.5)" strokeWidth="1.4" />
        <line x1="90" y1="89" x2="118" y2="89" stroke="rgba(165, 243, 252, 0.32)" strokeWidth="1.2" />

        <path d="M 58 56 L 80 49 M 58 56 L 80 82" stroke={accent} strokeWidth="1.4" fill="none" />
        <circle cx="58" cy="56" r="2.2" fill="#ffffff" />
      </g>
    </g>
  );
}

/**
 * Glowing core data packet riding smoothly along an SVG path via animateMotion.
 */
function DataPacket({ path, dur = '3.6s', begin = '0s', color = '#00f5ff', r = 4.6, reverse = false }) {
  return (
    <g className="iso-packet" filter="url(#packetGlow)">
      <circle r={r * 2.1} fill={color} opacity="0.38">
        <animateMotion
          dur={dur}
          begin={begin}
          repeatCount="indefinite"
          keyPoints={reverse ? '1;0' : '0;1'}
          keyTimes="0;1"
          calcMode="linear"
          path={path}
        />
      </circle>
      <circle r={r * 0.78} fill="#ffffff">
        <animateMotion
          dur={dur}
          begin={begin}
          repeatCount="indefinite"
          keyPoints={reverse ? '1;0' : '0;1'}
          keyTimes="0;1"
          calcMode="linear"
          path={path}
        />
      </circle>
    </g>
  );
}

/**
 * IsometricPipeline
 * High-contrast, luminous, deeply frosted 3D isometric full-stack data pipeline
 * with thick cylindrical glass pipes, flange collars, glowing status LEDs,
 * multi-tier glass database towers, and smooth 60fps passing data packets.
 */
function IsometricPipeline() {
  const leftConduit = 'M 150 232 L 512 362';
  const rightConduit = 'M 1088 362 L 1450 232';
  const leftArch = 'M 596 342 C 638 278, 678 278, 736 338';
  const rightArch = 'M 864 338 C 922 278, 962 278, 1004 342';

  const leftPcbMain = 'M 145 368 L 220 408 L 320 408 L 385 372 L 540 372';
  const leftPcbSub = 'M 278 398 L 352 442 L 486 442 L 545 404';
  const leftOuterBus = 'M 160 288 L 96 322 L 96 382 L 150 412';

  const rightPcbMain = 'M 1060 372 L 1215 372 L 1280 408 L 1380 408 L 1455 368';
  const rightPcbSub = 'M 1055 404 L 1114 442 L 1248 442 L 1322 398';
  const rightOuterBus = 'M 1440 288 L 1504 322 L 1504 382 L 1450 412';

  const fullSpine =
    'M 150 232 L 334 294 L 542 356 L 596 342 C 638 278, 678 278, 736 338 L 864 338 C 922 278, 962 278, 1004 342 L 1058 356 L 1266 294 L 1450 232';

  const ledDots = [
    [220, 408, '#00f5ff'],
    [320, 408, '#38bdf8'],
    [385, 372, '#8b5cf6'],
    [352, 442, '#00f5ff'],
    [486, 442, '#a78bfa'],
    [680, 452, '#00f5ff'],
    [725, 452, '#38bdf8'],
    [875, 452, '#8b5cf6'],
    [920, 452, '#a78bfa'],
    [1114, 442, '#00f5ff'],
    [1248, 442, '#38bdf8'],
    [1215, 372, '#8b5cf6'],
    [1280, 408, '#38bdf8'],
    [1380, 408, '#a78bfa'],
  ];

  const particles = [
    { cx: 525, cy: 256, r: 2.3, delay: '0s', col: '#00f5ff' },
    { cx: 562, cy: 232, r: 1.9, delay: '-1.4s', col: '#8b5cf6' },
    { cx: 742, cy: 238, r: 2.5, delay: '-0.8s', col: '#38bdf8' },
    { cx: 798, cy: 218, r: 1.8, delay: '-2.2s', col: '#c4b5fd' },
    { cx: 834, cy: 244, r: 2.2, delay: '-1.1s', col: '#00f5ff' },
    { cx: 1018, cy: 236, r: 2.3, delay: '-0.5s', col: '#8b5cf6' },
    { cx: 1064, cy: 256, r: 1.9, delay: '-1.9s', col: '#38bdf8' },
    { cx: 334, cy: 204, r: 2.0, delay: '-0.7s', col: '#00f5ff' },
    { cx: 1266, cy: 204, r: 2.0, delay: '-1.6s', col: '#a78bfa' },
  ];

  return (
    <div className="iso-pipeline-wrap" aria-hidden="true">
      <svg
        className="iso-pipeline-svg"
        viewBox="0 0 1600 470"
        preserveAspectRatio="xMidYMax meet"
        fill="none"
      >
        <defs>
          <linearGradient id="slabTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(56, 232, 255, 0.42)" />
            <stop offset="48%" stopColor="rgba(59, 130, 246, 0.28)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0.44)" />
          </linearGradient>

          <linearGradient id="slabTopBrightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(125, 244, 255, 0.54)" />
            <stop offset="50%" stopColor="rgba(56, 189, 248, 0.36)" />
            <stop offset="100%" stopColor="rgba(167, 139, 250, 0.52)" />
          </linearGradient>

          <linearGradient id="slabLeftGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(34, 118, 178, 0.62)" />
            <stop offset="100%" stopColor="rgba(12, 34, 72, 0.56)" />
          </linearGradient>

          <linearGradient id="slabRightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(96, 62, 182, 0.62)" />
            <stop offset="100%" stopColor="rgba(32, 18, 74, 0.56)" />
          </linearGradient>

          <linearGradient id="chipTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(18, 52, 92, 0.92)" />
            <stop offset="100%" stopColor="rgba(42, 26, 86, 0.92)" />
          </linearGradient>

          <linearGradient id="paneGlassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(36, 92, 146, 0.48)" />
            <stop offset="55%" stopColor="rgba(26, 46, 96, 0.36)" />
            <stop offset="100%" stopColor="rgba(68, 36, 128, 0.42)" />
          </linearGradient>

          <linearGradient id="pipeCylinderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 245, 255, 0.48)" />
            <stop offset="50%" stopColor="rgba(56, 189, 248, 0.62)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0.58)" />
          </linearGradient>

          <linearGradient id="verticalBeamGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(56, 224, 255, 0.24)" />
            <stop offset="50%" stopColor="rgba(139, 92, 246, 0.08)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </linearGradient>

          <linearGradient id="pulseCyanBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00f5ff" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="pulseBlueViolet" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>

          <radialGradient id="floorAmbientGrad" cx="50%" cy="62%" r="54%">
            <stop offset="0%" stopColor="rgba(0, 212, 255, 0.2)" />
            <stop offset="38%" stopColor="rgba(99, 102, 241, 0.14)" />
            <stop offset="72%" stopColor="rgba(139, 92, 246, 0.06)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          <radialGradient id="stackGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 245, 255, 0.44)" />
            <stop offset="52%" stopColor="rgba(139, 92, 246, 0.24)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          <radialGradient id="chipGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 245, 255, 0.46)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          <radialGradient id="cyanPaneGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 245, 255, 0.28)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          <radialGradient id="violetPaneGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          <filter id="heavyBloom" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id="neonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="packetGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.0" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Wide soft ambient cyan/indigo floor aura behind entire pipeline */}
        <ellipse cx="800" cy="368" rx="760" ry="155" fill="url(#floorAmbientGrad)" />

        {/* --- Base PCB Circuit Traces branching across the floor --- */}
        <g stroke="rgba(56, 189, 248, 0.28)" strokeWidth="1.5" fill="none">
          <path d={leftPcbMain} />
          <path d={leftOuterBus} />
          <path d={leftPcbSub} />
          <path d="M 760 404 L 680 452 M 784 408 L 725 452 M 816 408 L 875 452 M 840 404 L 920 452" />
          <path d={rightPcbMain} />
          <path d={rightOuterBus} />
          <path d={rightPcbSub} />
        </g>

        {/* Glowing LED Status Dots at circuit intersections */}
        <g filter="url(#neonLineGlow)">
          {ledDots.map(([dx, dy, col], idx) => (
            <circle key={`led-${idx}`} cx={dx} cy={dy} r="2.8" fill={col} opacity="0.92" />
          ))}
        </g>

        {/* --- Live Staggered Pulses Across Every Circuit Trace --- */}
        <g fill="none" strokeLinecap="round" filter="url(#neonLineGlow)">
          <path d={leftPcbMain} stroke="#00f5ff" strokeWidth="2.6" className="pipe-pulse pipe-pulse--a" />
          <path d={leftPcbSub} stroke="#38bdf8" strokeWidth="2.2" className="pipe-pulse pipe-pulse--b" />
          <path d={leftOuterBus} stroke="#8b5cf6" strokeWidth="2.0" className="pipe-pulse pipe-pulse--c" />

          <path d="M 760 404 L 680 452" stroke="#00f5ff" strokeWidth="2.1" className="pipe-pulse pipe-pulse--fan" />
          <path d="M 784 408 L 725 452" stroke="#38bdf8" strokeWidth="2.1" className="pipe-pulse pipe-pulse--fan2" />
          <path d="M 816 408 L 875 452" stroke="#8b5cf6" strokeWidth="2.1" className="pipe-pulse pipe-pulse--fan" />
          <path d="M 840 404 L 920 452" stroke="#a78bfa" strokeWidth="2.1" className="pipe-pulse pipe-pulse--fan2" />

          <path d={rightPcbMain} stroke="#8b5cf6" strokeWidth="2.6" className="pipe-pulse pipe-pulse--d" />
          <path d={rightPcbSub} stroke="#38bdf8" strokeWidth="2.2" className="pipe-pulse pipe-pulse--e" />
          <path d={rightOuterBus} stroke="#00f5ff" strokeWidth="2.0" className="pipe-pulse pipe-pulse--f" />
        </g>

        {/* --- Thick Cylindrical Translucent Glass Diagonal Conduits --- */}
        <GlassPipe
          d={leftConduit}
          width={30}
          pulseClass="pipe-pulse--conduit-l"
          pulseColor="url(#pulseCyanBlue)"
          returnClass="pipe-pulse--return-l"
          returnColor="#8b5cf6"
        />
        <GlassPipe
          d={rightConduit}
          width={30}
          pulseClass="pipe-pulse--conduit-r"
          pulseColor="url(#pulseBlueViolet)"
          returnClass="pipe-pulse--return-r"
          returnColor="#00f5ff"
        />

        {/* --- Thick Curved Bridge Data Pipes Flanking Central Stack + Flange Collars --- */}
        <GlassPipe d={leftArch} width={36} pulseClass="pipe-pulse--arch-l" pulseColor="#00f5ff" />
        <PipeCollar cx={619} cy={312} angle={-40} rx={9} ry={21} stroke="#7ef4ff" />
        <PipeCollar cx={712} cy={310} angle={40} rx={9} ry={21} stroke="#c4b5fd" />

        <GlassPipe d={rightArch} width={36} pulseClass="pipe-pulse--arch-r" pulseColor="#a78bfa" />
        <PipeCollar cx={888} cy={310} angle={-40} rx={9} ry={21} stroke="#c4b5fd" />
        <PipeCollar cx={981} cy={312} angle={40} rx={9} ry={21} stroke="#7ef4ff" />

        {/* --- Hyper-Detailed Isometric Microchip Processors --- */}
        <IsoMicrochip cx={190} cy={386} nodeClass="iso-wave--1" />
        <IsoMicrochip cx={1410} cy={386} mirror nodeClass="iso-wave--5" />

        {/* --- Mid-Space Floating Mini Glass Cubes & Stacked Mini-Nodes --- */}
        <IsoSlab cx={434} cy={196} rx={32} ry={16} depth={28} fillTop="url(#slabTopBrightGrad)" strokeTop="#b8a4ff" className="iso-node iso-wave--2" />
        <IsoSlab cx={332} cy={402} rx={30} ry={15} depth={11} fillTop="url(#slabTopGrad)" strokeTop="#5eeeff" className="iso-node iso-wave--2" />
        <GlassSlabStack cx={1166} cy={206} rx={34} ry={17} tiers={3} gap={11} nodeClass="iso-wave--4" />
        <IsoSlab cx={1268} cy={402} rx={30} ry={15} depth={11} fillTop="url(#slabTopGrad)" strokeTop="#b8a4ff" className="iso-node iso-wave--4" />

        {/* --- Stacked Frosted Glass Database / Server Towers --- */}
        <GlassSlabStack cx={334} cy={282} rx={64} ry={31} tiers={2} gap={15} nodeClass="iso-wave--1" />
        <GlassSlabStack cx={542} cy={358} rx={64} ry={31} tiers={3} gap={14} nodeClass="iso-wave--2" />
        <GlassSlabStack cx={800} cy={346} rx={72} ry={35} tiers={3} gap={15} nodeClass="iso-wave--3" />
        <GlassSlabStack cx={1058} cy={358} rx={64} ry={31} tiers={3} gap={14} nodeClass="iso-wave--4" />
        <GlassSlabStack cx={1266} cy={282} rx={64} ry={31} tiers={2} gap={15} nodeClass="iso-wave--5" />

        {/* --- Detailed Backlit Floating Browser / UI Wireframe Panes --- */}
        <IsoBrowserPane x={94} y={132} scale={0.98} nodeClass="iso-wave--0" />
        <IsoBrowserPane x={1506} y={132} scale={0.98} mirror nodeClass="iso-wave--6" />

        {/* --- Continuous Glowing Data Packet Beads --- */}
        <DataPacket path={fullSpine} dur="4.8s" begin="0s" color="#00f5ff" r={5.0} />
        <DataPacket path={fullSpine} dur="4.8s" begin="-1.6s" color="#38bdf8" r={4.4} />
        <DataPacket path={fullSpine} dur="4.8s" begin="-3.2s" color="#a78bfa" r={4.6} />
        <DataPacket path={fullSpine} dur="6.2s" begin="-1.2s" color="#c4b5fd" r={3.6} reverse />
        <DataPacket path={leftPcbMain} dur="3.1s" begin="-0.4s" color="#00f5ff" r={3.0} />
        <DataPacket path={rightPcbMain} dur="3.4s" begin="-1.1s" color="#a78bfa" r={3.0} />

        {/* --- Subtle Rising Telemetry Spark Nodes --- */}
        {particles.map((pt, idx) => (
          <circle
            key={`pt-${idx}`}
            cx={pt.cx}
            cy={pt.cy}
            r={pt.r}
            fill={pt.col}
            className="iso-particle"
            style={{ animationDelay: pt.delay }}
          />
        ))}
      </svg>
    </div>
  );
}

export default IsometricPipeline;
