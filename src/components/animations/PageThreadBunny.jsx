import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANIMATION_ASSETS } from "../../config/animationAssets";

gsap.registerPlugin(ScrollTrigger);

/**
 * Continuous yarn thread along the safe outer right edge of the page,
 * with a small desktop-only amigurumi bunny sliding with scroll whose
 * eyes gently follow the cursor, plus a finished yarn bow above the footer.
 */
export default function PageThreadBunny() {
  const threadPathRef = useRef(null);
  const bunnyRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1280px)").matches;
    if (prefersReduced || !isDesktop) return;

    const path = threadPathRef.current;
    const bunny = bunnyRef.current;
    if (!path || !bunny) return;

    const len = path.getTotalLength();

    const ctx = gsap.context(() => {
      gsap.set(path, {
        strokeDasharray: len,
        strokeDashoffset: len,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      gsap.fromTo(
        bunny,
        { y: 24 },
        {
          y: () => Math.max(window.innerHeight - 230, 320),
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        }
      );
    });

    const onMouseMove = (e) => {
      const rect = bunny.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));

      const px = dx * 2.2;
      const py = dy * 2.2;
      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-20 right-1.5 xl:right-3 bottom-6 w-12 z-30 hidden xl:block"
    >
      {/* Vertical Woven Yarn Thread */}
      <svg
        viewBox="0 0 48 800"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        <path
          ref={threadPathRef}
          d="M 24 0 C 34 110, 14 210, 24 320 C 34 430, 14 540, 24 650 C 30 715, 22 755, 24 785"
          fill="none"
          stroke="#B85D6C"
          strokeOpacity="0.45"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Small Yarn Bow at bottom of thread above footer */}
        <g transform="translate(24, 786)" opacity="0.65">
          <path
            d="M 0 0 C -11 -9, -14 4, 0 2 C 14 4, 11 -9, 0 0"
            fill="none"
            stroke="#B85D6C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle r="2.5" fill="#B85D6C" />
        </g>
      </svg>

      {/* Amigurumi Bunny sliding along the thread (desktop only, never covers content) */}
      <div
        ref={bunnyRef}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-12 will-change-transform"
      >
        {ANIMATION_ASSETS.pageThread.useCustomAsset ? (
          <img
            src={ANIMATION_ASSETS.pageThread.amigurumiBunny}
            alt=""
            className="w-full h-full object-contain"
          />
        ) : (
          <svg viewBox="0 0 48 56" className="w-full h-full drop-shadow-xs">
            {/* Bunny Ears */}
            <ellipse
              cx="18"
              cy="13"
              rx="4.5"
              ry="11"
              fill="#FFFDF8"
              stroke="#C99CA4"
              strokeWidth="1.6"
            />
            <ellipse cx="18" cy="14" rx="2" ry="6.5" fill="#F0B6C0" />
            <ellipse
              cx="30"
              cy="13"
              rx="4.5"
              ry="11"
              fill="#FFFDF8"
              stroke="#C99CA4"
              strokeWidth="1.6"
            />
            <ellipse cx="30" cy="14" rx="2" ry="6.5" fill="#F0B6C0" />

            {/* Bunny Head */}
            <circle
              cx="24"
              cy="31"
              r="14"
              fill="#FFFDF8"
              stroke="#C99CA4"
              strokeWidth="1.6"
            />
            {/* Cozy Dusty Rose Scarf */}
            <path
              d="M 13 41 C 18 46, 30 46, 35 41"
              fill="none"
              stroke="#B85D6C"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Soft Blush Cheeks */}
            <circle cx="15.5" cy="34" r="2.4" fill="#F0B6C0" opacity="0.6" />
            <circle cx="32.5" cy="34" r="2.4" fill="#F0B6C0" opacity="0.6" />

            {/* Cursor-tracking Eyes */}
            <circle cx="19" cy="29.5" r="2.8" fill="#F5E9EA" />
            <circle
              ref={leftPupilRef}
              cx="19"
              cy="29.5"
              r="1.5"
              fill="#2F1D21"
            />
            <circle cx="29" cy="29.5" r="2.8" fill="#F5E9EA" />
            <circle
              ref={rightPupilRef}
              cx="29"
              cy="29.5"
              r="1.5"
              fill="#2F1D21"
            />
            {/* Tiny Nose */}
            <path
              d="M 22.5 33.5 Q 24 35 25.5 33.5"
              fill="none"
              stroke="#8E3F4D"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
