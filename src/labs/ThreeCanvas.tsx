import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface ThreeSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  clock: THREE.Clock;
  setTarget: (x: number, y: number, z: number) => void;
}

interface ThreeCanvasProps {
  height?: number;
  initialRadius?: number;
  initialTheta?: number;
  initialPhi?: number;
  autoRotateSpeed?: number;
  onBuildScene: (ctx: ThreeSceneContext) => (elapsed: number, delta: number) => void;
  deps?: unknown[];
  className?: string;
}

/**
 * Reusable interactive WebGL Three.js stage with drag-to-orbit, wheel-to-zoom,
 * automatic DPR sizing, ResizeObserver, clean GPU disposal, and graceful fallback.
 */
export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  height = 360,
  initialRadius = 11,
  initialTheta = 0.65,
  initialPhi = 1.15,
  autoRotateSpeed = 0.12,
  onBuildScene,
  deps = [],
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  const orbitRef = useRef({
    radius: initialRadius,
    theta: initialTheta,
    phi: initialPhi,
    target: new THREE.Vector3(0, 0, 0),
    isDragging: false,
    lastX: 0,
    lastY: 0,
    userInteracted: false,
  });

  useEffect(() => {
    orbitRef.current.radius = initialRadius;
    orbitRef.current.theta = initialTheta;
    orbitRef.current.phi = initialPhi;
    orbitRef.current.target.set(0, 0, 0);
  }, [initialRadius, initialTheta, initialPhi]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const h = height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#08111F');

    const camera = new THREE.PerspectiveCamera(44, width / h, 0.1, 200);
    const clock = new THREE.Clock();

    // Base studio lighting
    const ambient = new THREE.AmbientLight('#B8D4FF', 0.65);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.25);
    keyLight.position.set(10, 14, 10);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#2DD4BF', 0.7);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    const setTarget = (x: number, y: number, z: number) => {
      orbitRef.current.target.set(x, y, z);
    };

    const updateFn = onBuildScene({ scene, camera, renderer, clock, setTarget });

    const updateCameraPos = () => {
      const o = orbitRef.current;
      const clampedPhi = Math.max(0.22, Math.min(Math.PI - 0.22, o.phi));
      o.phi = clampedPhi;
      camera.position.set(
        o.target.x + o.radius * Math.sin(clampedPhi) * Math.sin(o.theta),
        o.target.y + o.radius * Math.cos(clampedPhi),
        o.target.z + o.radius * Math.sin(clampedPhi) * Math.cos(o.theta)
      );
      camera.lookAt(o.target);
    };
    updateCameraPos();
    // Paint Frame 0 synchronously so tab switches never flash blank
    updateFn(0, 0);
    renderer.render(scene, camera);

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.display = 'block';
    dom.style.width = '100%';
    dom.style.height = `${h}px`;

    const onPointerDown = (e: PointerEvent) => {
      orbitRef.current.isDragging = true;
      orbitRef.current.userInteracted = true;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      dom.style.cursor = 'grabbing';
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!orbitRef.current.isDragging) return;
      const dx = e.clientX - orbitRef.current.lastX;
      const dy = e.clientY - orbitRef.current.lastY;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      orbitRef.current.theta -= dx * 0.008;
      orbitRef.current.phi -= dy * 0.008;
      updateCameraPos();
    };

    const onPointerUp = (e: PointerEvent) => {
      orbitRef.current.isDragging = false;
      dom.style.cursor = 'grab';
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbitRef.current.radius = Math.max(
        4.5,
        Math.min(28, orbitRef.current.radius + e.deltaY * 0.01)
      );
      updateCameraPos();
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    let lastWidth = width;
    let resizeRaf = 0;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(240, Math.floor(entry.contentRect.width));
      if (nextW === lastWidth) return;
      lastWidth = nextW;
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        camera.aspect = nextW / h;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, h, false);
      });
    });
    ro.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      if (!orbitRef.current.isDragging && autoRotateSpeed !== 0) {
        orbitRef.current.theta += delta * autoRotateSpeed;
      }
      updateCameraPos();
      updateFn(elapsed, delta);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [height, autoRotateSpeed, ...deps]);

  if (webglError) {
    return (
      <div
        style={{ height }}
        className="flex items-center justify-center rounded-lg bg-[#08111F] p-6 text-center text-sm text-slate-300"
      >
        Interactive 3D WebGL context unavailable in this browser. All diagrams, formulas, and notes remain fully accessible.
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-lg bg-[#08111F] ${className}`}>
      <div ref={mountRef} style={{ height }} className="w-full" />
      <div className="pointer-events-none absolute right-3 bottom-2.5 rounded bg-[#08111F]/80 px-2 py-0.5 font-mono-tech text-[11px] text-slate-400 backdrop-blur-xs">
        Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
};
