const MARQUEE_ITEMS = [
  "Worldwide Shipping",
  "🇵🇰 COD Across Pakistan",
  "Handcrafted To Order · Custom Colors & Gift Wrapping",
  "Direct WhatsApp Ordering · +92 323 9180968",
];

export default function AnnouncementBar() {
  return (
    <div className="bg-[#4D2028] text-[#FEFCF0] border-b border-white/10 overflow-hidden">
      <div className="py-2.5 flex items-center">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center shrink-0"
            >
              {MARQUEE_ITEMS.map((text, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium whitespace-nowrap"
                >
                  <span className="px-5 sm:px-7">{text}</span>
                  <span className="text-[#E5B8C0]/45">|</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
