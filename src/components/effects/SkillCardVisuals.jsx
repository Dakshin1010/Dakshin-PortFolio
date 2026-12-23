import React from 'react';

/**
 * Connected, looping SVG background illustrations for the 3 Skills cards.
 * Synchronized to a shared 6s story cycle:
 *   1. Frontend (0%–34%): Cute robot presses the DATA button → packet leaves right edge.
 *   2. Backend  (30%–68%): Packet enters left edge → flows through 2 API nodes → leaves right edge.
 *   3. Database (64%–100%): Packet enters rack → top / middle / bottom drawer slides out & back in sequentially.
 */
export function FrontendRobotVisual() {
  return (
    <svg
      className="skill-bg-svg skill-bg-svg--frontend"
      viewBox="0 0 320 124"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {/* Dashed baseline track leading out to the right edge (aligned with Backend pipeline) */}
      <line
        x1="224"
        y1="80"
        x2="320"
        y2="80"
        stroke="#84cc16"
        strokeWidth="1.6"
        strokeDasharray="5 5"
        className="skill-fe-track"
      />

      {/* Crisp lime-green ripple ring emitted on DATA button press */}
      <rect
        x="156"
        y="68"
        width="68"
        height="24"
        rx="12"
        stroke="#65a30d"
        strokeWidth="1.8"
        className="skill-fe-ripple"
      />

      {/* DATA button base & pressable cap */}
      <rect
        x="156"
        y="76"
        width="68"
        height="19"
        rx="9.5"
        fill="#d9f99d"
        fillOpacity="0.52"
        stroke="#65a30d"
        strokeWidth="1.25"
      />
      <g className="skill-fe-btn-cap">
        <rect
          x="156"
          y="68"
          width="68"
          height="22"
          rx="11"
          fill="#ecfccb"
          stroke="#4d7c0f"
          strokeWidth="1.5"
        />
        <text
          x="190"
          y="82.5"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.11em"
          fill="#365314"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          DATA
        </text>
      </g>

      {/* Bigger, clearer minimalist robot (~1.7x) positioned in lower-left/center */}
      <g className="skill-fe-robot" transform="translate(26, 8)">
        {/* Ground shadow */}
        <ellipse cx="48" cy="105" rx="34" ry="5" fill="#65a30d" fillOpacity="0.18" />

        {/* Antenna */}
        <line x1="48" y1="16" x2="48" y2="5" stroke="#4d7c0f" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="48" cy="4" r="4" fill="#84cc16" stroke="#365314" strokeWidth="1" className="skill-fe-antenna" />

        {/* Head */}
        <rect
          x="21"
          y="17"
          width="54"
          height="36"
          rx="12"
          fill="#f7fee7"
          stroke="#4d7c0f"
          strokeWidth="1.8"
        />
        {/* Side ear nubs */}
        <rect x="16" y="29" width="5" height="12" rx="2.5" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="1.2" />
        <rect x="75" y="29" width="5" height="12" rx="2.5" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="1.2" />
        {/* Friendly blinking eyes */}
        <circle cx="37" cy="34" r="3.4" fill="#365314" className="skill-fe-eye" />
        <circle cx="59" cy="34" r="3.4" fill="#365314" className="skill-fe-eye" />
        <circle cx="38" cy="32.8" r="1" fill="#f7fee7" />
        <circle cx="60" cy="32.8" r="1" fill="#f7fee7" />
        {/* Tiny smile */}
        <path
          d="M42 43 Q48 47 54 43"
          stroke="#4d7c0f"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Body */}
        <rect
          x="26"
          y="57"
          width="44"
          height="33"
          rx="9"
          fill="#ecfccb"
          stroke="#4d7c0f"
          strokeWidth="1.7"
        />
        {/* Status chest indicator */}
        <rect x="37" y="67" width="22" height="10" rx="5" fill="#f7fee7" stroke="#65a30d" strokeWidth="1.15" />
        <circle cx="43" cy="72" r="2.4" fill="#84cc16" className="skill-fe-antenna" />
        <line x1="48" y1="72" x2="54" y2="72" stroke="#4d7c0f" strokeWidth="1.4" strokeLinecap="round" />

        {/* Legs */}
        <line x1="38" y1="90" x2="38" y2="103" stroke="#4d7c0f" strokeWidth="3.4" strokeLinecap="round" />
        <line x1="58" y1="90" x2="58" y2="103" stroke="#4d7c0f" strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="38" cy="103.5" rx="6" ry="2.2" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="1.1" />
        <ellipse cx="58" cy="103.5" rx="6" ry="2.2" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="1.1" />

        {/* Idle left arm */}
        <path
          d="M26 67 L13 79"
          stroke="#4d7c0f"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="80" r="3.4" fill="#d9f99d" stroke="#4d7c0f" strokeWidth="1.3" />

        {/* Articulated right arm reaching directly over DATA button */}
        <g className="skill-fe-arm">
          <path
            d="M70 66 L124 54 L156 54"
            stroke="#4d7c0f"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="160" cy="54" r="4.6" fill="#84cc16" stroke="#365314" strokeWidth="1.4" />
        </g>
      </g>

      {/* Glowing lime data packet launching from DATA button to right edge */}
      <g className="skill-fe-packet">
        <circle cx="0" cy="0" r="7.5" fill="#84cc16" fillOpacity="0.28" />
        <circle cx="0" cy="0" r="3.6" fill="#4d7c0f" />
      </g>
    </svg>
  );
}

export function BackendPipelineVisual() {
  return (
    <svg
      className="skill-bg-svg skill-bg-svg--backend"
      viewBox="0 0 320 96"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {/* Main edge-to-edge horizontal API pipeline track */}
      <line
        x1="0"
        y1="62"
        x2="320"
        y2="62"
        stroke="#ddd6fe"
        strokeWidth="3.5"
      />
      <line
        x1="0"
        y1="62"
        x2="320"
        y2="62"
        stroke="#7c3aed"
        strokeWidth="1.35"
        strokeDasharray="6 6"
        className="skill-be-dash"
      />

      {/* Secondary faint parallel rail */}
      <path
        d="M0 72 H72 C84 72 86 62 98 62 M222 62 C234 62 236 72 248 72 H320"
        stroke="#a78bfa"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeDasharray="3 4"
      />

      {/* API Node 1 (Gear/Service circle) */}
      <g transform="translate(106, 62)">
        <circle r="19" stroke="#7c3aed" strokeWidth="1.2" className="skill-be-ring skill-be-ring--1" />
        <circle r="16" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.3" />
        <g className="skill-be-gear">
          <circle r="7.5" stroke="#6d28d9" strokeWidth="1.3" strokeDasharray="3.2 2.7" />
          <circle r="3" fill="#ddd6fe" stroke="#5b21b6" strokeWidth="1.15" />
        </g>
        <text
          y="29"
          textAnchor="middle"
          fontSize="7"
          fontWeight="600"
          letterSpacing="0.1em"
          fill="#6d28d9"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          opacity="0.78"
        >
          API
        </text>
      </g>

      {/* API Node 2 (Server/Router circle) */}
      <g transform="translate(214, 62)">
        <circle r="19" stroke="#7c3aed" strokeWidth="1.2" className="skill-be-ring skill-be-ring--2" />
        <circle r="16" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.3" />
        <rect x="-7" y="-6.5" width="14" height="5" rx="1.6" fill="#ddd6fe" stroke="#5b21b6" strokeWidth="1.1" />
        <rect x="-7" y="1.5" width="14" height="5" rx="1.6" fill="#ddd6fe" stroke="#5b21b6" strokeWidth="1.1" />
        <circle cx="-4" cy="-4" r="1" fill="#5b21b6" />
        <circle cx="-4" cy="4" r="1" fill="#5b21b6" />
        <text
          y="29"
          textAnchor="middle"
          fontSize="7"
          fontWeight="600"
          letterSpacing="0.1em"
          fill="#6d28d9"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          opacity="0.78"
        >
          REST
        </text>
      </g>

      {/* Primary glowing violet packet handing off from Card 1 -> Card 3 */}
      <g className="skill-be-packet">
        <circle cx="0" cy="0" r="7" fill="#8b5cf6" fillOpacity="0.28" />
        <circle cx="0" cy="0" r="3.2" fill="#5b21b6" />
      </g>

      {/* Secondary soft trailing pulse */}
      <g className="skill-be-packet skill-be-packet--trail">
        <circle cx="0" cy="0" r="4.5" fill="#a78bfa" fillOpacity="0.32" />
        <circle cx="0" cy="0" r="2" fill="#7c3aed" />
      </g>
    </svg>
  );
}

export function DatabaseRackVisual() {
  return (
    <svg
      className="skill-bg-svg skill-bg-svg--database"
      viewBox="0 0 320 124"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {/* Dashed return/incoming track along left side (aligned with Backend pipeline) */}
      <line
        x1="0"
        y1="80"
        x2="108"
        y2="80"
        stroke="#0284c7"
        strokeWidth="1.6"
        strokeDasharray="5 5"
        className="skill-db-track"
      />

      {/* Glowing blue data packet returned by the robot toward Backend/Frontend */}
      <g className="skill-db-packet-return">
        <circle cx="0" cy="0" r="7.5" fill="#38bdf8" fillOpacity="0.32" />
        <circle cx="0" cy="0" r="3.6" fill="#0369a1" />
      </g>

      {/* Matching blue-accented return robot standing beside the table rack */}
      <g className="skill-db-robot-wrap" transform="translate(86, 10)">
        {/* Ground shadow */}
        <ellipse cx="42" cy="103" rx="31" ry="4.5" fill="#0284c7" fillOpacity="0.16" />

        <g className="skill-db-robot">
          {/* Antenna */}
          <line x1="42" y1="16" x2="42" y2="5" stroke="#0369a1" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="42" cy="4" r="3.8" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1" className="skill-db-antenna" />

          {/* Head */}
          <rect
            x="16"
            y="17"
            width="52"
            height="35"
            rx="12"
            fill="#f0f9ff"
            stroke="#0369a1"
            strokeWidth="1.75"
          />
          {/* Ear nubs */}
          <rect x="11" y="29" width="5" height="11" rx="2.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.15" />
          <rect x="68" y="29" width="5" height="11" rx="2.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.15" />
          {/* Friendly blinking eyes */}
          <circle cx="31" cy="34" r="3.2" fill="#0c4a6e" className="skill-db-eye" />
          <circle cx="53" cy="34" r="3.2" fill="#0c4a6e" className="skill-db-eye" />
          <circle cx="32" cy="32.8" r="1" fill="#f0f9ff" />
          <circle cx="54" cy="32.8" r="1" fill="#f0f9ff" />
          {/* Tiny smile */}
          <path
            d="M36 42.5 Q42 46.5 48 42.5"
            stroke="#0369a1"
            strokeWidth="1.65"
            strokeLinecap="round"
          />

          {/* Body */}
          <rect
            x="21"
            y="56"
            width="42"
            height="32"
            rx="9"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="1.7"
          />
          {/* Database chest indicator */}
          <rect x="31" y="66" width="22" height="10" rx="5" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.15" />
          <circle cx="37" cy="71" r="2.3" fill="#38bdf8" className="skill-db-antenna" />
          <line x1="42" y1="71" x2="48" y2="71" stroke="#0369a1" strokeWidth="1.4" strokeLinecap="round" />

          {/* Legs */}
          <line x1="32" y1="88" x2="32" y2="101" stroke="#0369a1" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="52" y1="88" x2="52" y2="101" stroke="#0369a1" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="32" cy="101.5" rx="5.8" ry="2.1" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.1" />
          <ellipse cx="52" cy="101.5" rx="5.8" ry="2.1" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.1" />

          {/* Left hand arm (guides returning packet out along track) */}
          <g className="skill-db-arm-left">
            <path
              d="M21 67 L7 70"
              stroke="#0369a1"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <circle cx="4" cy="70" r="3.6" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1.2" />
          </g>

          {/* Right hand arm (reaches out to pull a highlighted row from the rack) */}
          <g className="skill-db-arm-right">
            <path
              d="M63 65 L86 58 L98 58"
              stroke="#0369a1"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="101" cy="58" r="4.1" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1.25" />
          </g>
        </g>
      </g>

      {/* Larger table-style data rack with header + 5 crisp database rows */}
      <g transform="translate(192, 10)">
        {/* Ground shadow */}
        <ellipse cx="59" cy="104" rx="56" ry="4" fill="#0284c7" fillOpacity="0.14" />

        {/* Cabinet outer body */}
        <rect
          x="2"
          y="4"
          width="114"
          height="97"
          rx="9"
          fill="#f0f9ff"
          stroke="#0284c7"
          strokeWidth="1.6"
        />

        {/* Rack feet */}
        <line x1="16" y1="101" x2="16" y2="104.5" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <line x1="102" y1="101" x2="102" y2="104.5" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />

        {/* Table header bar */}
        <rect x="8" y="10" width="102" height="12" rx="3" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1" />
        <line x1="30" y1="10" x2="30" y2="22" stroke="#7dd3fc" strokeWidth="0.9" />
        <line x1="88" y1="10" x2="88" y2="22" stroke="#7dd3fc" strokeWidth="0.9" />
        <rect x="13" y="14.5" width="12" height="3" rx="1.5" fill="#0369a1" fillOpacity="0.45" />
        <rect x="36" y="14.5" width="32" height="3" rx="1.5" fill="#0369a1" fillOpacity="0.45" />
        <rect x="93" y="14.5" width="12" height="3" rx="1.5" fill="#0369a1" fillOpacity="0.45" />

        {/* Empty slot recesses behind the 5 draggable rows */}
        <rect x="8" y="25" width="102" height="12.5" rx="2.8" fill="#e0f2fe" fillOpacity="0.6" />
        <rect x="8" y="40" width="102" height="12.5" rx="2.8" fill="#e0f2fe" fillOpacity="0.6" />
        <rect x="8" y="55" width="102" height="12.5" rx="2.8" fill="#e0f2fe" fillOpacity="0.6" />
        <rect x="8" y="70" width="102" height="12.5" rx="2.8" fill="#e0f2fe" fillOpacity="0.6" />
        <rect x="8" y="85" width="102" height="12.5" rx="2.8" fill="#e0f2fe" fillOpacity="0.6" />

        {/* 5 structured table rows pulling out sequentially (30s total = 5 × 6s cycle) */}
        {[
          { y: 25, w: 36, cls: 'skill-db-row--1' },
          { y: 40, w: 44, cls: 'skill-db-row--2' },
          { y: 55, w: 30, cls: 'skill-db-row--3' },
          { y: 70, w: 40, cls: 'skill-db-row--4' },
          { y: 85, w: 34, cls: 'skill-db-row--5' },
        ].map((row) => (
          <g key={row.cls} className={`skill-db-row ${row.cls}`}>
            <rect
              x="8"
              y={row.y}
              width="102"
              height="12.5"
              rx="2.8"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="1.15"
            />
            {/* Column dividers */}
            <line x1="30" y1={row.y} x2="30" y2={row.y + 12.5} stroke="#0284c7" strokeOpacity="0.35" strokeWidth="0.9" />
            <line x1="88" y1={row.y} x2="88" y2={row.y + 12.5} stroke="#0284c7" strokeOpacity="0.35" strokeWidth="0.9" />
            {/* ID cell */}
            <rect x="13" y={row.y + 4.5} width="12" height="3.5" rx="1.75" fill="#0369a1" fillOpacity="0.45" />
            {/* Data cell */}
            <rect x="35" y={row.y + 4.5} width={row.w} height="3.5" rx="1.75" fill="#0369a1" fillOpacity="0.55" />
            {/* Status cell */}
            <circle cx="99" cy={row.y + 6.25} r="2.2" fill="#0284c7" />
          </g>
        ))}
      </g>
    </svg>
  );
}
