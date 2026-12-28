/**
 * Centralized Animation Assets Config
 * -----------------------------------
 * Drop transparent PNG/WebP cutouts into `public/images/animations/`
 * and set `useCustomAsset: true` for any slot you want to swap from
 * the built-in photographic/layered artwork to your own transparent cutouts.
 */
export const ANIMATION_ASSETS = {
  hero: {
    useCustomAsset: false,
    yarnBall: "/images/animations/yarn-ball-placeholder.png",
    crochetHook: "/images/animations/crochet-hook-placeholder.png",
    crochetFlower: "/images/animations/crochet-flower-placeholder.png",
    bouquetWrap: "/images/animations/bouquet-wrap-placeholder.png",
    leaves: "/images/animations/crochet-leaves-placeholder.png",
  },
  babyFrock: {
    useCustomAsset: false,
    /**
     * Replace with your real transparent PNG photo of the crochet baby frock.
     * Until `useCustomAsset` is set to `true`, the component uses `fallbackPhoto`
     * with a soft organic frame so real crochet photography is revealed row by row.
     */
    frockPhoto: "/images/animations/baby-frock-cutout.png",
    fallbackPhoto: "/images/cat-baby.webp",
    crochetHook: "/images/animations/crochet-hook-placeholder.png",
    yarnBall: "/images/animations/yarn-ball-placeholder.png",
    crochetFlower: "/images/animations/crochet-flower-placeholder.png",
    waistBow: "/images/animations/waist-ribbon-bow-placeholder.png",
  },
  categories: {
    useCustomAsset: false,
    yarnBasket: "/images/animations/yarn-basket-placeholder.png",
  },
  customOrders: {
    useCustomAsset: false,
    giftBoxBase: "/images/animations/gift-box-base-placeholder.png",
    giftBoxLid: "/images/animations/gift-box-lid-placeholder.png",
    floatingHeart: "/images/animations/floating-heart-placeholder.png",
    floatingFlower: "/images/animations/floating-flower-placeholder.png",
    floatingMiniBear: "/images/animations/floating-bear-placeholder.png",
  },
};

export const YARN_COLOR_SWATCHES = [
  {
    id: "dusty-rose",
    name: "Dusty Rose",
    hex: "#B85D6C",
    petalShade: "#964150",
    centerHex: "#F2D49B",
  },
  {
    id: "ivory-cream",
    name: "Ivory Cream",
    hex: "#EFE2CC",
    petalShade: "#D4C0A1",
    centerHex: "#D8A46F",
  },
  {
    id: "soft-blush",
    name: "Soft Blush Pink",
    hex: "#E4A6B4",
    petalShade: "#C67E90",
    centerHex: "#F5DEB3",
  },
  {
    id: "botanical-sage",
    name: "Botanical Sage",
    hex: "#849880",
    petalShade: "#637760",
    centerHex: "#EFE2CC",
  },
  {
    id: "lavender-mist",
    name: "Lavender Mist",
    hex: "#A88FB5",
    petalShade: "#856B94",
    centerHex: "#F2DFB4",
  },
  {
    id: "terracotta-clay",
    name: "Warm Terracotta",
    hex: "#C57A60",
    petalShade: "#9F5840",
    centerHex: "#F0D1A1",
  },
];
