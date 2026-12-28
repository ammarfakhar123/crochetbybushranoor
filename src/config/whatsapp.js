/**
 * Centralized WhatsApp & Brand Contact Configuration
 * --------------------------------------------------
 * International format (digits only, no "+" or spaces).
 */
export const WHATSAPP_NUMBER = "923239180968";

export const BRAND_CONTACT = {
  brandName: "Crochet By Bushra Noor",
  whatsappDisplay: "+92 323 9180968",
  email: "crochetbybushranoor@gmail.com",
  instagramHandle: "@crochetbybushranoor",
  instagramUrl: "https://www.instagram.com/crochetbybushranoor/?hl=en",
  facebookUrl: "https://www.facebook.com/profile.php?id=100063965807523",
  shippingWorldwide: "Worldwide Shipping",
  shippingPakistan: "COD Across Pakistan",
  location: "Worldwide Shipping · COD Across Pakistan",
};

function getSanitizedWhatsAppNumber() {
  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER === "ADD_NUMBER_LATER") {
    return WHATSAPP_NUMBER;
  }
  return WHATSAPP_NUMBER.replace(/[^\d]/g, "");
}

function getProductShareUrl(product) {
  if (typeof window === "undefined") return "";
  const origin = window.location.origin;
  if (!origin || origin === "null") return "";
  return `${origin}/product/${product.id}`;
}

/**
 * Build a WhatsApp ordering link for a single product.
 * Strictly excludes any pricing information.
 */
export function buildProductWhatsAppUrl(product) {
  const number = getSanitizedWhatsAppNumber();
  const productUrl = getProductShareUrl(product);

  const lines = [
    `Hi! I'm interested in ordering ${product.name}. Please share the details.`,
  ];

  if (product.categoryName) {
    lines.push(`Category: ${product.categoryName}`);
  }
  if (productUrl) {
    lines.push(`Product Link: ${productUrl}`);
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Build a WhatsApp inquiry link for multiple items in the Inquiry Bag.
 */
export function buildBagWhatsAppUrl(items) {
  const number = getSanitizedWhatsAppNumber();
  const itemLines = items.map(
    (entry, index) =>
      `${index + 1}. ${entry.product.name} (Qty: ${entry.quantity})`
  );

  const message = [
    "Hi! I'm interested in ordering the following handmade pieces from Crochet By Bushra Noor:",
    "",
    ...itemLines,
    "",
    "Please share the details and crafting timeline.",
  ].join("\n");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Build a WhatsApp link for a bespoke custom crochet request.
 */
export function buildCustomOrderWhatsAppUrl({
  category = "",
  colorPalette = "",
  idea = "",
} = {}) {
  const number = getSanitizedWhatsAppNumber();
  const lines = [
    "Hi! I'd love to request a custom handmade crochet piece from Crochet By Bushra Noor.",
  ];

  if (category) lines.push(`Category: ${category}`);
  if (colorPalette) lines.push(`Preferred Colors: ${colorPalette}`);
  if (idea.trim()) lines.push(`Custom Idea / Details: ${idea.trim()}`);

  lines.push("Please let me know how we can bring this piece to life.");

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Build a general WhatsApp inquiry link.
 */
export function buildGeneralWhatsAppUrl(
  customMessage = "Hi! I'd love to inquire about your handmade crochet creations at Crochet By Bushra Noor."
) {
  const number = getSanitizedWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(customMessage)}`;
}
