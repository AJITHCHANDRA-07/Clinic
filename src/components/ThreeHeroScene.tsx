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

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.4, 0.85, 6.2);
    camera.lookAt(0, 0.15, 0);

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.touchAction = "pan-y";
    container.appendChild(renderer.domElement);

    // 3-Point Studio Lighting for 4K-crisp metallic & glass reflections
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x0f172a, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.8);
    keyLight.position.set(4.5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 2.4);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0xe2a890, 2.2, 14);
    accentLight.position.set(2.5, -1, 3.5);
    scene.add(accentLight);

    // Shared High-Precision Materials
    const obsidianBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x161f33,
      metalness: 0.45,
      roughness: 0.28,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });

    const brushedTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0xdbe4ee,
      metalness: 0.88,
      roughness: 0.18,
    });

    const champagneGoldMat = new THREE.MeshStandardMaterial({
      color: 0xe2a890,
      metalness: 0.82,
      roughness: 0.2,
    });

    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x99f6e4,
      metalness: 0.05,
      roughness: 0.04,
      transmission: 0.78,
      ior: 1.52,
      thickness: 0.4,
      clearcoat: 1.0,
    });

    const stageGlowMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.85,
    });

    // Microscope Assembly
    const microscope = new THREE.Group();
    microscope.position.y = -0.15;
    scene.add(microscope);

    // 1. Weighted Base + Illuminated Ring
    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.32, 0.22, 64),
      obsidianBodyMat
    );
    basePlate.position.y = -1.55;
    microscope.add(basePlate);

    const baseTrim = new THREE.Mesh(
      new THREE.TorusGeometry(1.24, 0.025, 24, 96),
      champagneGoldMat
    );
    baseTrim.rotation.x = Math.PI / 2;
    baseTrim.position.y = -1.45;
    microscope.add(baseTrim);

    // Sub-stage LED Illuminator
    const illuminatorHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 0.16, 48),
      brushedTitaniumMat
    );
    illuminatorHousing.position.set(0.18, -1.38, 0);
    microscope.add(illuminatorHousing);

    const illuminatorLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.04, 48),
      stageGlowMat
    );
    illuminatorLens.position.set(0.18, -1.29, 0);
    microscope.add(illuminatorLens);

    // Soft light cone from condenser up to specimen stage
    const lightBeam = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.82, 48, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    lightBeam.position.set(0.18, -0.88, 0);
    lightBeam.rotation.z = Math.PI;
    microscope.add(lightBeam);

    // 2. Curved C-Arm Stand
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, -1.42, 0),
      new THREE.Vector3(-0.92, -0.65, 0),
      new THREE.Vector3(-0.96, 0.25, 0),
      new THREE.Vector3(-0.52, 0.96, 0),
      new THREE.Vector3(0.12, 1.08, 0),
    ]);
    const armMesh = new THREE.Mesh(
      new THREE.TubeGeometry(armCurve, 64, 0.16, 32, false),
      obsidianBodyMat
    );
    microscope.add(armMesh);

    // Coaxial Focus Knobs (Left & Right)
    [-0.24, 0.24].forEach((zOffset) => {
      const outerKnob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.08, 48),
        brushedTitaniumMat
      );
      outerKnob.rotation.x = Math.PI / 2;
      outerKnob.position.set(-0.88, -0.72, zOffset);
      microscope.add(outerKnob);

      const fineKnob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.12, 48),
        champagneGoldMat
      );
      fineKnob.rotation.x = Math.PI / 2;
      fineKnob.position.set(-0.88, -0.72, zOffset + (zOffset > 0 ? 0.05 : -0.05));
      microscope.add(fineKnob);
    });

    // 3. Mechanical Specimen Stage + Glass Slide
    const stageArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.09, 0.36),
      obsidianBodyMat
    );
    stageArm.position.set(-0.48, -0.48, 0);
    microscope.add(stageArm);

    const stageDeck = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.07, 1.05),
      obsidianBodyMat
    );
    stageDeck.position.set(0.18, -0.45, 0);
    microscope.add(stageDeck);

    const stageRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.015, 16, 64),
      brushedTitaniumMat
    );
    stageRing.rotation.x = Math.PI / 2;
    stageRing.position.set(0.18, -0.41, 0);
    microscope.add(stageRing);

    const glassSlide = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.025, 0.28),
      opticalGlassMat
    );
    glassSlide.position.set(0.18, -0.39, 0);
    microscope.add(glassSlide);

    // 4. Optical Head, Revolving Turret & 3 Objective Lenses
    const headBlock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.56, 48),
      obsidianBodyMat
    );
    headBlock.position.set(0.18, 0.96, 0);
    microscope.add(headBlock);

    const turret = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.24, 0.14, 48),
      brushedTitaniumMat
    );
    turret.position.set(0.18, 0.62, 0);
    microscope.add(turret);

    // Active Objective (pointing straight down)
    const objConfigs = [
      { x: 0.18, z: 0, rx: 0, rz: 0, len: 0.52, ringColor: 0x2dd4bf },
      { x: 0.38, z: 0.14, rx: 0.32, rz: -0.38, len: 0.44, ringColor: 0xe2a890 },
      { x: 0.02, z: -0.16, rx: -0.34, rz: 0.32, len: 0.4, ringColor: 0x38bdf8 },
    ];

    objConfigs.forEach((cfg) => {
      const objGroup = new THREE.Group();
      objGroup.position.set(cfg.x, 0.55, cfg.z);
      objGroup.rotation.set(cfg.rx, 0, cfg.rz);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.065, cfg.len, 36),
        brushedTitaniumMat
      );
      barrel.position.y = -cfg.len / 2;
      objGroup.add(barrel);

      const colorBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.088, 0.045, 36),
        new THREE.MeshStandardMaterial({
          color: cfg.ringColor,
          metalness: 0.4,
          roughness: 0.25,
          emissive: cfg.ringColor,
          emissiveIntensity: 0.25,
        })
      );
      colorBand.position.y = -cfg.len * 0.35;
      objGroup.add(colorBand);

      const tipLens = new THREE.Mesh(
        new THREE.SphereGeometry(0.052, 24, 24),
        opticalGlassMat
      );
      tipLens.position.y = -cfg.len;
      objGroup.add(tipLens);

      microscope.add(objGroup);
    });

    // 5. Angled Binocular Eyepiece Tubes
    [-0.14, 0.14].forEach((zEye) => {
      const tubeGroup = new THREE.Group();
      tubeGroup.position.set(0.24, 1.18, zEye);
      tubeGroup.rotation.z = -Math.PI / 4.2;

      const eyeTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.11, 0.72, 40),
        obsidianBodyMat
      );
      eyeTube.position.y = 0.36;
      tubeGroup.add(eyeTube);

      const eyeCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.115, 0.115, 0.09, 40),
        champagneGoldMat
      );
      eyeCollar.position.y = 0.68;
      tubeGroup.add(eyeCollar);

      const eyeCup = new THREE.Mesh(
        new THREE.TorusGeometry(0.095, 0.022, 16, 40),
        obsidianBodyMat
      );
      eyeCup.rotation.x = Math.PI / 2;
      eyeCup.position.y = 0.74;
      tubeGroup.add(eyeCup);

      const eyeGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.02, 32),
        opticalGlassMat
      );
      eyeGlass.position.y = 0.72;
      tubeGroup.add(eyeGlass);

      microscope.add(tubeGroup);
    });

    // Subtle floating dermal/cellular dust motes around the microscope
    const particleCount = 70;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 1.6;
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
      size: 0.028,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Initial hero angle
    microscope.rotation.y = -0.55;

    let targetRotX = 0;
    let targetRotY = -0.55;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = -0.55 + nx * 0.45;
      targetRotX = ny * 0.16;
    };

    if (!prefersReducedMotion) {
      container.addEventListener("pointermove", onPointerMove);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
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
        microscope.position.y = -0.15 + Math.sin(t * 1.1) * 0.05;
        microscope.rotation.y +=
          (targetRotY + Math.sin(t * 0.35) * 0.18 - microscope.rotation.y) * 0.04;
        microscope.rotation.x += (targetRotX - microscope.rotation.x) * 0.04;
        particles.rotation.y = t * 0.05;
      }
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (isPaused || prefersReducedMotion) return;
      renderFrame();
      rafId = requestAnimationFrame(animate);
    };

    renderFrame();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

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
      aria-label="Interactive 3D clinical dermatology microscope visualization"
      className="relative h-[300px] w-full touch-pan-y sm:h-[400px] lg:h-[470px]"
    />
  );
}
