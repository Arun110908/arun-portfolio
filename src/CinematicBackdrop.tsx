import { useEffect, useRef } from 'react';
import type * as THREE_TYPES from 'three';

export default function CinematicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let cleanupScene: (() => void) | undefined;

    import('three').then((THREE) => {
      if (disposed) return;

      let renderer: THREE_TYPES.WebGLRenderer;

      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: window.innerWidth > 700,
          powerPreference: 'low-power',
        });
      } catch {
        canvas.style.display = 'none';
        return;
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const smallScreen = window.matchMedia('(max-width: 700px)').matches;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, smallScreen ? 1 : 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 15;

      const count = smallScreen ? 350 : 850;
      const positions = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 34;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0x7debd0,
        size: smallScreen ? 0.035 : 0.045,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      });

      const stars = new THREE.Points(geometry, material);
      scene.add(stars);

      const orbGeometry = new THREE.IcosahedronGeometry(3.2, 2);
      const orbMaterial = new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      const orb = new THREE.Mesh(orbGeometry, orbMaterial);
      orb.position.set(5, 0, -4);
      scene.add(orb);

      const ringGeometry = new THREE.TorusGeometry(4.1, 0.008, 8, 180);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.2,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.copy(orb.position);
      ring.rotation.x = 1.1;
      ring.rotation.y = 0.4;
      scene.add(ring);

      let animationId = 0;
      let visible = !document.hidden;

      const render = () => {
        if (disposed || !visible) return;
        animationId = requestAnimationFrame(render);

        if (!reducedMotion) {
          stars.rotation.y += 0.00022;
          stars.rotation.x += 0.00006;
          orb.rotation.y += 0.0018;
          orb.rotation.x += 0.0008;
          ring.rotation.z += 0.0007;
        }

        renderer.render(scene, camera);
      };

      const resize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      const onVisibility = () => {
        visible = !document.hidden;
        cancelAnimationFrame(animationId);
        if (visible && !reducedMotion) render();
      };

      window.addEventListener('resize', resize);
      document.addEventListener('visibilitychange', onVisibility);

      if (visible) {
        if (reducedMotion) renderer.render(scene, camera);
        else render();
      }

      cleanupScene = () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisibility);
        geometry.dispose();
        material.dispose();
        orbGeometry.dispose();
        orbMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        renderer.dispose();
      };
    }).catch((error: unknown) => {
      console.error('3D background could not initialize:', error);
    });

    return () => {
      disposed = true;
      cleanupScene?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="cinematic-backdrop" aria-hidden="true" />;
}
