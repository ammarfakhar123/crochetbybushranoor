import { useState } from "react";
import { Instagram, X } from "lucide-react";
import { GALLERY_ITEMS } from "../data/products";
import { BRAND_CONTACT, buildGeneralWhatsAppUrl } from "../config/whatsapp";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section className="py-20 sm:py-24 bg-[#FEFCF0] border-b border-[#E8DDD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D6C] mb-3">
              Lookbook &amp; Community
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
              From Our{" "}
              <span className="italic text-[#B85D6C]">Crochet Journal</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B5357] leading-relaxed">
              A glimpse into recent handmade orders, delicate yarn pairings, and
              sunlit studio moments at {BRAND_CONTACT.instagramHandle}.
            </p>
          </div>

          <a
            href={BRAND_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>{BRAND_CONTACT.instagramHandle}</span>
          </a>
        </Reveal>

        {/* Pinterest-Inspired Masonry Editorial Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#E8DDD3] bg-[#F7F1E5] text-left cursor-pointer focus:outline-none"
            >
              <div
                className={`w-full overflow-hidden ${
                  item.tall ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#2F1D21]/70 via-[#2F1D21]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5E9EA]">
                  {item.category}
                </span>
                <span className="font-display text-lg text-[#FEFCF0] leading-snug mt-0.5">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F1D21]/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl overflow-hidden bg-[#FEFCF0] border border-[#E8DDD3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close gallery preview"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#FEFCF0]/90 text-[#4D2028] hover:bg-[#B85D6C] hover:text-[#FEFCF0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-square w-full bg-[#F7F1E5]">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B85D6C]">
                  {selectedItem.category}
                </p>
                <h3 className="font-display text-2xl text-[#2F1D21] font-medium">
                  {selectedItem.title}
                </h3>
              </div>
              <a
                href={buildGeneralWhatsAppUrl(
                  `Hi! I'm interested in ordering a handmade piece inspired by "${selectedItem.title}". Please share the details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#8E3F4D] transition-colors shrink-0"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Inquire</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
