import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { buildBagWhatsAppUrl } from "../config/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function InquiryBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  if (!open) return null;

  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const whatsappUrl = buildBagWhatsAppUrl(items);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2F1D21]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Inquiry Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FEFCF0] border-l border-[#E8DDD3] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8DDD3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B85D6C]" />
            <h2 className="font-display text-2xl font-medium text-[#2F1D21]">
              Your Inquiry Bag
            </h2>
            {totalCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#F5E9EA] text-[#8E3F4D] text-xs font-semibold">
                {totalCount}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Inquiry Bag"
            className="w-9 h-9 rounded-full border border-[#E8DDD3] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="font-display text-2xl text-[#2F1D21]">
                Your bag is currently empty
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#6B5357] max-w-xs leading-relaxed">
                Add your favorite crochet creations to send a single combined
                order inquiry directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-3 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors cursor-pointer"
              >
                Explore Creations
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#E8DDD3]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#F7F1E5]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B85D6C] truncate">
                        {product.categoryName}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#2F1D21] leading-snug">
                        {product.name}
                      </h3>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E8DDD3] bg-[#FEFCF0]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#4D2028] hover:text-[#B85D6C] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#2F1D21]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, quantity + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#4D2028] hover:text-[#B85D6C] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#967E82] hover:text-[#B85D6C] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — Strictly WhatsApp Order Inquiry, no fake checkout or prices */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#E8DDD3] bg-[#F7F1E5] space-y-3">
            <p className="text-xs text-[#6B5357] leading-relaxed">
              Send your selected items directly to our studio on WhatsApp to
              confirm custom colors, delivery details, and crafting timeline.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order All via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-2 text-xs font-medium text-[#6B5357] hover:text-[#4D2028] transition-colors cursor-pointer"
            >
              Clear Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
