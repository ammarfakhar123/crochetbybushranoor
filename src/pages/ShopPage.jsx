import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import { CORE_PAGE_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

export default function ShopPage({ bagItems, onAddToBag, onQuickView }) {
  usePageSeo({
    title: CORE_PAGE_SEO.shop.seoTitle,
    description: CORE_PAGE_SEO.shop.metaDescription,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const [searchQuery, setSearchQuery] = useState("");

  const bagIds = useMemo(
    () => new Set(bagItems.map((entry) => entry.product.id)),
    [bagItems]
  );

  const handleSelectCategory = (categoryId) => {
    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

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
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Complete Handmade Catalog"
        title={activeCategoryObj ? activeCategoryObj.shortName : "Shop All"}
        accentTitle={activeCategoryObj ? "" : "Creations"}
        description="Browse every handmade crochet piece across all twelve categories. Order any item directly via WhatsApp or collect favorites in your Inquiry Bag."
        breadcrumbs={[{ label: "Shop All" }]}
      />

      <section className="py-14 sm:py-20 bg-[#FEFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Toolbar: Search + Result Count */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <p className="text-xs uppercase tracking-[0.16em] text-[#6B5357]">
              Showing{" "}
              <span className="font-semibold text-[#4D2028]">
                {filteredProducts.length}
              </span>{" "}
              handmade {filteredProducts.length === 1 ? "creation" : "creations"}
            </p>

            <div className="relative w-full md:w-80">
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
          </div>

          {/* Category Filter Pills */}
          <div className="mb-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#967E82] pr-2 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter:
            </span>

            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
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
                onClick={() => handleSelectCategory(category.id)}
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

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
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
                Try clearing your search or explore another crochet department.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  handleSelectCategory("all");
                }}
                className="mt-5 inline-flex items-center px-6 py-2.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
