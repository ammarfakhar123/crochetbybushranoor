import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const PRELOADER_LOGO_PATH = "/logo.png";

/**
 * Minimal, luxury yarn-thread preloader.
 * Runs only on initial page load / full reload; never blocks internal routing.
 */
export default function Preloader() {
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef(null);
  const logoRef = useRef(null);
  const threadRef = useRef(null);
  const ballRef = useRef(null);

  useEffect(() => {
    const failsafeTimer = window.setTimeout(() => {
      setMounted(false);
    }, 3000);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          logoRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "power1.out" }
        );
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.3,
          delay: 0.45,
          ease: "power2.inOut",
          onComplete: () => {
            window.clearTimeout(failsafeTimer);
            setMounted(false);
          },
        });
      }, rootRef);

      return () => {
        window.clearTimeout(failsafeTimer);
        ctx.revert();
      };
    }

    const thread = threadRef.current;
    const len = thread ? thread.getTotalLength() : 260;

    const ctx = gsap.context(() => {
      if (thread) {
        gsap.set(thread, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }
      gsap.set(logoRef.current, { opacity: 0, y: 10 });
      gsap.set(ballRef.current, { x: -110, rotation: -240, opacity: 0.95 });

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failsafeTimer);
          setMounted(false);
        },
      });

      // Soft logo entrance
      tl.to(
        logoRef.current,
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
        0.05
      );

      // Single sleek dusty-rose yarn ball glides across leaving a fine thread
      tl.to(
        ballRef.current,
        { x: 110, rotation: 300, duration: 0.95, ease: "power2.inOut" },
        0.15
      );

      if (thread) {
        tl.to(
          thread,
          { strokeDashoffset: 0, duration: 0.92, ease: "power2.inOut" },
          0.17
        );
      }

      // Gentle fade out of the ivory veil
      tl.to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.48,
          ease: "power2.inOut",
        },
        1.25
      );
    }, rootRef);

    return () => {
      window.clearTimeout(failsafeTimer);
      ctx.revert();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Crochet By Bushra Noor"
      className="fixed inset-0 z-[100] bg-[#FEFCF0] flex flex-col items-center justify-center px-6 pointer-events-none select-none"
    >
      <img
        ref={logoRef}
        src={PRELOADER_LOGO_PATH}
        alt="Crochet By Bushra Noor"
        className="h-24 sm:h-28 w-auto object-contain mb-5 will-change-transform"
      />

      {/* Minimal single yarn ball + fine thread */}
      <svg
        viewBox="0 0 260 32"
        className="w-56 sm:w-64 h-8 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="minYarnGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#DC8594" />
            <stop offset="60%" stopColor="#B85D6C" />
            <stop offset="100%" stopColor="#823745" />
          </radialGradient>
        </defs>

        <path
          ref={threadRef}
          d="M 20 16 Q 75 8, 130 16 T 240 16"
          fill="none"
          stroke="#B85D6C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        <g
          ref={ballRef}
          transform="translate(130, 16)"
          className="will-change-transform"
        >
          <circle r="9.5" fill="url(#minYarnGrad)" />
          <path
            d="M -6 -2 C -1 -7, 4 -6, 7 -1 M -7 3 C -2 -1, 4 1, 6 4"
            fill="none"
            stroke="#FEFCF0"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
