import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

export default function FeaturedCarousel({
  products,
  bagIds,
  onAddToBag,
  onQuickView,
}) {
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FEFCF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] mb-3">
              Curated Highlights
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
              Featured <span className="italic text-[#B85D6C]">Products</span>
            </h2>
            <p className="mt-3 text-[#6B5357] text-sm sm:text-base leading-relaxed">
              Swipe through our most-loved handmade creations or explore the
              full catalog. Every piece is crafted to order via WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Previous featured products"
                className="w-10 h-10 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Next featured products"
                className="w-10 h-10 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#B85D6C] text-[#4D2028] hover:bg-[#B85D6C] hover:text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>Shop All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Horizontal Snap Carousel */}
        <div
          ref={trackRef}
          className="flex gap-3 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-1 px-1"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[48%] sm:w-[46%] md:w-[31%] lg:w-[24%]"
            >
              <ProductCard
                product={product}
                inBag={bagIds.has(product.id)}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
