import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import { CORE_PAGE_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

export default function CategoriesPage() {
  usePageSeo({
    title: CORE_PAGE_SEO.categories.seoTitle,
    description: CORE_PAGE_SEO.categories.metaDescription,
  });
  return (
    <>
      <PageHeader
        eyebrow="Twelve Artisanal Departments"
        title="Explore By"
        accentTitle="Category"
        description="Discover the full range of Crochet By Bushra Noor — from forever flowers and structured bags to heirloom nursery sets and bespoke gifts."
        breadcrumbs={[{ label: "Categories" }]}
      />

      <section className="py-16 sm:py-20 bg-[#FEFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CATEGORIES.map((category, index) => {
              const count = PRODUCTS.filter(
                (p) => p.category === category.id
              ).length;

              return (
                <Reveal key={category.id} delay={(index % 3) * 60}>
                  <Link
                    to={`/categories/${category.id}`}
                    className="group rounded-3xl overflow-hidden bg-[#FFFDF8] border border-[#E8DDD3] hover:border-[#B85D6C]/60 hover:shadow-[0_18px_40px_rgba(77,32,40,0.09)] transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F1E5]">
                      <img
                        src={category.image}
                        alt={category.name}
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FEFCF0]/92 backdrop-blur-sm border border-[#E8DDD3] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                        {count} {count === 1 ? "Piece" : "Pieces"}
                      </span>
                      <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FEFCF0]/92 backdrop-blur-sm text-[#4D2028] group-hover:bg-[#B85D6C] group-hover:text-[#FEFCF0] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-[#2F1D21] group-hover:text-[#B85D6C] transition-colors leading-snug">
                          {category.name}
                        </h2>
                        <p className="mt-2 text-sm text-[#6B5357] leading-relaxed">
                          {category.tagline}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#B85D6C]">
                        <span>Explore Collection</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
