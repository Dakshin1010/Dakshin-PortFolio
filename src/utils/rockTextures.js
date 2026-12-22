import * as THREE from 'three';

/**
 * Deterministic 2D hash / value noise / FBM used consistently by BOTH
 * the rock wall geometry displacement and the character's wall-contact Z lookup,
 * so hands and feet stay physically grounded on the exact rock surface.
 */
function fract(x) {
  return x - Math.floor(x);
}

function hash2(x, y) {
  return fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453123);
}

export function noise2D(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const ux = fx * fx * (3.0 - 2.0 * fx);
  const uy = fy * fy * (3.0 - 2.0 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

export function fbm(x, y, octaves = 5) {
  let value = 0.0;
  let amplitude = 0.5;
  let frequency = 1.0;
  let maxVal = 0.0;

  for (let i = 0; i < octaves; i += 1) {
    value += amplitude * noise2D(x * frequency, y * frequency);
    maxVal += amplitude;
    frequency *= 2.04;
    amplitude *= 0.5;
  }
  return value / maxVal;
}

/**
 * Ridged multifractal noise gives sharp, realistic stratified slate/granite fractures.
 */
export function ridgedFbm(x, y, octaves = 4) {
  let value = 0.0;
  let amplitude = 0.55;
  let frequency = 1.0;
  let weight = 1.0;
  let maxVal = 0.0;

  for (let i = 0; i < octaves; i += 1) {
    let n = noise2D(x * frequency, y * frequency);
    n = 1.0 - Math.abs(n * 2.0 - 1.0);
    n *= n * weight;
    weight = Math.min(1.0, Math.max(0.25, n * 1.6));
    value += n * amplitude;
    maxVal += amplitude;
    frequency *= 2.13;
    amplitude *= 0.48;
  }
  return value / maxVal;
}

/**
 * Shared analytical height query for the rock wall surface at world (x, y).
 * Keeps character feet, hands, and contact shadows seated directly on the rock.
 */
export function sampleRockHeight(x, y) {
  const macro = fbm(x * 0.42 + 11.3, y * 0.48 - 4.7, 4);
  const strata = Math.sin(y * 1.8 + macro * 2.4) * 0.08;
  const ridges = ridgedFbm(x * 0.95 - 2.1, y * 0.85 + 6.4, 3);
  const fine = fbm(x * 2.4, y * 2.4, 2);

  // Subtle carved depression right behind the center lamp feels grounded
  return (macro - 0.5) * 0.36 + strata + (ridges - 0.5) * 0.22 + (fine - 0.5) * 0.05;
}

/**
 * Generates seamless-feel procedural PBR CanvasTextures (albedo, normal, roughness)
 * for a dark rough granite/slate rock wall.
 */
export function createRockTextures(size = 512) {
  const heightData = new Float32Array(size * size);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const albedoCtx = albedoCanvas.getContext('2d');
  const albedoImg = albedoCtx.createImageData(size, size);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d');
  const roughImg = roughCtx.createImageData(size, size);

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const normalCtx = normalCanvas.getContext('2d');
  const normalImg = normalCtx.createImageData(size, size);

  // Pass 1: height field + albedo + roughness
  for (let py = 0; py < size; py += 1) {
    const v = py / size;
    for (let px = 0; px < size; px += 1) {
      const u = px / size;

      // Multi-scale domain-warped rock noise
      const warpX = fbm(u * 4.0 + 3.1, v * 4.0 + 1.7, 3) * 0.55;
      const warpY = fbm(u * 4.0 + 9.4, v * 4.0 + 5.2, 3) * 0.55;

      const base = fbm((u + warpX) * 5.0, (v + warpY) * 5.5, 5);
      const crack = ridgedFbm((u - warpY * 0.4) * 9.0, (v + warpX * 0.4) * 7.5, 4);
      const micro = fbm(u * 28.0, v * 28.0, 3);
      const strata = 0.5 + 0.5 * Math.sin(v * Math.PI * 12.0 + base * 4.5);

      const h = base * 0.48 + crack * 0.30 + micro * 0.14 + strata * 0.08;
      const idx = py * size + px;
      heightData[idx] = h;

      // Deep dark charcoal-slate rock with subtle mineral warmth in raised grains
      const crevice = Math.pow(Math.max(0, crack), 1.4);
      const lum = 18 + h * 46 + (micro - 0.5) * 18 - (1 - crevice) * 10;
      const warmTint = 0.92 + base * 0.16;

      const p = idx * 4;
      albedoImg.data[p] = Math.max(6, Math.min(95, lum * 1.06 * warmTint));
      albedoImg.data[p + 1] = Math.max(6, Math.min(90, lum * 0.98 * warmTint));
      albedoImg.data[p + 2] = Math.max(8, Math.min(92, lum * 0.94));
      albedoImg.data[p + 3] = 255;

      // Crevices are rougher; exposed quartz/slate edges catch slightly sharper sheen
      const rVal = Math.max(120, Math.min(248, 228 - h * 72 + (1 - crack) * 28));
      roughImg.data[p] = rVal;
      roughImg.data[p + 1] = rVal;
      roughImg.data[p + 2] = rVal;
      roughImg.data[p + 3] = 255;
    }
  }

  // Pass 2: normal map from height derivatives
  const strength = 5.4;
  for (let py = 0; py < size; py += 1) {
    const pyUp = (py - 1 + size) % size;
    const pyDn = (py + 1) % size;
    for (let px = 0; px < size; px += 1) {
      const pxLt = (px - 1 + size) % size;
      const pxRt = (px + 1) % size;

      const hL = heightData[py * size + pxLt];
      const hR = heightData[py * size + pxRt];
      const hU = heightData[pyUp * size + px];
      const hD = heightData[pyDn * size + px];

      const dx = (hL - hR) * strength;
      const dy = (hU - hD) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const p = (py * size + px) * 4;
      normalImg.data[p] = Math.round(((dx * invLen) * 0.5 + 0.5) * 255);
      normalImg.data[p + 1] = Math.round(((dy * invLen) * 0.5 + 0.5) * 255);
      normalImg.data[p + 2] = Math.round(((dz * invLen) * 0.5 + 0.5) * 255);
      normalImg.data[p + 3] = 255;
    }
  }

  albedoCtx.putImageData(albedoImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);
  normalCtx.putImageData(normalImg, 0, 0);

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);

  albedoMap.colorSpace = THREE.SRGBColorSpace;
  [albedoMap, normalMap, roughnessMap].forEach((tex) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.2, 2.1);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
  });

  return {
    albedoMap,
    normalMap,
    roughnessMap,
    dispose() {
      albedoMap.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates a subtle hexagonal micro-weave fabric bump texture for the original
 * red-and-black arachnid suit so light catches real tactical suit detail.
 */
export function createSuitWeaveTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#707070';
  ctx.fillRect(0, 0, size, size);

  const step = 16;
  ctx.strokeStyle = '#383838';
  ctx.lineWidth = 1.6;

  for (let row = -1; row < size / (step * 0.866) + 2; row += 1) {
    for (let col = -1; col < size / step + 2; col += 1) {
      const cx = col * step + (row % 2 === 0 ? 0 : step * 0.5);
      const cy = row * step * 0.866;
      const r = step * 0.48;

      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI / 3) * i + Math.PI / 6;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = (row + col) % 2 === 0 ? '#8a8a8a' : '#7b7b7b';
      ctx.fill();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft radial shadow decal texture for grounded contact shadows on the rock wall.
 */
export function createContactShadowTexture(size = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  const grad = ctx.createRadialGradient(half, half, 2, half, half, half);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.36)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
