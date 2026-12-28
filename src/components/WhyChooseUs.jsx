import { Award, Gift, Heart, Palette, Scissors } from "lucide-react";
import Reveal from "./Reveal";

const PILLARS = [
  {
    icon: Heart,
    title: "Handmade With Love",
    description:
      "Every loop, petal, and seam is crocheted individually by hand — never mass-produced, always filled with warmth.",
  },
  {
    icon: Award,
    title: "Unique Designs",
    description:
      "Thoughtfully composed silhouettes and harmonious color palettes that elevate handmade crochet into timeless keepsakes.",
  },
  {
    icon: Scissors,
    title: "Attention To Detail",
    description:
      "From tidy hidden ends and soft premium cotton yarns to delicate brass clasps and ribbons, finishing matters.",
  },
  {
    icon: Palette,
    title: "Custom Orders",
    description:
      "Choose your favorite yarn shades, sizes, bouquet stems, or personal touches — tailored directly with you on WhatsApp.",
  },
  {
    icon: Gift,
    title: "Perfect For Gifting",
    description:
      "Thoughtfully wrapped for birthdays, weddings, baby showers, Eid, and heartfelt milestones that deserve something lasting.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24 bg-[#FEFCF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D6C] mb-3">
            The Bushra Noor Promise
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
            Why Choose <span className="italic text-[#B85D6C]">Our Atelier</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 60}>
                <div className="h-full rounded-2xl bg-[#FFFDF8] border border-[#E8DDD3] p-6 text-center hover:border-[#B85D6C]/50 hover:shadow-[0_12px_28px_rgba(77,32,40,0.06)] transition-all duration-300 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#2F1D21]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] text-[#6B5357] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
