import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createContactShadowTexture,
  createSuitWeaveTexture,
  sampleRockHeight,
} from '../../utils/rockTextures';
import { orientLimbSegment, solveTwoBoneIK } from '../../utils/ikSolver';
import FaceReveal from './FaceReveal';

const LIMB_SPECS = [
  {
    id: 'leftArm',
    pair: 0,
    hipLocal: new THREE.Vector3(-0.185, 0.21, 0.04),
    restLocal: new THREE.Vector3(-0.37, 0.41, 0),
    crouchLocal: new THREE.Vector3(-0.38, 0.22, 0),
    len1: 0.29,
    len2: 0.28,
    upperR: 0.048,
    lowerR: 0.038,
    pole: new THREE.Vector3(-0.32, 0.2, 0.92).normalize(),
    isArm: true,
    side: -1,
  },
  {
    id: 'rightArm',
    pair: 1,
    hipLocal: new THREE.Vector3(0.185, 0.21, 0.04),
    restLocal: new THREE.Vector3(0.37, 0.41, 0),
    crouchLocal: new THREE.Vector3(0.38, 0.22, 0),
    len1: 0.29,
    len2: 0.28,
    upperR: 0.048,
    lowerR: 0.038,
    pole: new THREE.Vector3(0.32, 0.2, 0.92).normalize(),
    isArm: true,
    side: 1,
  },
  {
    id: 'leftLeg',
    pair: 1,
    hipLocal: new THREE.Vector3(-0.125, -0.2, 0.035),
    restLocal: new THREE.Vector3(-0.33, -0.37, 0),
    crouchLocal: new THREE.Vector3(-0.34, -0.26, 0),
    len1: 0.33,
    len2: 0.32,
    upperR: 0.06,
    lowerR: 0.044,
    pole: new THREE.Vector3(-0.48, 0.38, 0.78).normalize(),
    isArm: false,
    side: -1,
  },
  {
    id: 'rightLeg',
    pair: 0,
    hipLocal: new THREE.Vector3(0.125, -0.2, 0.035),
    restLocal: new THREE.Vector3(0.33, -0.37, 0),
    crouchLocal: new THREE.Vector3(0.34, -0.26, 0),
    len1: 0.33,
    len2: 0.32,
    upperR: 0.06,
    lowerR: 0.044,
    pole: new THREE.Vector3(0.48, 0.38, 0.78).normalize(),
    isArm: false,
    side: 1,
  },
];

// Reusable scratch vectors (zero per-frame GC allocation)
const _pos = new THREE.Vector3();
const _tan = new THREE.Vector3();
const _shoulderW = new THREE.Vector3();
const _idealW = new THREE.Vector3();
const _crouchW = new THREE.Vector3();
const _limbTarget = new THREE.Vector3();
const _elbowW = new THREE.Vector3();
const _webTargetW = new THREE.Vector3();
const _poleW = new THREE.Vector3();
const _zAxis = new THREE.Vector3(0, 0, 1);

/**
 * Character
 * Original red-and-black articulated spider-inspired superhero.
 * Uses real world-space wall anchoring + analytical 2-bone IK so hands and
 * feet grip the uneven rock wall without sliding along the zigzag crawl path.
 */
function Character({ pathData, rigStateRef, handWorldPosRef }) {
  const bodyGroupRef = useRef(null);
  const headPivotRef = useRef(null);
  const torsoShadowRef = useRef(null);

  const upperRefs = useRef([]);
  const lowerRefs = useRef([]);
  const jointRefs = useRef([]);
  const handRefs = useRef([]);
  const limbShadowRefs = useRef([]);

  // Shared suit textures & materials (original angular crimson/obsidian design)
  const weaveTex = useMemo(() => createSuitWeaveTexture(256), []);
  const shadowTex = useMemo(() => createContactShadowTexture(128), []);

  const materials = useMemo(() => {
    const crimson = new THREE.MeshPhysicalMaterial({
      color: '#9f1320',
      roughness: 0.48,
      metalness: 0.14,
      clearcoat: 0.25,
      clearcoatRoughness: 0.42,
      bumpMap: weaveTex,
      bumpScale: 0.012,
    });
    const obsidian = new THREE.MeshPhysicalMaterial({
      color: '#13151b',
      roughness: 0.62,
      metalness: 0.22,
      clearcoat: 0.12,
      clearcoatRoughness: 0.55,
      bumpMap: weaveTex,
      bumpScale: 0.014,
    });
    const emblem = new THREE.MeshStandardMaterial({
      color: '#d9d9e0',
      roughness: 0.28,
      metalness: 0.72,
    });
    return { crimson, obsidian, emblem };
  }, [weaveTex]);

  useEffect(() => {
    return () => {
      weaveTex.dispose();
      shadowTex.dispose();
      materials.crimson.dispose();
      materials.obsidian.dispose();
      materials.emblem.dispose();
    };
  }, [weaveTex, shadowTex, materials]);

  // Persistent world-space anchor state for each of the 4 wall-gripping limbs
  const limbStatesRef = useRef(
    LIMB_SPECS.map(() => ({
      anchor: new THREE.Vector3(),
      start: new THREE.Vector3(),
      target: new THREE.Vector3(),
      current: new THREE.Vector3(),
      stepping: false,
      stepT: 0,
      initialized: false,
    }))
  );

  // Track previous body heading for smooth angular turn banking
  const headingRef = useRef(0);
  const prevCrawlTRef = useRef(0);

  // Reset limb anchors cleanly if viewport path rebuilds
  useEffect(() => {
    limbStatesRef.current.forEach((s) => {
      s.initialized = false;
      s.stepping = false;
      s.stepT = 0;
    });
  }, [pathData]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const rig = rigStateRef.current;
    const body = bodyGroupRef.current;
    if (!body || !pathData) return;

    const elapsed = state.clock.elapsedTime;
    const u = THREE.MathUtils.clamp(rig.crawlProgress, 0, 1);
    const velocity = Math.abs(u - prevCrawlTRef.current) / Math.max(dt, 0.001);
    prevCrawlTRef.current = u;

    // Sample position and tangent along zigzag Catmull-Rom curve
    pathData.curve.getPointAt(u, _pos);
    pathData.curve.getTangentAt(Math.min(u, 0.995), _tan);

    // Raw heading angle so head points along the diagonal climbing direction
    const rawAngle = Math.atan2(_tan.y, _tan.x) - Math.PI * 0.5;
    // Blend heading smoothly back upright (0 rad) as hero crouches beneath lamp
    const targetHeading = THREE.MathUtils.lerp(rawAngle, 0, rig.crouchWeight);

    // Wrap-safe lerp for organic turn banking
    let deltaAngle = targetHeading - headingRef.current;
    while (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
    while (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;
    headingRef.current += deltaAngle * Math.min(1, dt * 6.5);

    // Wall height directly under torso + subtle breathing & crawling weight shift
    const wallZ = sampleRockHeight(_pos.x, _pos.y);
    const breath = Math.sin(elapsed * 2.15) * 0.012;
    const crawlActive = 1 - rig.crouchWeight;
    const gaitBob = Math.sin(u * Math.PI * 16) * 0.032 * crawlActive;
    const weightShift = Math.sin(u * Math.PI * 8) * 0.042 * crawlActive;

    const torsoZ = wallZ + THREE.MathUtils.lerp(0.24, 0.27, rig.crouchWeight) + breath + Math.abs(gaitBob) * 0.45;

    // Shift perpendicular to heading for natural weight transfer over planted limb
    const cosH = Math.cos(headingRef.current);
    const sinH = Math.sin(headingRef.current);

    body.position.set(
      _pos.x + cosH * weightShift,
      _pos.y + sinH * weightShift,
      torsoZ
    );

    // Subtle pitch/roll while climbing diagonally and crouching under lamp
    const turnRoll = THREE.MathUtils.clamp(-deltaAngle * 0.35, -0.22, 0.22) * crawlActive;
    const pitchTilt = THREE.MathUtils.lerp(0.06, 0.14, rig.crouchWeight) + rig.webArmRaise * 0.06;
    body.rotation.set(pitchTilt, turnRoll, headingRef.current);

    // Soft torso contact shadow directly on the rock surface
    if (torsoShadowRef.current) {
      torsoShadowRef.current.position.set(_pos.x, _pos.y, wallZ + 0.016);
      torsoShadowRef.current.rotation.z = headingRef.current;
      const shScale = THREE.MathUtils.lerp(0.86, 1.0, rig.crouchWeight);
      torsoShadowRef.current.scale.set(0.72 * shScale, 0.92 * shScale, 1);
    }

    // Head turn toward camera after arriving beneath the lamp
    if (headPivotRef.current) {
      const lookPitch = THREE.MathUtils.lerp(0.18, 0.92, rig.headTurn);
      const lookYaw = Math.sin(elapsed * 0.85) * 0.04 * rig.headTurn;
      headPivotRef.current.rotation.set(lookPitch, lookYaw, -headingRef.current * rig.headTurn * 0.2);
    }

    // Determine if either diagonal gait pair is currently mid-step
    const limbStates = limbStatesRef.current;
    const pairStepping = [false, false];
    for (let i = 0; i < LIMB_SPECS.length; i += 1) {
      if (limbStates[i].stepping) {
        pairStepping[LIMB_SPECS[i].pair] = true;
      }
    }

    // Animate all 4 articulated limbs with world-space wall anchors & 2-bone IK
    for (let i = 0; i < LIMB_SPECS.length; i += 1) {
      const spec = LIMB_SPECS[i];
      const ls = limbStates[i];

      // World-space shoulder / hip attachment point
      _shoulderW.copy(spec.hipLocal).applyEuler(body.rotation).add(body.position);

      // Desired crawl rest position projected slightly ahead along curve tangent
      const lead = velocity > 0.02 ? 0.14 : 0.0;
      _idealW
        .copy(spec.restLocal)
        .applyAxisAngle(_zAxis, headingRef.current)
        .add(_pos);
      _idealW.x += _tan.x * lead;
      _idealW.y += _tan.y * lead;
      _idealW.z = sampleRockHeight(_idealW.x, _idealW.y) + 0.022;

      // Desired poised wall-cling crouch anchor beneath lamp
      _crouchW
        .copy(spec.crouchLocal)
        .applyAxisAngle(_zAxis, 0)
        .add(_pos);
      _crouchW.z = sampleRockHeight(_crouchW.x, _crouchW.y) + 0.022;

      _limbTarget.lerpVectors(_idealW, _crouchW, rig.crouchWeight);

      if (!ls.initialized) {
        ls.anchor.copy(_limbTarget);
        ls.current.copy(_limbTarget);
        ls.initialized = true;
      }

      // Check step threshold against world-space anchor (hands/feet NEVER slide!)
      const distToIdeal = Math.hypot(
        ls.anchor.x - _limbTarget.x,
        ls.anchor.y - _limbTarget.y
      );
      const stepThreshold = rig.crouchWeight > 0.65 ? 0.24 : 0.34;
      const oppositePair = spec.pair === 0 ? 1 : 0;

      if (!ls.stepping && distToIdeal > stepThreshold && !pairStepping[oppositePair]) {
        ls.stepping = true;
        ls.stepT = 0;
        ls.start.copy(ls.anchor);
        ls.target.copy(_limbTarget);
        // Slightly overshoot ahead when actively crawling for brisk athletic steps
        if (crawlActive > 0.2) {
          ls.target.x += _tan.x * 0.07;
          ls.target.y += _tan.y * 0.07;
          ls.target.z = sampleRockHeight(ls.target.x, ls.target.y) + 0.022;
        }
        pairStepping[spec.pair] = true;
      }

      if (ls.stepping) {
        ls.stepT = Math.min(1, ls.stepT + dt * 5.6);
        const easeT = ls.stepT * ls.stepT * (3 - 2 * ls.stepT);
        ls.current.lerpVectors(ls.start, ls.target, easeT);
        // Lift hand/foot cleanly AWAY from the rock wall while stepping!
        const lift = Math.sin(ls.stepT * Math.PI) * 0.22;
        ls.current.z =
          sampleRockHeight(ls.current.x, ls.current.y) + 0.022 + lift;

        if (ls.stepT >= 1) {
          ls.stepping = false;
          ls.anchor.copy(ls.target);
          ls.current.copy(ls.target);
        }
      } else {
        // Firmly pinned to the rock surface
        ls.current.copy(ls.anchor);
        ls.current.z = sampleRockHeight(ls.anchor.x, ls.anchor.y) + 0.022;
      }

      // Override RIGHT ARM to raise smoothly toward the camera during WEB SHOT
      if (spec.id === 'rightArm' && rig.webArmRaise > 0.001) {
        _webTargetW.set(
          _shoulderW.x + 0.09,
          _shoulderW.y + 0.14,
          _shoulderW.z + 0.48
        );
        ls.current.lerp(_webTargetW, rig.webArmRaise);
        if (handWorldPosRef) {
          handWorldPosRef.current.copy(ls.current);
        }
      } else if (spec.id === 'rightArm' && handWorldPosRef) {
        handWorldPosRef.current.copy(ls.current);
      }

      // Rotate pole vector into world space so elbows/knees always bend naturally outward
      _poleW.copy(spec.pole).applyAxisAngle(_zAxis, headingRef.current).normalize();
      if (spec.id === 'rightArm' && rig.webArmRaise > 0.01) {
        _poleW.lerp(new THREE.Vector3(0.45, -0.55, 0.7).normalize(), rig.webArmRaise);
      }

      solveTwoBoneIK(
        _shoulderW,
        ls.current,
        spec.len1,
        spec.len2,
        _poleW,
        _elbowW
      );

      orientLimbSegment(upperRefs.current[i], _shoulderW, _elbowW);
      orientLimbSegment(lowerRefs.current[i], _elbowW, ls.current);

      if (jointRefs.current[i]) {
        jointRefs.current[i].position.copy(_elbowW);
      }

      if (handRefs.current[i]) {
        handRefs.current[i].position.copy(ls.current);
        const isWebPose = spec.id === 'rightArm' && rig.webArmRaise > 0.05;
        if (isWebPose) {
          handRefs.current[i].rotation.set(Math.PI * 0.42, 0.1, -0.15);
        } else {
          handRefs.current[i].rotation.set(0, 0, headingRef.current + spec.side * 0.2);
        }
      }

      if (limbShadowRefs.current[i]) {
        const sZ = sampleRockHeight(ls.current.x, ls.current.y) + 0.012;
        const heightOffWall = Math.max(0, ls.current.z - sZ);
        limbShadowRefs.current[i].position.set(ls.current.x, ls.current.y, sZ);
        const fade = Math.max(0.15, 1 - heightOffWall * 2.2);
        const sc = (spec.isArm ? 0.22 : 0.26) * (0.9 + heightOffWall * 0.6);
        limbShadowRefs.current[i].scale.set(sc, sc, 1);
        limbShadowRefs.current[i].material.opacity = fade * 0.72 * (1 - (spec.id === 'rightArm' ? rig.webArmRaise * 0.9 : 0));
      }
    }
  });

  return (
    <group name="arachnid-hero">
      {/* Subtle grounded contact shadow under torso */}
      <mesh ref={torsoShadowRef}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </mesh>

      {/* Contact shadows under each hand & foot */}
      {LIMB_SPECS.map((spec, i) => (
        <mesh
          key={`shadow-${spec.id}`}
          ref={(el) => {
            limbShadowRefs.current[i] = el;
          }}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={shadowTex}
            transparent
            opacity={0.68}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Core articulated torso & head group */}
      <group ref={bodyGroupRef} name="hero-torso-group">
        {/* Upper chest armor (original sculpted red/black suit) */}
        <mesh
          material={materials.crimson}
          position={[0, 0.11, 0.04]}
          scale={[1.08, 0.95, 0.72]}
          castShadow
        >
          <capsuleGeometry args={[0.145, 0.14, 12, 20]} />
        </mesh>

        {/* Dark matte side torso ribs */}
        <mesh
          material={materials.obsidian}
          position={[-0.12, 0.04, 0.025]}
          rotation={[0, 0, -0.14]}
          scale={[0.42, 0.85, 0.68]}
          castShadow
        >
          <capsuleGeometry args={[0.12, 0.16, 8, 14]} />
        </mesh>
        <mesh
          material={materials.obsidian}
          position={[0.12, 0.04, 0.025]}
          rotation={[0, 0, 0.14]}
          scale={[0.42, 0.85, 0.68]}
          castShadow
        >
          <capsuleGeometry args={[0.12, 0.16, 8, 14]} />
        </mesh>

        {/* Sculpted waist / pelvis */}
        <mesh
          material={materials.obsidian}
          position={[0, -0.14, 0.032]}
          scale={[0.92, 0.82, 0.68]}
          castShadow
        >
          <capsuleGeometry args={[0.125, 0.12, 10, 18]} />
        </mesh>

        {/* Crimson hip accent belt */}
        <mesh
          material={materials.crimson}
          position={[0, -0.05, 0.038]}
          scale={[1.04, 0.34, 0.78]}
          castShadow
        >
          <torusGeometry args={[0.128, 0.026, 10, 24]} />
        </mesh>

        {/* Original geometric angular arachnid back/shoulder emblem (non-copyrighted) */}
        <group position={[0, 0.1, 0.135]}>
          <mesh material={materials.emblem} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.048, 0.048, 0.018]} />
          </mesh>
          <mesh material={materials.emblem} position={[-0.06, 0.035, 0]} rotation={[0, 0, 0.55]}>
            <boxGeometry args={[0.09, 0.014, 0.014]} />
          </mesh>
          <mesh material={materials.emblem} position={[0.06, 0.035, 0]} rotation={[0, 0, -0.55]}>
            <boxGeometry args={[0.09, 0.014, 0.014]} />
          </mesh>
          <mesh material={materials.emblem} position={[-0.055, -0.025, 0]} rotation={[0, 0, -0.68]}>
            <boxGeometry args={[0.085, 0.014, 0.014]} />
          </mesh>
          <mesh material={materials.emblem} position={[0.055, -0.025, 0]} rotation={[0, 0, 0.68]}>
            <boxGeometry args={[0.085, 0.014, 0.014]} />
          </mesh>
        </group>

        {/* Shoulder deltoid caps */}
        <mesh material={materials.crimson} position={[-0.185, 0.21, 0.04]} castShadow>
          <sphereGeometry args={[0.064, 16, 16]} />
        </mesh>
        <mesh material={materials.crimson} position={[0.185, 0.21, 0.04]} castShadow>
          <sphereGeometry args={[0.064, 16, 16]} />
        </mesh>

        {/* Articulated neck & head with retractable mask FaceReveal */}
        <group position={[0, 0.265, 0.055]}>
          <mesh material={materials.obsidian} position={[0, 0.015, 0]} rotation={[0.2, 0, 0]}>
            <cylinderGeometry args={[0.048, 0.058, 0.08, 14]} />
          </mesh>
          <group ref={headPivotRef} position={[0, 0.085, 0.04]}>
            <FaceReveal
              rigStateRef={rigStateRef}
              crimsonMat={materials.crimson}
              obsidianMat={materials.obsidian}
            />
          </group>
        </group>
      </group>

      {/* World-space IK-positioned upper limbs, joints, lower limbs & gripping hands/feet */}
      {LIMB_SPECS.map((spec, i) => (
        <group key={spec.id} name={`hero-${spec.id}`}>
          <mesh
            ref={(el) => {
              upperRefs.current[i] = el;
            }}
            material={spec.isArm ? materials.obsidian : materials.crimson}
            castShadow
          >
            <cylinderGeometry args={[spec.upperR * 0.86, spec.upperR, 1, 14]} />
          </mesh>

          <mesh
            ref={(el) => {
              jointRefs.current[i] = el;
            }}
            material={materials.obsidian}
            castShadow
          >
            <sphereGeometry args={[spec.lowerR * 1.12, 14, 14]} />
          </mesh>

          <mesh
            ref={(el) => {
              lowerRefs.current[i] = el;
            }}
            material={spec.isArm ? materials.crimson : materials.obsidian}
            castShadow
          >
            <cylinderGeometry args={[spec.lowerR * 0.72, spec.lowerR, 1, 14]} />
          </mesh>

          {/* Gripping hand / boot pressed flat against rock wall */}
          <group
            ref={(el) => {
              handRefs.current[i] = el;
            }}
          >
            <mesh material={spec.isArm ? materials.crimson : materials.crimson} castShadow>
              <boxGeometry
                args={
                  spec.isArm
                    ? [0.068, 0.082, 0.03]
                    : [0.082, 0.125, 0.04]
                }
              />
            </mesh>
            {spec.isArm && (
              <>
                <mesh
                  material={materials.obsidian}
                  position={[-0.022, 0.055, -0.008]}
                  rotation={[0, 0, 0.28]}
                >
                  <boxGeometry args={[0.014, 0.052, 0.016]} />
                </mesh>
                <mesh
                  material={materials.obsidian}
                  position={[0, 0.062, -0.008]}
                >
                  <boxGeometry args={[0.014, 0.058, 0.016]} />
                </mesh>
                <mesh
                  material={materials.obsidian}
                  position={[0.022, 0.055, -0.008]}
                  rotation={[0, 0, -0.28]}
                >
                  <boxGeometry args={[0.014, 0.052, 0.016]} />
                </mesh>
              </>
            )}
          </group>
        </group>
      ))}
    </group>
  );
}

export default Character;
