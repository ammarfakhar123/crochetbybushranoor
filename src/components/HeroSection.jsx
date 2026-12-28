import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FEFCF0] border-b border-[#E8DDD3]"
    >
      {/* Subtle atmospheric glow behind composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#B85D6C]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#E8DDD3]/50 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5E9EA] border border-[#B85D6C]/20 text-[#8E3F4D] text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B85D6C]" />
              <span>Artisanal Crochet Atelier</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] leading-[1.03] tracking-tight text-[#2F1D21] font-medium">
              Made With Love,{" "}
              <span className="italic text-[#B85D6C] font-normal">
                Crafted By Hand
              </span>
            </h1>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#6B5357] max-w-xl mx-auto lg:mx-0">
              Welcome to{" "}
              <span className="font-medium text-[#4D2028]">
                Crochet By Bushra Noor
              </span>{" "}
              — a multi-category handmade studio where fine cotton yarn becomes
              everlasting floral bouquets, sculpted handbags, heirloom plushies,
              and bespoke gifts stitched with patience and heart.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                to="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-sm font-medium tracking-[0.06em] hover:bg-[#8E3F4D] transition-colors duration-200 shadow-[0_10px_24px_rgba(184,93,108,0.25)]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/custom-orders"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#B85D6C]/40 bg-[#FFFDF8] text-[#4D2028] text-sm font-medium tracking-[0.04em] hover:border-[#B85D6C] hover:bg-[#F5E9EA]/60 transition-colors duration-200"
              >
                <span>Custom Orders</span>
              </Link>
            </div>

            {/* Subtle Craft Provenance Strip */}
            <div className="pt-6 border-t border-[#E8DDD3] grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#B85D6C] font-semibold">
                  12+
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B5357] mt-0.5">
                  Craft Categories
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#B85D6C] font-semibold">
                  100%
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B5357] mt-0.5">
                  Hand-Stitched
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#B85D6C] font-semibold">
                  Bespoke
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B5357] mt-0.5">
                  Made To Order
                </p>
              </div>
            </div>
          </div>

          {/* Hero Photography Composition */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Main Framed Editorial Photo */}
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-[#E8DDD3] bg-[#F7F1E5] shadow-[0_24px_60px_rgba(77,32,40,0.10)]">
                <img
                  src="/images/hero-atelier.webp"
                  alt="Handmade crochet rose bouquet, ivory crochet handbag, and cotton yarn skeins crafted by Crochet By Bushra Noor"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1D21]/25 via-transparent to-transparent" />
              </div>

              {/* Floating Editorial Caption Card (static position, never shifts layout) */}
              <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 left-6 bg-[#FEFCF0]/95 backdrop-blur-md border border-[#E8DDD3] rounded-2xl px-4 py-3 shadow-[0_12px_32px_rgba(77,32,40,0.10)]">
                <div className="w-10 h-10 rounded-full bg-[#F5E9EA] flex items-center justify-center text-[#B85D6C] shrink-0">
                  <Heart className="w-4 h-4 fill-[#B85D6C]/25" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4D2028]">
                    Slow-Crafted Heirlooms
                  </p>
                  <p className="text-xs text-[#6B5357]">
                    Every loop shaped individually by hand
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
