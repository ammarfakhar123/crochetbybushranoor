import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ProductShowcase({
  activeCategory,
  onSelectCategory,
  bagItems,
  onAddToBag,
  onQuickView,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllInDefault, setShowAllInDefault] = useState(false);

  const bagIds = useMemo(
    () => new Set(bagItems.map((entry) => entry.product.id)),
    [bagItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query);

      if (!matchesCategory || !matchesQuery) return false;

      if (activeCategory === "all" && !query && !showAllInDefault) {
        return product.featured;
      }
      return true;
    });
  }, [activeCategory, searchQuery, showAllInDefault]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section id="shop" className="py-20 sm:py-24 bg-[#FEFCF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] mb-3">
              {activeCategory === "all"
                ? "Curated Handmade Creations"
                : activeCategoryObj?.name}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
              {activeCategory === "all" ? (
                <>
                  Featured <span className="italic text-[#B85D6C]">Products</span>
                </>
              ) : (
                activeCategoryObj?.shortName
              )}
            </h2>
            <p className="mt-3 text-[#6B5357] text-sm sm:text-base leading-relaxed">
              Every piece is crocheted to order in your preferred colors. Tap{" "}
              <span className="font-medium text-[#4D2028]">Order Now</span> on
              any item to message us directly on WhatsApp, or add favorites to
              your Inquiry Bag.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#967E82] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bouquets, bags, plushies..."
              aria-label="Search crochet products"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[#FFFDF8] border border-[#E8DDD3] text-sm text-[#2F1D21] placeholder:text-[#967E82] focus:outline-none focus:border-[#B85D6C] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#967E82] hover:text-[#4D2028] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mb-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#967E82] pr-2 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter:
          </span>

          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer ${
              activeCategory === "all"
                ? "bg-[#4D2028] text-[#FEFCF0]"
                : "bg-[#FFFDF8] border border-[#E8DDD3] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C]"
            }`}
          >
            All Categories
          </button>

          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                activeCategory === category.id
                  ? "bg-[#B85D6C] text-[#FEFCF0]"
                  : "bg-[#FFFDF8] border border-[#E8DDD3] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C]"
              }`}
            >
              {category.shortName}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inBag={bagIds.has(product.id)}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-3xl bg-[#F7F1E5] border border-[#E8DDD3]">
            <p className="font-display text-2xl text-[#2F1D21]">
              No matching creations found
            </p>
            <p className="mt-2 text-sm text-[#6B5357]">
              Try another search term or ask us to crochet your custom idea.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onSelectCategory("all");
              }}
              className="mt-5 inline-flex items-center px-6 py-2.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Toggle Show All vs Featured when browsing All Categories */}
        {activeCategory === "all" && !searchQuery && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAllInDefault((prev) => !prev)}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-[#B85D6C] text-[#4D2028] hover:bg-[#B85D6C] hover:text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer"
            >
              {showAllInDefault
                ? "Show Featured Selection"
                : `Explore All ${PRODUCTS.length} Handmade Pieces`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
