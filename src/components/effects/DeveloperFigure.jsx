import React from 'react';

/**
 * DeveloperFigure
 * Two-pose pure layered SVG + CSS animated developer character (zero PNG/JPG):
 *   - Pose A (.char-walk-profile): Strictly left-facing side profile walking toward the card.
 *   - Pose B (.char-front-lean):   Front-facing leaning pose working on an open laptop.
 * Driven reversibly by parent `.experience-stage.is-visible`.
 */
export default function DeveloperFigure() {
  return (
    <div className="dev-svg-char" aria-hidden="true">
      <div className="dev-svg-char__stage">
        {/* ============================================================
            POSE A: Strictly Left-Facing Side Profile Walking Pose
            ============================================================ */}
        <svg
          className="dev-svg-char__svg char-walk-profile"
          viewBox="0 0 184 292"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft ground contact shadow */}
          <ellipse cx="92" cy="276" rx="46" ry="6" fill="#0f172a" fillOpacity="0.1" />

          {/* Back/Far Leg (side view, toe pointing LEFT) */}
          <g className="cp-walk-leg cp-walk-leg--far">
            <path
              d="M88 164 L82 214 L85 254"
              stroke="#2b5272"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="75" y="249" width="20" height="7.5" rx="3.5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <path
              d="M62 266 C62 259 71 255 91 255 C95 255 96 262 94 268 L65 268 C63 268 62 267 62 266 Z"
              fill="#7a512b"
              stroke="#543518"
              strokeWidth="1.2"
            />
            <line x1="74" y1="258" x2="78" y2="260" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <rect x="61" y="266" width="34" height="4.8" rx="2.4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          </g>

          {/* Back/Far Arm swinging */}
          <g className="cp-walk-arm cp-walk-arm--far">
            <path
              d="M90 98 L72 132 L64 156"
              stroke="#c4811b"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="63" cy="158" r="6" fill="#e5bc96" />
          </g>

          {/* Near/Front Leg (side view, toe pointing LEFT) */}
          <g className="cp-walk-leg cp-walk-leg--near">
            <path
              d="M96 164 L102 213 L98 254"
              stroke="#366287"
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M93 172 L98 214" stroke="#5282aa" strokeWidth="2.8" strokeLinecap="round" opacity="0.4" />
            <rect x="88" y="249" width="21" height="7.5" rx="3.5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <path
              d="M75 266 C75 259 84 255 104 255 C108 255 109 262 107 268 L78 268 C76 268 75 267 75 266 Z"
              fill="#8b5e34"
              stroke="#633f1e"
              strokeWidth="1.2"
            />
            <line x1="87" y1="258" x2="91" y2="260" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <rect x="74" y="266" width="34" height="4.8" rx="2.4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          </g>

          {/* Side-profile upper body bobbing while walking */}
          <g className="cp-walk-upper">
            {/* White hoodie hood profile resting behind neck/back on the RIGHT */}
            <path
              d="M99 78 C114 78 122 86 118 100 L108 104 L96 86 Z"
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            {/* White hoodie shirt peek on front/LEFT side */}
            <path
              d="M74 96 C74 85 80 80 88 80 L88 164 L73 162 Z"
              fill="#f8fafc"
              stroke="#e2e8f0"
              strokeWidth="1"
            />

            {/* Mustard-yellow jacket side profile */}
            <path
              d="M80 88 C82 78 93 77 106 82 C116 86 119 98 117 116 L114 166 L80 166 Z"
              fill="#d99326"
              stroke="#b47314"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Jacket side pocket */}
            <rect x="92" y="138" width="16" height="14" rx="2.5" fill="#c7831b" stroke="#a66910" strokeWidth="0.9" />

            {/* Side-profile HEAD facing strictly LEFT toward the card */}
            <g>
              {/* Neck */}
              <rect x="85" y="64" width="14" height="16" rx="5" fill="#e5bc96" />
              {/* Face profile with nose pointing LEFT */}
              <path
                d="M72 44 C72 28 84 22 97 23 C110 24 115 36 113 50 C111 62 103 70 91 71 C80 71 73 66 72 57 L67 52 L72 47 Z"
                fill="#f0cba6"
              />
              {/* Trimmed beard side profile */}
              <path
                d="M72 54 C72 64 79 72 91 72 C102 72 109 65 110 56 C103 58 95 59 87 58 C80 57 75 56 72 54 Z"
                fill="#4a3222"
              />
              {/* Friendly profile smile */}
              <path d="M73 60 Q77 62.5 81 60.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              {/* Ear on right side */}
              <ellipse cx="101" cy="49" rx="4.5" ry="6" fill="#e5bc96" stroke="#d4a47b" strokeWidth="0.9" />
              {/* Voluminous styled dark-brown hair */}
              <path
                d="M71 39 C68 23 79 13 96 13 C112 13 121 24 118 41 C116 47 111 52 106 50 C105 42 100 35 91 34 C82 33 75 35 71 39 Z"
                fill="#5a3b26"
                stroke="#3d281a"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path d="M78 22 C87 16 100 16 110 23" stroke="#7c5438" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
              {/* Thick dark round glasses side view */}
              <circle cx="78" cy="45.5" r="8.2" stroke="#1e293b" strokeWidth="2.6" fill="#ffffff" fillOpacity="0.28" />
              <line x1="86.2" y1="45" x2="100" y2="46.5" stroke="#1e293b" strokeWidth="2.3" strokeLinecap="round" />
              <circle cx="76.5" cy="45.8" r="2.1" fill="#1e293b" />
              {/* Brow */}
              <path d="M72 35 Q77 33 83 35" stroke="#3d281a" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Near arm carrying slim dark-grey laptop under arm */}
            <g className="cp-walk-arm cp-walk-arm--near">
              <path
                d="M98 98 L106 128 L86 142"
                stroke="#e09e30"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Closed dark-grey laptop tucked neatly */}
              <rect
                x="63"
                y="130"
                width="42"
                height="26"
                rx="3.5"
                transform="rotate(-10 84 143)"
                fill="#475569"
                stroke="#1e293b"
                strokeWidth="1.3"
              />
              <circle cx="84" cy="143" r="2.5" fill="#bae6fd" fillOpacity="0.75" />
              <circle cx="82" cy="144" r="6" fill="#f0cba6" stroke="#d4a47b" strokeWidth="0.9" />
            </g>
          </g>
        </svg>

        {/* ============================================================
            POSE B: Front-Facing Leaning & Working Pose (facing user)
            ============================================================ */}
        <svg
          className="dev-svg-char__svg char-front-lean"
          viewBox="0 0 184 292"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="dsLaptopGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft ground contact shadow */}
          <ellipse cx="92" cy="276" rx="46" ry="6" fill="#0f172a" fillOpacity="0.1" />

          {/* Left leg (braced supporting leg) */}
          <g className="ds-leg ds-leg--left">
            <path
              d="M78 164 L74 214 L73 254"
              stroke="#366287"
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="75" cy="212" rx="7" ry="6" fill="#5282aa" fillOpacity="0.35" />
            <rect x="63" y="249" width="21" height="7.5" rx="3.5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <path
              d="M52 266 C52 259 61 255 78 255 C83 255 85 262 83 268 L55 268 C53 268 52 267 52 266 Z"
              fill="#8b5e34"
              stroke="#633f1e"
              strokeWidth="1.2"
            />
            <line x1="65" y1="258" x2="69" y2="260" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="69" y1="257" x2="73" y2="259" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <rect x="51" y="266" width="33" height="4.8" rx="2.4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          </g>

          {/* Right leg (relaxed slightly angled forward) */}
          <g className="ds-leg ds-leg--right">
            <path
              d="M104 164 L111 212 L106 254"
              stroke="#2b5272"
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="109" cy="211" rx="7" ry="6" fill="#4f7ea6" fillOpacity="0.32" />
            <rect x="96" y="249" width="21" height="7.5" rx="3.5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <path
              d="M95 266 C95 259 104 255 121 255 C126 255 128 262 126 268 L98 268 C96 268 95 267 95 266 Z"
              fill="#7a512b"
              stroke="#543518"
              strokeWidth="1.2"
            />
            <line x1="106" y1="258" x2="110" y2="260" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="110" y1="257" x2="114" y2="259" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <rect x="94" y="266" width="33" height="4.8" rx="2.4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          </g>

          {/* Upper body leaning gently back against the card's right border */}
          <g className="ds-upper">
            {/* Torso */}
            <g className="ds-torso">
              <ellipse cx="98" cy="134" rx="48" ry="30" fill="url(#dsLaptopGlow)" className="ds-laptop-glow" />
              <path
                d="M66 96 C66 84 76 78 92 78 C108 78 118 84 118 96 L114 166 L70 166 Z"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1.2"
              />
              <path
                d="M72 78 C72 72 80 69 92 69 C104 69 112 72 112 78 C106 84 98 86 92 86 C86 86 78 84 72 78 Z"
                fill="#f1f5f9"
                stroke="#cbd5e1"
                strokeWidth="1.15"
              />
              {/* Mustard-yellow open jacket panels */}
              <path
                d="M62 94 C64 83 72 79 80 80 L76 168 L58 164 Z"
                fill="#d99326"
                stroke="#b47314"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path d="M80 80 L74 102 L68 98" stroke="#b47314" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="61" y="138" width="12" height="14" rx="2.5" fill="#c7831b" stroke="#a66910" strokeWidth="0.9" />
              <path
                d="M122 94 C120 83 112 79 104 80 L108 168 L126 164 Z"
                fill="#e09e30"
                stroke="#b47314"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path d="M104 80 L110 102 L116 98" stroke="#b47314" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="111" y="138" width="12" height="14" rx="2.5" fill="#ce891e" stroke="#a66910" strokeWidth="0.9" />
            </g>

            {/* Front-facing HEAD */}
            <g className="ds-head">
              <rect x="85" y="64" width="14" height="16" rx="5" fill="#e5bc96" />
              <ellipse cx="67" cy="51" rx="5" ry="6.5" fill="#e8bf99" stroke="#d4a47b" strokeWidth="0.9" />
              <ellipse cx="117" cy="51" rx="5" ry="6.5" fill="#e8bf99" stroke="#d4a47b" strokeWidth="0.9" />
              <rect x="69" y="25" width="46" height="48" rx="20" fill="#f0cba6" />
              <path
                d="M70 50 C70 67 80 74 92 74 C104 74 114 67 114 50 C110 56 104 60 92 60 C80 60 74 56 70 50 Z"
                fill="#4a3222"
              />
              <path
                d="M80 56 Q86 52 92 55.5 Q98 52 104 56 Q98 58.5 92 57.5 Q86 58.5 80 56 Z"
                fill="#3d281a"
              />
              <path d="M83 59.5 Q92 66.5 101 59.5 Z" fill="#ffffff" stroke="#3d281a" strokeWidth="0.9" />
              <path
                d="M67 41 C63 26 71 14 87 12 C102 10 116 18 117 34 C119 37 118 44 115 47 C112 36 105 30 92 30 C79 30 72 35 67 41 Z"
                fill="#5a3b26"
                stroke="#3d281a"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path d="M74 22 C83 16 96 15 107 22" stroke="#7c5438" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
              <circle cx="82" cy="45" r="9.2" stroke="#1e293b" strokeWidth="2.8" fill="#ffffff" fillOpacity="0.28" />
              <circle cx="102" cy="45" r="9.2" stroke="#1e293b" strokeWidth="2.8" fill="#ffffff" fillOpacity="0.28" />
              <path d="M91.2 44.5 Q92 42.5 92.8 44.5" stroke="#1e293b" strokeWidth="2.5" fill="none" />
              <line x1="68" y1="43" x2="72.8" y2="44" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="111.2" y1="44" x2="116" y2="43" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="82" cy="45.2" r="2.5" fill="#1e293b" className="ds-eye" />
              <circle cx="102" cy="45.2" r="2.5" fill="#1e293b" className="ds-eye" />
              <circle cx="82.9" cy="44.2" r="0.9" fill="#ffffff" />
              <circle cx="102.9" cy="44.2" r="0.9" fill="#ffffff" />
              <path d="M75 34 Q82 31.5 88 34" stroke="#3d281a" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M96 34 Q102 31.5 109 34" stroke="#3d281a" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Left arm */}
            <g className="ds-arm ds-arm--left">
              <path d="M62 96 L48 128 L66 138" stroke="#d99326" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="67" cy="138" r="7.5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
              <circle cx="72" cy="138" r="6" fill="#f0cba6" stroke="#d4a47b" strokeWidth="0.9" />
            </g>

            {/* Open dark-grey laptop */}
            <g className="ds-laptop">
              <rect x="61" y="120" width="70" height="40" rx="5" fill="#0f172a" fillOpacity="0.12" />
              <rect x="59" y="117" width="70" height="40" rx="5" fill="#475569" stroke="#1e293b" strokeWidth="1.5" />
              <path d="M66 119 L88 119 L70 155 L61 155 Z" fill="#64748b" fillOpacity="0.34" />
              <rect x="86" y="131" width="16" height="11" rx="2.5" fill="#bae6fd" fillOpacity="0.55" className="ds-lid-glow" />
              <rect x="92" y="135" width="3.5" height="3.5" rx="0.8" fill="#ffffff" className="ds-cursor" />
              <rect x="55" y="154" width="78" height="5" rx="2.5" fill="#1e293b" />
            </g>

            {/* Right arm */}
            <g className="ds-arm ds-arm--right">
              <path d="M122 96 L138 126 L120 138" stroke="#e09e30" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="120" cy="138" r="7.5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
              <circle cx="115" cy="138" r="6" fill="#f0cba6" stroke="#d4a47b" strokeWidth="0.9" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
