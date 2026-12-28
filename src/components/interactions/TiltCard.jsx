import { useEffect, useRef } from "react";

/**
 * Gentle 3D tilt (max 6 deg) with a soft moving warm highlight for product cards.
 * Desktop mouse only; disabled on touch devices and prefers-reduced-motion.
 */
export default function TiltCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);

  useEffect(() => {
    const canUseMouse =
      window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canUseMouse) return;

    const el = cardRef.current;
    const sheen = sheenRef.current;
    if (!el || !sheen) return;

    const MAX_TILT = 6;
    let targetRx = 0;
    let targetRy = 0;
    let currRx = 0;
    let currRy = 0;
    let sheenX = 50;
    let sheenY = 50;
    let hovering = false;
    let rafId = null;

    const tick = () => {
      currRx += (targetRx - currRx) * 0.16;
      currRy += (targetRy - currRy) * 0.16;

      el.style.transform = `perspective(900px) rotateX(${currRx.toFixed(
        2
      )}deg) rotateY(${currRy.toFixed(2)}deg)`;

      sheen.style.background = `radial-gradient(circle 220px at ${sheenX}% ${sheenY}%, rgba(254, 252, 240, 0.36), rgba(184, 93, 108, 0.06) 45%, transparent 72%)`;
      sheen.style.opacity = hovering ? "1" : "0";

      const settled =
        !hovering && Math.abs(currRx) < 0.04 && Math.abs(currRy) < 0.04;

      if (settled) {
        el.style.transform = "";
        sheen.style.opacity = "0";
        rafId = null;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      hovering = true;
      targetRy = (px - 0.5) * 2 * MAX_TILT;
      targetRx = -(py - 0.5) * 2 * MAX_TILT;
      sheenX = Math.round(px * 100);
      sheenY = Math.round(py * 100);
      startLoop();
    };

    const onPointerLeave = () => {
      hovering = false;
      targetRx = 0;
      targetRy = 0;
      startLoop();
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative h-full will-change-transform ${className}`}
    >
      {children}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
