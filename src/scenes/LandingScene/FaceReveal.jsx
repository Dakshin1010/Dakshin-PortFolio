import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Future personalized 3D head/face model mount point.
 *
 * IMPORTANT:
 * No generic human face is rendered or misrepresented as Dakshin's actual face.
 * Once a personalized GLB head scan/model is placed at:
 *   public/models/dakshin-face.glb
 * replace the silhouette below using Drei's useGLTF('/models/dakshin-face.glb').
 */
function PersonalFaceSlot({ glowIntensityRef }) {
  const rimMatRef = useRef(null);

  useFrame(() => {
    if (rimMatRef.current) {
      rimMatRef.current.emissiveIntensity = 0.25 + glowIntensityRef.current * 0.95;
    }
  });

  return (
    <group name="personal-face-model-slot" position={[0, 0.01, -0.012]}>
      <mesh>
        <sphereGeometry args={[0.092, 24, 24]} />
        <meshStandardMaterial color="#0a0a0d" roughness={0.85} metalness={0.15} />
      </mesh>

      <mesh position={[0, 0.005, 0.036]} scale={[0.92, 1.06, 0.65]}>
        <torusGeometry args={[0.068, 0.0038, 12, 32]} />
        <meshStandardMaterial
          ref={rimMatRef}
          color="#ffcf82"
          emissive="#ffbd59"
          emissiveIntensity={0.25}
          roughness={0.3}
          transparent
          opacity={0.78}
        />
      </mesh>
    </group>
  );
}

/**
 * FaceReveal
 * Original angular spider-inspired helmet & articulated retractable mask plates.
 * Smoothly opens the visor, cheek guards, and jaw armor to expose <PersonalFaceSlot />.
 */
function FaceReveal({ rigStateRef, crimsonMat, obsidianMat }) {
  const upperMaskRef = useRef(null);
  const lowerJawRef = useRef(null);
  const leftCheekRef = useRef(null);
  const rightCheekRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const cavityLightRef = useRef(null);
  const glowIntensityRef = useRef(0);

  useFrame(() => {
    const open = rigStateRef.current.maskOpen;
    const glow = rigStateRef.current.faceGlow;
    glowIntensityRef.current = glow;

    const upperEase = THREE.MathUtils.smoothstep(open, 0.05, 0.92);
    const jawEase = THREE.MathUtils.smoothstep(open, 0.0, 0.78);
    const sideEase = THREE.MathUtils.smoothstep(open, 0.14, 1.0);

    if (upperMaskRef.current) {
      upperMaskRef.current.rotation.x = -upperEase * 1.18;
      upperMaskRef.current.position.y = 0.02 + upperEase * 0.055;
      upperMaskRef.current.position.z = 0.025 - upperEase * 0.07;
    }

    if (lowerJawRef.current) {
      lowerJawRef.current.rotation.x = jawEase * 1.05;
      lowerJawRef.current.position.y = -0.055 - jawEase * 0.04;
      lowerJawRef.current.position.z = 0.04 - jawEase * 0.055;
    }

    if (leftCheekRef.current) {
      leftCheekRef.current.rotation.y = -sideEase * 0.95;
      leftCheekRef.current.position.x = -0.068 - sideEase * 0.042;
      leftCheekRef.current.position.z = 0.032 - sideEase * 0.04;
    }

    if (rightCheekRef.current) {
      rightCheekRef.current.rotation.y = sideEase * 0.95;
      rightCheekRef.current.position.x = 0.068 + sideEase * 0.042;
      rightCheekRef.current.position.z = 0.032 - sideEase * 0.04;
    }

    const lensScale = 1 - upperEase * 0.25;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.setScalar(lensScale);
      rightEyeRef.current.scale.setScalar(lensScale);
    }

    if (cavityLightRef.current) {
      cavityLightRef.current.intensity = glow * 1.65;
    }
  });

  return (
    <group name="hero-head-mask">
      <mesh material={crimsonMat} castShadow scale={[0.92, 1.08, 1.0]}>
        <sphereGeometry args={[0.118, 24, 24, 0, Math.PI * 2, 0, Math.PI]} />
      </mesh>

      <mesh material={obsidianMat} position={[0, 0.03, -0.02]} scale={[0.97, 0.32, 0.96]}>
        <sphereGeometry args={[0.118, 20, 14]} />
      </mesh>

      <PersonalFaceSlot glowIntensityRef={glowIntensityRef} />

      <pointLight
        ref={cavityLightRef}
        position={[0, 0.015, 0.16]}
        color="#ffd48a"
        intensity={0}
        distance={0.95}
        decay={2}
      />

      <group ref={upperMaskRef} position={[0, 0.02, 0.025]}>
        <mesh
          material={crimsonMat}
          position={[0, 0.02, 0.056]}
          scale={[0.88, 0.62, 0.65]}
          castShadow
        >
          <sphereGeometry args={[0.108, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        </mesh>

        <group ref={leftEyeRef} position={[-0.044, 0.026, 0.102]} rotation={[0.08, -0.32, 0.24]}>
          <mesh material={obsidianMat} scale={[1.18, 0.68, 0.35]}>
            <octahedronGeometry args={[0.031, 1]} />
          </mesh>
          <mesh position={[0, 0, 0.006]} scale={[0.94, 0.44, 0.22]}>
            <octahedronGeometry args={[0.027, 1]} />
            <meshStandardMaterial
              color="#f2f6ff"
              emissive="#dde8ff"
              emissiveIntensity={1.45}
              roughness={0.12}
              metalness={0.3}
            />
          </mesh>
        </group>

        <group ref={rightEyeRef} position={[0.044, 0.026, 0.102]} rotation={[0.08, 0.32, -0.24]}>
          <mesh material={obsidianMat} scale={[1.18, 0.68, 0.35]}>
            <octahedronGeometry args={[0.031, 1]} />
          </mesh>
          <mesh position={[0, 0, 0.006]} scale={[0.94, 0.44, 0.22]}>
            <octahedronGeometry args={[0.027, 1]} />
            <meshStandardMaterial
              color="#f2f6ff"
              emissive="#dde8ff"
              emissiveIntensity={1.45}
              roughness={0.12}
              metalness={0.3}
            />
          </mesh>
        </group>
      </group>

      <mesh
        ref={leftCheekRef}
        material={obsidianMat}
        position={[-0.068, -0.025, 0.032]}
        rotation={[0, -0.45, 0.15]}
        scale={[0.45, 0.65, 0.82]}
      >
        <boxGeometry args={[0.08, 0.085, 0.095]} />
      </mesh>

      <mesh
        ref={rightCheekRef}
        material={obsidianMat}
        position={[0.068, -0.025, 0.032]}
        rotation={[0, 0.45, -0.15]}
        scale={[0.45, 0.65, 0.82]}
      >
        <boxGeometry args={[0.08, 0.085, 0.095]} />
      </mesh>

      <mesh
        ref={lowerJawRef}
        material={obsidianMat}
        position={[0, -0.055, 0.04]}
        rotation={[0.2, 0, 0]}
        scale={[0.96, 0.56, 0.92]}
        castShadow
      >
        <sphereGeometry args={[0.088, 16, 12, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58]} />
      </mesh>
    </group>
  );
}

export default FaceReveal;
