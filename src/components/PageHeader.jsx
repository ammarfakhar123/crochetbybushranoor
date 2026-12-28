import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  eyebrow,
  title,
  accentTitle,
  description,
  breadcrumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#F7F1E5] border-b border-[#E8DDD3]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#B85D6C]/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#6B5357]"
          >
            <Link to="/" className="hover:text-[#B85D6C] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#967E82]" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-[#B85D6C] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#4D2028] font-medium">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D6C] mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#2F1D21] leading-[1.08]">
            {title}{" "}
            {accentTitle && (
              <span className="italic text-[#B85D6C] font-normal">
                {accentTitle}
              </span>
            )}
          </h1>
          {description && (
            <p className="mt-4 text-sm sm:text-base text-[#6B5357] leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
