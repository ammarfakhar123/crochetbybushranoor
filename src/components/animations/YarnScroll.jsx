import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import HeroFlowerBloom from "../interactions/HeroFlowerBloom";

gsap.registerPlugin(ScrollTrigger);

const OUTER_PETALS = [0, 60, 120, 180, 240, 300];
const INNER_PETALS = [30, 102, 174, 246, 318];

export default function YarnScroll() {
  const sectionRef = useRef(null);
  const yarnBallRef = useRef(null);
  const needleRef = useRef(null);
  const looseThreadRef = useRef(null);
  const unwindPathRef = useRef(null);
  const stemRef = useRef(null);
  const leavesRef = useRef([]);
  const outerPetalsRef = useRef([]);
  const innerPetalsRef = useRef([]);
  const flowerCenterRef = useRef(null);
  const flowerWholeRef = useRef(null);
  const depthFlowerRef = useRef(null);
  const depthYarnRef = useRef(null);
  const depthHookRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const unwindPath = unwindPathRef.current;
    const stem = stemRef.current;
    const leaves = leavesRef.current.filter(Boolean);
    const outerPetals = outerPetalsRef.current.filter(Boolean);
    const innerPetals = innerPetalsRef.current.filter(Boolean);

    const unwindLen = unwindPath ? unwindPath.getTotalLength() : 520;
    const stemLen = stem ? stem.getTotalLength() : 160;

    if (prefersReduced) {
      if (unwindPath) {
        unwindPath.style.strokeDasharray = `${unwindLen}`;
        unwindPath.style.strokeDashoffset = "0";
      }
      if (stem) {
        stem.style.strokeDasharray = `${stemLen}`;
        stem.style.strokeDashoffset = "0";
      }
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Hide draw paths cleanly without stray round-cap dots
      if (unwindPath) {
        gsap.set(unwindPath, {
          strokeDasharray: unwindLen,
          strokeDashoffset: unwindLen + 6,
          opacity: 0,
        });
      }
      if (stem) {
        gsap.set(stem, {
          strokeDasharray: stemLen,
          strokeDashoffset: stemLen + 6,
          opacity: 0,
        });
      }

      gsap.set(leaves, {
        scale: 0,
        opacity: 0,
        transformOrigin: "0% 100%",
      });

      gsap.set(outerPetals, {
        scale: 0,
        opacity: 0,
        transformOrigin: "50% 85%",
      });

      gsap.set(innerPetals, {
        scale: 0,
        opacity: 0,
        transformOrigin: "50% 85%",
      });

      gsap.set(flowerCenterRef.current, {
        scale: 0,
        opacity: 0,
        transformOrigin: "50% 50%",
      });

      gsap.set(flowerWholeRef.current, {
        scale: 0.94,
        transformOrigin: "50% 55%",
      });

      // Position yarn ball and crochet needle clearly visible at scroll 0
      gsap.set(yarnBallRef.current, {
        x: 135,
        y: 165,
        rotation: 0,
        scale: 1,
        transformOrigin: "50% 50%",
      });

      gsap.set(needleRef.current, {
        x: 195,
        y: 155,
        rotation: -28,
        transformOrigin: "10% 50%",
      });

      const buildTimeline = (isDesktop) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? "+=115%" : "+=55%",
            scrub: 0.9,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 0 - 30%: Yarn ball rolls downward & left, shrinking gently as thread unwinds
        tl.to(
          yarnBallRef.current,
          {
            x: 105,
            y: 315,
            rotation: -360,
            scale: 0.72,
            duration: 0.32,
            ease: "power1.inOut",
          },
          0
        );

        tl.to(
          unwindPath,
          {
            opacity: 1,
            duration: 0.03,
            ease: "none",
          },
          0.02
        ).to(
          unwindPath,
          {
            strokeDashoffset: 0,
            duration: 0.34,
            ease: "none",
          },
          0.02
        );

        // Crochet hook / needle glides across the curve toward the flower stem
        tl.to(
          needleRef.current,
          {
            x: 340,
            y: 285,
            rotation: -14,
            duration: 0.3,
            ease: "power1.inOut",
          },
          0.02
        );

        // 30 - 45%: Stem draws upward and sage leaves unfold while needle moves up the stem
        tl.to(stem, { opacity: 1, duration: 0.02 }, 0.3).to(
          stem,
          {
            strokeDashoffset: 0,
            duration: 0.16,
            ease: "power1.out",
          },
          0.3
        );

        tl.to(
          needleRef.current,
          {
            x: 382,
            y: 170,
            rotation: 12,
            duration: 0.16,
            ease: "sine.inOut",
          },
          0.3
        );

        tl.to(
          leaves,
          {
            scale: 1,
            opacity: 1,
            stagger: 0.05,
            duration: 0.14,
            ease: "back.out(1.6)",
          },
          0.36
        );

        // 45 - 80%: Outer & inner crochet petals bloom one by one as the needle stitches around the rose
        tl.to(
          outerPetals,
          {
            scale: 1,
            opacity: 1,
            stagger: 0.045,
            duration: 0.16,
            ease: "back.out(1.5)",
          },
          0.44
        );

        tl.to(
          needleRef.current,
          {
            x: 425,
            y: 130,
            rotation: -22,
            duration: 0.18,
            ease: "sine.inOut",
          },
          0.46
        ).to(
          needleRef.current,
          {
            x: 455,
            y: 215,
            rotation: 18,
            duration: 0.2,
            ease: "sine.inOut",
          },
          0.64
        );

        tl.to(
          innerPetals,
          {
            scale: 1,
            opacity: 1,
            stagger: 0.04,
            duration: 0.15,
            ease: "back.out(1.7)",
          },
          0.62
        );

        // 80 - 100%: Stitched center blooms, full rose gently swells, needle rests gracefully
        tl.to(
          flowerCenterRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.16,
            ease: "back.out(2)",
          },
          0.78
        );

        tl.to(
          flowerWholeRef.current,
          {
            scale: 1.04,
            duration: 0.18,
            ease: "power2.out",
          },
          0.82
        );

        return tl;
      };

      mm.add("(min-width: 1024px)", () => buildTimeline(true));
      mm.add("(max-width: 1023px)", () => buildTimeline(false));
    }, section);

    // Desktop-only subtle multi-layer parallax depth (requestAnimationFrame, zero layout shift)
    const isDesktopPointer =
      window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
      window.matchMedia("(min-width: 1024px)").matches;

    let onMouseMove;
    let onMouseLeave;
    let parallaxRaf = null;
    if (isDesktopPointer) {
      let targetX = 0;
      let targetY = 0;
      let currX = 0;
      let currY = 0;

      const updateDepth = () => {
        currX += (targetX - currX) * 0.1;
        currY += (targetY - currY) * 0.1;

        if (depthFlowerRef.current) {
          depthFlowerRef.current.style.transform = `translate3d(${(
            currX * 12
          ).toFixed(2)}px, ${(currY * 10).toFixed(2)}px, 0)`;
        }
        if (depthYarnRef.current) {
          depthYarnRef.current.style.transform = `translate3d(${(
            currX * -16
          ).toFixed(2)}px, ${(currY * -12).toFixed(2)}px, 0)`;
        }
        if (depthHookRef.current) {
          depthHookRef.current.style.transform = `translate3d(${(
            currX * 20
          ).toFixed(2)}px, ${(currY * 15).toFixed(2)}px, 0)`;
        }
        if (looseThreadRef.current) {
          looseThreadRef.current.style.transform = `translate3d(${(
            currX * -8
          ).toFixed(2)}px, ${(currY * -6).toFixed(2)}px, 0)`;
        }

        if (
          Math.abs(targetX - currX) > 0.002 ||
          Math.abs(targetY - currY) > 0.002
        ) {
          parallaxRaf = window.requestAnimationFrame(updateDepth);
        } else {
          parallaxRaf = null;
        }
      };

      onMouseMove = (e) => {
        const rect = section.getBoundingClientRect();
        targetX = (e.clientX - rect.left) / rect.width - 0.5;
        targetY = (e.clientY - rect.top) / rect.height - 0.5;
        if (!parallaxRaf) {
          parallaxRaf = window.requestAnimationFrame(updateDepth);
        }
      };

      onMouseLeave = () => {
        targetX = 0;
        targetY = 0;
        if (!parallaxRaf) {
          parallaxRaf = window.requestAnimationFrame(updateDepth);
        }
      };

      section.addEventListener("mousemove", onMouseMove, { passive: true });
      section.addEventListener("mouseleave", onMouseLeave, { passive: true });
    }

    return () => {
      if (onMouseMove) section.removeEventListener("mousemove", onMouseMove);
      if (onMouseLeave) section.removeEventListener("mouseleave", onMouseLeave);
      if (parallaxRaf) window.cancelAnimationFrame(parallaxRaf);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div className="relative">
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[calc(100svh-104px)] flex items-center overflow-hidden bg-[#FEFCF0] border-b border-[#E8DDD3]"
    >
      {/* Soft ambient warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-[540px] h-[540px] rounded-full bg-[#B85D6C]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#E8DDD3]/55 blur-3xl"
      />

      {/* Subtle Flower Bloom on empty hero space when cursor rests ~1s */}
      <HeroFlowerBloom containerRef={sectionRef} />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
          {/* Text & Banner CTA Column — Below animation on mobile, Left on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-4 sm:space-y-5 text-center lg:text-left">
            <p className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E3F4D]">
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#B85D6C] inline-block" />
              <span>From One Thread, Everything Is Made</span>
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[62px] leading-[1.04] tracking-tight text-[#2F1D21] font-medium">
              Made With Love,{" "}
              <span className="italic text-[#B85D6C] font-normal">
                Crafted By Hand
              </span>
            </h1>

            <p className="text-xs sm:text-base leading-relaxed text-[#6B5357] max-w-xl mx-auto lg:mx-0">
              Welcome to{" "}
              <span className="font-medium text-[#4D2028]">
                Crochet By Bushra Noor
              </span>{" "}
              — everlasting floral bouquets, sculpted handbags, heirloom
              amigurumi, wearables, and bespoke gifts stitched patiently by
              hand.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="px-3 py-1 rounded-full bg-[#F7F1E5] border border-[#E8DDD3] text-[10px] sm:text-[11px] font-medium text-[#4D2028]">
                Worldwide Shipping
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F7F1E5] border border-[#E8DDD3] text-[10px] sm:text-[11px] font-medium text-[#4D2028]">
                🇵🇰 COD Across Pakistan
              </span>
            </div>

            <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-4 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-[11px] sm:text-sm font-semibold uppercase tracking-[0.08em] sm:tracking-[0.1em] hover:bg-[#8E3F4D] transition-colors duration-200 shadow-[0_10px_24px_rgba(184,93,108,0.25)] whitespace-nowrap"
              >
                <span>Explore</span>
                <span className="hidden sm:inline">Collection</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </Link>

              <Link
                to="/custom-orders"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full border border-[#B85D6C]/40 bg-[#FFFDF8] text-[#4D2028] text-[11px] sm:text-sm font-semibold uppercase tracking-[0.06em] sm:tracking-[0.08em] hover:border-[#B85D6C] hover:bg-[#F5E9EA]/60 transition-colors duration-200 whitespace-nowrap"
              >
                <span>Custom Orders</span>
              </Link>
            </div>

            <div className="pt-4 sm:pt-6 border-t border-[#E8DDD3] grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto lg:mx-0">
              <div>
                <p className="font-display text-xl sm:text-3xl text-[#B85D6C] font-semibold">
                  12+
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#6B5357] mt-0.5">
                  Categories
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-3xl text-[#B85D6C] font-semibold">
                  100%
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#6B5357] mt-0.5">
                  Hand-Stitched
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-3xl text-[#B85D6C] font-semibold">
                  Bespoke
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#6B5357] mt-0.5">
                  Made To Order
                </p>
              </div>
            </div>
          </div>

          {/* Animation Column — Top on mobile/tablet, Right on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex items-center justify-center">
            <svg
              viewBox="0 0 600 420"
              className="w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[620px] h-[205px] sm:h-[300px] lg:h-[430px] overflow-visible"
              aria-label="Yarn ball and crochet hook stitching a blooming crochet rose"
            >
              <defs>
                <radialGradient id="cleanYarnGrad" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#E18D9B" />
                  <stop offset="52%" stopColor="#B85D6C" />
                  <stop offset="100%" stopColor="#722B39" />
                </radialGradient>
                <radialGradient id="outerPetalGrad" cx="50%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#F3C5CF" />
                  <stop offset="65%" stopColor="#CA7080" />
                  <stop offset="100%" stopColor="#944150" />
                </radialGradient>
                <radialGradient id="innerPetalGrad" cx="50%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#FADEE4" />
                  <stop offset="65%" stopColor="#D98896" />
                  <stop offset="100%" stopColor="#A64E5E" />
                </radialGradient>
                <linearGradient id="cleanWoodHook" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9B6949" />
                  <stop offset="50%" stopColor="#CB9B77" />
                  <stop offset="100%" stopColor="#7E4F33" />
                </linearGradient>
                <linearGradient id="cleanLeafGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9BAE96" />
                  <stop offset="100%" stopColor="#657861" />
                </linearGradient>
                <filter
                  id="cleanSoftShadow"
                  x="-25%"
                  y="-25%"
                  width="150%"
                  height="150%"
                >
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="9"
                    floodColor="#4D2028"
                    floodOpacity="0.18"
                  />
                </filter>
              </defs>

              {/* Soft swaying loose yarn tail */}
              <path
                ref={looseThreadRef}
                d="M 88 205 C 46 235, 36 296, 72 332 C 88 348, 66 374, 52 388"
                fill="none"
                stroke="#B85D6C"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="6 5"
                opacity="0.6"
              />

              {/* Unwinding Curved Yarn Thread connecting yarn ball to rose stem */}
              <path
                ref={unwindPathRef}
                d="M 118 320 C 192 346, 256 364, 336 334 C 372 320, 386 296, 392 276"
                fill="none"
                stroke="#B85D6C"
                strokeWidth="3.6"
                strokeLinecap="round"
              />

              {/* Blooming Layered Crochet Rose (Parallax Depth Layer 1) */}
              <g ref={depthFlowerRef}>
              <g ref={flowerWholeRef} filter="url(#cleanSoftShadow)">
                {/* Stem */}
                <path
                  ref={stemRef}
                  d="M 392 356 C 388 308, 394 256, 392 204"
                  fill="none"
                  stroke="#6D8069"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Left & Right Crochet Leaves */}
                <path
                  ref={(el) => {
                    leavesRef.current[0] = el;
                  }}
                  d="M 390 296 C 344 288, 326 248, 368 256 C 382 259, 390 278, 390 296 Z"
                  fill="url(#cleanLeafGrad)"
                  stroke="#566953"
                  strokeWidth="1.8"
                />
                <path
                  ref={(el) => {
                    leavesRef.current[1] = el;
                  }}
                  d="M 394 310 C 440 302, 458 262, 416 270 C 402 273, 394 292, 394 310 Z"
                  fill="url(#cleanLeafGrad)"
                  stroke="#566953"
                  strokeWidth="1.8"
                />

                {/* Outer 6 Stitched Crochet Petals */}
                <g transform="translate(392, 168)">
                  {OUTER_PETALS.map((deg, idx) => (
                    <g key={deg} transform={`rotate(${deg})`}>
                      <g
                        ref={(el) => {
                          outerPetalsRef.current[idx] = el;
                        }}
                      >
                        <path
                          d="M 0 -8 C -36 -30, -34 -88, 0 -92 C 34 -88, 36 -30, 0 -8 Z"
                          fill="url(#outerPetalGrad)"
                          stroke="#8E3F4D"
                          strokeWidth="2"
                        />
                        {/* Subtle crochet knit ridge inside petal */}
                        <path
                          d="M -14 -52 C -6 -66, 6 -66, 14 -52"
                          fill="none"
                          stroke="#FEFCF0"
                          strokeOpacity="0.45"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </g>
                    </g>
                  ))}

                  {/* Inner 5 Stitched Crochet Petals */}
                  {INNER_PETALS.map((deg, idx) => (
                    <g key={deg} transform={`rotate(${deg})`}>
                      <g
                        ref={(el) => {
                          innerPetalsRef.current[idx] = el;
                        }}
                      >
                        <path
                          d="M 0 -6 C -24 -22, -22 -62, 0 -64 C 22 -62, 24 -22, 0 -6 Z"
                          fill="url(#innerPetalGrad)"
                          stroke="#944150"
                          strokeWidth="1.8"
                        />
                      </g>
                    </g>
                  ))}

                  {/* Stitched Rose Center */}
                  <g ref={flowerCenterRef}>
                    <circle
                      r="22"
                      fill="#F3D69E"
                      stroke="#B85D6C"
                      strokeWidth="2.2"
                    />
                    <circle r="11" fill="#D59A5B" opacity="0.72" />
                    <circle r="4.5" fill="#FEFCF0" opacity="0.65" />
                  </g>
                </g>
              </g>
              </g>

              {/* Sculpted Layered Yarn Ball (Parallax Depth Layer 2) */}
              <g ref={depthYarnRef}>
              <g
                ref={yarnBallRef}
                filter="url(#cleanSoftShadow)"
                className="will-change-transform"
              >
                <circle r="56" fill="url(#cleanYarnGrad)" />
                <path
                  d="M -46 -22 C -12 -46, 28 -38, 48 -12"
                  fill="none"
                  stroke="#F8DCE1"
                  strokeWidth="3"
                  strokeOpacity="0.58"
                  strokeLinecap="round"
                />
                <path
                  d="M -53 2 C -16 -22, 24 -14, 52 14"
                  fill="none"
                  stroke="#652330"
                  strokeWidth="3.4"
                  strokeOpacity="0.44"
                  strokeLinecap="round"
                />
                <path
                  d="M -42 28 C -8 4, 28 12, 44 32"
                  fill="none"
                  stroke="#F8DCE1"
                  strokeWidth="2.6"
                  strokeOpacity="0.46"
                  strokeLinecap="round"
                />
                <path
                  d="M -28 -48 C 8 -18, 16 22, -10 54"
                  fill="none"
                  stroke="#652330"
                  strokeWidth="3.6"
                  strokeOpacity="0.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 6 -54 C 30 -16, 22 26, -4 53"
                  fill="none"
                  stroke="#F8DCE1"
                  strokeWidth="2.8"
                  strokeOpacity="0.42"
                  strokeLinecap="round"
                />
                <path
                  d="M -44 14 C -10 40, 22 42, 42 18"
                  fill="none"
                  stroke="#8E3F4D"
                  strokeWidth="3"
                  strokeOpacity="0.5"
                  strokeLinecap="round"
                />
              </g>
              </g>

              {/* Sleek Brand-Matched Crochet Hook (Parallax Depth Layer 3) */}
              <g ref={depthHookRef}>
              <g
                ref={needleRef}
                filter="url(#cleanSoftShadow)"
                className="will-change-transform"
              >
                <path
                  d="M 122 0 L -6 0 C -14 0, -16 -7, -9.5 -9.5 C -5.5 -11, -3.5 -7.5, -5.8 -5.2"
                  fill="none"
                  stroke="#8E3F4D"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Soft rose-gold sheen along shaft */}
                <path
                  d="M 118 -1.2 L 8 -1.2"
                  fill="none"
                  stroke="#F5D7DC"
                  strokeOpacity="0.65"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Subtle ergonomic grip band */}
                <rect
                  x="62"
                  y="-4.2"
                  width="34"
                  height="8.4"
                  rx="4.2"
                  fill="#B85D6C"
                  stroke="#8E3F4D"
                  strokeWidth="1.2"
                />
              </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
