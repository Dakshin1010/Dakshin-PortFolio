import React, { useMemo } from 'react';

/**
 * Generates an intricate radial spiderweb geometry for the bottom
 * ENTER PORTFOLIO button, matching the glowing scalloped web emblem.
 */
function buildButtonWebPaths() {
  const cx = 220;
  const cy = 128;
  const spokeCount = 12;
  const innerRings = [30, 48, 66, 84, 102];

  const spokes = Array.from({ length: spokeCount }, (_, i) => {
    const angle = (i / spokeCount) * Math.PI * 2 - Math.PI / 2;
    const outerR = i % 2 === 0 ? 114 : 104;
    return {
      angle,
      outerR,
      x2: cx + Math.cos(angle) * outerR,
      y2: cy + Math.sin(angle) * outerR,
    };
  });

  const rings = innerRings.map((r, rIdx) => {
    let d = '';
    for (let i = 0; i < spokeCount; i += 1) {
      const a1 = spokes[i].angle;
      const a2 = spokes[(i + 1) % spokeCount].angle;
      const x1 = cx + Math.cos(a1) * r;
      const y1 = cy + Math.sin(a1) * r;
      const x2 = cx + Math.cos(a2) * r;
      const y2 = cy + Math.sin(a2) * r;

      let midA = (a1 + a2) * 0.5;
      if (i === spokeCount - 1) {
        midA = (a1 + a2 + Math.PI * 2) * 0.5;
      }
      const sag = r * (0.83 + (rIdx === innerRings.length - 1 ? -0.02 : 0));
      const cpx = cx + Math.cos(midA) * sag;
      const cpy = cy + Math.sin(midA) * sag;

      d += i === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)} ` : '';
      d += `Q ${cpx.toFixed(1)} ${cpy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
    }
    d += 'Z';
    return { r, d, isOuter: rIdx === innerRings.length - 1 };
  });

  return { cx, cy, spokes, rings };
}

/**
 * WebEnterButton
 * Spiderweb-shaped interactive ENTER PORTFOLIO button centered near the bottom.
 */
function WebEnterButton({ onClick, disabled }) {
  const web = useMemo(() => buildButtonWebPaths(), []);

  return (
    <div className="web-enter-wrap">
      <button
        type="button"
        className="web-enter-btn"
        onClick={onClick}
        disabled={disabled}
        aria-label="Enter portfolio"
      >
        <svg
          className="web-enter-svg"
          viewBox="0 0 440 248"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="webGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle wide anchor silk threads extending out to the bottom rock wall */}
          <path
            d="M 118 128 L 8 242 M 322 128 L 432 242 M 136 168 L 46 244 M 304 168 L 394 244"
            stroke="rgba(220, 224, 232, 0.24)"
            strokeWidth="0.7"
          />

          {/* Main glowing web spokes */}
          {web.spokes.map((s, idx) => (
            <line
              key={`ws-${idx}`}
              x1={web.cx}
              y1={web.cy}
              x2={s.x2.toFixed(1)}
              y2={s.y2.toFixed(1)}
              stroke="rgba(232, 232, 228, 0.65)"
              strokeWidth="0.95"
              filter="url(#webGlow)"
            />
          ))}

          {/* Concave scalloped capture rings */}
          {web.rings.map((ring) => (
            <path
              key={`wr-${ring.r}`}
              d={ring.d}
              stroke={
                ring.isOuter
                  ? 'rgba(255, 244, 218, 0.92)'
                  : 'rgba(228, 228, 226, 0.56)'
              }
              strokeWidth={ring.isOuter ? '1.35' : '0.85'}
              filter={ring.isOuter ? 'url(#webGlow)' : undefined}
            />
          ))}

          {/* Soft dark backing right behind label for effortless legibility */}
          <ellipse
            cx={web.cx}
            cy={web.cy}
            rx="82"
            ry="22"
            fill="rgba(8, 9, 12, 0.66)"
          />
        </svg>

        <span className="web-enter-label">ENTER PORTFOLIO</span>
      </button>
    </div>
  );
}

export default WebEnterButton;
