import YarnScroll from "../components/animations/YarnScroll";
import YarnBasketCategories from "../components/animations/YarnBasketCategories";
import FeaturedCarousel from "../components/FeaturedCarousel";
import CollectionShowcase from "../components/CollectionShowcase";
import WhyChooseUs from "../components/WhyChooseUs";
import CustomOrderSection from "../components/CustomOrderSection";
import GallerySection from "../components/GallerySection";
import { PRODUCTS } from "../data/products";
import { CORE_PAGE_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

export default function HomePage({ bagItems, onAddToBag, onQuickView }) {
  usePageSeo({
    title: CORE_PAGE_SEO.home.seoTitle,
    description: CORE_PAGE_SEO.home.metaDescription,
  });

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const bagIds = new Set(bagItems.map((entry) => entry.product.id));

  return (
    <>
      <YarnScroll />

      <YarnBasketCategories showHeaderLink />

      <FeaturedCarousel
        products={featuredProducts}
        bagIds={bagIds}
        onAddToBag={onAddToBag}
        onQuickView={onQuickView}
      />

      <CollectionShowcase limit={2} />

      <WhyChooseUs />

      <CustomOrderSection />

      <GallerySection />
    </>
  );
}
