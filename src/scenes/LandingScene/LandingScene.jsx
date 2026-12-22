import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { buildZigzagPath } from '../../animations/crawlPath';
import {
  buildOpeningTimeline,
  buildWebShotTimeline,
  createLandingRigState,
} from '../../animations/landingTimeline';
import Environment from './Environment';
import Character from './Character';
import WebShot from './WebShot';

/**
 * LandingScene
 * Orchestrates the opening cinematic movie sequence:
 * dark rock wall -> single warm central lamp -> zigzag wall crawl ->
 * head turn -> mask retract / face reveal -> interactive WEB SHOT trigger.
 */
function LandingScene({
  phase,
  webShotTrigger,
  onPhaseChange,
  onWebOverlayStart,
  onWebTransitionComplete,
}) {
  const { viewport, camera } = useThree();

  const rigStateRef = useRef(createLandingRigState());
  const handWorldPosRef = useRef(new THREE.Vector3(0.35, -0.5, 0.35));
  const timelineRef = useRef(null);
  const webTimelineRef = useRef(null);

  // Build responsive zigzag path matching the current viewport aspect ratio
  const pathData = useMemo(
    () => buildZigzagPath(viewport.width, viewport.height),
    [viewport.width, viewport.height]
  );

  // Start opening cinematic GSAP timeline once on mount
  useEffect(() => {
    const tl = buildOpeningTimeline(rigStateRef.current, onPhaseChange);
    timelineRef.current = tl;

    return () => {
      tl.kill();
      if (webTimelineRef.current) {
        webTimelineRef.current.kill();
      }
    };
  }, [onPhaseChange]);

  // Play WEB SHOT sequence when user clicks the button
  useEffect(() => {
    if (!webShotTrigger) return;
    if (webTimelineRef.current) {
      webTimelineRef.current.kill();
    }
    webTimelineRef.current = buildWebShotTimeline(rigStateRef.current, {
      onShootStart: () => {
        onWebOverlayStart?.();
      },
      onComplete: () => {
        onWebTransitionComplete?.();
      },
    });
  }, [webShotTrigger, onWebOverlayStart, onWebTransitionComplete]);

  // Smooth cinematic camera drift, push-in toward hero under lamp, and subtle shot recoil
  useFrame((state) => {
    const rig = rigStateRef.current;
    const t = state.clock.elapsedTime;
    const isNarrow = viewport.width < 5.2;

    const baseZ = isNarrow ? 7.6 : 6.2;
    const targetZ = isNarrow ? 5.2 : 4.15;
    const pushZ = THREE.MathUtils.lerp(baseZ, targetZ, rig.cameraPush);

    const targetY = THREE.MathUtils.lerp(0, pathData.finalPosition.y + 0.24, rig.cameraPush);
    const driftX = Math.sin(t * 0.32) * 0.06 * (1 - rig.cameraPush * 0.5);
    const driftY = Math.cos(t * 0.26) * 0.04 * (1 - rig.cameraPush * 0.5);

    const shakeAmp = rig.webShake * 0.14;
    const shakeX = shakeAmp * Math.sin(t * 68);
    const shakeY = shakeAmp * Math.cos(t * 54);

    camera.position.set(driftX + shakeX, targetY + driftY + shakeY, pushZ);
    camera.lookAt(
      0,
      THREE.MathUtils.lerp(0, pathData.finalPosition.y + 0.12, rig.cameraPush),
      0
    );
  });

  // Reference avoids unused-prop warning if caller tracks phase
  void phase;

  return (
    <group name="landing-scene">
      <Environment lampPosition={pathData.lampPosition} rigStateRef={rigStateRef} />
      <Character
        pathData={pathData}
        rigStateRef={rigStateRef}
        handWorldPosRef={handWorldPosRef}
      />
      <WebShot rigStateRef={rigStateRef} handWorldPosRef={handWorldPosRef} />
    </group>
  );
}

export default LandingScene;
