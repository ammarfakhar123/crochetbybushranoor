import { Link } from "react-router-dom";
import { Facebook, Heart, Instagram, Mail, MapPin } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import { BRAND_CONTACT, buildGeneralWhatsAppUrl } from "../config/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-[#3A171E] text-[#F5E9EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/logo-light.png"
                alt="Crochet By Bushra Noor"
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#F5E9EA]/75 leading-relaxed max-w-sm">
              A handmade crochet studio celebrating slow artistry, natural
              textures, and heartfelt gifting. Every piece is crafted by hand to
              bring warmth to your wardrobe, home, and cherished moments.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#B85D6C] text-[#FEFCF0] flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#B85D6C] text-[#FEFCF0] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#B85D6C] text-[#FEFCF0] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0B6C0] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#F5E9EA]/80">
              <li>
                <Link to="/" className="hover:text-[#FEFCF0] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="hover:text-[#FEFCF0] transition-colors"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="hover:text-[#FEFCF0] transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/custom-orders"
                  className="hover:text-[#FEFCF0] transition-colors"
                >
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#FEFCF0] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#FEFCF0] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0B6C0] mb-5">
              Collections
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-[#F5E9EA]/80">
              {CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.id}`}
                    className="hover:text-[#FEFCF0] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categories"
                  className="text-[#F0B6C0] hover:text-[#FEFCF0] font-medium transition-colors"
                >
                  View All 12 Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0B6C0]">
              Contact &amp; Orders
            </h3>
            <ul className="space-y-3.5 text-sm text-[#F5E9EA]/80">
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="w-4 h-4 text-[#F0B6C0] mt-0.5 shrink-0" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FEFCF0] transition-colors"
                >
                  {BRAND_CONTACT.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F0B6C0] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="hover:text-[#FEFCF0] transition-colors break-all"
                >
                  {BRAND_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F0B6C0] mt-0.5 shrink-0" />
                <span>
                  {BRAND_CONTACT.shippingWorldwide}
                  <br />
                  🇵🇰 {BRAND_CONTACT.shippingPakistan}
                </span>
              </li>
            </ul>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8E3F4D] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat With Studio</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5E9EA]/60">
          <p>
            &copy; {new Date().getFullYear()} Crochet By Bushra Noor. All rights
            reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span>Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#F0B6C0] fill-[#F0B6C0]" />
            <span>one stitch at a time</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
