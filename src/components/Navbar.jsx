import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/", end: true },
  { label: "Shop All", to: "/shop" },
  { label: "Categories", to: "/categories" },
  { label: "Custom Orders", to: "/custom-orders" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({ bagCount, onOpenBag }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#FEFCF0]/95 backdrop-blur-md shadow-[0_6px_28px_rgba(77,32,40,0.06)] border-b border-[#E8DDD3]"
          : "bg-[#FEFCF0]/90 backdrop-blur-sm border-b border-[#E8DDD3]/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Crochet By Bushra Noor — Home"
          >
            <img
              src="/logo.png"
              alt="Crochet By Bushra Noor"
              className="h-14 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] tracking-[0.12em] uppercase font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#B85D6C] after:origin-left after:transition-transform after:duration-300 ${
                    isActive
                      ? "text-[#B85D6C] after:scale-x-100"
                      : "text-[#4D2028]/85 hover:text-[#B85D6C] after:scale-x-0 hover:after:scale-x-100"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Functional Inquiry Bag + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open Inquiry Bag (${bagCount} items)`}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] hover:text-[#B85D6C] transition-colors duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-medium tracking-wide hidden sm:inline">
                Bag
              </span>
              {bagCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#B85D6C] text-[#FEFCF0] text-[11px] font-semibold">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E8DDD3] bg-[#FFFDF8] text-[#4D2028] hover:border-[#B85D6C] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-[#FEFCF0] border-t border-[#E8DDD3] ${
          mobileOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <nav
          className="px-6 py-5 flex flex-col gap-2"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `py-2.5 text-sm tracking-[0.12em] uppercase font-medium border-b border-[#E8DDD3]/50 last:border-b-0 transition-colors ${
                  isActive
                    ? "text-[#B85D6C]"
                    : "text-[#4D2028] hover:text-[#B85D6C]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
