import React from 'react';

/**
 * Generates a delicate gossamer corner spiderweb SVG anchored cleanly at (0, 0).
 * Mirrored via CSS transforms for top-right, bottom-left, and bottom-right corners.
 */
function CornerWebSvg({ className }) {
  const spokes = [4, 17, 31, 45, 59, 73, 86];
  const rings = [24, 46, 70, 96, 126, 158, 192, 228];

  const spokeLines = spokes.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    const x2 = Math.cos(rad) * 265;
    const y2 = Math.sin(rad) * 265;
    return { deg, x2, y2 };
  });

  const ringPaths = rings.map((r, rIdx) => {
    let d = '';
    for (let i = 0; i < spokes.length - 1; i += 1) {
      const a1 = (spokes[i] * Math.PI) / 180;
      const a2 = (spokes[i + 1] * Math.PI) / 180;
      const wobble1 = 1 + Math.sin(rIdx * 2.1 + i * 1.4) * 0.04;
      const wobble2 = 1 + Math.cos(rIdx * 1.8 + i * 1.7) * 0.04;

      const x1 = Math.cos(a1) * r * wobble1;
      const y1 = Math.sin(a1) * r * wobble1;
      const x2 = Math.cos(a2) * r * wobble2;
      const y2 = Math.sin(a2) * r * wobble2;

      const midA = (a1 + a2) * 0.5;
      const sag = r * 0.88;
      const cx = Math.cos(midA) * sag;
      const cy = Math.sin(midA) * sag;

      d += i === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)} ` : '';
      d += `Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
    }
    return { r, d };
  });

  return (
    <svg
      className={className}
      viewBox="0 0 270 270"
      fill="none"
      aria-hidden="true"
    >
      {spokeLines.map((s) => (
        <line
          key={`sp-${s.deg}`}
          x1="0"
          y1="0"
          x2={s.x2.toFixed(1)}
          y2={s.y2.toFixed(1)}
          stroke="rgba(220, 224, 232, 0.34)"
          strokeWidth="0.7"
        />
      ))}
      {ringPaths.map((ring) => (
        <path
          key={`rg-${ring.r}`}
          d={ring.d}
          stroke="rgba(218, 224, 234, 0.28)"
          strokeWidth="0.6"
        />
      ))}
      {/* Long subtle edge anchor threads */}
      <line
        x1="0"
        y1="0"
        x2="268"
        y2="24"
        stroke="rgba(215, 220, 230, 0.16)"
        strokeWidth="0.55"
      />
      <line
        x1="0"
        y1="0"
        x2="26"
        y2="268"
        stroke="rgba(215, 220, 230, 0.16)"
        strokeWidth="0.55"
      />
    </svg>
  );
}

/**
 * Delicate gossamer spiderwebs anchored in all four corners of the viewport.
 */
function CornerSpiderwebs() {
  return (
    <div className="corner-webs" aria-hidden="true">
      <CornerWebSvg className="corner-web corner-web--tl" />
      <CornerWebSvg className="corner-web corner-web--tr" />
      <CornerWebSvg className="corner-web corner-web--bl" />
      <CornerWebSvg className="corner-web corner-web--br" />
    </div>
  );
}

export default CornerSpiderwebs;
