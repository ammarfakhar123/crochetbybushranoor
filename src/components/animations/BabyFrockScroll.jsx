import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANIMATION_ASSETS } from "../../config/animationAssets";
import { buildCustomOrderWhatsAppUrl } from "../../config/whatsapp";
import WhatsAppIcon from "../WhatsAppIcon";

gsap.registerPlugin(ScrollTrigger);

const FLOWER_SPOTS = [
  { top: "56%", left: "26%", size: 36, rot: -12 },
  { top: "64%", left: "44%", size: 42, rot: 8 },
  { top: "58%", left: "68%", size: 34, rot: 16 },
  { top: "76%", left: "34%", size: 38, rot: -6 },
  { top: "78%", left: "60%", size: 36, rot: 12 },
];

export default function BabyFrockScroll() {
  const sectionRef = useRef(null);
  const frockStageRef = useRef(null);
  const frockRevealRef = useRef(null);
  const stitchRowLineRef = useRef(null);
  const hookRef = useRef(null);
  const yarnBallRef = useRef(null);
  const threadLineRef = useRef(null);
  const flowersRef = useRef([]);
  const bowRef = useRef(null);
  const captionRef = useRef(null);

  const assets = ANIMATION_ASSETS.babyFrock;
  const frockSrc = assets.useCustomAsset
    ? assets.frockPhoto
    : assets.fallbackPhoto;

  const customizeUrl = buildCustomOrderWhatsAppUrl({
    category: "Crochet Baby Products",
    colorPalette: "Dusty Rose & Ivory Cream",
    idea: "Custom handmade crochet baby frock (Made for Little Ones)",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      if (frockRevealRef.current) {
        frockRevealRef.current.style.clipPath = "inset(0% 0% 0% 0%)";
      }
      if (stitchRowLineRef.current) stitchRowLineRef.current.style.opacity = "0";
      if (hookRef.current) hookRef.current.style.opacity = "0";
      if (threadLineRef.current) threadLineRef.current.style.opacity = "0";
      flowersRef.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      if (bowRef.current) bowRef.current.style.opacity = "1";
      if (captionRef.current) captionRef.current.style.opacity = "1";
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const flowers = flowersRef.current.filter(Boolean);

      // Initial states
      gsap.set(frockRevealRef.current, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(stitchRowLineRef.current, { opacity: 0, yPercent: 0 });
      gsap.set(hookRef.current, { opacity: 0, x: -90, y: 180, rotation: -18 });
      gsap.set(yarnBallRef.current, {
        x: -260,
        rotation: -360,
        scale: 1,
        opacity: 0,
      });
      gsap.set(threadLineRef.current, { opacity: 0 });
      gsap.set(flowers, { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
      gsap.set(bowRef.current, {
        opacity: 0,
        scale: 0.4,
        transformOrigin: "50% 50%",
      });
      gsap.set(captionRef.current, { opacity: 0, y: 18 });

      const updateThread = (progressRow, hookOffsetX) => {
        const line = threadLineRef.current;
        if (!line) return;
        // Connect yarn ball (bottom-left ~ 115, 435) to moving crochet hook tip
        const tipX = 240 + hookOffsetX;
        const tipY = 420 - progressRow * 320;
        const ctrlX = (115 + tipX) * 0.45;
        const ctrlY = Math.max(tipY + 75, 340);
        line.setAttribute(
          "d",
          `M 118 432 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)}, ${tipX.toFixed(
            1
          )} ${tipY.toFixed(1)}`
        );
      };

      const buildTimeline = (isDesktop) => {
        const proxy = { rowProgress: 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? "+=200%" : "+=110%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 0 - 15%: Yarn ball rolls into center-left stage
        tl.to(
          yarnBallRef.current,
          {
            x: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.15,
            ease: "power2.out",
          },
          0
        );

        // 15 - 70%: Frock reveals bottom-to-top, row by row, while hook sweeps back & forth and yarn ball shrinks
        tl.to(
          [hookRef.current, stitchRowLineRef.current, threadLineRef.current],
          { opacity: 1, duration: 0.04, ease: "none" },
          0.14
        );

        tl.to(
          proxy,
          {
            rowProgress: 1,
            duration: 0.55,
            ease: "none",
            onUpdate: () => {
              const p = proxy.rowProgress;
              const topInset = Math.max(0, 100 - p * 100);
              if (frockRevealRef.current) {
                frockRevealRef.current.style.clipPath = `inset(${topInset.toFixed(
                  2
                )}% 0% 0% 0%)`;
              }

              // Oscillate crochet hook across the current row (6 passes bottom -> top)
              const sweep = Math.sin(p * Math.PI * 10);
              const hookX = sweep * (isDesktop ? 105 : 70);
              const hookY = (1 - p) * (isDesktop ? 310 : 220) - (isDesktop ? 155 : 110);
              if (hookRef.current) {
                gsap.set(hookRef.current, {
                  x: hookX,
                  y: hookY,
                  rotation: -18 + sweep * 12,
                });
              }

              if (stitchRowLineRef.current) {
                stitchRowLineRef.current.style.top = `${topInset.toFixed(2)}%`;
              }

              updateThread(p, hookX * 0.85);
            },
          },
          0.15
        );

        // Yarn ball shrinks and rotates steadily while feeding thread (15 - 70%)
        tl.to(
          yarnBallRef.current,
          {
            scale: 0.52,
            rotation: 540,
            duration: 0.55,
            ease: "none",
          },
          0.15
        );

        // Hide active stitching guide & hook cleanly at 70%
        tl.to(
          [hookRef.current, stitchRowLineRef.current, threadLineRef.current],
          { opacity: 0, duration: 0.06, ease: "power1.out" },
          0.69
        );

        // 70 - 85%: Small crochet flowers pop onto the frock one by one
        tl.to(
          flowers,
          {
            opacity: 1,
            scale: 1,
            stagger: 0.025,
            duration: 0.08,
            ease: "back.out(1.7)",
          },
          0.7
        );

        // 85 - 100%: Ribbon bow ties at waist, frock gently sways, headline + CTA fade in
        tl.to(
          bowRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.09,
            ease: "back.out(1.5)",
          },
          0.84
        );

        tl.to(
          frockStageRef.current,
          {
            rotation: 1.8,
            transformOrigin: "50% 6%",
            duration: 0.06,
            ease: "sine.inOut",
          },
          0.87
        ).to(
          frockStageRef.current,
          {
            rotation: -1.4,
            duration: 0.05,
            ease: "sine.inOut",
          },
          0.93
        ).to(
          frockStageRef.current,
          {
            rotation: 0,
            duration: 0.04,
            ease: "sine.out",
          },
          0.97
        );

        tl.to(
          captionRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.12,
            ease: "power2.out",
          },
          0.86
        );

        return tl;
      };

      mm.add("(min-width: 1024px)", () => buildTimeline(true));
      mm.add("(max-width: 1023px)", () => buildTimeline(false));
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Handmade crochet baby frock creation showcase"
      className="relative h-screen min-h-[640px] max-h-[1000px] w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FEFCF0] via-[#F9F2E7] to-[#F5E9EA]/70 border-b border-[#E8DDD3] px-4"
    >
      {/* Subtle Top Eyebrow */}
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B85D6C] mb-3">
        Heirloom Baby Craftsmanship
      </p>

      {/* Center Stage Container (~66-70% of viewport height) */}
      <div className="relative w-full max-w-2xl h-[62vh] sm:h-[68vh] flex items-center justify-center">
        {/* Dynamic Connecting Thread SVG overlay */}
        <svg
          viewBox="0 0 480 480"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-20"
          aria-hidden="true"
        >
          <path
            ref={threadLineRef}
            d="M 118 432 Q 180 390, 240 420"
            fill="none"
            stroke="#B85D6C"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Yarn Ball (Rolls into lower-left center & shrinks as it feeds thread) */}
        <div
          ref={yarnBallRef}
          className="pointer-events-none absolute bottom-4 left-4 sm:left-12 z-20 w-20 h-20 sm:w-24 sm:h-24 will-change-transform drop-shadow-[0_12px_20px_rgba(77,32,40,0.22)]"
        >
          {assets.useCustomAsset ? (
            <img
              src={assets.yarnBall}
              alt=""
              className="w-full h-full object-contain"
            />
          ) : (
            <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
              <defs>
                <radialGradient id="frockYarnGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#DF8B99" />
                  <stop offset="55%" stopColor="#B85D6C" />
                  <stop offset="100%" stopColor="#722B39" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="44" fill="url(#frockYarnGrad)" />
              <path
                d="M 16 32 C 38 14, 68 18, 86 38 M 10 52 C 36 32, 68 38, 90 60 M 22 76 C 46 56, 70 60, 84 74 M 30 12 C 56 36, 62 66, 42 92 M 56 8 C 74 36, 68 68, 48 92"
                fill="none"
                stroke="#F8DCE1"
                strokeOpacity="0.48"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>

        {/* Center Frock Stage (sways gently when finished) */}
        <div
          ref={frockStageRef}
          className="relative h-full aspect-[3/4] max-w-[340px] sm:max-w-[400px] flex items-center justify-center will-change-transform"
        >
          {/* Soft Ghost Outline Backdrop so there's zero layout jump */}
          <div className="absolute inset-0 rounded-[36px] border border-dashed border-[#B85D6C]/25 bg-[#FFFDF8]/45" />

          {/* Real Crochet Frock Photo Revealed Row-by-Row via clip-path */}
          <div
            ref={frockRevealRef}
            className="relative w-full h-full overflow-hidden rounded-[36px] shadow-[0_24px_60px_rgba(77,32,40,0.16)] bg-[#FFFDF8] will-change-[clip-path]"
          >
            <img
              src={frockSrc}
              alt="Handmade crochet baby frock"
              className="w-full h-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1D21]/18 via-transparent to-transparent" />
          </div>

          {/* Subtle Active Row Stitch Line */}
          <div
            ref={stitchRowLineRef}
            className="pointer-events-none absolute inset-x-3 h-[2px] border-t-2 border-dashed border-[#B85D6C] z-20"
            style={{ top: "100%" }}
          />

          {/* Pop-in Crochet Flowers on the Frock (70 - 85%) */}
          {FLOWER_SPOTS.map((spot, idx) => (
            <div
              key={idx}
              ref={(el) => {
                flowersRef.current[idx] = el;
              }}
              style={{
                top: spot.top,
                left: spot.left,
                width: `${spot.size}px`,
                height: `${spot.size}px`,
                transform: `rotate(${spot.rot}deg)`,
              }}
              className="pointer-events-none absolute z-20 drop-shadow-[0_6px_10px_rgba(77,32,40,0.22)] will-change-transform"
            >
              {assets.useCustomAsset ? (
                <img
                  src={assets.crochetFlower}
                  alt=""
                  className="w-full h-full object-contain"
                />
              ) : (
                <svg viewBox="0 0 60 60" className="w-full h-full" aria-hidden="true">
                  <circle cx="30" cy="15" r="10" fill="#E9A5B2" stroke="#B85D6C" strokeWidth="1.5" />
                  <circle cx="44" cy="25" r="10" fill="#E9A5B2" stroke="#B85D6C" strokeWidth="1.5" />
                  <circle cx="39" cy="42" r="10" fill="#E9A5B2" stroke="#B85D6C" strokeWidth="1.5" />
                  <circle cx="21" cy="42" r="10" fill="#E9A5B2" stroke="#B85D6C" strokeWidth="1.5" />
                  <circle cx="16" cy="25" r="10" fill="#E9A5B2" stroke="#B85D6C" strokeWidth="1.5" />
                  <circle cx="30" cy="30" r="8" fill="#F2D49B" stroke="#B85D6C" strokeWidth="1.4" />
                </svg>
              )}
            </div>
          ))}

          {/* Waist Ribbon Bow (85 - 100%) */}
          <div
            ref={bowRef}
            className="pointer-events-none absolute top-[43%] left-1/2 -translate-x-1/2 z-30 w-28 sm:w-32 drop-shadow-[0_8px_14px_rgba(77,32,40,0.25)] will-change-transform"
          >
            {assets.useCustomAsset ? (
              <img
                src={assets.waistBow}
                alt=""
                className="w-full h-auto object-contain"
              />
            ) : (
              <svg viewBox="0 0 140 72" className="w-full h-auto" aria-hidden="true">
                {/* Left & Right Satin Bow Loops */}
                <path
                  d="M 70 30 C 44 6, 12 10, 18 32 C 22 46, 48 42, 70 32 Z"
                  fill="#B85D6C"
                  stroke="#8E3F4D"
                  strokeWidth="2"
                />
                <path
                  d="M 70 30 C 96 6, 128 10, 122 32 C 118 46, 92 42, 70 32 Z"
                  fill="#C76D7C"
                  stroke="#8E3F4D"
                  strokeWidth="2"
                />
                {/* Ribbon Tails */}
                <path
                  d="M 65 34 L 46 66 L 58 62 L 69 36 Z"
                  fill="#9E4857"
                />
                <path
                  d="M 75 34 L 94 66 L 82 62 L 71 36 Z"
                  fill="#B85D6C"
                />
                {/* Center Knot */}
                <rect
                  x="61"
                  y="22"
                  width="18"
                  height="18"
                  rx="6"
                  fill="#8E3F4D"
                  stroke="#F5E9EA"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </div>

          {/* Moving Crochet Hook / Needle sweeping across active stitching row */}
          <div
            ref={hookRef}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-24 sm:w-28 drop-shadow-[0_10px_16px_rgba(47,29,33,0.25)] will-change-transform"
          >
            {assets.useCustomAsset ? (
              <img
                src={assets.crochetHook}
                alt=""
                className="w-full h-auto object-contain"
              />
            ) : (
              <svg viewBox="0 0 160 44" className="w-full h-auto" aria-hidden="true">
                <defs>
                  <linearGradient id="woodHandle" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#9C6B4B" />
                    <stop offset="50%" stopColor="#C4936E" />
                    <stop offset="100%" stopColor="#85563A" />
                  </linearGradient>
                  <linearGradient id="brassShaft" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#D7B27A" />
                    <stop offset="100%" stopColor="#F1D8A8" />
                  </linearGradient>
                </defs>
                {/* Carved Wooden Handle */}
                <rect x="64" y="14" width="90" height="14" rx="7" fill="url(#woodHandle)" />
                {/* Brass Ferrule */}
                <rect x="56" y="16" width="12" height="10" rx="2" fill="#B88E56" />
                {/* Tapered Crochet Hook Needle Tip */}
                <path
                  d="M 56 21 L 16 21 C 9 21, 7 15, 13 13 C 17 12, 19 15, 17 17"
                  fill="none"
                  stroke="url(#brassShaft)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Final Reveal Caption & Customize CTA (85 - 100%) */}
      <div
        ref={captionRef}
        className="mt-5 text-center space-y-3 max-w-lg will-change-transform"
      >
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#2F1D21] font-medium leading-tight">
          Made for{" "}
          <span className="italic text-[#B85D6C] font-normal">Little Ones</span>
        </h2>
        <div className="pt-1">
          <a
            href={customizeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors shadow-[0_10px_24px_rgba(184,93,108,0.25)]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Customize Yours</span>
          </a>
        </div>
      </div>
    </section>
  );
}
