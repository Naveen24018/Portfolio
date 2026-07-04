"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./CinematicLayer.module.css";

/**
 * CinematicLayer
 * A transparent, fullscreen Three.js canvas that renders soft, glowing
 * orange + white bokeh particles drifting slowly with sine-wave motion.
 * Includes subtle mouse-parallax camera movement for depth.
 *
 * Designed to sit absolutely positioned above the video background
 * and below the text content layer.
 */
export default function CinematicLayer({ particleCount = 140 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // ---- Renderer ----
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ---- Scene & Camera ----
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 12;

    // ---- Soft circular glow texture (generated on a canvas, no asset needed) ----
    const makeGlowTexture = () => {
      const size = 128;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const gradient = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.25, "rgba(255,210,170,0.8)");
      gradient.addColorStop(0.6, "rgba(255,150,80,0.25)");
      gradient.addColorStop(1, "rgba(255,150,80,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

    const glowTexture = makeGlowTexture();

    // ---- Particle geometry ----
    const count = particleCount;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count); // for sine-wave phase offsets
    const colorMix = new Float32Array(count); // 0 = orange, 1 = white

    const spreadX = 16;
    const spreadY = 9;
    const spreadZ = 10;

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * spreadX;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
      sizes[i] = Math.random() * 1.6 + 0.4;
      seeds[i] = Math.random() * Math.PI * 2;
      colorMix[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    // Custom shader material for additive, size-varied, soft glowing particles
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: glowTexture },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: `
        attribute float size;
        uniform float uPixelRatio;
        varying float vSize;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uPixelRatio * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          vSize = size;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying float vSize;
        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          // warm orange-white glow tint
          vec3 warm = mix(vec3(1.0, 0.55, 0.25), vec3(1.0, 0.95, 0.85), 0.4);
          gl_FragColor = vec4(warm, 1.0) * tex;
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // store base positions for sine-wave float animation
    const basePositions = positions.slice();

    // ---- Mouse parallax ----
    const mouse = { x: 0, y: 0 };
    const targetCamPos = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouse.x = nx;
      mouse.y = ny;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // ---- Resize handling ----
    const handleResize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", handleResize);

    // ---- Animation loop ----
    let rafId;
    const clock = new THREE.Clock();

    // visibility pause: avoid wasting GPU when tab is hidden
    let isVisible = true;
    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      const posAttr = geometry.attributes.position;

      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const phase = seeds[i];
        // slow, gentle drifting motion via layered sine waves
        posAttr.array[ix + 0] =
          basePositions[ix + 0] + Math.sin(elapsed * 0.15 + phase) * 0.4;
        posAttr.array[ix + 1] =
          basePositions[ix + 1] +
          Math.cos(elapsed * 0.12 + phase * 1.3) * 0.3 +
          elapsed * 0.01 * 0; // reserved for potential upward drift
        posAttr.array[ix + 2] =
          basePositions[ix + 2] + Math.sin(elapsed * 0.1 + phase * 0.7) * 0.5;
      }
      posAttr.needsUpdate = true;

      // smooth camera parallax toward mouse target
      targetCamPos.x += (mouse.x * 0.6 - targetCamPos.x) * 0.03;
      targetCamPos.y += (-mouse.y * 0.4 - targetCamPos.y) * 0.03;
      camera.position.x = targetCamPos.x;
      camera.position.y = targetCamPos.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    // ---- Cleanup: dispose all GPU resources ----
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);

      geometry.dispose();
      material.dispose();
      glowTexture.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [particleCount]);

  return <div ref={containerRef} className={styles.canvasContainer} aria-hidden="true" />;
}
