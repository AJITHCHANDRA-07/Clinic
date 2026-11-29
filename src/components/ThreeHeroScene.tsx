"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeHeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.touchAction = "pan-y";
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf6d5c7, 2.4);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 2.0);
    rimLight.position.set(-5, -3, 2);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xe2a890, 2.5, 12);
    fillLight.position.set(0, 2, 3);
    scene.add(fillLight);

    // Main group
    const group = new THREE.Group();
    scene.add(group);

    // Central iridescent bio-dermal crystal core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 4);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6d5c7,
      emissive: 0x16243b,
      emissiveIntensity: 0.35,
      metalness: 0.15,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Inner wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.36, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Three orbital laser rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.016, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.7 })
    );
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.014, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe2a890, transparent: true, opacity: 0.65 })
    );
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.z = Math.PI / 5;
    group.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.01, 12, 100),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
    );
    ring3.rotation.y = Math.PI / 2.5;
    group.add(ring3);

    // Ambient micro-particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.0 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf6d5c7,
      size: 0.032,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = nx * 0.35;
      targetY = ny * 0.35;
    };

    if (!prefersReducedMotion) {
      container.addEventListener("pointermove", onPointerMove);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let isPaused = false;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        coreMesh.rotation.y = t * 0.22;
        coreMesh.rotation.x = Math.sin(t * 0.4) * 0.12;
        wireMesh.rotation.y = -t * 0.14;
        ring1.rotation.z = t * 0.3;
        ring2.rotation.z = -t * 0.22;
        ring3.rotation.x = t * 0.16;
        particles.rotation.y = t * 0.06;

        group.rotation.y += (targetX - group.rotation.y) * 0.05;
        group.rotation.x += (targetY - group.rotation.x) * 0.05;
      }
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (isPaused || prefersReducedMotion) return;
      renderFrame();
      rafId = requestAnimationFrame(animate);
    };

    // Render initial frame immediately
    renderFrame();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    // Pause WebGL rendering when off-screen (contentvisibilityautostatechange + IntersectionObserver fallback)
    const onAutoStateChange = (e: Event) => {
      const skipped = (e as unknown as { skipped?: boolean }).skipped;
      if (skipped) {
        isPaused = true;
        cancelAnimationFrame(rafId);
      } else if (!prefersReducedMotion) {
        isPaused = false;
        rafId = requestAnimationFrame(animate);
      }
    };
    container.addEventListener("contentvisibilityautostatechange", onAutoStateChange);

    let observer: IntersectionObserver | null = null;
    if (!("contentVisibility" in document.documentElement.style)) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          if (!visible) {
            isPaused = true;
            cancelAnimationFrame(rafId);
          } else if (!prefersReducedMotion && isPaused) {
            isPaused = false;
            rafId = requestAnimationFrame(animate);
          }
        },
        { rootMargin: "150px" }
      );
      observer.observe(container);
    }

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("contentvisibilityautostatechange", onAutoStateChange);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D dermal crystal and orbital laser visualization"
      className="relative h-[280px] w-full touch-pan-y sm:h-[380px] lg:h-[470px]"
    />
  );
}
