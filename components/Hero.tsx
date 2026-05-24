"use client";

/**
 * Hero.tsx — Full-viewport hero with layered gradient overlay
 *
 * Design: Forest green (#1B4332) to dark overlay on a photo background.
 * Uses a CSS gradient placeholder until a real photo is added.
 *
 * To swap in a real background photo:
 *   Replace the inline style `background` value with:
 *   `url('/hero.jpg') center/cover no-repeat`
 *   and keep the gradient overlay div.
 */

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        /* Placeholder gradient — replace background with photo when available */
        background:
          "linear-gradient(135deg, #0d2b1f 0%, #1B4332 45%, #2d6a4f 100%)",
      }}
      aria-label="Hero section"
    >
      {/* Decorative diagonal pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 20px)",
        }}
        aria-hidden="true"
      />

      {/* Decorative gold accent circle */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
        style={{ backgroundColor: "#D4A843" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-20 w-72 h-72 rounded-full opacity-10"
        style={{ backgroundColor: "#D4A843" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4A843]/60 text-[#D4A843] text-xs font-semibold tracking-widest uppercase mb-8">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#D4A843] animate-pulse"
            aria-hidden="true"
          />
          Chicago&apos;s Trusted Commercial Cleaners
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          A Cleaner Space.
          <br />
          <span style={{ color: "#D4A843" }}>A Stronger Business.</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Bright Cleaning Service delivers reliable, detail-first commercial
          cleaning for offices, medical facilities, retail spaces, and more —
          serving the greater Chicago area with pride since 2008.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-4 rounded-full font-semibold text-[#1B4332] text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            style={{ backgroundColor: "#D4A843" }}
          >
            Get a Free Quote
          </a>
          <a
            href="#services"
            className="px-8 py-4 rounded-full font-semibold text-white text-base border-2 border-white/40 hover:border-white/80 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            View Our Services
          </a>
        </div>

        {/* Quick stats */}
        <div className="mt-16 flex flex-col sm:flex-row gap-8 sm:gap-12 justify-center">
          {[
            { value: "15+", label: "Years in Business" },
            { value: "500+", label: "Clients Served" },
            { value: "100%", label: "Satisfaction Guarantee" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl font-bold"
                style={{ color: "#D4A843" }}
              >
                {stat.value}
              </div>
              <div className="text-white/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg
          className="animate-bounce"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
