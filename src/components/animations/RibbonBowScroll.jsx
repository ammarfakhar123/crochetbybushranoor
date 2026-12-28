import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildCustomOrderWhatsAppUrl } from "../../config/whatsapp";
import WhatsAppIcon from "../WhatsAppIcon";

gsap.registerPlugin(ScrollTrigger);

export default function RibbonBowScroll() {
  const sectionRef = useRef(null);
  const hRibbonRef = useRef(null);
  const vRibbonRef = useRef(null);
  const bowGroupRef = useRef(null);
  const leftLoopRef = useRef(null);
  const rightLoopRef = useRef(null);
  const leftTailRef = useRef(null);
  const rightTailRef = useRef(null);
  const knotRef = useRef(null);
  const trailingRibbonRef = useRef(null);
  const yarnStageRef = useRef(null);
  const giftBoxRef = useRef(null);
  const boxWrapRibbonRef = useRef(null);
  const ctaBlockRef = useRef(null);

  const customizeUrl = buildCustomOrderWhatsAppUrl({
    category: "Custom Handmade Gifts",
    colorPalette: "Dusty Rose & Ivory",
    idea: "Custom handmade crochet gift wrapped with satin ribbon",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const trailingPath = trailingRibbonRef.current;
    const trailLen = trailingPath ? trailingPath.getTotalLength() : 540;

    if (prefersReduced) {
      if (hRibbonRef.current) hRibbonRef.current.style.opacity = "0";
      if (vRibbonRef.current) vRibbonRef.current.style.opacity = "0";
      if (yarnStageRef.current) yarnStageRef.current.style.opacity = "0";
      if (giftBoxRef.current) giftBoxRef.current.style.opacity = "1";
      if (boxWrapRibbonRef.current) boxWrapRibbonRef.current.style.opacity = "1";
      if (bowGroupRef.current) {
        bowGroupRef.current.style.transform = "translate3d(0, -48px, 0) scale(0.56)";
      }
      if (ctaBlockRef.current) ctaBlockRef.current.style.opacity = "1";
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (trailingPath) {
        gsap.set(trailingPath, {
          strokeDasharray: trailLen,
          strokeDashoffset: trailLen + 6,
          opacity: 0,
        });
      }

      gsap.set(yarnStageRef.current, { opacity: 0, scale: 0.78, y: 12 });
      gsap.set(giftBoxRef.current, { opacity: 0, scale: 0.86, y: 20 });
      gsap.set(boxWrapRibbonRef.current, { opacity: 0, scaleY: 0, transformOrigin: "50% 100%" });
      gsap.set(ctaBlockRef.current, { opacity: 0, y: 18 });

      const buildTimeline = (isDesktop) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? "+=185%" : "+=100%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 0 - 24%: Bow loosens, tails pull apart, and wide crossing ribbons slide away
        tl.to(
          leftLoopRef.current,
          { x: -42, rotation: -22, scaleX: 0.85, transformOrigin: "100% 50%", duration: 0.2, ease: "power2.inOut" },
          0
        )
          .to(
            rightLoopRef.current,
            { x: 42, rotation: 22, scaleX: 0.85, transformOrigin: "0% 50%", duration: 0.2, ease: "power2.inOut" },
            0
          )
          .to(
            leftTailRef.current,
            { x: -64, y: 30, rotation: 24, opacity: 0, transformOrigin: "100% 0%", duration: 0.22, ease: "power2.in" },
            0.02
          )
          .to(
            rightTailRef.current,
            { x: 64, y: 30, rotation: -24, opacity: 0, transformOrigin: "0% 0%", duration: 0.22, ease: "power2.in" },
            0.02
          )
          .to(
            knotRef.current,
            { scale: 0.55, opacity: 0, transformOrigin: "50% 50%", duration: 0.18, ease: "power2.in" },
            0.06
          )
          .to(
            [leftLoopRef.current, rightLoopRef.current],
            { opacity: 0, duration: 0.12, ease: "power1.in" },
            0.14
          )
          .to(
            hRibbonRef.current,
            { scaleX: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.22, ease: "power2.inOut" },
            0.06
          )
          .to(
            vRibbonRef.current,
            { scaleY: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.22, ease: "power2.inOut" },
            0.06
          );

        // 20 - 46%: Yarn ball reveals in center while trailing satin ribbon links the transformation
        tl.to(
          yarnStageRef.current,
          { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: "power2.out" },
          0.18
        );

        if (trailingPath) {
          tl.to(trailingPath, { opacity: 0.85, duration: 0.04 }, 0.26)
            .to(
              trailingPath,
              { strokeDashoffset: 0, duration: 0.36, ease: "none" },
              0.26
            )
            .to(trailingPath, { opacity: 0, duration: 0.12 }, 0.66);
        }

        // 46 - 72%: Yarn ball gently glides aside/fades as the luxury gift box rises
        tl.to(
          yarnStageRef.current,
          { opacity: 0, scale: 0.72, x: -70, rotation: -180, duration: 0.22, ease: "power2.inOut" },
          0.46
        );

        tl.to(
          giftBoxRef.current,
          { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: "power2.out" },
          0.52
        );

        // 68 - 90%: Ribbon wraps around the gift box and ties back cleanly into the bow on top of the lid
        tl.to(
          boxWrapRibbonRef.current,
          { opacity: 1, scaleY: 1, duration: 0.16, ease: "power2.out" },
          0.68
        );

        // Reposition bow cleanly above the gift box lid (never covering text/buttons)
        tl.set(
          bowGroupRef.current,
          { y: isDesktop ? -68 : -54, scale: 0.56, transformOrigin: "50% 50%" },
          0.74
        )
          .to(
            [leftLoopRef.current, rightLoopRef.current],
            { x: 0, rotation: 0, scaleX: 1, opacity: 1, duration: 0.16, ease: "back.out(1.4)" },
            0.75
          )
          .to(
            [leftTailRef.current, rightTailRef.current],
            { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.16, ease: "power2.out" },
            0.76
          )
          .to(
            knotRef.current,
            { scale: 1, opacity: 1, duration: 0.14, ease: "back.out(1.6)" },
            0.78
          );

        // 84 - 100%: Editorial heading & "Customize Yours" button fade in below the gift box
        tl.to(
          ctaBlockRef.current,
          { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" },
          0.84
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
      aria-label="Satin ribbon bow and handmade gift reveal"
      className="relative h-screen min-h-[600px] max-h-[960px] w-full flex flex-col items-center justify-center overflow-hidden bg-[#F7F1E5] border-b border-[#E8DDD3] px-4"
    >
      {/* Full-bleed Crossing Satin Ribbons (slide away on first scroll) */}
      <div
        ref={hRibbonRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-11 sm:h-14 z-10 will-change-transform shadow-[0_8px_22px_rgba(77,32,40,0.16)]"
        style={{
          background:
            "linear-gradient(180deg, #D37C8B 0%, #B85D6C 48%, #8E3F4D 100%)",
        }}
      />
      <div
        ref={vRibbonRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-11 sm:w-14 z-10 will-change-transform shadow-[8px_0_22px_rgba(77,32,40,0.14)]"
        style={{
          background:
            "linear-gradient(90deg, #D37C8B 0%, #B85D6C 48%, #8E3F4D 100%)",
        }}
      />

      {/* Center Interactive Stage */}
      <div className="relative z-20 w-full max-w-xl h-[340px] sm:h-[390px] flex items-center justify-center">
        {/* Trailing Satin Ribbon linking the yarn ball -> gift box transformation */}
        <svg
          viewBox="0 0 520 340"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <path
            ref={trailingRibbonRef}
            d="M 80 230 C 160 110, 240 290, 320 175 C 370 105, 415 150, 440 215"
            fill="none"
            stroke="#B85D6C"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>

        {/* Sculpted Yarn Ball (revealed once ribbons slide away) */}
        <div
          ref={yarnStageRef}
          className="pointer-events-none absolute flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 180 180"
            className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_18px_32px_rgba(77,32,40,0.2)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="bowStageYarn" cx="34%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#E18D9B" />
                <stop offset="52%" stopColor="#B85D6C" />
                <stop offset="100%" stopColor="#722B39" />
              </radialGradient>
            </defs>
            <circle cx="90" cy="90" r="74" fill="url(#bowStageYarn)" />
            <path
              d="M 28 62 C 66 28, 118 36, 150 70 M 20 94 C 62 62, 118 72, 158 108 M 36 132 C 74 100, 118 108, 146 134 M 52 24 C 96 64, 108 114, 76 162 M 96 18 C 128 64, 118 118, 84 160"
              fill="none"
              stroke="#F8DCE1"
              strokeOpacity="0.48"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Luxury Ivory Gift Box (wraps with ribbon & bow on top) */}
        <div
          ref={giftBoxRef}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 mt-10 flex items-center justify-center will-change-transform"
        >
          <div className="relative w-56 h-40 sm:w-64 sm:h-44 rounded-2xl bg-gradient-to-b from-[#FFFDF8] to-[#EFE5D8] border border-[#DFD1C4] shadow-[0_24px_54px_rgba(77,32,40,0.14)] overflow-hidden">
            {/* Box Lid Seam */}
            <div className="h-10 w-full bg-[#FEFCF0] border-b border-[#E5D7CA]" />
            {/* Vertical Satin Ribbon Wrapping the Box */}
            <div
              ref={boxWrapRibbonRef}
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 will-change-transform"
              style={{
                background:
                  "linear-gradient(90deg, #D37C8B 0%, #B85D6C 50%, #8E3F4D 100%)",
              }}
            />
          </div>
        </div>

        {/* Layered Satin Bow (Left Loop, Right Loop, Knot, Left Tail, Right Tail) */}
        <svg
          ref={bowGroupRef}
          viewBox="0 0 360 220"
          className="pointer-events-none relative z-30 w-72 sm:w-[340px] h-auto overflow-visible drop-shadow-[0_14px_26px_rgba(77,32,40,0.22)] will-change-transform"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="satinLoopLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DE8A99" />
              <stop offset="52%" stopColor="#B85D6C" />
              <stop offset="100%" stopColor="#823543" />
            </linearGradient>
            <linearGradient id="satinLoopRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DE8A99" />
              <stop offset="52%" stopColor="#B85D6C" />
              <stop offset="100%" stopColor="#823543" />
            </linearGradient>
            <linearGradient id="satinTailGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9C4655" />
              <stop offset="60%" stopColor="#B85D6C" />
              <stop offset="100%" stopColor="#D37C8B" />
            </linearGradient>
          </defs>

          {/* Left Satin Tail */}
          <path
            ref={leftTailRef}
            d="M 170 106 L 112 204 L 138 192 L 154 206 L 180 112 Z"
            fill="url(#satinTailGrad)"
            className="will-change-transform"
          />

          {/* Right Satin Tail */}
          <path
            ref={rightTailRef}
            d="M 190 106 L 248 204 L 222 192 L 206 206 L 180 112 Z"
            fill="url(#satinTailGrad)"
            className="will-change-transform"
          />

          {/* Left Satin Loop */}
          <g ref={leftLoopRef} className="will-change-transform">
            <path
              d="M 178 96 C 122 30, 32 42, 46 98 C 58 144, 128 134, 178 106 Z"
              fill="url(#satinLoopLeft)"
              stroke="#8A3B49"
              strokeWidth="1.6"
            />
            <path
              d="M 164 96 C 122 64, 76 72, 82 98"
              fill="none"
              stroke="#F7D5DC"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Right Satin Loop */}
          <g ref={rightLoopRef} className="will-change-transform">
            <path
              d="M 182 96 C 238 30, 328 42, 314 98 C 302 144, 232 134, 182 106 Z"
              fill="url(#satinLoopRight)"
              stroke="#8A3B49"
              strokeWidth="1.6"
            />
            <path
              d="M 196 96 C 238 64, 284 72, 278 98"
              fill="none"
              stroke="#F7D5DC"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Center Satin Knot */}
          <rect
            ref={knotRef}
            x="162"
            y="78"
            width="36"
            height="40"
            rx="12"
            fill="#9B4554"
            stroke="#F5D7DC"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            className="will-change-transform"
          />
        </svg>
      </div>

      {/* Final Heading & Customize CTA cleanly positioned below the gift box */}
      <div
        ref={ctaBlockRef}
        className="relative z-20 mt-4 text-center space-y-3 max-w-lg will-change-transform"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85D6C]">
          Wrapped With Care
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] text-[#2F1D21] font-medium leading-tight">
          Handcrafted Gifts,{" "}
          <span className="italic text-[#B85D6C] font-normal">
            Tied With Love
          </span>
        </h2>
        <div className="pt-1">
          <a
            href={customizeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors shadow-[0_10px_24px_rgba(184,93,108,0.25)]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Customize Yours</span>
          </a>
        </div>
      </div>
    </section>
  );
}
