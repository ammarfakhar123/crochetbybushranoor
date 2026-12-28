import { Link } from "react-router-dom";
import { Check, Eye, Plus } from "lucide-react";
import { buildProductWhatsAppUrl } from "../config/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";
import TiltCard from "./interactions/TiltCard";

export default function ProductCard({
  product,
  inBag,
  onAddToBag,
  onQuickView,
}) {
  const whatsappUrl = buildProductWhatsAppUrl(product);

  return (
    <TiltCard>
      <article
        id={`product-${product.id}`}
        className="group bg-[#FFFDF8] rounded-xl sm:rounded-2xl border border-[#E8DDD3] hover:border-[#B85D6C]/50 hover:shadow-[0_16px_36px_rgba(77,32,40,0.08)] transition-all duration-300 flex flex-col overflow-hidden h-full"
      >
      {/* Image Frame — Fixed aspect ratio prevents any layout shift */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F7F1E5]">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full focus:outline-none"
        >
          <img
            src={product.image}
            alt={product.name}
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>

        {/* Subtle Category Pill */}
        <Link
          to={`/categories/${product.category}`}
          className="absolute top-2 left-2 sm:top-3 sm:left-3 max-w-[70%] truncate px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#FEFCF0]/92 backdrop-blur-sm border border-[#E8DDD3]/80 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4D2028] hover:text-[#B85D6C] transition-colors"
        >
          {product.categoryName.replace(/^Crochet\s+/i, "")}
        </Link>

        {/* Quick View Icon Button */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FEFCF0]/92 backdrop-blur-sm border border-[#E8DDD3] text-[#4D2028] hover:bg-[#B85D6C] hover:text-[#FEFCF0] hover:border-[#B85D6C] flex items-center justify-center transition-colors duration-200 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Product Info — Strictly zero prices anywhere; tuned for crisp 2-col mobile */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col">
        <Link
          to={`/product/${product.id}`}
          className="text-left focus:outline-none"
        >
          <h3 className="font-display text-base sm:text-xl lg:text-[22px] font-semibold text-[#2F1D21] group-hover:text-[#B85D6C] transition-colors leading-snug line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-[13px] text-[#6B5357] leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Actions */}
        <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-[#E8DDD3]/70 flex items-center gap-1.5 sm:gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-[10px] sm:text-xs font-semibold tracking-[0.06em] sm:tracking-[0.08em] uppercase hover:bg-[#8E3F4D] transition-colors duration-200 whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span>Order Now</span>
          </a>

          <button
            type="button"
            onClick={() => onAddToBag(product)}
            title={inBag ? "Added to Inquiry Bag" : "Add to Inquiry Bag"}
            aria-label={
              inBag
                ? `${product.name} added to Inquiry Bag`
                : `Add ${product.name} to Inquiry Bag`
            }
            className={`inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border transition-colors duration-200 shrink-0 cursor-pointer ${
              inBag
                ? "bg-[#F5E9EA] border-[#B85D6C] text-[#8E3F4D]"
                : "bg-[#FEFCF0] border-[#E8DDD3] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C]"
            }`}
          >
            {inBag ? (
              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            ) : (
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            )}
          </button>
        </div>
      </div>
      </article>
    </TiltCard>
  );
}
