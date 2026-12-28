import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Feather, Plus, X } from "lucide-react";
import { buildProductWhatsAppUrl } from "../config/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ProductModal({ product, inBag, onAddToBag, onClose }) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildProductWhatsAppUrl(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2F1D21]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FEFCF0] rounded-3xl border border-[#E8DDD3] shadow-[0_28px_70px_rgba(47,29,33,0.28)] overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FEFCF0]/90 border border-[#E8DDD3] text-[#4D2028] hover:bg-[#B85D6C] hover:text-[#FEFCF0] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="aspect-square w-full bg-[#F7F1E5] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details — Zero prices */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B85D6C]">
              {product.categoryName}
            </p>
            <h3
              id="product-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#2F1D21] leading-tight"
            >
              {product.name}
            </h3>
            <p className="mt-4 text-sm text-[#6B5357] leading-relaxed">
              {product.description}
            </p>

            {product.craftNote && (
              <div className="mt-5 p-4 rounded-2xl bg-[#F7F1E5] border border-[#E8DDD3]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                  <Feather className="w-3.5 h-3.5 text-[#B85D6C]" />
                  <span>Craftsmanship Notes</span>
                </div>
                <p className="mt-1.5 text-xs text-[#6B5357] leading-relaxed">
                  {product.craftNote}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order Now on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onAddToBag(product)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
            >
              {inBag ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Inquiry Bag</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add to Inquiry Bag</span>
                </>
              )}
            </button>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B85D6C] hover:text-[#8E3F4D] transition-colors"
            >
              <span>View Full Product Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
