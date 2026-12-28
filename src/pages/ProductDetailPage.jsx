import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Feather,
  Gift,
  Heart,
  Minus,
  Plus,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "../data/products";
import { YARN_COLOR_SWATCHES } from "../config/animationAssets";
import { WHATSAPP_NUMBER } from "../config/whatsapp";
import WhatsAppIcon from "../components/WhatsAppIcon";
import ProductCard from "../components/ProductCard";
import usePageSeo from "../hooks/usePageSeo";

export default function ProductDetailPage({
  bagItems,
  onAddToBag,
  onQuickView,
}) {
  const { productId } = useParams();
  const product = PRODUCTS.find((p) => p.id === productId);

  usePageSeo({
    title: product
      ? `${product.name} | Crochet By Bushra Noor`.slice(0, 60)
      : "Handmade Creation | Crochet By Bushra Noor",
    description: product
      ? `${product.description} Custom colors available. Order directly on WhatsApp.`.slice(0, 155)
      : "Explore handmade crochet creations crafted to order by Crochet By Bushra Noor.",
  });

  const [selectedSwatch, setSelectedSwatch] = useState(YARN_COLOR_SWATCHES[0]);
  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(true);
  const [customNote, setCustomNote] = useState("");
  const [activeTab, setActiveTab] = useState("craft");
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const sameCat = PRODUCTS.filter(
      (p) => p.category === product.category && p.image !== product.image
    ).map((p) => p.image);
    const extras = [
      product.image,
      ...sameCat,
      "/images/editorial-hands.webp",
      "/images/hero-atelier.webp",
    ];
    return Array.from(new Set(extras)).slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <section className="py-24 bg-[#FEFCF0] text-center px-4">
        <h1 className="font-display text-4xl text-[#2F1D21]">
          Creation Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6B5357]">
          We couldn&apos;t find this crochet piece. Explore our full collection
          instead.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
      </section>
    );
  }

  const inBag = bagItems.some((entry) => entry.product.id === product.id);
  const bagIds = new Set(bagItems.map((entry) => entry.product.id));

  const buildDetailedWhatsAppUrl = () => {
    const cleanNum =
      WHATSAPP_NUMBER === "ADD_NUMBER_LATER"
        ? WHATSAPP_NUMBER
        : WHATSAPP_NUMBER.replace(/[^\d]/g, "");
    const shareUrl =
      typeof window !== "undefined" && window.location.origin
        ? `${window.location.origin}/product/${product.id}`
        : "";

    const lines = [
      `Hi! I'm interested in ordering ${product.name}. Please share the details.`,
      `Category: ${product.categoryName}`,
      `Preferred Yarn Color: ${selectedSwatch.name}`,
      `Quantity: ${quantity}`,
      `Gift Wrapping: ${giftWrap ? "Yes, please include ribbon gift wrapping" : "Standard packaging"}`,
    ];
    if (customNote.trim()) {
      lines.push(`Personalization / Note: ${customNote.trim()}`);
    }
    if (shareUrl) {
      lines.push(`Product Link: ${shareUrl}`);
    }
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  )
    .concat(
      PRODUCTS.filter(
        (p) =>
          p.id !== product.id && p.category !== product.category && p.featured
      )
    )
    .slice(0, 4);

  const mainImage = galleryImages[activeImageIdx] || product.image;

  return (
    <section className="py-10 sm:py-16 bg-[#FEFCF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#6B5357]"
        >
          <Link to="/" className="hover:text-[#B85D6C] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#967E82]" />
          <Link to="/shop" className="hover:text-[#B85D6C] transition-colors">
            Shop All
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#967E82]" />
          <Link
            to={`/categories/${product.category}`}
            className="hover:text-[#B85D6C] transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#967E82]" />
          <span className="text-[#4D2028] font-medium">{product.name}</span>
        </nav>

        {/* Main Single Product Layout — Strictly zero prices anywhere */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-square w-full overflow-hidden rounded-[28px] border border-[#E8DDD3] bg-[#F7F1E5] shadow-[0_20px_50px_rgba(77,32,40,0.08)]">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`aspect-square overflow-hidden rounded-2xl border transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? "border-[#B85D6C] ring-2 ring-[#B85D6C]/25"
                        : "border-[#E8DDD3] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Customization & WhatsApp Ordering */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Link
                to={`/categories/${product.category}`}
                className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] hover:text-[#8E3F4D] transition-colors"
              >
                {product.categoryName}
              </Link>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-[1.08]">
                {product.name}
              </h1>
            </div>

            <p className="text-base text-[#6B5357] leading-relaxed">
              {product.description}
            </p>

            {/* Preferred Yarn Color Picker */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D2028] mb-2.5">
                Preferred Yarn Color:{" "}
                <span className="text-[#B85D6C]">{selectedSwatch.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {YARN_COLOR_SWATCHES.map((swatch) => {
                  const active = swatch.id === selectedSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedSwatch(swatch)}
                      title={swatch.name}
                      aria-label={`Choose ${swatch.name}`}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                        active
                          ? "border-[#B85D6C] bg-[#F5E9EA] text-[#4D2028]"
                          : "border-[#E8DDD3] bg-[#FFFDF8] text-[#6B5357] hover:border-[#B85D6C]/60"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Gift Wrapping Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D2028] mb-2">
                  Quantity
                </span>
                <div className="inline-flex items-center rounded-full border border-[#E8DDD3] bg-[#FFFDF8] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[#4D2028] hover:bg-[#F5E9EA] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-[#2F1D21]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[#4D2028] hover:bg-[#F5E9EA] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D2028] mb-2">
                  Presentation
                </span>
                <button
                  type="button"
                  onClick={() => setGiftWrap((prev) => !prev)}
                  className={`w-full px-4 py-2.5 rounded-full border text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    giftWrap
                      ? "bg-[#F5E9EA] border-[#B85D6C] text-[#4D2028]"
                      : "bg-[#FFFDF8] border-[#E8DDD3] text-[#6B5357]"
                  }`}
                >
                  <Gift className="w-3.5 h-3.5 text-[#B85D6C]" />
                  <span>
                    {giftWrap ? "Ribbon Gift Wrap Included" : "Add Gift Wrapping"}
                  </span>
                </button>
              </div>
            </div>

            {/* Optional Custom Note */}
            <div>
              <label
                htmlFor="product-custom-note"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D2028] mb-2"
              >
                Custom Size or Personal Note (Optional)
              </label>
              <input
                id="product-custom-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="e.g., Add initials 'A & B' or gift card message..."
                className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#E8DDD3] text-sm text-[#2F1D21] placeholder:text-[#967E82] focus:outline-none focus:border-[#B85D6C]"
              />
            </div>

            {/* Primary Order Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
              <a
                href={buildDetailedWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors shadow-[0_12px_26px_rgba(184,93,108,0.25)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order Now on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onAddToBag(product)}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[#B85D6C]/40 bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
              >
                {inBag ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>In Inquiry Bag</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>

            {/* Product Details Tabs */}
            <div className="pt-4 border-t border-[#E8DDD3]">
              <div className="flex gap-5 border-b border-[#E8DDD3] mb-4">
                {[
                  { id: "craft", label: "Craftsmanship" },
                  { id: "shipping", label: "Shipping & COD" },
                  { id: "care", label: "Care Guide" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-2.5 text-xs font-semibold uppercase tracking-[0.14em] border-b-2 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? "border-[#B85D6C] text-[#4D2028]"
                        : "border-transparent text-[#967E82] hover:text-[#4D2028]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "craft" && (
                <div className="text-sm text-[#6B5357] leading-relaxed space-y-2">
                  <p className="flex items-start gap-2.5">
                    <Feather className="w-4 h-4 text-[#B85D6C] mt-0.5 shrink-0" />
                    <span>
                      {product.craftNote ||
                        "100% handcrafted to order using soft, high-grade cotton yarn with meticulous hidden-end finishing."}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Heart className="w-4 h-4 text-[#B85D6C] mt-0.5 shrink-0" />
                    <span>
                      Each piece is made individually by hand at Crochet By
                      Bushra Noor, making every creation one of a kind.
                    </span>
                  </p>
                </div>
              )}

              {activeTab === "shipping" && (
                <div className="text-sm text-[#6B5357] leading-relaxed space-y-2">
                  <p className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#B85D6C] mt-0.5 shrink-0" />
                    <span>
                      <strong>Worldwide Shipping</strong> — Carefully packed
                      and shipped internationally.
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Gift className="w-4 h-4 text-[#B85D6C] mt-0.5 shrink-0" />
                    <span>
                      <strong>🇵🇰 COD Across Pakistan</strong> — Cash on
                      delivery available nationwide with optional satin ribbon
                      gift wrapping.
                    </span>
                  </p>
                </div>
              )}

              {activeTab === "care" && (
                <p className="text-sm text-[#6B5357] leading-relaxed">
                  Gently hand wash in cool water with mild detergent and lay
                  flat on a clean towel to air dry. Avoid wringing or direct
                  high heat so the handmade crochet stitches keep their natural
                  shape and softness for years.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Creations */}
        <div className="mt-20 pt-16 border-t border-[#E8DDD3]">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] mb-2">
                You May Also Love
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2F1D21] font-medium">
                More Handmade{" "}
                <span className="italic text-[#B85D6C]">Creations</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85D6C] hover:text-[#8E3F4D]"
            >
              Shop All →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                inBag={bagIds.has(item.id)}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
