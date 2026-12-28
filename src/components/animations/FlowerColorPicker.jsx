import { YARN_COLOR_SWATCHES } from "../../config/animationAssets";

export default function FlowerColorPicker({ selectedSwatch, onSelectSwatch }) {
  const current = selectedSwatch || YARN_COLOR_SWATCHES[0];

  return (
    <div className="rounded-2xl bg-[#3A171E]/85 border border-white/15 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* Live Recolorable SVG Crochet Flower driven by CSS variables */}
        <div
          style={{
            "--flower-color": current.hex,
            "--flower-shade": current.petalShade,
            "--flower-center": current.centerHex,
          }}
          className="w-28 h-28 rounded-2xl bg-[#FEFCF0] border border-[#E8DDD3] flex items-center justify-center shrink-0 shadow-inner"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-24 h-24"
            aria-label={`Crochet flower preview in ${current.name}`}
          >
            {/* Soft Stem & Leaves */}
            <path
              d="M 60 66 L 60 108"
              stroke="#7D8E79"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 60 92 C 44 88, 40 76, 52 78 C 58 79, 60 86, 60 92 Z"
              fill="#7D8E79"
            />
            <path
              d="M 60 96 C 76 92, 80 80, 68 82 C 62 83, 60 90, 60 96 Z"
              fill="#677A63"
            />

            {/* 5 Layered Crochet Petals */}
            {[0, 72, 144, 216, 288].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 60 52)`}>
                <ellipse
                  cx="60"
                  cy="28"
                  rx="15"
                  ry="20"
                  style={{
                    fill: "var(--flower-color)",
                    stroke: "var(--flower-shade)",
                    transition: "fill 320ms ease, stroke 320ms ease",
                  }}
                  strokeWidth="2.2"
                />
                {/* Delicate knit stitch curve inside each petal */}
                <path
                  d="M 54 24 C 57 18, 63 18, 66 24"
                  fill="none"
                  stroke="#FEFCF0"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Stitched Flower Center */}
            <circle
              cx="60"
              cy="52"
              r="12"
              style={{
                fill: "var(--flower-center)",
                stroke: "var(--flower-shade)",
                transition: "fill 320ms ease, stroke 320ms ease",
              }}
              strokeWidth="2"
            />
            <circle cx="60" cy="52" r="4.5" fill="#FEFCF0" opacity="0.55" />
          </svg>
        </div>

        {/* 6 Yarn Color Swatches */}
        <div className="flex-1 text-center sm:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0B6C0]">
            Preview Yarn Color
          </p>
          <p className="mt-1 font-display text-xl text-[#FEFCF0]">
            Selected:{" "}
            <span className="italic text-[#F0B6C0]">{current.name}</span>
          </p>
          <p className="mt-1 text-xs text-[#F5E9EA]/75">
            Tap any swatch to recolor the flower — your chosen shade is included
            in your WhatsApp request.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            {YARN_COLOR_SWATCHES.map((swatch) => {
              const active = swatch.id === current.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => onSelectSwatch(swatch)}
                  title={swatch.name}
                  aria-label={`Select ${swatch.name} yarn`}
                  aria-pressed={active}
                  className={`w-8 h-8 rounded-full transition-transform duration-200 cursor-pointer flex items-center justify-center ${
                    active
                      ? "ring-2 ring-[#FEFCF0] ring-offset-2 ring-offset-[#3A171E] scale-110"
                      : "hover:scale-105 opacity-90 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
