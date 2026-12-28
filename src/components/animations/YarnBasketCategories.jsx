import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES } from "../../data/categories";
import { ANIMATION_ASSETS } from "../../config/animationAssets";

gsap.registerPlugin(ScrollTrigger);

export default function YarnBasketCategories({ showHeaderLink = true }) {
  const sectionRef = useRef(null);
  const basketRef = useRef(null);
  const ballsRef = useRef([]);
  const cardsRef = useRef([]);
  const carouselRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      // Basket gently tilts as section enters view
      if (basketRef.current) {
        tl.fromTo(
          basketRef.current,
          { rotate: -8, y: 12, opacity: 0.7 },
          {
            rotate: 6,
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
          }
        ).to(basketRef.current, {
          rotate: 0,
          duration: 0.5,
          ease: "power2.inOut",
        });
      }

      // Yarn balls roll out softly
      const balls = ballsRef.current.filter(Boolean);
      if (balls.length) {
        tl.fromTo(
          balls,
          { x: -36, rotation: -180, opacity: 0, scale: 0.6 },
          {
            x: 0,
            rotation: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.08,
            duration: 0.55,
            ease: "power2.out",
          },
          0.18
        );
      }

      // All 12 category cards unwind cleanly into their aligned grid
      const cards = cardsRef.current.filter(Boolean);
      if (cards.length) {
        tl.fromTo(
          cards,
          { y: 22, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.045,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.25
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollCarousel = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.75, 260), behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="categories"
      className="py-16 sm:py-24 bg-[#F7F1E5] border-b border-[#E8DDD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Tilting Yarn Basket Accent */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="flex items-start gap-4 max-w-2xl">
            {/* Animated Yarn Basket Motif */}
            <div className="hidden sm:flex flex-col items-center shrink-0 pt-1">
              <div
                ref={basketRef}
                className="w-16 h-16 rounded-2xl bg-[#FEFCF0] border border-[#E8DDD3] flex items-center justify-center shadow-xs will-change-transform"
              >
                {ANIMATION_ASSETS.categories.useCustomAsset ? (
                  <img
                    src={ANIMATION_ASSETS.categories.yarnBasket}
                    alt="Yarn basket"
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
                    <path
                      d="M16 28 C16 14, 48 14, 48 28"
                      fill="none"
                      stroke="#B85D6C"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="25" cy="28" r="7" fill="#D98B98" />
                    <circle cx="38" cy="27" r="7.5" fill="#B85D6C" />
                    <path
                      d="M12 28 H52 L47 50 C46 53, 43 54, 40 54 H24 C21 54, 18 53, 17 50 Z"
                      fill="#FEFCF0"
                      stroke="#8E3F4D"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 36 H42 M24 44 H40"
                      stroke="#E8DDD3"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
              {/* Rolling mini yarn balls */}
              <div className="flex items-center gap-1.5 mt-2">
                {["#B85D6C", "#D898A4", "#849880"].map((hex, i) => (
                  <span
                    key={hex}
                    ref={(el) => {
                      ballsRef.current[i] = el;
                    }}
                    style={{ backgroundColor: hex }}
                    className="w-2.5 h-2.5 rounded-full inline-block will-change-transform"
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] mb-2.5">
                Curated Departments
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
                Shop By{" "}
                <span className="italic text-[#B85D6C]">Categories</span>
              </h2>
              <p className="mt-2.5 text-[#6B5357] text-sm sm:text-base leading-relaxed">
                Explore all twelve handmade crochet collections — from forever
                floral bouquets and sculpted handbags to heirloom nursery
                keepsakes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {/* Mobile Carousel Controls */}
            <div className="inline-flex sm:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous categories"
                className="w-9 h-9 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next categories"
                className="w-9 h-9 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {showHeaderLink && (
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4D2028] hover:text-[#B85D6C] border-b border-[#4D2028]/30 hover:border-[#B85D6C] pb-1 transition-colors"
              >
                <span>All 12 Departments</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Horizontal Carousel (2 visible per row) + Aligned 12-Card Grid on sm+ */}
        <div
          ref={carouselRef}
          className="flex sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 sm:pb-0"
        >
          {CATEGORIES.map((category, index) => (
            <Link
              key={category.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              to={`/categories/${category.id}`}
              className="group snap-start shrink-0 w-[48%] sm:w-auto text-left rounded-xl sm:rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#E8DDD3] hover:border-[#B85D6C]/60 hover:shadow-[0_14px_30px_rgba(77,32,40,0.08)] transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#F5E9EA]/50">
                <img
                  src={category.image}
                  alt={category.name}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1D21]/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FEFCF0]/90 backdrop-blur-sm text-[#4D2028] group-hover:bg-[#B85D6C] group-hover:text-[#FEFCF0] flex items-center justify-center transition-colors duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              </div>

              <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base sm:text-xl font-semibold text-[#2F1D21] group-hover:text-[#B85D6C] transition-colors leading-snug">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-[11px] sm:text-xs text-[#6B5357] leading-relaxed line-clamp-2">
                    {category.tagline}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
