import { useEffect, useRef } from 'react';

/**
 * Minimal, fluid 60fps HTML5 Canvas ambient background.
 * Renders a gently rotating 3D double-helix dot lattice + subtle orbital geometry
 * inspired by Nothing OS dot-matrix minimalism and Apple precision motion.
 * Automatically adapts to dark / light mode and respects prefers-reduced-motion.
 */
export function AmbientHelixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (width === 0 || height === 0) return;
      pointerX = (e.clientX / width - 0.5) * 2;
      pointerY = (e.clientY / height - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const NODE_COUNT = 44;

    // Floating minimal geometric shapes (rings & nodes)
    const ORBITS = [
      { cx: 0.16, cy: 0.34, rx: 120, ry: 52, rot: -0.35, speed: 0.18, phase: 0.2 },
      { cx: 0.84, cy: 0.62, rx: 150, ry: 64, rot: 0.42, speed: -0.14, phase: 1.9 },
      { cx: 0.78, cy: 0.22, rx: 68, ry: 68, rot: 0, speed: 0.24, phase: 3.1 },
    ];

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.00055;
      const isLight = document.documentElement.classList.contains('light');

      smoothPointerX += (pointerX - smoothPointerX) * 0.04;
      smoothPointerY += (pointerY - smoothPointerY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Theme-aware palette tokens
      const baseRgb = isLight ? '15, 15, 18' : '245, 245, 240';
      const limeRgb = isLight ? '101, 163, 13' : '198, 255, 53';
      const lineAlphaScale = isLight ? 0.11 : 0.13;
      const dotAlphaScale = isLight ? 0.34 : 0.52;

      // 1. Draw subtle drifting orbital ellipses
      ORBITS.forEach((orb, idx) => {
        const cx = orb.cx * width + smoothPointerX * (idx % 2 === 0 ? 18 : -14);
        const cy = orb.cy * height + smoothPointerY * 10 + Math.sin(t * 0.9 + orb.phase) * 8;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(orb.rot + t * orb.speed * 0.25);

        ctx.beginPath();
        ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${baseRgb}, ${isLight ? 0.07 : 0.08})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Orbiting minimal dot along the ellipse
        const a = t * (0.9 + idx * 0.2) + orb.phase;
        const ox = Math.cos(a) * orb.rx;
        const oy = Math.sin(a) * orb.ry;
        ctx.beginPath();
        ctx.arc(ox, oy, idx === 0 ? 2.6 : 2, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? `rgba(${limeRgb}, ${isLight ? 0.75 : 0.85})` : `rgba(${baseRgb}, ${isLight ? 0.3 : 0.4})`;
        ctx.fill();

        ctx.restore();
      });

      // 2. Draw diagonal sweeping 3D double-helix dot lattice
      const centerX = width * 0.5 + smoothPointerX * 22;
      const centerY = height * 0.49 + smoothPointerY * 14;
      const span = Math.max(width * 0.95, 760);
      const tiltAngle = -0.21; // subtle sleek diagonal sweep
      const radiusBase = Math.min(height * 0.16, 118);

      const strandA: { x: number; y: number; z: number; size: number; isAccent: boolean }[] = [];
      const strandB: { x: number; y: number; z: number; size: number; isAccent: boolean }[] = [];

      const cosTilt = Math.cos(tiltAngle);
      const sinTilt = Math.sin(tiltAngle);

      for (let i = 0; i < NODE_COUNT; i++) {
        const u = i / (NODE_COUNT - 1); // 0 -> 1
        const localX = (u - 0.5) * span;
        const wave = u * Math.PI * 3.4 + t * 1.45;
        const envelope = Math.sin(u * Math.PI); // fade cleanly near edges
        const r = radiusBase * (0.55 + 0.45 * envelope);

        // Strand A
        const yA = Math.sin(wave) * r;
        const zA = Math.cos(wave); // -1 to 1
        const pxA = centerX + localX * cosTilt - yA * sinTilt;
        const pyA = centerY + localX * sinTilt + yA * cosTilt;
        strandA.push({
          x: pxA,
          y: pyA,
          z: zA,
          size: (1.5 + (zA + 1) * 1.05) * (0.65 + 0.35 * envelope),
          isAccent: i % 9 === 0,
        });

        // Strand B (180deg opposite)
        const yB = Math.sin(wave + Math.PI) * r;
        const zB = Math.cos(wave + Math.PI);
        const pxB = centerX + localX * cosTilt - yB * sinTilt;
        const pyB = centerY + localX * sinTilt + yB * cosTilt;
        strandB.push({
          x: pxB,
          y: pyB,
          z: zB,
          size: (1.5 + (zB + 1) * 1.05) * (0.65 + 0.35 * envelope),
          isAccent: (i + 4) % 11 === 0,
        });
      }

      // Draw soft connecting rungs between opposite helix nodes
      for (let i = 0; i < NODE_COUNT; i++) {
        const u = i / (NODE_COUNT - 1);
        const envelope = Math.sin(u * Math.PI);
        const a = strandA[i];
        const b = strandB[i];
        const depthAvg = (a.z + b.z) * 0.5 + 1; // 0..2
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${baseRgb}, ${(lineAlphaScale * envelope * (0.4 + depthAvg * 0.3)).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Draw continuous hairline ribbon curves along each strand
      [strandA, strandB].forEach((strand) => {
        ctx.beginPath();
        strand.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = `rgba(${baseRgb}, ${(isLight ? 0.1 : 0.12).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw depth-sorted dots for crisp Nothing OS matrix look
      const allDots = [...strandA, ...strandB].sort((p, q) => p.z - q.z);
      allDots.forEach((pt) => {
        const depthNorm = (pt.z + 1) * 0.5; // 0 (back) -> 1 (front)
        const alpha = (0.14 + depthNorm * 0.86) * dotAlphaScale;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        if (pt.isAccent && depthNorm > 0.45) {
          ctx.fillStyle = `rgba(${limeRgb}, ${(0.4 + depthNorm * 0.55).toFixed(3)})`;
          ctx.shadowBlur = isLight ? 6 : 12;
          ctx.shadowColor = `rgba(${limeRgb}, 0.55)`;
        } else {
          ctx.fillStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
    />
  );
}
