"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  tone: string;
};

const tones = ["142, 154, 150", "176, 186, 182", "112, 124, 120"];

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const surface = canvas;
    const ctx = context;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      return;
    }

    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let allowPointer = pointer.matches;
    const mouse = { x: 0, y: 0, active: false };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let resizeTimer = 0;

    function spawn() {
      const count = Math.max(12, Math.min(36, Math.round((width * height) / 52000)));
      particles = Array.from({ length: count }, () => {
        const ox = Math.random() * width;
        const oy = Math.random() * height;
        return {
          x: ox,
          y: oy,
          ox,
          oy,
          vx: 0,
          vy: 0,
          radius: 0.7 + Math.random() * 1.1,
          alpha: 0.14 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.00035 + Math.random() * 0.00045,
          tone: tones[Math.floor(Math.random() * tones.length)] ?? tones[0],
        };
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      surface.width = Math.floor(width * dpr);
      surface.height = Math.floor(height * dpr);
      surface.style.width = `${width}px`;
      surface.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawn();
    }

    function onPointerMove(event: PointerEvent) {
      if (!allowPointer) {
        return;
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    }

    function onPointerIdle(event?: Event) {
      if (event instanceof PointerEvent && event.relatedTarget) {
        return;
      }
      mouse.active = false;
    }

    function onPointerChange() {
      allowPointer = pointer.matches;
      if (!allowPointer) {
        mouse.active = false;
      }
    }

    function tick(now: number) {
      ctx.clearRect(0, 0, width, height);

      for (const particle of particles) {
        const time = now * particle.speed + particle.phase;
        const homeX = particle.ox + Math.sin(time) * 22;
        const homeY = particle.oy + Math.cos(time * 0.85) * 16;

        if (allowPointer && mouse.active) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.hypot(dx, dy) || 1;
          const reach = 150;
          if (distance < reach) {
            const push = (1 - distance / reach) * 2.1;
            particle.vx += (dx / distance) * push;
            particle.vy += (dy / distance) * push;
          }
        }

        particle.vx *= 0.9;
        particle.vy *= 0.9;
        particle.x += particle.vx + (homeX - particle.x) * 0.02;
        particle.y += particle.vy + (homeY - particle.y) * 0.02;

        ctx.beginPath();
        ctx.fillStyle = `rgba(${particle.tone}, ${particle.alpha})`;
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = window.requestAnimationFrame(tick);
    }

    resize();
    frame = window.requestAnimationFrame(tick);

    function onResize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerIdle);
    document.addEventListener("pointerout", onPointerIdle);
    pointer.addEventListener("change", onPointerChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerIdle);
      document.removeEventListener("pointerout", onPointerIdle);
      pointer.removeEventListener("change", onPointerChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
