import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createAIUniverse } from '../../scene/createAIUniverse';
import { clamp01, computeScrollTimeline, smoothstep } from '../../scene/scrollTimeline';

/**
 * Unified, single-source-of-truth 3D AI & Data Science Universe.
 * Driven by `computeScrollTimeline()` so camera, signature crossing,
 * chapter environments, and the finite closing signature never fight or duplicate.
 */
export const SpatialAtmosphere: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050505, 1);
    renderer.domElement.style.opacity = '0';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(0x050505, 0.022);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    camera.position.set(0, 14, 62);

    // 1. Opening 3D Signature Portal (z=38 & echo z=35.5) + Finite Closing Signature (z=-152)
    const sigGeo = new THREE.PlaneGeometry(11.5, 5.2);
    const sigMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const sigMesh = new THREE.Mesh(sigGeo, sigMat);
    sigMesh.position.set(0, 14, 38);
    scene.add(sigMesh);

    const echoMat = new THREE.MeshBasicMaterial({
      color: 0xff4b25,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const echoMesh = new THREE.Mesh(sigGeo, echoMat);
    echoMesh.position.set(0, 13.7, 35.5);
    scene.add(echoMesh);

    const returnSigMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const returnSigMesh = new THREE.Mesh(sigGeo, returnSigMat);
    returnSigMesh.position.set(0, 14, -152);
    returnSigMesh.visible = false;
    scene.add(returnSigMesh);

    const texLoader = new THREE.TextureLoader();
    const sigTexture = texLoader.load('/assets/deepak-mark.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const aspect = tex.image ? tex.image.width / Math.max(1, tex.image.height) : 2.22;
      const sx = aspect / 2.21;
      sigMesh.scale.set(sx, 1, 1);
      echoMesh.scale.set(sx * 1.06, 1.06, 1);
      returnSigMesh.scale.set(sx, 1, 1);
    });
    sigMat.map = sigTexture;
    echoMat.map = sigTexture;
    returnSigMat.map = sigTexture;

    // 2. AI & Data Science Universe
    const universe = createAIUniverse(scene, isMobile);

    let pointerX = 0;
    let pointerY = 0;
    let currentIntro = prefersReducedMotion ? 1 : 0;
    let currentCorridor = 0;
    let currentClosing = 0;
    let currentAbout = 0;
    let currentWork = 0;
    let currentCreds = 0;
    let rafId: number | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    if (!isTouch && !prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const renderFrame = () => {
      if (prefersReducedMotion) {
        renderer.domElement.style.opacity = '0';
        return;
      }

      const tl = computeScrollTimeline(false);

      // Smooth interpolation toward single-source-of-truth targets
      currentIntro += (tl.intro - currentIntro) * 0.14;
      currentCorridor += (tl.corridor - currentCorridor) * 0.14;
      currentClosing += (tl.closing - currentClosing) * 0.14;
      currentAbout += (tl.about - currentAbout) * 0.14;
      currentWork += (tl.work - currentWork) * 0.14;
      currentCreds += (tl.credentials - currentCreds) * 0.14;

      // Hero stays clean (0.00 -> 0.16), then WebGL fades in smoothly (0.16 -> 0.34)
      const canvasReveal = smoothstep(0.16, 0.34, currentIntro);
      renderer.domElement.style.opacity = String(canvasReveal);

      // Continuous 3-part camera Z/Y path (zero overlapping chapter sums!):
      //  1. Intro (0.34 -> 0.72): Signature approach & physical crossing (z: 62 -> 32)
      //     Intro (0.72 -> 1.00): Descent into AI Universe (z: 32 -> 6, y: 14 -> 2.4)
      //  2. Corridor (0 -> 1): Linear travel through About -> Work -> Credentials -> Contact (z: 6 -> -104)
      //  3. Closing (0 -> 0.85): Approaches closing signature and settles stably at z=-124, y=14
      const pCross = clamp01((currentIntro - 0.34) / 0.38);
      const pDescend = smoothstep(0.72, 1.0, currentIntro);
      const pSettle = smoothstep(0.0, 0.85, currentClosing);

      const baseZ = 62 - pCross * 30 - pDescend * 26 - currentCorridor * 110 - pSettle * 20;
      const baseY =
        14 -
        pDescend * 11.6 +
        Math.sin(currentCorridor * Math.PI * 2) * 0.6 +
        pSettle * 11.6;

      const bankX =
        Math.sin(currentAbout * Math.PI) * -1.4 +
        Math.sin(currentWork * Math.PI * 2) * 0.8;

      const targetFov = 44 + pCross * 6 - pDescend * 4 + pSettle * -2;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * 0.12;
        camera.updateProjectionMatrix();
      }

      const offsetX = isTouch ? 0 : pointerX * 0.55;
      const offsetY = isTouch ? 0 : pointerY * 0.3;

      camera.position.x += (bankX + offsetX - camera.position.x) * 0.08;
      camera.position.y += (baseY - offsetY - camera.position.y) * 0.08;
      camera.position.z = baseZ;

      const lookY = 14 * (1 - pDescend) + 2.0 * pDescend + pSettle * 12.0;
      camera.lookAt(bankX * 0.35, lookY, baseZ - 20);

      // Opening Signature (visible only before crossing behind camera; hidden during closing)
      const sigVisibleFade = smoothstep(36.6, 38.4, baseZ);
      sigMat.opacity = 0.96 * sigVisibleFade;
      sigMesh.visible = baseZ > 36.4 && currentClosing < 0.05;
      sigMesh.rotation.y = isTouch ? 0 : pointerX * 0.06;
      sigMesh.rotation.x = isTouch ? 0 : -pointerY * 0.04;

      const echoFade = smoothstep(34.2, 35.9, baseZ);
      echoMat.opacity = 0.24 * echoFade;
      echoMesh.visible = baseZ > 34.0 && currentClosing < 0.05;
      echoMesh.rotation.copy(sigMesh.rotation);

      // Finite Closing Signature at z=-152 (only visible during closing; never overlaps opening)
      const retFade = smoothstep(0.08, 0.45, currentClosing);
      returnSigMat.opacity = 0.96 * retFade;
      returnSigMesh.visible = currentClosing > 0.04 && baseZ < -95;
      returnSigMesh.rotation.copy(sigMesh.rotation);

      // AI Universe local chapter rotations
      universe.neuralGroup.rotation.y = currentAbout * 0.35;
      universe.manifoldGroup.rotation.z = currentWork * 0.18;
      universe.modelLayersGroup.children.forEach((layer, idx) => {
        layer.rotation.z = currentCreds * 0.24 * (idx % 2 === 0 ? 1 : -1);
      });

      fog.density = 0.02 + currentWork * 0.004 - pSettle * 0.002;
      universe.stars.rotation.y = (currentIntro + currentCorridor + currentClosing) * 0.05;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (!isTouch && !prefersReducedMotion) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      sigGeo.dispose();
      sigMat.dispose();
      echoMat.dispose();
      returnSigMat.dispose();
      sigTexture.dispose();
      universe.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
