import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANIMATION_ASSETS } from "../../config/animationAssets";

gsap.registerPlugin(ScrollTrigger);

export default function GiftBoxReveal() {
  const wrapRef = useRef(null);
  const knotRef = useRef(null);
  const lidRef = useRef(null);
  const floatItemsRef = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const knot = knotRef.current;
    const knotLen = knot ? knot.getTotalLength() : 160;

    const ctx = gsap.context(() => {
      if (knot) {
        gsap.set(knot, { strokeDasharray: knotLen, strokeDashoffset: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 82%",
          once: true,
        },
      });

      // 1. Yarn knot unties smoothly
      if (knot) {
        tl.to(knot, {
          strokeDashoffset: knotLen,
          opacity: 0.2,
          duration: 0.55,
          ease: "power2.inOut",
        });
      }

      // 2. Box lid lifts cleanly
      if (lidRef.current) {
        tl.to(
          lidRef.current,
          {
            y: -26,
            rotation: -7,
            transformOrigin: "18% 80%",
            duration: 0.65,
            ease: "power2.out",
          },
          0.25
        );
      }

      // 3. Handmade items float gently upward
      const items = floatItemsRef.current.filter(Boolean);
      if (items.length) {
        tl.fromTo(
          items,
          { y: 24, opacity: 0, scale: 0.72 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            duration: 0.65,
            ease: "power2.out",
          },
          0.42
        );

        // Gentle continuous hover float (transform-only)
        items.forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? -6 : 5,
            duration: 2.2 + idx * 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.1 + idx * 0.2,
          });
        });
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative w-full max-w-md mx-auto lg:mx-0 pt-2 pb-1"
      aria-label="Animated handmade crochet gift box opening"
    >
      <svg
        viewBox="0 0 360 190"
        className="w-full h-[155px] sm:h-[175px] overflow-visible"
      >
        <defs>
          <linearGradient id="giftBoxBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEFCF0" />
            <stop offset="100%" stopColor="#EADFD3" />
          </linearGradient>
          <linearGradient id="giftBoxLid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5E9EA" />
            <stop offset="100%" stopColor="#DFC3C8" />
          </linearGradient>
        </defs>

        {/* Floating Handmade Items Emerging From Box */}
        <g
          ref={(el) => {
            floatItemsRef.current[0] = el;
          }}
          transform="translate(105, 52)"
          className="will-change-transform"
        >
          {/* Mini Crochet Heart */}
          <path
            d="M0 10 C -12 -2, -14 -14, -4 -14 C 0 -14, 0 -9, 0 -9 C 0 -9, 0 -14, 4 -14 C 14 -14, 12 -2, 0 10 Z"
            fill="#F0B6C0"
            stroke="#FEFCF0"
            strokeWidth="1.5"
          />
        </g>

        <g
          ref={(el) => {
            floatItemsRef.current[1] = el;
          }}
          transform="translate(180, 34)"
          className="will-change-transform"
        >
          {/* Mini Crochet Flower */}
          <circle cx="0" cy="-9" r="7" fill="#E9A5B2" />
          <circle cx="9" cy="-2" r="7" fill="#E9A5B2" />
          <circle cx="5" cy="8" r="7" fill="#E9A5B2" />
          <circle cx="-5" cy="8" r="7" fill="#E9A5B2" />
          <circle cx="-9" cy="-2" r="7" fill="#E9A5B2" />
          <circle cx="0" cy="0" r="5" fill="#F2D49B" />
        </g>

        <g
          ref={(el) => {
            floatItemsRef.current[2] = el;
          }}
          transform="translate(252, 54)"
          className="will-change-transform"
        >
          {/* Mini Yarn Ball */}
          <circle r="13" fill="#B85D6C" stroke="#FEFCF0" strokeWidth="1.5" />
          <path
            d="M -9 -4 C -2 -9, 5 -8, 10 -2 M -10 4 C -3 -1, 5 1, 9 6"
            fill="none"
            stroke="#F5E9EA"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>

        {/* Gift Box Base */}
        {ANIMATION_ASSETS.customOrders.useCustomAsset ? (
          <image
            href={ANIMATION_ASSETS.customOrders.giftBoxBase}
            x="105"
            y="95"
            width="150"
            height="80"
          />
        ) : (
          <g>
            <rect
              x="110"
              y="102"
              width="140"
              height="74"
              rx="10"
              fill="url(#giftBoxBody)"
              stroke="#D5B9BE"
              strokeWidth="2"
            />
            {/* Vertical Dusty Rose Ribbon */}
            <rect x="171" y="102" width="18" height="74" fill="#B85D6C" />
          </g>
        )}

        {/* Gift Box Lid (Lifts on scroll) */}
        <g ref={lidRef} className="will-change-transform">
          <rect
            x="102"
            y="84"
            width="156"
            height="22"
            rx="7"
            fill="url(#giftBoxLid)"
            stroke="#C99CA4"
            strokeWidth="2"
          />
          <rect x="171" y="84" width="18" height="22" fill="#B85D6C" />
          {/* Yarn Knot Bow that unties */}
          <path
            ref={knotRef}
            d="M 180 84 C 162 66, 146 72, 158 84 C 166 90, 174 86, 180 84 C 186 86, 194 90, 202 84 C 214 72, 198 66, 180 84"
            fill="none"
            stroke="#F0B6C0"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
