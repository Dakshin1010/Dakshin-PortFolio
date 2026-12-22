import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createRockTextures, sampleRockHeight } from '../../utils/rockTextures';

/**
 * Creates a soft radial warm glow sprite texture for the single central lamp.
 */
function createLampHaloTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  const grad = ctx.createRadialGradient(half, half, 4, half, half, half);
  grad.addColorStop(0, 'rgba(255, 232, 175, 0.92)');
  grad.addColorStop(0.18, 'rgba(255, 204, 118, 0.46)');
  grad.addColorStop(0.45, 'rgba(220, 148, 62, 0.14)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Subtle floating dust motes visible only inside the warm lamp's pool of light.
 */
function LampDustMotes({ origin, rigStateRef }) {
  const pointsRef = useRef(null);
  const count = 48;

  const { positions, seeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const s = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 0.25 + Math.random() * 2.1;
      const angle = Math.random() * Math.PI * 2;
      pos[i * 3] = origin.x + Math.cos(angle) * r;
      pos[i * 3 + 1] = origin.y + Math.sin(angle) * r * 0.85 - 0.35;
      pos[i * 3 + 2] = 0.18 + Math.random() * 1.15;

      s[i * 3] = Math.random() * Math.PI * 2;
      s[i * 3 + 1] = 0.15 + Math.random() * 0.35;
      s[i * 3 + 2] = 0.04 + Math.random() * 0.08;
    }
    return { positions: pos, seeds: s };
  }, [origin.x, origin.y]);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = state.clock.elapsedTime;
    const attr = pts.geometry.attributes.position;
    const power = rigStateRef.current.lampPower;

    pts.material.opacity = 0.36 * power;

    for (let i = 0; i < count; i += 1) {
      const phase = seeds[i * 3];
      const speed = seeds[i * 3 + 1];
      const amp = seeds[i * 3 + 2];

      const x = positions[i * 3] + Math.sin(t * speed + phase) * amp;
      const y = positions[i * 3 + 1] + Math.cos(t * speed * 0.72 + phase) * amp;
      const z = positions[i * 3 + 2] + Math.sin(t * speed * 0.5 + phase) * amp * 0.4;
      attr.setXYZ(i, x, y, z);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffe2a6"
        size={0.028}
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Environment
 * Plain, dark, rough rock wall covering the entire screen with realistic
 * procedural FBM geometry displacement + PBR maps, illuminated by ONE
 * central warm yellow lamp. Edges and corners fall off naturally into darkness.
 */
function Environment({ lampPosition, rigStateRef }) {
  const pointLightRef = useRef(null);
  const spotLightRef = useRef(null);
  const bulbMatRef = useRef(null);
  const haloMatRef = useRef(null);
  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0, -0.78, 0.05);
    return obj;
  }, []);

  const rockTextures = useMemo(() => createRockTextures(512), []);
  const haloTexture = useMemo(() => createLampHaloTexture(256), []);

  const wallGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 13, 148, 96);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = sampleRockHeight(x, y);
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      wallGeometry.dispose();
      rockTextures.dispose();
      haloTexture.dispose();
    };
  }, [wallGeometry, rockTextures, haloTexture]);

  const wallBackZ = useMemo(
    () => sampleRockHeight(lampPosition.x, lampPosition.y),
    [lampPosition.x, lampPosition.y]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const power = rigStateRef.current.lampPower;
    const flicker =
      1 +
      Math.sin(t * 2.1) * 0.025 +
      Math.sin(t * 5.7) * 0.012 +
      Math.sin(t * 13.3) * 0.006;

    const effective = power * flicker;

    if (pointLightRef.current) {
      pointLightRef.current.intensity = 22 * effective;
    }
    if (spotLightRef.current) {
      spotLightRef.current.intensity = 28 * effective;
    }
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = 3.2 * effective;
    }
    if (haloMatRef.current) {
      haloMatRef.current.opacity = 0.55 * effective;
    }
  });

  return (
    <group name="rock-wall-environment">
      <color attach="background" args={['#040406']} />
      <fogExp2 attach="fog" args={['#040406', 0.13]} />

      <ambientLight intensity={0.07} color="#181c24" />

      <mesh geometry={wallGeometry} receiveShadow name="rock-wall">
        <meshStandardMaterial
          map={rockTextures.albedoMap}
          normalMap={rockTextures.normalMap}
          normalScale={new THREE.Vector2(1.45, 1.45)}
          roughnessMap={rockTextures.roughnessMap}
          roughness={0.95}
          metalness={0.04}
          color="#7f7c78"
        />
      </mesh>

      <group
        name="central-lamp"
        position={[lampPosition.x, lampPosition.y, wallBackZ]}
      >
        <mesh position={[0, 0.12, 0.09]} castShadow>
          <boxGeometry args={[0.14, 0.22, 0.18]} />
          <meshStandardMaterial color="#161513" metalness={0.78} roughness={0.48} />
        </mesh>

        <mesh position={[0, 0.18, 0.24]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.022, 0.026, 0.24, 12]} />
          <meshStandardMaterial color="#1c1a17" metalness={0.82} roughness={0.42} />
        </mesh>

        <mesh position={[0, 0.1, 0.34]} castShadow>
          <cylinderGeometry args={[0.075, 0.24, 0.14, 24, 1, true]} />
          <meshStandardMaterial
            color="#191714"
            metalness={0.8}
            roughness={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>

        <mesh position={[0, 0.015, 0.34]}>
          <sphereGeometry args={[0.068, 20, 20]} />
          <meshStandardMaterial
            ref={bulbMatRef}
            color="#fff1cf"
            emissive="#ffc96e"
            emissiveIntensity={0}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>

        <sprite position={[0, 0.01, 0.42]} scale={[2.4, 2.4, 1]}>
          <spriteMaterial
            ref={haloMatRef}
            map={haloTexture}
            color="#ffd17d"
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>

        <pointLight
          ref={pointLightRef}
          position={[0, -0.02, 0.62]}
          color="#ffca72"
          intensity={0}
          distance={10.5}
          decay={1.95}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0008}
          shadow-normalBias={0.03}
          shadow-radius={4}
        />

        <primitive object={spotTarget} />
        <spotLight
          ref={spotLightRef}
          position={[0, 0.02, 0.88]}
          target={spotTarget}
          color="#ffd488"
          intensity={0}
          distance={6.8}
          angle={0.82}
          penumbra={0.92}
          decay={1.8}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
        />
      </group>

      <LampDustMotes origin={lampPosition} rigStateRef={rigStateRef} />
    </group>
  );
}

export default Environment;
