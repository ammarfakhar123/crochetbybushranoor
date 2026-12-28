import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { EDITORIAL_COLLECTIONS } from "../data/products";
import Reveal from "./Reveal";

export default function CollectionShowcase({ limit }) {
  const items = limit
    ? EDITORIAL_COLLECTIONS.slice(0, limit)
    : EDITORIAL_COLLECTIONS;

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F7F1E5] border-y border-[#E8DDD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D6C] mb-3">
            The Handmade Collection Showcase
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#2F1D21] font-medium leading-tight">
            Crafted Slowly,{" "}
            <span className="italic text-[#B85D6C]">Treasured Forever</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6B5357] leading-relaxed">
            Step inside the textures, warmth, and artistry behind Crochet By
            Bushra Noor. Every piece is made by hand to honor the beauty of
            slow craft.
          </p>
        </Reveal>

        <div className="space-y-20 sm:space-y-28">
          {items.map((collection, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={collection.id}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Editorial Photo */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-[#E8DDD3] bg-[#FEFCF0] shadow-[0_20px_48px_rgba(77,32,40,0.08)]">
                      <img
                        src={collection.image}
                        alt={collection.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  {/* Editorial Story */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reverse ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C]">
                      {collection.eyebrow}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-[44px] text-[#2F1D21] font-medium leading-[1.1]">
                      {collection.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#6B5357] leading-relaxed">
                      {collection.description}
                    </p>

                    <ul className="space-y-2.5 pt-2">
                      {collection.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#4D2028]"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4">
                      <Link
                        to={`/categories/${collection.categoryId}`}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4D2028] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#B85D6C] transition-colors duration-200"
                      >
                        <span>{collection.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
