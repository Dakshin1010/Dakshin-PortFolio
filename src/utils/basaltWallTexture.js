import { fbm, ridgedFbm } from './rockTextures';

function fract(x) {
  return x - Math.floor(x);
}

function hash2(ix, iy) {
  return [
    fract(Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123),
    fract(Math.sin(ix * 269.5 + iy * 183.3) * 43758.5453123),
  ];
}

function hash1(ix, iy) {
  return fract(Math.sin(ix * 91.7 + iy * 241.3) * 43758.5453123);
}

/**
 * Multi-feature Voronoi returning distance to nearest stone edge,
 * unique cell ID, and per-slab cleaved fracture tilt (sx, sy).
 */
function stoneCells(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let d1 = 9.0;
  let d2 = 9.0;
  let bestCx = ix;
  let bestCy = iy;
  let bestOx = 0;
  let bestOy = 0;

  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      const cx = ix + dx;
      const cy = iy + dy;
      const [ox, oy] = hash2(cx, cy);
      const px = cx + 0.12 + ox * 0.76;
      const py = cy + 0.12 + oy * 0.76;
      const ddx = px - x;
      const ddy = py - y;
      const d = Math.sqrt(ddx * ddx + ddy * ddy);

      if (d < d1) {
        d2 = d1;
        d1 = d;
        bestCx = cx;
        bestCy = cy;
        bestOx = ox;
        bestOy = oy;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }

  const id = hash1(bestCx, bestCy);
  const tiltX = (bestOx - 0.5) * 0.42;
  const tiltY = (bestOy - 0.5) * 0.42;

  return { edge: d2 - d1, d1, id, tiltX, tiltY };
}

/**
 * High-resolution photorealistic fractured dark basalt rock wall generator.
 * Produces TWO pixel-aligned maps from the exact same heightfield:
 * - `baseUrl`: moody cold charcoal/slate basalt in dark ambient light
 * - `litUrl`: exact same fractured rock with ray-marched warm amber lantern
 *   shadows, sharp cleaved boulder facets, and matte mineral micro-detail.
 */
export function createBasaltWallMaps(width = 1280, height = 720) {
  const total = width * height;
  const heights = new Float32Array(total);
  const aoMap = new Float32Array(total);
  const tintMap = new Float32Array(total); // per-slab mineral color shift
  const microMap = new Float32Array(total);
  const aspect = width / height;

  // Pass 1: Multi-scale cleaved basalt boulder heightfield + crevice AO
  for (let y = 0; y < height; y += 1) {
    const v = y / height;
    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      const idx = y * width + x;

      // Strong organic domain warp breaks up mathematical cell edges into rugged rock
      const w1x = (fbm(u * 4.5 + 1.7, v * 4.5 + 3.4, 4) - 0.5) * 0.46;
      const w1y = (fbm(u * 4.5 + 8.1, v * 4.5 + 2.3, 4) - 0.5) * 0.46;
      const w2x = (fbm(u * 14.0 + 4.2, v * 14.0 + 6.7, 2) - 0.5) * 0.09;
      const w2y = (fbm(u * 14.0 + 2.9, v * 14.0 + 9.4, 2) - 0.5) * 0.09;

      const sx = (u * aspect + w1x + w2x) * 2.25;
      const sy = (v + w1y + w2y) * 2.25;
      const macro = stoneCells(sx, sy);

      // Secondary chipped sub-fractures carved inside large basalt slabs
      const sub = stoneCells(
        (u * aspect + w1x * 0.65 + w2x) * 5.6 + 3.1,
        (v + w1y * 0.65 + w2y) * 5.6 + 1.7
      );

      // Sharp deep fissures & layered rock cleavage ledges
      const macroBevel = Math.min(1, Math.pow(macro.edge / 0.16, 0.52));
      const subBevel = Math.min(1, Math.pow(sub.edge / 0.11, 0.65));
      const ridge = ridgedFbm((u + w1x * 0.4) * 10.5, (v + w1y * 0.4) * 7.8, 4);
      const strata = fbm(u * 16.0 + w1x * 1.4, v * 9.5 + w1y * 0.8, 3);
      const gritty = fbm(u * 44.0, v * 32.0, 3);
      const pores = hash1(x * 0.73, y * 0.91);

      // Planar tilted basalt slab relief
      const slabH = (0.28 + macro.id * 0.52) * macroBevel;
      const subStep = (sub.id * 0.22 - 0.08) * subBevel;
      const fractureDetail = (ridge - 0.42) * 0.34 + (strata - 0.5) * 0.18;
      const fineGrain = (gritty - 0.5) * 0.11 + (pores - 0.5) * 0.04;

      const h = Math.max(0.0, slabH + subStep * macroBevel + fractureDetail * macroBevel + fineGrain);

      heights[idx] = h;
      // Deep black occlusion inside macro fissures and subtle shadow in chipped sub-cracks
      aoMap[idx] = Math.max(0.06, macroBevel * (0.42 + 0.58 * subBevel) * (0.68 + 0.32 * ridge));
      tintMap[idx] = (macro.id - 0.5) * 0.7 + (sub.id - 0.5) * 0.3;
      microMap[idx] = gritty;
    }
  }

  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = width;
  baseCanvas.height = height;
  const baseCtx = baseCanvas.getContext('2d');
  const baseImg = baseCtx.createImageData(width, height);

  const litCanvas = document.createElement('canvas');
  litCanvas.width = width;
  litCanvas.height = height;
  const litCtx = litCanvas.getContext('2d');
  const litImg = litCtx.createImageData(width, height);

  const lightU = 0.5;
  const lightV = 0.49;
  const lightPxX = lightU * width;
  const lightPxY = lightV * height;

  /**
   * Short ray-marched heightfield shadow test from each pixel toward the
   * center lantern so prominent basalt ledges cast REAL crisp dark shadows
   * across neighboring crevices when the lantern flashes ON.
   */
  const computeShadow = (px, py, baseH) => {
    const dx = lightPxX - px;
    const dy = lightPxY - py;
    const dist = Math.hypot(dx, dy);
    if (dist < 4) return 1.0;

    const steps = 10;
    const stepLen = Math.min(dist, 92) / steps;
    const ux = (dx / dist) * stepLen;
    const uy = (dy / dist) * stepLen;
    let occlusion = 0;

    for (let s = 1; s <= steps; s += 1) {
      const sx = Math.round(px + ux * s);
      const sy = Math.round(py + uy * s);
      if (sx < 0 || sx >= width || sy < 0 || sy >= height) break;
      const sampleH = heights[sy * width + sx];
      // Expected ray height climbing gently from pixel toward the wall-mounted lantern
      const rayH = baseH + s * 0.048;
      const diff = sampleH - rayH;
      if (diff > 0) {
        occlusion = Math.max(occlusion, Math.min(1, diff * 4.2));
      }
    }
    return 1.0 - occlusion * 0.78;
  };

  // Pass 2: Normal-mapped cool ambient + ray-marched warm amber lantern relief
  for (let y = 0; y < height; y += 1) {
    const v = y / height;
    const yUp = Math.max(0, y - 1);
    const yDn = Math.min(height - 1, y + 1);

    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      const xLt = Math.max(0, x - 1);
      const xRt = Math.min(width - 1, x + 1);
      const idx = y * width + x;

      const h = heights[idx];
      const ao = aoMap[idx];
      const tint = tintMap[idx];
      const gritty = microMap[idx];

      // High-relief surface normal from neighboring pixel height derivatives
      const dx = (heights[y * width + xLt] - heights[y * width + xRt]) * 16.5;
      const dy = (heights[yUp * width + x] - heights[yDn * width + x]) * 16.5;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + 1);

      // Moody cool top-left rim light reveals jagged stone even when lantern blinks OFF
      const coldDot = Math.max(0, (-dx * 0.28 - dy * 0.42 + 0.85) * invLen);
      const coldRim = Math.pow(Math.max(0, coldDot), 2.2);
      const edgeDist = Math.hypot((u - 0.5) * 1.15, v - 0.5);
      const cornerVig = Math.max(0.22, 1 - Math.pow(edgeDist * 0.94, 1.8));

      // Authentic dark basalt mineral color variation (charcoal-slate vs iron-brown)
      const rockR = 1.0 + tint * 0.14;
      const rockG = 1.0 + tint * 0.08;
      const rockB = 1.08 - tint * 0.12;

      const baseLum = (5 + coldDot * 22 + coldRim * 26 + h * 14 + (gritty - 0.5) * 10) * ao * cornerVig;
      const p = idx * 4;
      baseImg.data[p] = Math.min(255, Math.max(2, baseLum * 0.88 * rockR));
      baseImg.data[p + 1] = Math.min(255, Math.max(2, baseLum * 0.96 * rockG));
      baseImg.data[p + 2] = Math.min(255, Math.max(3, baseLum * 1.04 * rockB));
      baseImg.data[p + 3] = 255;

      // Warm amber directional lantern lighting + real ray-marched boulder shadows
      const lx = (lightU - u) * aspect;
      const ly = lightV - v;
      const lz = 0.22;
      const lDist = Math.sqrt(lx * lx + ly * ly + lz * lz);
      const ndotl = Math.max(0, (dx * lx + dy * ly + lz) * (invLen / lDist));

      const radialDist = Math.hypot((u - lightU) * aspect, v - lightV);
      const atten = Math.exp(-radialDist * radialDist * 5.8);
      const shadow = radialDist < 0.65 ? computeShadow(x, y, h) : 1.0;

      // Crisp specular glint on damp/mineral basalt facets facing the lantern
      const spec = Math.pow(Math.max(0, ndotl), 7.5) * atten * shadow * (0.45 + gritty * 0.4);
      const warm = (ndotl * atten * shadow * 1.55 + spec) * ao;

      litImg.data[p] = Math.min(255, Math.max(2, baseLum * 0.9 * rockR + warm * 246));
      litImg.data[p + 1] = Math.min(255, Math.max(2, baseLum * 0.9 * rockG + warm * 172));
      litImg.data[p + 2] = Math.min(255, Math.max(3, baseLum * 0.96 * rockB + warm * 82));
      litImg.data[p + 3] = 255;
    }
  }

  baseCtx.putImageData(baseImg, 0, 0);
  litCtx.putImageData(litImg, 0, 0);

  return {
    baseUrl: baseCanvas.toDataURL('image/jpeg', 0.92),
    litUrl: litCanvas.toDataURL('image/jpeg', 0.92),
  };
}
