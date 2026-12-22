import * as THREE from 'three';

/**
 * Builds the non-linear zigzag crawling path across the vertical rock wall.
 * Adapts proportionally to the camera viewport so the character enters off-screen
 * from the far left, climbs diagonally UP, DOWN, UP, and curves to stop directly
 * beneath the single central lamp.
 */
export function buildZigzagPath(viewportWidth = 8.4, viewportHeight = 4.75) {
  const halfW = viewportWidth * 0.5;
  const halfH = viewportHeight * 0.5;

  // Keep entry reliably off-screen on both desktop and narrow mobile viewports
  const startX = -Math.max(4.6, halfW + 1.35);
  const xSpan = -startX;

  // Responsive vertical zigzag amplitude clamped nicely inside the frame
  const ampUp = Math.min(1.42, halfH * 0.56);
  const ampDown = Math.min(1.38, halfH * 0.55);

  // Final stop directly beneath the single central lamp (lamp fixture is centered at y ≈ 0.32)
  const finalY = -Math.min(0.68, halfH * 0.3);

  const points = [
    new THREE.Vector3(startX, -ampDown * 0.65, 0),            // 1. Far-left entry
    new THREE.Vector3(-xSpan * 0.72, ampUp * 0.78, 0),        // 2. Diagonal UP
    new THREE.Vector3(-xSpan * 0.46, -ampDown * 0.92, 0),     // 3. Diagonal DOWN
    new THREE.Vector3(-xSpan * 0.24, ampUp * 0.56, 0),        // 4. Diagonal UP
    new THREE.Vector3(-xSpan * 0.09, finalY - 0.14, 0),       // 5. Diagonal dip toward lamp
    new THREE.Vector3(0, finalY, 0),                          // 6. Stop directly beneath lamp
  ];

  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.45);
  return {
    curve,
    points,
    finalPosition: points[points.length - 1].clone(),
    lampPosition: new THREE.Vector3(0, Math.min(0.55, halfH * 0.24), 0.32),
  };
}
