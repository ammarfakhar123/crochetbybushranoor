/**
 * Reusable SEO Product Description Template
 * -----------------------------------------
 * Use placeholders ([YARN_TYPE], [DIMENSIONS], etc.) until exact product specs
 * are confirmed. Strictly zero prices anywhere.
 */

export const PRODUCT_DESCRIPTION_TEMPLATE = {
  structure: [
    "What It Is: A 1-2 sentence warm, specific overview of the handmade crochet piece and its ideal use or gifting occasion.",
    "Materials: [YARN_TYPE — e.g., soft combed cotton yarn] with [HARDWARE_OR_FILLING — e.g., brass clasp / wooden handle / soft fiberfill].",
    "Size & Fit: Approximately [DIMENSIONS_OR_SIZE_RANGE — e.g., Height × Width in cm/inches, or made-to-measure].",
    "Customization Options: Available in [CUSTOM_COLORS_AND_DETAILS — e.g., custom yarn shades, personalized initials, stem count, or satin ribbon gift wrapping].",
    "Care Instructions: [CARE_GUIDE — e.g., Gentle hand wash in cool water with mild soap; reshape and dry flat away from direct heat].",
    "How To Order: Tap 'Order Now' to message Crochet By Bushra Noor on WhatsApp with this product name and your preferred colors to confirm details and crafting timeline.",
  ],
  examplePlaceholder: {
    name: "[PRODUCT_NAME]",
    whatItIs:
      "Hand-crocheted to order at Crochet By Bushra Noor, this [PRODUCT_TYPE] brings warm artisanal texture to [OCCASION_OR_USE].",
    materials: "Crafted with [YARN_TYPE] and finished with [FINISHING_DETAILS].",
    size: "Approx. [DIMENSIONS_OR_SIZING] (custom sizing available on request).",
    customization:
      "Personalize with your choice of [COLOR_OPTIONS], [OPTIONAL_PERSONALIZATION], and optional ribbon gift wrapping.",
    care: "Hand wash gently in cool water with mild soap and lay flat to air dry.",
    whatsappOrderLine:
      "Ready to make it yours? Tap 'Order Now' to message us on WhatsApp with [PRODUCT_NAME] and your chosen color palette.",
  },
};

/**
 * Helper to generate a clean structured SEO description block for any product.
 */
export function buildStructuredProductDescription({
  name = "[PRODUCT_NAME]",
  whatItIs = "[WHAT_IT_IS]",
  materials = "[YARN_TYPE_AND_MATERIALS]",
  size = "[DIMENSIONS_OR_SIZE]",
  customization = "[CUSTOM_COLORS_AND_GIFT_WRAPPING]",
  care = "Gentle hand wash in cool water; reshape and lay flat to dry.",
} = {}) {
  return {
    summary: whatItIs,
    sections: [
      { label: "Materials", value: materials },
      { label: "Size", value: size },
      { label: "Customization", value: customization },
      { label: "Care", value: care },
    ],
    whatsappOrderLine: `Tap "Order Now" to message Crochet By Bushra Noor on WhatsApp about ${name} and share your preferred colors or personalization.`,
  };
}
