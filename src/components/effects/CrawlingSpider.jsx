import React, { useEffect, useRef } from 'react';

/**
 * Crawling waypoints across the photorealistic basalt rock wall.
 * Combines dramatic poised pauses with tense skittering bursts.
 */
const CRAWL_WAYPOINTS = [
  { x: 0.28, y: 0.56, pause: 2.0 },  // Poised on left basalt ledge facing lantern
  { x: 0.22, y: 0.36, pause: 1.1 },  // Quick dash up dark left rock crevice
  { x: 0.34, y: 0.24, pause: 1.7 },  // Pauses high above warm glow
  { x: 0.43, y: 0.33, pause: 1.3 },  // Stalks cautiously near lantern shadow
  { x: 0.37, y: 0.58, pause: 2.2 },  // Menacing still stare flanking lantern
  { x: 0.62, y: 0.56, pause: 1.5 },  // Tense sprint across lower stone bridge
  { x: 0.74, y: 0.44, pause: 2.0 },  // Pauses gripping right rock face
  { x: 0.67, y: 0.25, pause: 1.2 },  // Retreats up right crevice
  { x: 0.31, y: 0.61, pause: 1.5 },  // Loops back to left basalt slab
];

/**
 * Anatomical leg specs (local space: +X forward, +Y right).
 * Real tarantula/huntsman leg proportions: Front I & Rear IV longest,
 * paired with distinct muscular femurs and tapering claws.
 */
const LEG_SPECS = [
  { side: -1, hipX: 11.5, hipY: -8.2, reachX: 54, reachY: -36, femurW: 7.4, kneeLift: 13, group: 0 }, // I-L
  { side: 1,  hipX: 11.5, hipY: 8.2,  reachX: 54, reachY: 36,  femurW: 7.4, kneeLift: 13, group: 1 }, // I-R
  { side: -1, hipX: 5.5,  hipY: -10.5, reachX: 33, reachY: -51, femurW: 6.8, kneeLift: 14, group: 1 }, // II-L
  { side: 1,  hipX: 5.5,  hipY: 10.5,  reachX: 33, reachY: 51,  femurW: 6.8, kneeLift: 14, group: 0 }, // II-R
  { side: -1, hipX: -1.8, hipY: -10.6, reachX: -10, reachY: -50, femurW: 6.6, kneeLift: 13, group: 0 }, // III-L
  { side: 1,  hipX: -1.8, hipY: 10.6,  reachX: -10, reachY: 50,  femurW: 6.6, kneeLift: 13, group: 1 }, // III-R
  { side: -1, hipX: -8.8, hipY: -8.4,  reachX: -49, reachY: -40, femurW: 7.1, kneeLift: 12, group: 1 }, // IV-L
  { side: 1,  hipX: -8.8, hipY: 8.4,   reachX: -49, reachY: 40,  femurW: 7.1, kneeLift: 12, group: 0 }, // IV-R
];

/**
 * Deterministic fine velvety abdomen fur strands for organic tarantula texture.
 */
function buildAbdomenHairSeeds(count = 140) {
  const arr = [];
  for (let i = 0; i < count; i += 1) {
    const s1 = Math.sin(i * 19.3 + 0.7) * 43758.5453;
    const s2 = Math.sin(i * 47.9 + 2.1) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const angle = r1 * Math.PI * 2;
    const rad = Math.sqrt(r2);
    arr.push({
      x: Math.cos(angle) * rad * 18.2,
      y: Math.sin(angle) * rad * 13.8,
      dir: Math.atan2(Math.sin(angle) * 0.45, -1.0 + Math.cos(angle) * 0.25),
      len: 2.6 + (i % 5) * 0.85,
      edge: rad > 0.68,
    });
  }
  return arr;
}

/**
 * Draws a filled, smoothly tapered chitin segment between (x1, y1) and (x2, y2).
 */
function drawTaperedSegment(ctx, x1, y1, x2, y2, w1, w2, fillStyle) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.max(0.001, Math.hypot(dx, dy));
  const nx = -dy / len;
  const ny = dx / len;
  const h1 = w1 * 0.5;
  const h2 = w2 * 0.5;

  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(x1 + nx * h1, y1 + ny * h1);
  ctx.quadraticCurveTo(
    (x1 + x2) * 0.5 + nx * ((h1 + h2) * 0.56),
    (y1 + y2) * 0.5 + ny * ((h1 + h2) * 0.56),
    x2 + nx * h2,
    y2 + ny * h2
  );
  ctx.lineTo(x2 - nx * h2, y2 - ny * h2);
  ctx.quadraticCurveTo(
    (x1 + x2) * 0.5 - nx * ((h1 + h2) * 0.56),
    (y1 + y2) * 0.5 - ny * ((h1 + h2) * 0.56),
    x1 - nx * h1,
    y1 - ny * h1
  );
  ctx.closePath();
  ctx.fill();
}

/**
 * Draws organic bristled hairs along both sides of a leg segment.
 */
function drawLegBristles(ctx, x1, y1, x2, y2, width, side, color, count = 5) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.max(0.001, Math.hypot(dx, dy));
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;

  ctx.strokeStyle = color;
  ctx.lineWidth = 0.72;
  ctx.beginPath();
  for (let i = 1; i <= count; i += 1) {
    const t = i / (count + 1);
    const bx = x1 + dx * t;
    const by = y1 + dy * t;
    const r = width * (0.45 - t * 0.14);
    const hLen = 2.8 + ((i * 7) % 3) * 1.1;

    // Outer bristle
    const sx = bx + nx * r * side;
    const sy = by + ny * r * side;
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (nx * side * 0.7 + tx * 0.7) * hLen, sy + (ny * side * 0.7 + ty * 0.7) * hLen);

    // Inner bristle (every other slot)
    if (i % 2 === 1) {
      const ix = bx - nx * r * side;
      const iy = by - ny * r * side;
      ctx.moveTo(ix, iy);
      ctx.lineTo(
        ix + (-nx * side * 0.65 + tx * 0.75) * (hLen * 0.78),
        iy + (-ny * side * 0.65 + ty * 0.75) * (hLen * 0.78)
      );
    }
  }
  ctx.stroke();
}

/**
 * CrawlingSpider
 * Photorealistic dark tarantula/huntsman spider crawling live across the basalt
 * rock wall with true world-space foot anchoring (no sliding!), filled tapered
 * 5-segment legs with chitin banding & bristles, velvety fur abdomen with inertia
 * sway, wet specular eyes, and dynamic flicker-reactive directional shadows.
 */
function CrawlingSpider({ lanternPowerRef }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const furSeeds = buildAbdomenHairSeeds(145);

    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let wpIndex = 0;
    let state = 'paused';
    let timer = 0.2;
    let posX = CRAWL_WAYPOINTS[0].x * w;
    let posY = CRAWL_WAYPOINTS[0].y * h;
    let heading = -0.28;
    let abdomenLag = 0; // Organic inertia sway on the abdomen when turning
    let lastTime = performance.now();

    // Persistent world-space anchored foot states so feet genuinely grip the stone!
    const feet = LEG_SPECS.map((spec) => {
      const cosH = Math.cos(heading);
      const sinH = Math.sin(heading);
      const scale = Math.max(0.82, Math.min(1.38, Math.min(w, h) / 600));
      const fx = posX + (spec.reachX * cosH - spec.reachY * sinH) * scale;
      const fy = posY + (spec.reachX * sinH + spec.reachY * cosH) * scale;
      return {
        anchorX: fx,
        anchorY: fy,
        currX: fx,
        currY: fy,
        startX: fx,
        startY: fy,
        targetX: fx,
        targetY: fy,
        stepping: false,
        stepT: 0,
      };
    });

    const getWaypointPx = (idx) => {
      const wp = CRAWL_WAYPOINTS[idx % CRAWL_WAYPOINTS.length];
      return { x: wp.x * w, y: wp.y * h, pause: wp.pause };
    };

    const drawFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const scale = Math.max(0.82, Math.min(1.38, Math.min(w, h) / 600));
      const nextIdx = (wpIndex + 1) % CRAWL_WAYPOINTS.length;
      const target = getWaypointPx(nextIdx);

      let deltaHeading = 0;

      if (state === 'paused') {
        timer += dt;
        abdomenLag *= Math.pow(0.08, dt);
        if (timer >= CRAWL_WAYPOINTS[wpIndex].pause) {
          timer = 0;
          state = 'moving';
        }
      } else {
        const dx = target.x - posX;
        const dy = target.y - posY;
        const dist = Math.hypot(dx, dy);

        if (dist < 6) {
          wpIndex = nextIdx;
          state = 'paused';
          timer = 0;
        } else {
          const targetAngle = Math.atan2(dy, dx);
          deltaHeading = targetAngle - heading;
          while (deltaHeading > Math.PI) deltaHeading -= Math.PI * 2;
          while (deltaHeading < -Math.PI) deltaHeading += Math.PI * 2;
          const turn = deltaHeading * Math.min(1, dt * 6.0);
          heading += turn;
          abdomenLag = Math.max(-0.22, Math.min(0.22, abdomenLag - turn * 0.9));
          abdomenLag *= Math.pow(0.18, dt);

          // Tense skitter burst pulses
          const burst = 0.42 + Math.pow(Math.abs(Math.sin(now * 0.0052)), 1.5) * 1.25;
          const speed = 72 * scale * burst;
          const step = Math.min(dist, speed * dt);

          posX += (dx / dist) * step;
          posY += (dy / dist) * step;
        }
      }

      const cosH = Math.cos(heading);
      const sinH = Math.sin(heading);

      // Update world-space anchored feet (alternating tetrapod gait — ZERO foot sliding!)
      const groupBusy = [false, false];
      feet.forEach((f, i) => {
        if (f.stepping) groupBusy[LEG_SPECS[i].group] = true;
      });

      feet.forEach((f, i) => {
        const spec = LEG_SPECS[i];
        const idealX = posX + (spec.reachX * cosH - spec.reachY * sinH) * scale;
        const idealY = posY + (spec.reachX * sinH + spec.reachY * cosH) * scale;
        const drift = Math.hypot(idealX - f.anchorX, idealY - f.anchorY);
        const opp = spec.group === 0 ? 1 : 0;

        if (!f.stepping && drift > 24 * scale && !groupBusy[opp]) {
          f.stepping = true;
          f.stepT = 0;
          f.startX = f.anchorX;
          f.startY = f.anchorY;
          // Lead slightly ahead along travel direction for crisp athletic strides
          f.targetX = idealX + cosH * 8 * scale;
          f.targetY = idealY + sinH * 8 * scale;
          groupBusy[spec.group] = true;
        }

        if (f.stepping) {
          f.stepT = Math.min(1, f.stepT + dt * 7.8);
          const e = f.stepT * f.stepT * (3 - 2 * f.stepT);
          f.currX = f.startX + (f.targetX - f.startX) * e;
          f.currY = f.startY + (f.targetY - f.startY) * e;
          if (f.stepT >= 1) {
            f.stepping = false;
            f.anchorX = f.targetX;
            f.anchorY = f.targetY;
            f.currX = f.targetX;
            f.currY = f.targetY;
          }
        } else {
          f.currX = f.anchorX;
          f.currY = f.anchorY;
        }
      });

      // Live lighting vector from central mounted lantern
      const lightX = w * 0.5;
      const lightY = h * 0.47;
      const toLX = lightX - posX;
      const toLY = lightY - posY;
      const lDist = Math.max(1, Math.hypot(toLX, toLY));
      const lxN = toLX / lDist;
      const lyN = toLY / lDist;

      const lightPower = lanternPowerRef?.current ?? 0.5;
      const prox = Math.exp(-Math.pow(lDist / (Math.min(w, h) * 0.6), 2));
      const rim = Math.min(1.15, (0.14 + prox * 1.3) * lightPower);

      // Sharp directional shadow offset cast AWAY from the lantern
      const shX = -lxN * (11 + (1 - prox) * 5) * scale;
      const shY = -lyN * (11 + (1 - prox) * 5) * scale + 3.5 * scale;

      // Subtle living abdomen breath pulse
      const breath = 1 + Math.sin(now * 0.0032) * 0.022;

      // Color helpers reactive to live amber lantern flicker
      const chitinDark = `rgb(${Math.round(11 + rim * 12)}, ${Math.round(10 + rim * 9)}, ${Math.round(10 + rim * 6)})`;
      const chitinMid = `rgb(${Math.round(24 + rim * 34)}, ${Math.round(20 + rim * 24)}, ${Math.round(17 + rim * 13)})`;
      const chitinBand = `rgba(${Math.round(78 + rim * 95)}, ${Math.round(62 + rim * 68)}, ${Math.round(44 + rim * 34)}, ${0.26 + rim * 0.36})`;
      const rimStroke = `rgba(${Math.round(150 + rim * 95)}, ${Math.round(118 + rim * 68)}, ${Math.round(80 + rim * 28)}, ${0.14 + rim * 0.42})`;
      const hairColor = `rgba(${Math.round(38 + rim * 58)}, ${Math.round(32 + rim * 40)}, ${Math.round(26 + rim * 22)}, 0.62)`;

      ctx.clearRect(0, 0, w, h);

      // 1. Soft + core contact shadow underneath body cast away from lantern
      ctx.save();
      ctx.translate(posX + shX, posY + shY);
      ctx.rotate(heading);
      ctx.scale(scale, scale);
      ctx.filter = 'blur(8px)';
      ctx.fillStyle = `rgba(0, 0, 0, ${0.56 + rim * 0.32})`;
      ctx.beginPath();
      ctx.ellipse(-10, 0, 36, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Draw all 8 realistic world-anchored 5-segment legs + shadows
      LEG_SPECS.forEach((spec, i) => {
        const f = feet[i];
        const lift = f.stepping ? Math.sin(f.stepT * Math.PI) * 7.5 * scale : 0;

        // Subtle sensory probe lift on front-left leg during long pauses
        const probe =
          state === 'paused' && i === 0
            ? Math.sin(now * 0.0042) * 3.8 * scale
            : 0;

        const hx = posX + (spec.hipX * cosH - spec.hipY * sinH) * scale;
        const hy = posY + (spec.hipX * sinH + spec.hipY * cosH) * scale;
        const fx = f.currX + (probe * -sinH * 0.5);
        const fy = f.currY + (probe * cosH * 0.5);

        // Side-bow vector in world space so knees bend organically upward & outward
        const outAngle = heading + spec.side * (Math.PI * 0.5);
        const outX = Math.cos(outAngle);
        const outY = Math.sin(outAngle);

        // Anatomical joint chain: hip -> femur/patella knee -> tibia/metatarsus -> tarsus claw
        const kneeX = hx + (fx - hx) * 0.42 + outX * (spec.kneeLift * 0.55 * scale) - (lift * 0.25) * lxN;
        const kneeY = hy + (fy - hy) * 0.42 + outY * (spec.kneeLift * 0.55 * scale) - (lift * 0.7);
        const midX = kneeX + (fx - kneeX) * 0.55 + outX * (2.5 * scale);
        const midY = kneeY + (fy - kneeY) * 0.55 + outY * (2.5 * scale) - lift * 0.4;

        // Directional cast shadow along rock wall beneath entire leg
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = `rgba(0, 0, 0, ${0.46 + rim * 0.24 - (lift > 0 ? 0.14 : 0)})`;
        ctx.lineWidth = spec.femurW * scale * 0.92;
        ctx.beginPath();
        ctx.moveTo(hx + shX * 0.28, hy + shY * 0.28);
        ctx.lineTo(kneeX + shX * 0.48, kneeY + shY * 0.48 + lift * 0.5);
        ctx.lineTo(midX + shX * 0.36, midY + shY * 0.36 + lift * 0.35);
        ctx.lineTo(fx + 2 * scale, fy + 2.5 * scale);
        ctx.stroke();
        ctx.restore();

        // Contact pit shadow directly under claw tip
        ctx.fillStyle = `rgba(0, 0, 0, ${f.stepping ? 0.25 : 0.74})`;
        ctx.beginPath();
        ctx.ellipse(fx + 1.5 * scale, fy + 2 * scale, 2.8 * scale, 1.8 * scale, 0, 0, Math.PI * 2);
        ctx.fill();

        const fw = spec.femurW * scale;
        // Filled tapered chitin segments (Femur -> Tibia -> Metatarsus/Tarsus Claw)
        drawTaperedSegment(ctx, hx, hy, kneeX, kneeY, fw * 0.88, fw * 0.72, chitinMid);
        drawTaperedSegment(ctx, kneeX, kneeY, midX, midY, fw * 0.68, fw * 0.44, chitinDark);
        drawTaperedSegment(ctx, midX, midY, fx, fy, fw * 0.4, fw * 0.14, '#080809');

        // Rounded patella (knee cap) joint
        ctx.fillStyle = chitinMid;
        ctx.beginPath();
        ctx.arc(kneeX, kneeY, fw * 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Subtle warm chitin banding rings at leg joints (tarantula realism)
        ctx.fillStyle = chitinBand;
        ctx.beginPath();
        ctx.arc(kneeX, kneeY, fw * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(midX, midY, fw * 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Specular lantern rim edge along top of femur & tibia
        ctx.strokeStyle = rimStroke;
        ctx.lineWidth = 1.05 * scale;
        ctx.beginPath();
        ctx.moveTo(hx + lxN * 1.4, hy + lyN * 1.4);
        ctx.lineTo(kneeX + lxN * 1.2, kneeY + lyN * 1.2);
        ctx.lineTo(midX + lxN * 0.9, midY + lyN * 0.9);
        ctx.stroke();

        // Fine organic bristles/hairs along femur and tibia
        drawLegBristles(ctx, hx, hy, kneeX, kneeY, fw, spec.side, hairColor, 5);
        drawLegBristles(ctx, kneeX, kneeY, midX, midY, fw * 0.65, spec.side, hairColor, 4);
      });

      // 3. Draw articulated body (Pedicel, Velvety Abdomen, Armored Carapace, Fangs & Eyes)
      ctx.save();
      ctx.translate(posX, posY);
      ctx.rotate(heading);
      ctx.scale(scale, scale);

      // --- Abdomen (with organic turning inertia lag & breathing pulse) ---
      ctx.save();
      ctx.rotate(abdomenLag);
      ctx.scale(breath, 2 - breath);

      // Narrow pedicel waist connecting cephalothorax to abdomen
      ctx.fillStyle = '#0d0b0a';
      ctx.beginPath();
      ctx.ellipse(-4.5, 0, 5.2, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tiny twin spinnerets at rear tip
      ctx.strokeStyle = '#181411';
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-36, -2.2);
      ctx.lineTo(-42, -4.4);
      ctx.moveTo(-36, 2.2);
      ctx.lineTo(-42, 4.4);
      ctx.stroke();

      // Velvety dark abdomen base with warm lantern-side sheen
      const abdGrad = ctx.createRadialGradient(-17.5, -5.5, 2.2, -20.5, 0, 21.5);
      abdGrad.addColorStop(
        0,
        `rgba(${Math.round(58 + rim * 76)}, ${Math.round(46 + rim * 50)}, ${Math.round(35 + rim * 24)}, 1)`
      );
      abdGrad.addColorStop(0.45, '#191513');
      abdGrad.addColorStop(0.82, '#0c0b0b');
      abdGrad.addColorStop(1, '#040405');

      ctx.fillStyle = abdGrad;
      ctx.beginPath();
      ctx.ellipse(-20.5, 0, 19.2, 14.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle mottled dorsal chevron pattern (authentic dark spider markings)
      ctx.strokeStyle = `rgba(${Math.round(78 + rim * 64)}, ${Math.round(62 + rim * 44)}, ${Math.round(44 + rim * 20)}, ${0.14 + rim * 0.16})`;
      ctx.lineWidth = 1.6;
      for (let m = 0; m < 4; m += 1) {
        const mx = -13 - m * 5.2;
        const mw = 8.5 - m * 1.1;
        ctx.beginPath();
        ctx.moveTo(mx + 2.5, -mw);
        ctx.quadraticCurveTo(mx - 2.2, 0, mx + 2.5, mw);
        ctx.stroke();
      }

      // Layered fine velvety fur/setae texture across abdomen
      ctx.lineWidth = 0.72;
      ctx.beginPath();
      for (let i = 0; i < furSeeds.length; i += 1) {
        const hs = furSeeds[i];
        const px = -20.5 + hs.x;
        const py = hs.y;
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(hs.dir) * hs.len, py + Math.sin(hs.dir) * hs.len);
      }
      ctx.strokeStyle = `rgba(${Math.round(64 + rim * 88)}, ${Math.round(52 + rim * 62)}, ${Math.round(40 + rim * 32)}, ${0.22 + rim * 0.25})`;
      ctx.stroke();

      ctx.restore();

      // --- Thick Leg-Like Pedipalps flanking head ---
      const palpWave = state === 'paused' ? Math.sin(now * 0.0065) * 2.2 : Math.sin(now * 0.015) * 1.2;
      drawTaperedSegment(ctx, 13, -5.2, 23, -8.5 + palpWave, 4.8, 3.6, chitinMid);
      drawTaperedSegment(ctx, 23, -8.5 + palpWave, 31, -5.5 + palpWave, 3.4, 1.5, chitinDark);
      drawTaperedSegment(ctx, 13, 5.2, 23, 8.5 - palpWave, 4.8, 3.6, chitinMid);
      drawTaperedSegment(ctx, 23, 8.5 - palpWave, 31, 5.5 - palpWave, 3.4, 1.5, chitinDark);

      // --- Chelicerae (glossy curved fangs jaw base) ---
      ctx.fillStyle = '#0e0c0c';
      ctx.beginPath();
      ctx.ellipse(16.8, -3.2, 4.6, 2.8, 0.22, 0, Math.PI * 2);
      ctx.ellipse(16.8, 3.2, 4.6, 2.8, -0.22, 0, Math.PI * 2);
      ctx.fill();

      // --- Armored Shield-Shaped Carapace (Cephalothorax) ---
      const caraGrad = ctx.createRadialGradient(8.5, -2.8, 1.4, 6.2, 0, 14.5);
      caraGrad.addColorStop(
        0,
        `rgba(${Math.round(70 + rim * 74)}, ${Math.round(58 + rim * 50)}, ${Math.round(44 + rim * 24)}, 1)`
      );
      caraGrad.addColorStop(0.55, '#191615');
      caraGrad.addColorStop(1, '#060607');

      ctx.fillStyle = caraGrad;
      ctx.beginPath();
      ctx.ellipse(6.2, 0, 13.6, 11.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Radiating carapace muscle grooves (fovea + striae)
      ctx.strokeStyle = `rgba(0, 0, 0, 0.55)`;
      ctx.lineWidth = 1.1;
      for (let g = -2; g <= 2; g += 1) {
        if (g === 0) continue;
        ctx.beginPath();
        ctx.moveTo(4.0, 0);
        ctx.lineTo(4.0 + Math.cos(g * 0.62) * 9.5, Math.sin(g * 0.62) * 9.5);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
      ctx.beginPath();
      ctx.ellipse(3.6, 0, 1.8, 0.9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crisp specular highlight rim along carapace edge
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.ellipse(6.2, 0, 12.6, 10.4, 0, -Math.PI * 0.72, Math.PI * 0.72);
      ctx.stroke();

      // --- Wet Glossy 8-Eye Cluster Glinting in Lantern Light ---
      const eyeAlpha = 0.25 + Math.min(0.75, rim * 0.85);
      ctx.fillStyle = `rgba(255, 232, 184, ${eyeAlpha})`;
      const eyes = [
        [16.2, -2.0, 1.3],
        [16.2, 2.0, 1.3],
        [15.4, -4.4, 0.9],
        [15.4, 4.4, 0.9],
        [14.2, -2.8, 0.65],
        [14.2, 2.8, 0.65],
        [13.4, -5.2, 0.55],
        [13.4, 5.2, 0.55],
      ];
      eyes.forEach(([ex, ey, er]) => {
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      rafRef.current = requestAnimationFrame(drawFrame);
    };

    rafRef.current = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [lanternPowerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="crawling-spider-canvas"
      aria-hidden="true"
    />
  );
}

export default CrawlingSpider;
