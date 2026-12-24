import React from 'react';

/**
 * ContactPusherFigure
 * Two-pose flat-editorial SVG character standing on the RIGHT edge of the contact bar:
 *   - Pose A (.contact-pusher-profile): Side-profile facing LEFT gripping the right border.
 *       Visible during Scroll IN (0s -> 0.95s) and Scroll UP / Exit (isVisible = false).
 *   - Pose B (.contact-pusher-front):   Front-facing character looking STRAIGHT at the viewer.
 *       Fades in at arrival (0.95s+) for:
 *         0.95s -> 1.95s: 1-second casual front-facing idle stance.
 *         1.95s+ (6.6s infinite loop):
 *           0% -> 10%:   Raises right arm slightly left to tap +91 6383273550.
 *           10% -> 86%:  Holds dark smartphone to ear, nods gently, talk ripples (5s).
 *           86% -> 96%:  Happy vertical jump (-20px) facing the viewer.
 *           96% -> 100%: Loops seamlessly.
 * Pure CSS transitions + @keyframes (zero React setState, pointer-events: none).
 */
export default function ContactPusherFigure() {
  return (
    <div className="contact-pusher-char" aria-hidden="true">
      {/* ============================================================
          POSE A: Side-Profile Pusher (facing LEFT against bar border)
          Visible ONLY during Scroll IN (0s–0.95s) and Exit.
          ============================================================ */}
      <svg
        className="contact-pusher-svg contact-pusher-profile"
        viewBox="0 0 118 188"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft ground contact shadow */}
        <ellipse cx="64" cy="176" rx="34" ry="5" fill="#0f172a" fillOpacity="0.1" />

        {/* Back / Far Leg */}
        <g className="pusher-leg pusher-leg--far">
          <path
            d="M66 122 L76 149 L82 169"
            stroke="#2b5272"
            strokeWidth="12.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M67 174 C67 169 73 166 86 166 C89 166 90 171 88 174 Z"
            fill="#7a512b"
          />
        </g>

        {/* Front / Near Leg */}
        <g className="pusher-leg pusher-leg--near">
          <path
            d="M58 122 L48 149 L46 169"
            stroke="#366287"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 174 C32 169 38 166 51 166 C54 166 55 171 53 174 Z"
            fill="#8b5e34"
          />
        </g>

        {/* Upper body & arms anchored at hips */}
        <g className="pusher-body">
          {/* Far pushing arm gripping right border */}
          <g className="pusher-push-arm">
            <path
              d="M58 76 L32 82 L8 82"
              stroke="#c4811b"
              strokeWidth="10.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="82" r="5" fill="#e5bc96" />
          </g>

          {/* Crisp white shirt peeking on front/LEFT edge */}
          <path
            d="M50 74 C50 65 56 61 62 61 L62 122 L49 120 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1"
          />

          {/* Mustard-yellow jacket torso */}
          <path
            d="M55 68 C57 60 67 59 77 64 C84 68 86 82 84 98 L80 122 L55 122 Z"
            fill="#d99326"
            stroke="#b47314"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect x="64" y="102" width="12" height="10" rx="2" fill="#c7831b" stroke="#a66910" strokeWidth="0.9" />

          {/* Head facing strictly LEFT toward the contact bar */}
          <g className="pusher-head-profile">
            <rect x="57" y="48" width="11" height="14" rx="4" fill="#e5bc96" />
            <path
              d="M44 33 C44 19 54 13 66 14 C77 15 82 25 80 38 C78 49 71 55 60 55 C50 55 45 50 44 43 L40 39 L44 35 Z"
              fill="#f0cba6"
            />
            {/* Styled dark hair */}
            <path
              d="M43 30 C42 15 53 8 68 10 C78 11 84 20 82 32 C79 27 73 23 66 23 C58 23 51 25 43 30 Z"
              fill="#1e293b"
            />
            <path
              d="M74 23 C79 23 82 29 81 37 C79 37 76 34 75 29 Z"
              fill="#1e293b"
            />
            {/* Round glasses */}
            <circle cx="50" cy="34" r="5.2" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="55.2" y1="34" x2="72" y2="33" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="49.5" cy="34.2" r="1.5" fill="#0f172a" />
            {/* Friendly determined smile */}
            <path
              d="M45 45 Q51 49 57 46"
              stroke="#7c2d12"
              strokeWidth="1.7"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Near pushing arm gripping right border */}
          <g className="pusher-grip-arm">
            <path
              d="M62 82 L34 92 L12 96"
              stroke="#d99326"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="11" y="91" width="6.5" height="10" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
            <circle cx="8" cy="96" r="5.2" fill="#f0cba6" />
          </g>
        </g>
      </svg>

      {/* ============================================================
          POSE B: Front-Facing Casual / Phone-Call Pose
          Faces straight forward toward the viewer for 0.95s+
          (1s casual pause -> tap phone -> 5s talk -> happy jump loop).
          ============================================================ */}
      <svg
        className="contact-pusher-svg contact-pusher-front"
        viewBox="0 0 118 188"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft ground contact shadow */}
        <ellipse cx="59" cy="176" rx="30" ry="5" fill="#0f172a" fillOpacity="0.1" />

        {/* Subtle tap ripple at the phone-row left edge */}
        <circle cx="4" cy="96" r="6" className="pusher-tap-ripple" />

        {/* Legs facing straight forward */}
        <path d="M49 122 L47 167" stroke="#2b5272" strokeWidth="13" strokeLinecap="round" />
        <path d="M69 122 L71 167" stroke="#366287" strokeWidth="13" strokeLinecap="round" />
        {/* Brown sneakers pointing straight forward */}
        <ellipse cx="46" cy="171" rx="10" ry="5" fill="#7a512b" />
        <ellipse cx="72" cy="171" rx="10" ry="5" fill="#8b5e34" />
        <path d="M38 171 H54" stroke="#f8fafc" strokeWidth="1.2" strokeOpacity="0.55" strokeLinecap="round" />
        <path d="M64 171 H80" stroke="#f8fafc" strokeWidth="1.2" strokeOpacity="0.55" strokeLinecap="round" />

        {/* Upper body facing straight at the viewer */}
        <g className="pusher-front-body">
          {/* Relaxed viewer-right arm (character's left arm) */}
          <path
            d="M80 74 L91 102 L86 125"
            stroke="#c4811b"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="81" y="121" width="9" height="5" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
          <circle cx="85" cy="129" r="5" fill="#e5bc96" />

          {/* Mustard-yellow jacket torso (front view) */}
          <path
            d="M36 74 C36 63 46 60 59 60 C72 60 82 63 82 74 L78 124 H40 Z"
            fill="#d99326"
            stroke="#b47314"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Crisp white center tee peeking through open jacket */}
          <path
            d="M50 61 L59 124 H68 L68 61 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="0.9"
          />
          {/* Subtle jacket pockets */}
          <rect x="42" y="102" width="10" height="8" rx="1.8" fill="#c7831b" stroke="#a66910" strokeWidth="0.85" />
          <rect x="66" y="102" width="10" height="8" rx="1.8" fill="#c7831b" stroke="#a66910" strokeWidth="0.85" />

          {/* Front-facing head with gentle talking nods */}
          <g className="pusher-head">
            <rect x="53" y="47" width="12" height="15" rx="4.5" fill="#e5bc96" />
            {/* Ears */}
            <circle cx="40" cy="36" r="4" fill="#e5bc96" />
            <circle cx="78" cy="36" r="4" fill="#e5bc96" />
            {/* Face */}
            <ellipse cx="59" cy="35" rx="18" ry="19" fill="#f0cba6" />
            {/* Styled dark hair matching profile pose */}
            <path
              d="M41 31 C40 15 50 9 59 9 C69 9 78 15 77 31 C72 22 66 19 59 19 C52 19 46 22 41 31 Z"
              fill="#1e293b"
            />
            <path
              d="M42 26 C40 28 39 32 41 35 C42 32 43 29 45 27 Z"
              fill="#1e293b"
            />
            <path
              d="M76 26 C78 28 79 32 77 35 C76 32 75 29 73 27 Z"
              fill="#1e293b"
            />
            {/* Front glasses frame */}
            <circle cx="50" cy="34" r="5.6" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
            <circle cx="68" cy="34" r="5.6" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="55.6" y1="34" x2="62.4" y2="34" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="41" y1="33" x2="44.4" y2="33.8" stroke="#1e293b" strokeWidth="1.3" />
            <line x1="73.6" y1="33.8" x2="77" y2="33" stroke="#1e293b" strokeWidth="1.3" />
            {/* Both eyes looking straight at the viewer */}
            <circle cx="50" cy="34.2" r="1.6" fill="#0f172a" />
            <circle cx="68" cy="34.2" r="1.6" fill="#0f172a" />
            {/* Warm friendly smile */}
            <path
              d="M52 44.5 Q59 50.5 66 44.5"
              stroke="#7c2d12"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* Animated sound / talk ripples beside ear & phone during 5s talk */}
            <g
              className="pusher-talk-waves"
              stroke="rgba(14, 165, 233, 0.8)"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M29 31 Q24 38 29 45" />
              <path d="M23 27 Q16 38 23 49" />
            </g>
          </g>

          {/* Interactive viewer-left arm (character's right arm) — natural shoulder-pivoted rig */}
          <g className="pusher-phone-arm-rig">
            {/* Relaxed hanging arm (mirrors viewer-right arm during 1s casual pause & jump, taps left on 0–10%) */}
            <g className="pusher-arm-idle">
              <path
                d="M38 74 L27 102 L32 125"
                stroke="#d99326"
                strokeWidth="10.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="27"
                y="121"
                width="9"
                height="5"
                rx="2"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="0.9"
              />
              <circle cx="32" cy="129" r="5" fill="#f0cba6" />
            </g>

            {/* Connected 2-segment bent-elbow phone pose:
                Shoulder (38, 74) -> down & outward to elbow (21, 86) -> up & inward to wrist (33, 47) */}
            <g className="pusher-arm-call">
              <path
                d="M38 74 L21 86 L33 47"
                stroke="#d99326"
                strokeWidth="10.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Crisp white cuff at wrist */}
              <rect
                x="28"
                y="45"
                width="9.5"
                height="5"
                rx="2"
                transform="rotate(17 32.75 47.5)"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="0.9"
              />
              {/* Dark minimalist smartphone tucked directly behind/inside hand beside ear/cheek */}
              <g className="pusher-smartphone" transform="rotate(-15 35.5 39)">
                <rect
                  x="31"
                  y="30.5"
                  width="9"
                  height="17"
                  rx="2.2"
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <rect
                  x="32.6"
                  y="32.9"
                  width="5.8"
                  height="11"
                  rx="1"
                  fill="rgba(56, 189, 248, 0.42)"
                />
              </g>
              {/* Rounded skin-tone hand gripping the smartphone at exact tip of forearm */}
              <circle cx="35" cy="42" r="5" fill="#f0cba6" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
