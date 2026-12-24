import React from 'react';

/**
 * ContactPointerFigure
 * Two-pose layered SVG character standing LEFT of "Send an Email ->".
 *   - Scroll IN (0s -> 0.95s): Carries/lifts the button right (Pose B stride), then drops it.
 *   - Loop (1.1s+, 6.0s infinite):
 *       0% -> 32%:  Faces forward toward the viewer, waving hello with a friendly nod.
 *       32% -> 92%: Turns right toward the button and taps its left border 4 quick times.
 *       92% -> 100%: Loops seamlessly back to the wave.
 *   - Exit (isVisible=false): Loops stop immediately; turns left and carries button off-screen.
 * Driven purely by CSS @keyframes (zero React setState per frame, pointer-events: none).
 */
export default function ContactPointerFigure({ isEmailHovered }) {
  return (
    <div
      className={`contact-pointer-char${isEmailHovered ? ' is-email-hovered' : ''}`}
      aria-hidden="true"
    >
      <svg
        className="contact-pointer-svg"
        viewBox="0 0 180 188"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft ground contact shadow anchored beneath feet */}
        <ellipse cx="102" cy="176" rx="34" ry="5" fill="#0f172a" fillOpacity="0.1" />

        {/* ============================================================
            POSE C (0s–0.95s & Exit): Carrying "Send an Email ->"
            Both arms bent forward underneath the button; wave & tap hidden.
            ============================================================ */}
        <g className="cp-pose-carry">
          {/* Far/Left Leg (walking stride during carry-in) */}
          <g className="cp-leg cp-leg--far">
            <path
              d="M96 128 L91 152 L93 170"
              stroke="#2b5272"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M78 175 C78 170 84 167 97 167 C100 167 101 172 99 175 Z"
              fill="#7a512b"
            />
          </g>

          {/* Near/Right Leg (walking stride during carry-in) */}
          <g className="cp-leg cp-leg--near">
            <path
              d="M110 128 L113 152 L111 170"
              stroke="#366287"
              strokeWidth="13.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M96 175 C96 170 103 167 116 167 C119 167 120 172 118 175 Z"
              fill="#8b5e34"
            />
          </g>

          {/* Upper body leaning slightly forward under button weight */}
          <g className="cp-carry-upper">
            {/* Far carrying arm bent forward & underneath button */}
            <path
              d="M98 78 L66 108 L18 122"
              stroke="#c4811b"
              strokeWidth="10.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="15" cy="122" r="5" fill="#e5bc96" />

            {/* Crisp white shirt peeking in front */}
            <path
              d="M84 78 C84 68 91 64 98 64 L98 128 L83 126 Z"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1"
            />

            {/* Mustard-yellow jacket torso */}
            <path
              d="M90 70 C92 62 104 61 114 66 C122 70 124 84 122 100 L118 128 L90 128 Z"
              fill="#d99326"
              stroke="#b47314"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <rect x="98" y="106" width="14" height="11" rx="2" fill="#c7831b" stroke="#a66910" strokeWidth="0.9" />

            {/* Head looking forward toward button */}
            <rect x="94" y="50" width="12" height="15" rx="4.5" fill="#e5bc96" />
            <path
              d="M80 34 C80 20 91 14 104 15 C115 16 120 26 118 39 C116 50 109 56 97 56 C87 56 81 51 80 44 L76 40 L80 36 Z"
              fill="#f0cba6"
            />
            <path
              d="M79 31 C78 16 90 9 105 11 C116 12 122 21 120 33 C117 28 111 24 104 24 C95 24 87 26 79 31 Z"
              fill="#1e293b"
            />
            <path
              d="M112 24 C117 24 120 30 119 38 C117 38 114 35 113 30 Z"
              fill="#1e293b"
            />
            <rect x="81" y="30" width="13" height="9" rx="3" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="94" y1="34" x2="110" y2="33" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="86" cy="34.5" r="1.6" fill="#0f172a" />
            <path
              d="M81 46 Q87 51 94 47"
              stroke="#7c2d12"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* Near carrying arm bent forward & underneath button */}
            <path
              d="M100 84 L66 114 L18 128"
              stroke="#d99326"
              strokeWidth="11.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="16"
              y="122"
              width="7"
              height="10.5"
              rx="2"
              transform="rotate(-12 19.5 127.25)"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            <circle cx="14" cy="128" r="5.3" fill="#f0cba6" />
          </g>
        </g>

        {/* ============================================================
            POSE A (0%–32%): Facing Viewer — "Hey, you!" Wave Hello
            ============================================================ */}
        <g className="cp-pose-viewer">
          {/* Legs (upright, facing forward) */}
          <path d="M92 128 L90 170" stroke="#2b5272" strokeWidth="13" strokeLinecap="round" />
          <path d="M112 128 L114 170" stroke="#366287" strokeWidth="13" strokeLinecap="round" />
          <ellipse cx="89" cy="172" rx="10" ry="4.5" fill="#7a512b" />
          <ellipse cx="115" cy="172" rx="10" ry="4.5" fill="#8b5e34" />

          {/* Upper body with subtle friendly bob */}
          <g className="cp-viewer-bob">
            {/* Relaxed back arm */}
            <path
              d="M122 76 L132 104 L126 126"
              stroke="#c4811b"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="125" cy="128" r="5" fill="#e5bc96" />

            {/* Mustard-yellow jacket torso (front view) */}
            <path
              d="M80 74 C80 64 90 61 102 61 C114 61 124 64 124 74 L120 128 H84 Z"
              fill="#d99326"
              stroke="#b47314"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Crisp white center shirt V */}
            <path
              d="M93 62 L102 128 H111 L111 62 Z"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="0.9"
            />

            {/* Front-facing head with subtle friendly nod */}
            <g className="cp-viewer-head">
              <rect x="96" y="48" width="12" height="15" rx="4.5" fill="#e5bc96" />
              <ellipse cx="102" cy="36" rx="18" ry="19" fill="#f0cba6" />
              {/* Hair */}
              <path
                d="M84 32 C84 16 93 11 102 11 C111 11 120 16 120 32 C115 24 109 21 102 21 C95 21 89 24 84 32 Z"
                fill="#1e293b"
              />
              {/* Glasses (front view) */}
              <rect x="87" y="30" width="12" height="9" rx="3" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
              <rect x="105" y="30" width="12" height="9" rx="3" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
              <line x1="99" y1="34" x2="105" y2="34" stroke="#1e293b" strokeWidth="1.6" />
              {/* Eyes */}
              <circle cx="93" cy="34.5" r="1.6" fill="#0f172a" />
              <circle cx="111" cy="34.5" r="1.6" fill="#0f172a" />
              {/* Warm friendly smile */}
              <path d="M95 45 Q102 51 109 45" stroke="#7c2d12" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            </g>

            {/* Raised open arm & hand waving side-to-side ("Hi / Hello!") */}
            <g className="cp-wave-arm">
              {/* Upper arm raised outward from shoulder (82, 74) */}
              <path
                d="M82 74 L60 66 L52 46"
                stroke="#d99326"
                strokeWidth="11.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Cuff */}
              <rect x="46" y="42" width="11" height="6" rx="2" transform="rotate(-22 51.5 45)" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              {/* Open waving hand with distinct friendly fingers */}
              <g className="cp-wave-hand">
                <ellipse cx="48" cy="34" rx="6.5" ry="7.5" fill="#f0cba6" stroke="#d4a373" strokeWidth="1" />
                {/* 4 fingers + thumb */}
                <path d="M43 29 L40 20" stroke="#f0cba6" strokeWidth="3" strokeLinecap="round" />
                <path d="M46.5 27 L45.5 17" stroke="#f0cba6" strokeWidth="3" strokeLinecap="round" />
                <path d="M50 27 L51.5 18" stroke="#f0cba6" strokeWidth="3" strokeLinecap="round" />
                <path d="M53.2 29 L56.5 22" stroke="#f0cba6" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M42.5 36 L35 33" stroke="#f0cba6" strokeWidth="3" strokeLinecap="round" />
                {/* Subtle motion arcs beside the waving hand */}
                <path d="M35 20 Q31 26 32 32" stroke="rgba(14, 165, 233, 0.55)" strokeWidth="1.6" strokeLinecap="round" fill="none" className="cp-wave-arc" />
                <path d="M61 18 Q65 24 64 30" stroke="rgba(14, 165, 233, 0.55)" strokeWidth="1.6" strokeLinecap="round" fill="none" className="cp-wave-arc" />
              </g>
            </g>
          </g>
        </g>

        {/* ============================================================
            POSE B (32%–92%): Facing Right (via scaleX(-1)) — 4 Taps!
            ============================================================ */}
        <g className="cp-pose-button">
          {/* Subtle ripple ring pulsing right at the fingertip / button edge */}
          <circle cx="14" cy="136" r="6" className="cp-tap-ripple" />

          {/* Far/Left Leg */}
          <g className="cp-leg cp-leg--far">
            <path
              d="M96 128 L91 152 L93 170"
              stroke="#2b5272"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M78 175 C78 170 84 167 97 167 C100 167 101 172 99 175 Z"
              fill="#7a512b"
            />
          </g>

          {/* Near/Right Leg */}
          <g className="cp-leg cp-leg--near">
            <path
              d="M110 128 L113 152 L111 170"
              stroke="#366287"
              strokeWidth="13.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M96 175 C96 170 103 167 116 167 C119 167 120 172 118 175 Z"
              fill="#8b5e34"
            />
          </g>

          {/* Upper Body & Head leaning forward toward the button */}
          <g className="cp-body-lean">
            {/* Far/Left Arm resting slightly back */}
            <path
              d="M112 78 L128 102 L122 120"
              stroke="#c4811b"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="121" cy="122" r="5" fill="#e5bc96" />

            {/* Crisp white shirt peeking in front */}
            <path
              d="M84 78 C84 68 91 64 98 64 L98 128 L83 126 Z"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1"
            />

            {/* Mustard-yellow jacket torso */}
            <path
              d="M90 70 C92 62 104 61 114 66 C122 70 124 84 122 100 L118 128 L90 128 Z"
              fill="#d99326"
              stroke="#b47314"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Subtle jacket lapel pocket */}
            <rect x="98" y="106" width="14" height="11" rx="2" fill="#c7831b" stroke="#a66910" strokeWidth="0.9" />

            {/* Head looking directly at the Send an Email button */}
            <g className="cp-head-group">
              <rect x="94" y="50" width="12" height="15" rx="4.5" fill="#e5bc96" />
              <path
                d="M80 34 C80 20 91 14 104 15 C115 16 120 26 118 39 C116 50 109 56 97 56 C87 56 81 51 80 44 L76 40 L80 36 Z"
                fill="#f0cba6"
              />
              <path
                d="M79 31 C78 16 90 9 105 11 C116 12 122 21 120 33 C117 28 111 24 104 24 C95 24 87 26 79 31 Z"
                fill="#1e293b"
              />
              <path
                d="M112 24 C117 24 120 30 119 38 C117 38 114 35 113 30 Z"
                fill="#1e293b"
              />
              <rect x="81" y="30" width="13" height="9" rx="3" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
              <line x1="94" y1="34" x2="110" y2="33" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="86" cy="34.5" r="1.6" fill="#0f172a" />
              <path
                d="M81 46 Q87 51 94 47"
                stroke="#7c2d12"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Animated Pointing Right Arm (reaches down to vertical center of the button) */}
            <g className="cp-pointer-arm">
              <path
                d="M100 82 L64 110 L36 132"
                stroke="#d99326"
                strokeWidth="11.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="31" y="128" width="7" height="11" rx="2" transform="rotate(-12 34.5 133.5)" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <circle cx="28" cy="135" r="5.5" fill="#f0cba6" />
              <path
                d="M25 135 L12 136"
                stroke="#f0cba6"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
