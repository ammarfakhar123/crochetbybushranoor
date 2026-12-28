import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import Reveal from "./Reveal";

export default function CategorySection({ showHeaderLink = true }) {
  return (
    <section
      id="categories"
      className="py-20 sm:py-24 bg-[#F7F1E5] border-b border-[#E8DDD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] mb-3">
              Curated Departments
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
              Shop By <span className="italic text-[#B85D6C]">Categories</span>
            </h2>
            <p className="mt-3 text-[#6B5357] text-sm sm:text-base leading-relaxed">
              Explore twelve thoughtfully handcrafted crochet collections — from
              everlasting floral bouquets and artisanal bags to nursery keepsakes
              and personalized gifts.
            </p>
          </div>
          {showHeaderLink && (
            <Link
              to="/categories"
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4D2028] hover:text-[#B85D6C] border-b border-[#4D2028]/30 hover:border-[#B85D6C] pb-1 transition-colors"
            >
              <span>Browse All Departments</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((category, index) => (
            <Reveal key={category.id} delay={(index % 4) * 55}>
              <Link
                to={`/categories/${category.id}`}
                className="group w-full text-left rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#E8DDD3] hover:border-[#B85D6C]/60 hover:shadow-[0_14px_30px_rgba(77,32,40,0.08)] transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F5E9EA]/50">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1D21]/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FEFCF0]/90 backdrop-blur-sm text-[#4D2028] group-hover:bg-[#B85D6C] group-hover:text-[#FEFCF0] flex items-center justify-center transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#2F1D21] group-hover:text-[#B85D6C] transition-colors leading-snug">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#6B5357] leading-relaxed line-clamp-2">
                      {category.tagline}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
