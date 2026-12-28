/**
 * Structured Product Catalog
 * --------------------------
 * Add, edit, or remove products here.
 * STRICT RULE: Never add price, currency, or discount fields.
 */
export const PRODUCTS = [
  // 1. Crochet Flowers & Bouquets
  {
    id: "eternal-rose-tulip-bouquet",
    name: "Eternal Dusty Rose & Tulip Bouquet",
    category: "flowers-bouquets",
    categoryName: "Crochet Flowers & Bouquets",
    image: "/images/cat-flowers.webp",
    description:
      "Hand-stitched roses, tulips, and delicate baby's breath wrapped in textured linen paper with a dusty-rose silk ribbon.",
    craftNote: "100% combed cotton yarn · Bendable floral stems · Custom wrapping",
    featured: true,
  },
  {
    id: "blush-peony-single-stem-trio",
    name: "Blush Peony & Eucalyptus Trio",
    category: "flowers-bouquets",
    categoryName: "Crochet Flowers & Bouquets",
    image: "/images/hero-atelier.webp",
    description:
      "Three lush layered crochet peonies paired with sage eucalyptus sprigs that stay forever in bloom.",
    craftNote: "Handmade petal layering · Ideal for bedside vases & gifting",
    featured: false,
  },

  // 2. Crochet Bags & Handbags
  {
    id: "atelier-ivory-puff-tote",
    name: "Atelier Ivory Puff-Stitch Handbag",
    category: "bags-handbags",
    categoryName: "Crochet Bags & Handbags",
    image: "/images/cat-bags.webp",
    description:
      "Structured cotton-cord handbag finished with delicate dusty-rose floral motifs and smooth carved wooden handles.",
    craftNote: "Lined interior · Durable braided cotton cord · Custom strap length",
    featured: true,
  },
  {
    id: "rose-meadow-mini-clutch",
    name: "Rose Meadow Woven Mini Tote",
    category: "bags-handbags",
    categoryName: "Crochet Bags & Handbags",
    image: "/images/cat-bags.webp",
    description:
      "A compact, softly sculpted daytime tote crafted in warm ivory yarn with subtle botanical embroidery.",
    craftNote: "Lightweight artisan weave · Magnetic clasp option",
    featured: false,
  },

  // 3. Crochet Plushies & Amigurumi
  {
    id: "heirloom-linen-bunny-duo",
    name: "Heirloom Linen Bunny & Bear Duo",
    category: "plushies-amigurumi",
    categoryName: "Crochet Plushies & Amigurumi",
    image: "/images/cat-plushies.webp",
    description:
      "Soft oatmeal-cream amigurumi companions dressed in removable dusty-rose knit cardigans for timeless cuddles.",
    craftNote: "Hypoallergenic filling · Child-safe embroidered eyes",
    featured: true,
  },
  {
    id: "cozy-cottage-teddy-plush",
    name: "Cozy Cottage Knit-Sweater Bear",
    category: "plushies-amigurumi",
    categoryName: "Crochet Plushies & Amigurumi",
    image: "/images/cat-plushies.webp",
    description:
      "Plush hand-crocheted bear with velvety cotton texture and custom sweater color options.",
    craftNote: "Fine amigurumi stitchwork · Personalize with embroidered initials",
    featured: false,
  },

  // 4. Crochet Keychains
  {
    id: "botanical-rose-bow-keychains",
    name: "Botanical Rose & Ribbon Keychain Set",
    category: "keychains",
    categoryName: "Crochet Keychains",
    image: "/images/cat-keychains.webp",
    description:
      "Miniature handcrafted rose, velvet-soft bow, blush heart, and petite berry charms fitted on brushed antique brass clasps.",
    craftNote: "Tarnish-resistant brass hardware · Perfect bag charms & favors",
    featured: true,
  },
  {
    id: "petite-blush-heart-charm",
    name: "Petite Blush Heart Bag Charm",
    category: "keychains",
    categoryName: "Crochet Keychains",
    image: "/images/cat-keychains.webp",
    description:
      "A sweet puffed-stitch crochet heart finished with a delicate pearl bead for keys, totes, or gift toppers.",
    craftNote: "Available in custom shades · Bulk event favors welcome",
    featured: false,
  },

  // 5. Crochet Clothing & Wearables
  {
    id: "heirloom-lace-drape-shawl",
    name: "Heirloom Open-Knit Lace Shawl",
    category: "clothing-wearables",
    categoryName: "Crochet Clothing & Wearables",
    image: "/images/cat-clothing.webp",
    description:
      "Breezy, artfully draped ivory and mauve-rose crochet wrap designed for golden evenings and layered elegance.",
    craftNote: "Breathable natural cotton · Made to your preferred drape length",
    featured: true,
  },
  {
    id: "sunlit-resort-mesh-coverup",
    name: "Sunlit Resort Crochet Cover-Up",
    category: "clothing-wearables",
    categoryName: "Crochet Clothing & Wearables",
    image: "/images/cat-clothing.webp",
    description:
      "Effortless slow-fashion wearable with delicate scalloped hems and airy botanical lattice stitchwork.",
    craftNote: "Custom sizing available · Soft mercerized cotton",
    featured: false,
  },

  // 6. Crochet Tops & Cardigans
  {
    id: "flora-granny-square-cardigan",
    name: "Flora Patchwork Heirloom Cardigan",
    category: "tops-cardigans",
    categoryName: "Crochet Tops & Cardigans",
    image: "/images/cat-cardigans.webp",
    description:
      "Hand-joined floral granny-square cardigan in cream, dusty rose, and sage green, finished with mother-of-pearl buttons.",
    craftNote: "Tailored to your measurements · Custom color palettes",
    featured: true,
  },
  {
    id: "blush-bloom-cropped-top",
    name: "Blush Bloom Scalloped Knit Top",
    category: "tops-cardigans",
    categoryName: "Crochet Tops & Cardigans",
    image: "/images/cat-cardigans.webp",
    description:
      "Romantic sleeveless crochet top with intricate rosette borders and soft breathable cotton texture.",
    craftNote: "Made to measure · Gentle hand-wash care",
    featured: false,
  },

  // 7. Crochet Accessories
  {
    id: "pearl-rose-hair-atelier-set",
    name: "Pearl & Dusty Rose Hair Accessory Set",
    category: "accessories",
    categoryName: "Crochet Accessories",
    image: "/images/cat-accessories.webp",
    description:
      "Delicate hand-crocheted hair bows, a pearl-accented headband, and ruffled scrunchies crafted in soft ivory and mauve.",
    craftNote: "Gentle elastic & satin-wrapped clips · Gift-ready presentation",
    featured: true,
  },
  {
    id: "ivory-lace-ruffle-scrunchie",
    name: "Ivory Lace Ruffled Scrunchie Duo",
    category: "accessories",
    categoryName: "Crochet Accessories",
    image: "/images/cat-accessories.webp",
    description:
      "Softly ruffled cotton crochet scrunchies that add a romantic handmade touch to everyday hairstyles.",
    craftNote: "Snag-free hold · Custom color pairing available",
    featured: false,
  },

  // 8. Crochet Home Decor
  {
    id: "textured-cream-throw-set",
    name: "Textured Cream Throw & Floral Coasters",
    category: "home-decor",
    categoryName: "Crochet Home Decor",
    image: "/images/cat-home-decor.webp",
    description:
      "Chunky heirloom throw blanket paired with rose-petal coasters and a structured woven storage basket for warm interiors.",
    craftNote: "Custom throw dimensions · Machine-gentle cotton blend",
    featured: true,
  },
  {
    id: "rose-garden-coaster-quartet",
    name: "Rose Garden Coaster & Basket Set",
    category: "home-decor",
    categoryName: "Crochet Home Decor",
    image: "/images/cat-home-decor.webp",
    description:
      "Four floral-edged crochet coasters nested inside a matching miniature yarn basket for coffee tables and tea rituals.",
    craftNote: "Absorbent thick cotton · Wonderful housewarming gift",
    featured: false,
  },

  // 9. Crochet Dolls & Toys
  {
    id: "rose-ballerina-keepsake-doll",
    name: "Rose Ballerina Keepsake Doll",
    category: "dolls-toys",
    categoryName: "Crochet Dolls & Toys",
    image: "/images/cat-dolls.webp",
    description:
      "Storybook handmade crochet ballerina doll in a dusty-rose layered dress, accompanied by a natural wooden ring rattle.",
    craftNote: "100% organic cotton · Personalize hair & dress colors",
    featured: true,
  },
  {
    id: "woodland-bunny-ring-rattle",
    name: "Woodland Bunny Wooden Rattle",
    category: "dolls-toys",
    categoryName: "Crochet Dolls & Toys",
    image: "/images/cat-dolls.webp",
    description:
      "Smooth untreated beechwood teething ring topped with a gentle hand-stitched crochet bunny with soft rattle chime.",
    craftNote: "Baby-safe untreated wood · Embroidered facial details",
    featured: false,
  },

  // 10. Custom Handmade Gifts
  {
    id: "signature-atelier-gift-box",
    name: "Signature Atelier Curated Gift Box",
    category: "custom-gifts",
    categoryName: "Custom Handmade Gifts",
    image: "/images/cat-custom-gifts.webp",
    description:
      "A bespoke keepsake box combining a miniature crochet rose bouquet, heart keychain, and handwritten note tied in satin ribbon.",
    craftNote: "Fully customizable contents · Complimentary handwritten card",
    featured: true,
  },
  {
    id: "bridal-keepsake-hamper",
    name: "Bridal & Milestone Keepsake Hamper",
    category: "custom-gifts",
    categoryName: "Custom Handmade Gifts",
    image: "/images/cat-custom-gifts.webp",
    description:
      "Tailored gift curation for engagements, birthdays, Eid, and anniversaries, styled to match your recipient's favorite hues.",
    craftNote: "Luxury ribbon packaging · Made to order",
    featured: false,
  },

  // 11. Crochet Baby Products
  {
    id: "heirloom-newborn-welcome-set",
    name: "Heirloom Newborn Booties & Bonnet Set",
    category: "baby-products",
    categoryName: "Crochet Baby Products",
    image: "/images/cat-baby.webp",
    description:
      "Delicate scalloped baby booties, a lacy tie bonnet, and a breathable heirloom blanket crafted from ultra-soft baby cotton.",
    craftNote: "Cloud-soft hypoallergenic yarn · Newborn to 12m sizing",
    featured: true,
  },
  {
    id: "scalloped-nursery-blanket",
    name: "Scalloped Ivory Nursery Blanket",
    category: "baby-products",
    categoryName: "Crochet Baby Products",
    image: "/images/cat-baby.webp",
    description:
      "A lightweight, heirloom-quality crochet stroller and crib blanket bordered with romantic dusty-blush scallops.",
    craftNote: "Breathable open weave · Custom monogram available",
    featured: false,
  },

  // 12. Other Handmade Creations
  {
    id: "botanical-book-sleeve-set",
    name: "Botanical Book Sleeve & Rose Bookmark",
    category: "other-creations",
    categoryName: "Other Handmade Creations",
    image: "/images/cat-other.webp",
    description:
      "Padded floral crochet book sleeve paired with a blooming rose bookmark and cozy ceramic-mug sleeve for quiet reading hours.",
    craftNote: "Fits paperbacks & hardcovers · Custom button closure",
    featured: true,
  },
  {
    id: "cozy-desk-cup-cozy-trio",
    name: "Cozy Desk Cup Sleeve & Pouch Trio",
    category: "other-creations",
    categoryName: "Other Handmade Creations",
    image: "/images/cat-other.webp",
    description:
      "Charming everyday crochet accessories including a ribbed coffee cozy, earbud pouch, and floral page keeper.",
    craftNote: "Washable cotton yarn · Pick your favorite color trio",
    featured: false,
  },
];

export const EDITORIAL_COLLECTIONS = [
  {
    id: "botanical-atelier",
    eyebrow: "Signature Collection · 01",
    title: "Flowers That Never Fade",
    description:
      "Every petal is shaped by hand from fine combed cotton, capturing the softness of a fresh garden bouquet without ever wilting. Wrapped in warm linen paper and satin ribbon, our crochet botanicals turn fleeting gestures into lasting keepsakes.",
    highlights: [
      "Custom stem combinations & color palettes",
      "Wrapped ready for anniversaries, graduations & bridal gifting",
      "Individually wired stems for effortless vase styling",
    ],
    image: "/images/cat-flowers.webp",
    categoryId: "flowers-bouquets",
    ctaLabel: "Explore Bouquets",
  },
  {
    id: "slow-fashion-knits",
    eyebrow: "Artisan Wardrobe · 02",
    title: "Woven For Warmth & Grace",
    description:
      "From floral granny-square cardigans to sculpted ivory handbags and breezy lace shawls, each wearable piece celebrates slow craftsmanship. No assembly lines — only thoughtful stitches tailored to move gracefully with you.",
    highlights: [
      "Made-to-measure sizing for tops, cardigans & wraps",
      "Breathable, skin-friendly natural cotton & soft blends",
      "Heirloom stitchwork designed to be worn across seasons",
    ],
    image: "/images/cat-cardigans.webp",
    categoryId: "tops-cardigans",
    ctaLabel: "Explore Wearables",
  },
  {
    id: "craft-and-soul",
    eyebrow: "The Atelier Story · 03",
    title: "Every Stitch Holds Intention",
    description:
      "At Crochet By Bushra Noor, every creation begins with a single skein of carefully chosen yarn and hours of unhurried handwork. Whether it is a newborn's first bonnet or a bespoke gift box for someone dear, we pour warmth and precision into every loop.",
    highlights: [
      "Small-batch handmade quality with rigorous finishing",
      "Direct personal consultation via WhatsApp for every order",
      "Crafted to celebrate life's most meaningful moments",
    ],
    image: "/images/editorial-hands.webp",
    categoryId: "custom-gifts",
    ctaLabel: "Explore Custom Gifts",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Morning in the Atelier",
    category: "Handmade Studio",
    image: "/images/hero-atelier.webp",
    tall: true,
  },
  {
    id: "gal-2",
    title: "Dusty Rose Bouquet",
    category: "Flowers & Bouquets",
    image: "/images/cat-flowers.webp",
    tall: false,
  },
  {
    id: "gal-3",
    title: "Ivory Puff-Stitch Tote",
    category: "Bags & Handbags",
    image: "/images/cat-bags.webp",
    tall: false,
  },
  {
    id: "gal-4",
    title: "Artisan Hands at Work",
    category: "Behind the Craft",
    image: "/images/editorial-hands.webp",
    tall: true,
  },
  {
    id: "gal-5",
    title: "Heirloom Amigurumi Friends",
    category: "Plushies & Amigurumi",
    image: "/images/cat-plushies.webp",
    tall: false,
  },
  {
    id: "gal-6",
    title: "Floral Granny Cardigan",
    category: "Tops & Cardigans",
    image: "/images/cat-cardigans.webp",
    tall: false,
  },
  {
    id: "gal-7",
    title: "Newborn Keepsake Layette",
    category: "Baby Products",
    image: "/images/cat-baby.webp",
    tall: false,
  },
  {
    id: "gal-8",
    title: "Quiet Reading Rituals",
    category: "Other Creations",
    image: "/images/cat-other.webp",
    tall: true,
  },
];
