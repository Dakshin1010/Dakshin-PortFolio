import * as THREE from 'three';

const _toTarget = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _bendAxis = new THREE.Vector3();
const _elbow = new THREE.Vector3();
const _tmp1 = new THREE.Vector3();
const _tmp2 = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);
const _upHint = new THREE.Vector3(0, 0, 1);

/**
 * Analytical 2-bone IK solver returning exact elbow/knee joint world position.
 * Keeps limbs bending organically outward from the wall plane (+Z normal + pole hint).
 */
export function solveTwoBoneIK(
  origin,
  target,
  len1,
  len2,
  poleHint = _upHint,
  outElbow = new THREE.Vector3()
) {
  _toTarget.subVectors(target, origin);
  const rawDist = _toTarget.length();
  const maxReach = Math.max(0.001, (len1 + len2) * 0.992);
  const minReach = Math.max(0.01, Math.abs(len1 - len2) + 0.01);
  const dist = THREE.MathUtils.clamp(rawDist, minReach, maxReach);

  if (rawDist < 0.0001) {
    _dir.set(0, -1, 0);
  } else {
    _dir.copy(_toTarget).divideScalar(rawDist);
  }

  // Law of cosines for angle at origin between target direction and upper bone
  const cosAngle = THREE.MathUtils.clamp(
    (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist),
    -1,
    1
  );
  const sinAngle = Math.sqrt(Math.max(0, 1 - cosAngle * cosAngle));

  // Project poleHint perpendicular to _dir to define the bend plane
  _bendAxis.copy(poleHint).addScaledVector(_dir, -poleHint.dot(_dir));
  if (_bendAxis.lengthSq() < 0.00001) {
    _bendAxis.set(0, 0, 1).addScaledVector(_dir, -_dir.z);
  }
  _bendAxis.normalize();

  outElbow
    .copy(origin)
    .addScaledVector(_dir, cosAngle * len1)
    .addScaledVector(_bendAxis, sinAngle * len1);

  return outElbow;
}

/**
 * Orients a capsule/limb mesh aligned along +Y so its base sits at `start`
 * and its tip reaches `end`, with optional length scaling.
 */
export function orientLimbSegment(mesh, start, end) {
  if (!mesh) return;
  _tmp1.subVectors(end, start);
  const length = _tmp1.length();
  if (length < 0.0001) return;

  _tmp2.copy(start).addScaledVector(_tmp1, 0.5);
  mesh.position.copy(_tmp2);
  _tmp1.divideScalar(length);
  mesh.quaternion.setFromUnitVectors(_yAxis, _tmp1);
  mesh.scale.set(1, length, 1);
}

/**
 * Helper to avoid allocating temporary vectors inside useFrame.
 */
export const scratchElbow = _elbow;
