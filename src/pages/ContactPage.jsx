import { useState } from "react";
import { ChevronDown, Facebook, Instagram, Mail, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { BRAND_CONTACT, buildGeneralWhatsAppUrl } from "../config/whatsapp";
import { CORE_PAGE_SEO } from "../data/seo/seoPages";
import usePageSeo from "../hooks/usePageSeo";

const FAQS = [
  {
    q: "How do I place an order?",
    a: "Simply tap 'Order Now' on any product card or add multiple favorites to your Inquiry Bag and click 'Order All via WhatsApp'. We will personally confirm details, custom color options, and crafting timelines with you.",
  },
  {
    q: "Can I customize colors, sizing, or bouquet stems?",
    a: "Yes! Almost every creation at Crochet By Bushra Noor is made to order. You can personalize yarn colors, cardigan measurements, bouquet stem counts, and ribbon gift wrapping.",
  },
  {
    q: "How long does a handmade piece take to craft?",
    a: "Small charms, keychains, and accessories take just a few days, while detailed bouquets, heirloom dolls, blankets, and cardigans require dedicated handwork time. We always share an exact timeline before starting.",
  },
  {
    q: "How should I care for handmade crochet pieces?",
    a: "We recommend gentle hand washing in cool water with mild soap and laying flat to dry away from direct heat so the cotton stitches keep their shape and softness for years.",
  },
];

export default function ContactPage() {
  usePageSeo({
    title: CORE_PAGE_SEO.contact.seoTitle,
    description: CORE_PAGE_SEO.contact.metaDescription,
  });
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [topic, setTopic] = useState("Product Inquiry");
  const [message, setMessage] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const composedMessage = [
    `Hi Crochet By Bushra Noor!${name.trim() ? ` My name is ${name.trim()}.` : ""}`,
    contactInfo.trim() ? `Contact: ${contactInfo.trim()}` : "",
    `Topic: ${topic}`,
    message.trim() ? `Message: ${message.trim()}` : "I'd love to connect with your studio.",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildGeneralWhatsAppUrl(composedMessage);

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact"
        accentTitle="Our Studio"
        description="Have a question about a handmade creation, gift box, or custom commission? Message us directly on WhatsApp for the fastest personal response."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-24 bg-[#FEFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Contact Info Cards */}
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-[#4D2028] text-[#FEFCF0] p-7 sm:p-8 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0B6C0]">
                  Direct Ordering &amp; Care
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight">
                  Let&apos;s Chat About Your Next Handmade Piece
                </h2>
                <p className="text-sm text-[#F5E9EA]/80 leading-relaxed">
                  We handle every inquiry personally so we can help you select
                  the right colors, sizes, and gift presentation.
                </p>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>

              <div className="rounded-3xl bg-[#FFFDF8] border border-[#E8DDD3] p-6 sm:p-7 space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                      WhatsApp
                    </p>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#6B5357] hover:text-[#B85D6C] mt-0.5 block transition-colors"
                    >
                      {BRAND_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                      Email
                    </p>
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="text-sm text-[#6B5357] hover:text-[#B85D6C] mt-0.5 block break-all transition-colors"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                      Instagram
                    </p>
                    <a
                      href={BRAND_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#6B5357] hover:text-[#B85D6C] mt-0.5 block transition-colors"
                    >
                      {BRAND_CONTACT.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center shrink-0">
                    <Facebook className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                      Facebook
                    </p>
                    <a
                      href={BRAND_CONTACT.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#6B5357] hover:text-[#B85D6C] mt-0.5 block transition-colors"
                    >
                      Crochet By Bushra Noor
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#F5E9EA] text-[#B85D6C] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4D2028]">
                      Delivery &amp; Shipping
                    </p>
                    <p className="text-sm text-[#6B5357] mt-0.5">
                      {BRAND_CONTACT.shippingWorldwide} · 🇵🇰{" "}
                      {BRAND_CONTACT.shippingPakistan}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Quick WhatsApp Message Form */}
            <Reveal className="lg:col-span-7" delay={80}>
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#E8DDD3] p-7 sm:p-10 shadow-[0_16px_44px_rgba(77,32,40,0.06)]">
                <h2 className="font-display text-3xl text-[#2F1D21] font-medium">
                  Send Us a Message
                </h2>
                <p className="mt-2 text-sm text-[#6B5357]">
                  Fill in a quick note below — tapping the button opens WhatsApp
                  with your message pre-filled.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FEFCF0] border border-[#E8DDD3] text-sm text-[#2F1D21] placeholder:text-[#967E82] focus:outline-none focus:border-[#B85D6C]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2"
                      >
                        Phone or Email (Optional)
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="+92... or email"
                        className="w-full px-4 py-3 rounded-xl bg-[#FEFCF0] border border-[#E8DDD3] text-sm text-[#2F1D21] placeholder:text-[#967E82] focus:outline-none focus:border-[#B85D6C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FEFCF0] border border-[#E8DDD3] text-sm text-[#2F1D21] focus:outline-none focus:border-[#B85D6C]"
                    >
                      <option>Product Inquiry</option>
                      <option>Custom Handmade Order</option>
                      <option>Bulk / Event Favors &amp; Gifting</option>
                      <option>General Question</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D2028] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you're looking for..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FEFCF0] border border-[#E8DDD3] text-sm text-[#2F1D21] placeholder:text-[#967E82] focus:outline-none focus:border-[#B85D6C] resize-none"
                    />
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 pt-16 border-t border-[#E8DDD3] max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D6C] mb-2">
                Helpful Information
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2F1D21] font-medium">
                Frequently Asked{" "}
                <span className="italic text-[#B85D6C]">Questions</span>
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#FFFDF8] border border-[#E8DDD3] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display text-xl font-semibold text-[#2F1D21]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#B85D6C] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#6B5357] leading-relaxed border-t border-[#E8DDD3]/60 pt-3.5">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
