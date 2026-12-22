import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const _start = new THREE.Vector3();
const _end = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

/**
 * WebShot
 * 3D luminous multi-strand silk shot traveling from the character's raised
 * right hand directly toward the camera lens.
 */
function WebShot({ rigStateRef, handWorldPosRef }) {
  const { camera } = useThree();
  const groupRef = useRef(null);
  const coreBeamRef = useRef(null);
  const outerStrandsRef = useRef([]);
  const flareRef = useRef(null);

  const strandOffsets = useMemo(
    () => [
      { x: 0.04, y: 0.03 },
      { x: -0.04, y: 0.025 },
      { x: 0.025, y: -0.04 },
      { x: -0.035, y: -0.035 },
    ],
    []
  );

  useFrame((state) => {
    const shoot = rigStateRef.current.webShoot;
    if (!groupRef.current) return;

    if (shoot <= 0.001) {
      groupRef.current.visible = false;
      return;
    }

    groupRef.current.visible = true;
    _start.copy(handWorldPosRef.current);

    // Target slightly past camera lens so the web truly rushes straight at the viewer
    _end.copy(camera.position);
    _end.z -= 0.15;

    _dir.subVectors(_end, _start);
    const fullDist = _dir.length();
    const currentDist = Math.max(0.05, fullDist * shoot);
    _dir.normalize();

    // Main core silk strand
    if (coreBeamRef.current) {
      _mid.copy(_start).addScaledVector(_dir, currentDist * 0.5);
      coreBeamRef.current.position.copy(_mid);
      coreBeamRef.current.quaternion.setFromUnitVectors(_up, _dir);
      const thickness = 0.012 + shoot * 0.024;
      coreBeamRef.current.scale.set(thickness, currentDist, thickness);
    }

    // Secondary twisting satellite silk strands
    const t = state.clock.elapsedTime;
    outerStrandsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const off = strandOffsets[idx];
      const swirl = shoot * 2.2 + t * 8;
      const spread = shoot * 0.22;
      _mid
        .copy(_start)
        .addScaledVector(_dir, currentDist * 0.5)
        .add(
          new THREE.Vector3(
            off.x * spread * Math.cos(swirl + idx),
            off.y * spread * Math.sin(swirl + idx),
            0
          )
        );
      mesh.position.copy(_mid);
      mesh.quaternion.setFromUnitVectors(_up, _dir);
      const w = 0.006 + shoot * 0.012;
      mesh.scale.set(w, currentDist, w);
    });

    // Leading impact web burst expanding right into the camera
    if (flareRef.current) {
      flareRef.current.position.copy(_start).addScaledVector(_dir, currentDist);
      const s = 0.08 + Math.pow(shoot, 2.2) * 3.4;
      flareRef.current.scale.set(s, s, 1);
      flareRef.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <group ref={groupRef} visible={false} name="web-shot-3d">
      <mesh ref={coreBeamRef}>
        <cylinderGeometry args={[0.7, 1.0, 1, 10]} />
        <meshStandardMaterial
          color="#f4f7fb"
          emissive="#dce6f5"
          emissiveIntensity={0.85}
          roughness={0.25}
          transparent
          opacity={0.94}
        />
      </mesh>

      {strandOffsets.map((_, idx) => (
        <mesh
          key={`strand-${idx}`}
          ref={(el) => {
            outerStrandsRef.current[idx] = el;
          }}
        >
          <cylinderGeometry args={[0.45, 0.85, 1, 6]} />
          <meshStandardMaterial
            color="#e7eef8"
            emissive="#c9d8ee"
            emissiveIntensity={0.65}
            transparent
            opacity={0.78}
          />
        </mesh>
      ))}

      <mesh ref={flareRef}>
        <ringGeometry args={[0.04, 0.24, 18]} />
        <meshBasicMaterial
          color="#f5f8fc"
          transparent
          opacity={0.72}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default WebShot;
