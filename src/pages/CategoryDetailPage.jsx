import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import { buildCustomOrderWhatsAppUrl } from "../config/whatsapp";
import { CATEGORY_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

export default function CategoryDetailPage({
  bagItems,
  onAddToBag,
  onQuickView,
}) {
  const { categoryId } = useParams();
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const seo = CATEGORY_SEO[categoryId];

  usePageSeo({
    title: seo?.seoTitle || (category ? `${category.name} | Crochet By Bushra Noor` : "Category | Crochet By Bushra Noor"),
    description: seo?.metaDescription || category?.tagline || "",
  });

  if (!category) {
    return (
      <section className="py-24 bg-[#FEFCF0] text-center px-4">
        <h1 className="font-display text-4xl text-[#2F1D21]">
          Category Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6B5357]">
          The collection you&apos;re looking for could not be found.
        </p>
        <Link
          to="/categories"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Categories</span>
        </Link>
      </section>
    );
  }

  const categoryProducts = PRODUCTS.filter((p) => p.category === category.id);
  const bagIds = new Set(bagItems.map((entry) => entry.product.id));
  const otherCategories = CATEGORIES.filter((c) => c.id !== category.id).slice(
    0,
    4
  );

  return (
    <>
      <PageHeader
        eyebrow="Handmade Department"
        title={category.name}
        description={category.tagline}
        breadcrumbs={[
          { label: "Categories", to: "/categories" },
          { label: category.shortName },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[#FEFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inBag={bagIds.has(product.id)}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            ))}
          </div>

          {/* Category-Specific Custom Request Banner */}
          <div className="mt-16 rounded-3xl bg-[#4D2028] text-[#FEFCF0] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0B6C0] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F0B6C0]" />
                <span>Custom Made In This Category</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium">
                Want a bespoke piece in {category.shortName}?
              </h2>
              <p className="mt-2 text-sm text-[#F5E9EA]/80 leading-relaxed">
                Send us your preferred yarn shades, sizing, or inspiration
                photos on WhatsApp and we&apos;ll craft it just for you.
              </p>
            </div>
            <a
              href={buildCustomOrderWhatsAppUrl({ category: category.name })}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start lg:self-auto inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Request Custom Piece</span>
            </a>
          </div>

          {/* Explore Other Categories */}
          <div className="mt-20 pt-14 border-t border-[#E8DDD3]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl text-[#2F1D21] font-medium">
                More <span className="italic text-[#B85D6C]">Departments</span>
              </h2>
              <Link
                to="/categories"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85D6C] hover:text-[#8E3F4D]"
              >
                View All 12 →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {otherCategories.map((other) => (
                <Link
                  key={other.id}
                  to={`/categories/${other.id}`}
                  className="group rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#E8DDD3] hover:border-[#B85D6C]/60 transition-colors"
                >
                  <div className="aspect-square overflow-hidden bg-[#F7F1E5]">
                    <img
                      src={other.image}
                      alt={other.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-semibold text-[#2F1D21] group-hover:text-[#B85D6C] transition-colors">
                      {other.shortName}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
