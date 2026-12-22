import { fbm } from './rockTextures';

/**
 * Generates a realistic, completely clean and intact natural beige/brown
 * kraft paper sheet on an offscreen canvas (with warm mottling, fine grain,
 * cellulose micro-fibers, and subtle organic flecks — zero cracks or tears).
 */
export function createKraftPaperCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 1. Base pixel pass: warm natural kraft beige/brown with subtle mottling & grain
  const img = ctx.createImageData(width, height);
  const scaleX = 5.0 / Math.max(width, 1);
  const scaleY = 5.0 / Math.max(height, 1);

  for (let y = 0; y < height; y += 1) {
    const ny = y / Math.max(height, 1) - 0.5;
    for (let x = 0; x < width; x += 1) {
      const nx = x / Math.max(width, 1) - 0.5;

      // Multi-scale paper pulp mottling
      const mottle = fbm(x * scaleX + 2.3, y * scaleY + 4.7, 4);
      const fine = fbm(x * scaleX * 14.0, y * scaleY * 14.0, 2);
      const microNoise = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      const speck = (microNoise < 0 ? -microNoise : microNoise) - 0.5;

      // Subtle natural vignette so the flat sheet feels photographed in soft studio light
      const distSq = nx * nx + ny * ny;
      const vignette = 1 - Math.min(0.24, distSq * 0.42);

      // Warm kraft palette: #CBB292 to #B39370
      const shade = (0.9 + (mottle - 0.5) * 0.16 + (fine - 0.5) * 0.09 + speck * 0.055) * vignette;
      const r = Math.min(242, Math.max(120, 206 * shade));
      const g = Math.min(220, Math.max(98, 178 * shade));
      const b = Math.min(186, Math.max(72, 144 * shade));

      const p = (y * width + x) * 4;
      img.data[p] = r;
      img.data[p + 1] = g;
      img.data[p + 2] = b;
      img.data[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // 2. Deterministic cellulose fiber strands woven subtly into the paper
  const fiberCount = Math.min(650, Math.floor((width * height) / 1400));
  ctx.lineCap = 'round';
  for (let i = 0; i < fiberCount; i += 1) {
    const seed1 = Math.sin(i * 19.7 + 1.3) * 43758.5453;
    const seed2 = Math.sin(i * 47.2 + 5.1) * 43758.5453;
    const seed3 = Math.sin(i * 91.4 + 2.7) * 43758.5453;
    const r1 = seed1 - Math.floor(seed1);
    const r2 = seed2 - Math.floor(seed2);
    const r3 = seed3 - Math.floor(seed3);

    const sx = r1 * width;
    const sy = r2 * height;
    const angle = r3 * Math.PI * 2;
    const len = 6 + (i % 14);
    const curve = (Math.sin(i * 3.3) * 0.5) * 5;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(
      sx + Math.cos(angle) * len * 0.5 - Math.sin(angle) * curve,
      sy + Math.sin(angle) * len * 0.5 + Math.cos(angle) * curve,
      sx + Math.cos(angle) * len,
      sy + Math.sin(angle) * len
    );

    if (i % 3 === 0) {
      ctx.strokeStyle = 'rgba(248, 238, 222, 0.14)';
    } else if (i % 5 === 0) {
      ctx.strokeStyle = 'rgba(98, 74, 48, 0.11)';
    } else {
      ctx.strokeStyle = 'rgba(138, 108, 76, 0.08)';
    }
    ctx.lineWidth = 0.6 + (i % 3) * 0.35;
    ctx.stroke();
  }

  // 3. Subtle natural kraft pulp flecks
  const fleckCount = Math.min(280, Math.floor((width * height) / 3600));
  for (let i = 0; i < fleckCount; i += 1) {
    const a = Math.sin(i * 127.1) * 43758.5453;
    const b = Math.sin(i * 311.7) * 43758.5453;
    const fx = (a - Math.floor(a)) * width;
    const fy = (b - Math.floor(b)) * height;
    const radius = 0.5 + (i % 3) * 0.4;

    ctx.fillStyle = i % 2 === 0 ? 'rgba(92, 68, 44, 0.16)' : 'rgba(245, 234, 214, 0.14)';
    ctx.beginPath();
    ctx.arc(fx, fy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}
