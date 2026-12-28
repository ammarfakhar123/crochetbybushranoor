import { useEffect, useRef } from "react";

/**
 * Subtle silky dusty-rose yarn thread that trails the desktop cursor on a
 * pointer-events: none canvas, fading out smoothly with zero layout shift.
 */
export default function YarnCursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canUseMouse =
      window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canUseMouse) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points = [];
    const MAX_POINTS = 22;
    const LIFE_MS = 460;
    let pointerX = -999;
    let pointerY = -999;
    let smoothX = -999;
    let smoothY = -999;
    let rafId = null;

    const draw = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Gently spring-follow cursor
      if (pointerX > -500) {
        if (smoothX < -500) {
          smoothX = pointerX;
          smoothY = pointerY;
        } else {
          smoothX += (pointerX - smoothX) * 0.32;
          smoothY += (pointerY - smoothY) * 0.32;
        }
      }

      // Drop expired points
      while (points.length && now - points[0].t > LIFE_MS) {
        points.shift();
      }

      if (points.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const age = (now - curr.t) / LIFE_MS;
          const alpha = Math.max(0, (1 - age) * 0.42);
          if (alpha <= 0.01) continue;

          // Subtle organic yarn wave perpendicular to movement
          const wave = Math.sin(now * 0.012 + i * 0.65) * 1.4 * (1 - age);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y + wave * 0.5);
          ctx.lineTo(curr.x, curr.y + wave);
          ctx.strokeStyle = `rgba(184, 93, 108, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, 2.2 * (1 - age * 0.65));
          ctx.stroke();
        }
      }

      if (points.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (smoothX < -500) {
        smoothX = pointerX;
        smoothY = pointerY;
      }

      const now = performance.now();
      const last = points[points.length - 1];
      if (!last || Math.hypot(pointerX - last.x, pointerY - last.y) > 3.5) {
        points.push({
          x: smoothX + (pointerX - smoothX) * 0.45,
          y: smoothY + (pointerY - smoothY) * 0.45,
          t: now,
        });
        if (points.length > MAX_POINTS) points.shift();
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
