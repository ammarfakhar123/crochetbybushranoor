import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import CollectionShowcase from "../components/CollectionShowcase";
import WhyChooseUs from "../components/WhyChooseUs";
import GallerySection from "../components/GallerySection";
import Reveal from "../components/Reveal";
import { CORE_PAGE_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

export default function AboutPage() {
  usePageSeo({
    title: CORE_PAGE_SEO.about.seoTitle,
    description: CORE_PAGE_SEO.about.metaDescription,
  });
  return (
    <>
      <PageHeader
        eyebrow="Our Story & Philosophy"
        title="Inside"
        accentTitle="Crochet By Bushra Noor"
        description="Born from a deep love for slow craftsmanship, tactile cotton yarns, and meaningful gifting — every piece in our studio is created entirely by hand."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Brand Story Feature */}
      <section className="py-16 sm:py-24 bg-[#FEFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[28px] border border-[#E8DDD3] bg-[#F7F1E5] shadow-[0_20px_50px_rgba(77,32,40,0.08)]">
                <img
                  src="/images/editorial-hands.webp"
                  alt="Artisan hands crocheting dusty rose yarn at Crochet By Bushra Noor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <img
                src="/logo.png"
                alt="Crochet By Bushra Noor"
                className="h-16 w-auto object-contain"
              />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] text-[#2F1D21] font-medium leading-tight">
                Artistry Stitched With{" "}
                <span className="italic text-[#B85D6C]">Patience &amp; Heart</span>
              </h2>
              <p className="text-sm sm:text-base text-[#6B5357] leading-relaxed">
                In a world of rushed, mass-produced goods, Crochet By Bushra
                Noor celebrates the quiet beauty of handmade work. Every rose
                petal, cardigan motif, baby bootie, and heirloom bunny begins as
                a single loop on a hook and takes shape through hours of
                attentive handwork.
              </p>
              <p className="text-sm sm:text-base text-[#6B5357] leading-relaxed">
                Because each order is discussed directly with you on WhatsApp,
                no two pieces feel impersonal. Whether you are choosing an
                everlasting floral bouquet or designing a bespoke gift hamper,
                we craft every detail to feel genuinely special.
              </p>
              <div className="pt-3 flex flex-wrap gap-3.5">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
                >
                  <span>Explore Creations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/custom-orders"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#B85D6C]/40 bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Request Custom Piece</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CollectionShowcase />

      <WhyChooseUs />

      <GallerySection />
    </>
  );
}
