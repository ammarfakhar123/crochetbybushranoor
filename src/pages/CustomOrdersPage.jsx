import { Heart, MessageCircle, Palette } from "lucide-react";
import PageHeader from "../components/PageHeader";
import CustomOrderSection from "../components/CustomOrderSection";
import Reveal from "../components/Reveal";
import { CORE_PAGE_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

const PROCESS_STEPS = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Share Your Vision",
    description:
      "Tell us what you are dreaming of — a custom flower bouquet, a tailored cardigan, a nursery keepsake, or a personalized gift box.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Choose Yarns & Details",
    description:
      "Together on WhatsApp, we finalize your preferred color palette, measurements, ribbon accents, and crafting timeline.",
  },
  {
    number: "03",
    icon: Heart,
    title: "Crafted By Hand For You",
    description:
      "Your piece is crocheted stitch by stitch with meticulous finishing and wrapped carefully so it arrives ready to treasure or gift.",
  },
];

export default function CustomOrdersPage() {
  usePageSeo({
    title: CORE_PAGE_SEO.customOrders.seoTitle,
    description: CORE_PAGE_SEO.customOrders.metaDescription,
  });
  return (
    <>
      <PageHeader
        eyebrow="Bespoke Commissions"
        title="Dream It."
        accentTitle="We'll Crochet It."
        description="Every custom creation is made to order in your chosen colors, sizes, and style. Follow three effortless steps to bring your handmade idea to life."
        breadcrumbs={[{ label: "Custom Orders" }]}
      />

      {/* 3-Step Bespoke Process */}
      <section className="py-16 sm:py-20 bg-[#FEFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 70}>
                  <div className="h-full rounded-3xl bg-[#FFFDF8] border border-[#E8DDD3] p-7 sm:p-8 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-12 h-12 rounded-2xl bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-display text-3xl text-[#B85D6C]/45 font-semibold">
                        {step.number}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#2F1D21]">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#6B5357] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CustomOrderSection />
    </>
  );
}
