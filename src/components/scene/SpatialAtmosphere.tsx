import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useScroll } from 'framer-motion';

/**
 * Restrained Three.js background atmosphere synchronized to scroll progress.
 * Renders a subtle obsidian architectural terrain, horizon rings, and sparse depth motes
 * behind selectable HTML content. Falls back cleanly if WebGL is unavailable.
 */
export const SpatialAtmosphere: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050505, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.042);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 2.2, 8);

    // 1. Subtle Topographic Obsidian Field
    const planeGeo = new THREE.PlaneGeometry(54, 96, 48, 68);
    planeGeo.rotateX(-Math.PI / 2);
    const posAttr = planeGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const elevation =
        Math.sin(x * 0.22) * Math.cos(z * 0.16) * 0.75 +
        Math.sin((x + z) * 0.11) * 0.4;
      posAttr.setY(i, elevation - 2.4);
    }
    planeGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x1a1816,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const terrain = new THREE.Mesh(planeGeo, terrainMat);
    terrain.position.z = -24;
    scene.add(terrain);

    // 2. Architectural Horizon Rings spaced along the scroll corridor
    const ringConfigs = [
      { z: -8, radius: 7.5, color: 0x2c2623, opacity: 0.45 },
      { z: -22, radius: 9.2, color: 0xff4b25, opacity: 0.16 },
      { z: -38, radius: 11.0, color: 0x2c2623, opacity: 0.35 },
      { z: -54, radius: 8.5, color: 0xff4b25, opacity: 0.14 },
    ];

    const rings: THREE.LineLoop[] = [];
    const ringDisposables: Array<THREE.BufferGeometry | THREE.Material> = [];

    ringConfigs.forEach((cfg) => {
      const segments = 96;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * cfg.radius, Math.sin(theta) * cfg.radius * 0.52, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const loop = new THREE.LineLoop(geo, mat);
      loop.position.set(0, 0.4, cfg.z);
      scene.add(loop);
      rings.push(loop);
      ringDisposables.push(geo, mat);
    });

    // 3. Restrained Sparse Depth Motes (90 subtle points)
    const moteCount = 90;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 28;
      motePositions[i * 3 + 1] = Math.random() * 10 - 2;
      motePositions[i * 3 + 2] = 6 - Math.random() * 68;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xf4f0e9,
      size: 0.055,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let pointerX = 0;
    let pointerY = 0;
    let currentScroll = scrollProgressRef.current;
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

    const renderFrame = (time: number) => {
      const targetScroll = scrollProgressRef.current;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      // Smoothly travel along the spatial Z-corridor as the visitor scrolls
      const targetZ = 8 - currentScroll * 46;
      const targetY = 2.2 + Math.sin(currentScroll * Math.PI) * 0.9;
      const targetX = (isTouch || prefersReducedMotion ? 0 : pointerX * 0.55);

      camera.position.x += (targetX - camera.position.x) * 0.06;
      camera.position.y += (targetY - (isTouch || prefersReducedMotion ? 0 : pointerY * 0.3) - camera.position.y) * 0.06;
      camera.position.z = targetZ;

      camera.lookAt(0, 0.8, targetZ - 14);

      rings.forEach((ring, idx) => {
        ring.rotation.z = (currentScroll * 0.35 + time * 0.00003) * (idx % 2 === 0 ? 1 : -1);
      });

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (!isTouch && !prefersReducedMotion) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      planeGeo.dispose();
      terrainMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      ringDisposables.forEach((d) => d.dispose());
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
