import { useEffect, useRef, useState } from "react";

/**
 * When a desktop mouse cursor rests ~1 second on empty space inside the hero,
 * blooms a delicate miniature crochet flower there and fades it away gently.
 * Shows at most 3 flowers at once; never covers text or buttons.
 */
export default function HeroFlowerBloom({ containerRef }) {
  const [blooms, setBlooms] = useState([]);
  const idCounter = useRef(0);

  useEffect(() => {
    const canUseMouse =
      window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canUseMouse) return;

    const container = containerRef?.current;
    if (!container) return;

    let restTimer = null;
    const fadeTimers = new Set();

    const isEmptyHeroSpace = (target) => {
      if (!target || !(target instanceof Element)) return false;
      // Never spawn over interactive controls or text elements
      if (
        target.closest(
          "a, button, input, textarea, select, h1, h2, h3, p, span, img"
        )
      ) {
        return false;
      }
      return true;
    };

    const spawnBloom = (x, y) => {
      const id = ++idCounter.current;
      const rotation = Math.round((Math.random() - 0.5) * 34);

      setBlooms((prev) => {
        const next = [...prev, { id, x, y, rotation, phase: "enter" }];
        return next.length > 3 ? next.slice(next.length - 3) : next;
      });

      // Trigger bloom-in on next frame
      const enterT = window.setTimeout(() => {
        setBlooms((prev) =>
          prev.map((b) => (b.id === id ? { ...b, phase: "visible" } : b))
        );
      }, 24);
      fadeTimers.add(enterT);

      // Begin gentle fade out
      const exitT = window.setTimeout(() => {
        setBlooms((prev) =>
          prev.map((b) => (b.id === id ? { ...b, phase: "exit" } : b))
        );
      }, 2100);
      fadeTimers.add(exitT);

      // Remove from DOM cleanly
      const removeT = window.setTimeout(() => {
        setBlooms((prev) => prev.filter((b) => b.id !== id));
      }, 2800);
      fadeTimers.add(removeT);
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (restTimer) {
        window.clearTimeout(restTimer);
        restTimer = null;
      }

      if (!isEmptyHeroSpace(e.target)) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      restTimer = window.setTimeout(() => {
        spawnBloom(x, y);
      }, 950);
    };

    const onPointerLeave = () => {
      if (restTimer) {
        window.clearTimeout(restTimer);
        restTimer = null;
      }
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      if (restTimer) window.clearTimeout(restTimer);
      fadeTimers.forEach((t) => window.clearTimeout(t));
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      {blooms.map((bloom) => {
        const isVisible = bloom.phase === "visible";
        const isExit = bloom.phase === "exit";
        return (
          <div
            key={bloom.id}
            style={{
              left: `${bloom.x}px`,
              top: `${bloom.y}px`,
              transform: `translate3d(-50%, -50%, 0) scale(${
                isVisible ? 1 : isExit ? 0.88 : 0.25
              }) rotate(${bloom.rotation}deg)`,
              opacity: isVisible ? 0.82 : 0,
              transition:
                "transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms ease",
            }}
            className="absolute w-11 h-11 will-change-transform"
          >
            <svg viewBox="0 0 60 60" className="w-full h-full">
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="30"
                  cy="16"
                  rx="7.5"
                  ry="10.5"
                  transform={`rotate(${deg} 30 30)`}
                  fill="#E8A9B6"
                  stroke="#B85D6C"
                  strokeWidth="1.2"
                />
              ))}
              <circle
                cx="30"
                cy="30"
                r="6.5"
                fill="#F3D69E"
                stroke="#B85D6C"
                strokeWidth="1.1"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
