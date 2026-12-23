import React from 'react';

/**
 * OrbitalRingsBackdrop
 * Live layered SVG concentric orbital rings, tilted elliptical orbits with
 * orbiting glowing dots, soft cyan/violet radial aurora glow, and 4 subtle
 * floating wireframe geometric prisms centered behind DAKSHIN & ENTER PORTFOLIO.
 */
function OrbitalRingsBackdrop() {
  const ellipseA = 'M -310 0 A 310 108 0 1 0 310 0 A 310 108 0 1 0 -310 0';
  const ellipseB = 'M -255 0 A 255 88 0 1 0 255 0 A 255 88 0 1 0 -255 0';

  return (
    <div className="orbital-backdrop" aria-hidden="true">
      {/* Soft radial cyan & violet aurora glow illuminating the dark grid behind center */}
      <div className="orbital-aurora orbital-aurora--cyan" />
      <div className="orbital-aurora orbital-aurora--violet" />

      {/* Live rotating concentric & tilted elliptical orbital rings */}
      <svg
        className="orbital-svg"
        viewBox="-440 -360 880 720"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="orbCyanViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.55)" />
            <stop offset="50%" stopColor="rgba(129, 140, 248, 0.18)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0.55)" />
          </linearGradient>

          <linearGradient id="orbEllipA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.48)" />
            <stop offset="50%" stopColor="rgba(56, 189, 248, 0.08)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0.48)" />
          </linearGradient>

          <filter id="orbDotGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer ring — clockwise slow */}
        <g className="orb-spin orb-spin--cw-slow">
          <circle
            cx="0"
            cy="0"
            r="285"
            stroke="url(#orbCyanViolet)"
            strokeWidth="1.2"
            strokeDasharray="160 36 42 28"
          />
          <circle cx="285" cy="0" r="3" fill="#38bdf8" filter="url(#orbDotGlow)" />
          <circle cx="-285" cy="0" r="2.2" fill="#8b5cf6" opacity="0.85" />
        </g>

        {/* Mid dashed ring — counter-clockwise medium */}
        <g className="orb-spin orb-spin--ccw-med">
          <circle
            cx="0"
            cy="0"
            r="228"
            stroke="rgba(148, 198, 255, 0.28)"
            strokeWidth="1.1"
            strokeDasharray="8 12"
          />
          <circle
            cx="0"
            cy="0"
            r="212"
            stroke="rgba(139, 92, 246, 0.24)"
            strokeWidth="0.9"
            strokeDasharray="96 140"
          />
        </g>

        {/* Inner delicate ring — clockwise medium-fast */}
        <g className="orb-spin orb-spin--cw-fast">
          <circle
            cx="0"
            cy="0"
            r="166"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1"
            strokeDasharray="2 10"
          />
          <circle cx="0" cy="-166" r="2.4" fill="#a78bfa" filter="url(#orbDotGlow)" />
        </g>

        {/* Tilted ellipse A with smoothly orbiting cyan glowing dot */}
        <g transform="rotate(-18)">
          <path
            d={ellipseA}
            stroke="url(#orbEllipA)"
            strokeWidth="1.25"
          />
          <g filter="url(#orbDotGlow)">
            <circle r="4" fill="#38bdf8" opacity="0.48">
              <animateMotion dur="14s" repeatCount="indefinite" path={ellipseA} />
            </circle>
            <circle r="1.9" fill="#ffffff">
              <animateMotion dur="14s" repeatCount="indefinite" path={ellipseA} />
            </circle>
          </g>
        </g>

        {/* Tilted ellipse B with smoothly orbiting violet glowing dot (reverse) */}
        <g transform="rotate(22)">
          <path
            d={ellipseB}
            stroke="url(#orbCyanViolet)"
            strokeWidth="1.05"
            strokeDasharray="6 8"
          />
          <g filter="url(#orbDotGlow)">
            <circle r="3.6" fill="#8b5cf6" opacity="0.52">
              <animateMotion
                dur="11s"
                repeatCount="indefinite"
                keyPoints="1;0"
                keyTimes="0;1"
                calcMode="linear"
                path={ellipseB}
              />
            </circle>
            <circle r="1.7" fill="#f3e8ff">
              <animateMotion
                dur="11s"
                repeatCount="indefinite"
                keyPoints="1;0"
                keyTimes="0;1"
                calcMode="linear"
                path={ellipseB}
              />
            </circle>
          </g>
        </g>
      </svg>

      {/* 4 subtle low-opacity floating geometric wireframe prisms/diamonds */}
      <svg className="wire-prism wire-prism--tl" viewBox="0 0 60 60" fill="none">
        <polygon points="30,4 54,30 30,56 6,30" stroke="rgba(56, 189, 248, 0.38)" strokeWidth="1.1" />
        <line x1="30" y1="4" x2="30" y2="56" stroke="rgba(139, 92, 246, 0.28)" strokeWidth="0.9" />
        <line x1="6" y1="30" x2="54" y2="30" stroke="rgba(56, 189, 248, 0.22)" strokeWidth="0.9" />
      </svg>

      <svg className="wire-prism wire-prism--tr" viewBox="0 0 60 60" fill="none">
        <polygon points="30,6 52,18 52,42 30,54 8,42 8,18" stroke="rgba(139, 92, 246, 0.38)" strokeWidth="1.1" />
        <polyline points="8,18 30,30 52,18" stroke="rgba(167, 139, 250, 0.28)" strokeWidth="0.9" />
        <line x1="30" y1="30" x2="30" y2="54" stroke="rgba(167, 139, 250, 0.28)" strokeWidth="0.9" />
      </svg>

      <svg className="wire-prism wire-prism--bl" viewBox="0 0 60 60" fill="none">
        <polygon points="30,8 50,48 10,48" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1.05" />
        <line x1="30" y1="8" x2="30" y2="48" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="0.85" />
      </svg>

      <svg className="wire-prism wire-prism--br" viewBox="0 0 60 60" fill="none">
        <polygon points="30,6 54,30 30,54 6,30" stroke="rgba(139, 92, 246, 0.32)" strokeWidth="1.05" />
        <polygon points="30,16 44,30 30,44 16,30" stroke="rgba(56, 189, 248, 0.24)" strokeWidth="0.85" />
      </svg>
    </div>
  );
}

export default OrbitalRingsBackdrop;
