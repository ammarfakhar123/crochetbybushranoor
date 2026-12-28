import { useState } from "react";
import { CATEGORIES } from "../data/categories";
import { buildCustomOrderWhatsAppUrl } from "../config/whatsapp";
import { YARN_COLOR_SWATCHES } from "../config/animationAssets";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";
import GiftBoxReveal from "./animations/GiftBoxReveal";
import FlowerColorPicker from "./animations/FlowerColorPicker";

export default function CustomOrderSection() {
  const [selectedCategory, setSelectedCategory] = useState(
    "Custom Handmade Gifts"
  );
  const [selectedSwatch, setSelectedSwatch] = useState(YARN_COLOR_SWATCHES[0]);
  const [customIdea, setCustomIdea] = useState("");

  const customWhatsappUrl = buildCustomOrderWhatsAppUrl({
    category: selectedCategory,
    colorPalette: `${selectedSwatch.name} (${selectedSwatch.hex})`,
    idea: customIdea,
  });

  return (
    <section
      id="custom-orders"
      className="py-20 sm:py-28 bg-[#4D2028] text-[#FEFCF0] relative overflow-hidden"
    >
      {/* Subtle decorative warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#B85D6C]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#F5E9EA]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Invitation + Animated Gift Box + Interactive Flower Color Picker */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#F5E9EA] text-[11px] font-semibold uppercase tracking-[0.18em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F0B6C0]" />
              <span>Bespoke Commissions Open</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.06] text-[#FEFCF0]">
              Dream It.{" "}
              <span className="italic text-[#F0B6C0] font-normal">
                We&apos;ll Crochet It.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#F5E9EA]/85 leading-relaxed max-w-xl">
              Have a special color palette, a sentimental flower bouquet, a
              made-to-measure cardigan, or a one-of-a-kind baby heirloom in
              mind? Share your vision with us and we&apos;ll craft it stitch by
              stitch, just for you.
            </p>

            {/* Animated Gift Box Reveal */}
            <GiftBoxReveal />

            {/* Interactive 6-Swatch Crochet Flower Color Picker */}
            <FlowerColorPicker
              selectedSwatch={selectedSwatch}
              onSelectSwatch={setSelectedSwatch}
            />
          </div>

          {/* Interactive Custom Request Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#FEFCF0] text-[#2F1D21] p-6 sm:p-9 border border-[#E8DDD3] shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#2F1D21]">
                Tell Us About Your Piece
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6B5357]">
                Select your preferences below — your chosen yarn shade and note
                will open pre-filled in WhatsApp.
              </p>

              <div className="mt-6 space-y-5">
                {/* Category Select */}
                <div>
                  <label
                    htmlFor="custom-category"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2"
                  >
                    Category
                  </label>
                  <select
                    id="custom-category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#E8DDD3] text-sm text-[#2F1D21] focus:outline-none focus:border-[#B85D6C]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selected Yarn Color Display synced with Flower Color Picker */}
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2">
                    Chosen Yarn Color
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {YARN_COLOR_SWATCHES.map((swatch) => {
                      const active = swatch.id === selectedSwatch.id;
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => setSelectedSwatch(swatch)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#B85D6C] text-[#FEFCF0]"
                              : "bg-[#F7F1E5] text-[#4D2028] hover:bg-[#F5E9EA]"
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Idea Note */}
                <div>
                  <label
                    htmlFor="custom-idea"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2"
                  >
                    Your Idea or Inspiration (Optional)
                  </label>
                  <textarea
                    id="custom-idea"
                    rows={3}
                    value={customIdea}
                    onChange={(e) => setCustomIdea(e.target.value)}
                    placeholder="e.g., A bouquet of 7 dusty-rose tulips with a baby-pink ribbon for an anniversary gift..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#E8DDD3] text-sm text-[#2F1D21] placeholder:text-[#967E82] focus:outline-none focus:border-[#B85D6C] resize-none"
                  />
                </div>

                <a
                  href={customWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors duration-200 shadow-[0_12px_26px_rgba(184,93,108,0.28)]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Order Your Custom Piece</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
