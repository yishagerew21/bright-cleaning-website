"use client";

/**
 * Testimonials.tsx — Client testimonials carousel
 *
 * Prev/Next navigation cycles through testimonials one at a time.
 * Dots below indicate current position.
 *
 * Add real testimonials to the TESTIMONIALS array when available.
 * Each entry takes: quote, name, title, company.
 */

import { useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  rating: number; // 1–5
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We switched to Bright Cleaning after years of inconsistent service elsewhere. Night and day difference. Our office has never looked this good — and the team is always on time, discreet, and professional.",
    name: "Sandra M.",
    title: "Office Manager",
    company: "Meridian Financial Group, Chicago",
    rating: 5,
  },
  {
    quote:
      "As a dental practice, hygiene isn't optional — it's our reputation. Bright Cleaning understands that completely. Their medical-grade sanitation protocol gives us peace of mind every single day.",
    name: "Dr. Kwame A.",
    title: "Practice Owner",
    company: "Lakeview Dental Associates",
    rating: 5,
  },
  {
    quote:
      "We hired Bright Cleaning for a post-construction cleanup on a 12,000 sq ft renovation. They finished ahead of schedule, the place was spotless, and they handled disposal without us lifting a finger.",
    name: "Tony R.",
    title: "Project Manager",
    company: "BlueLine Commercial Construction",
    rating: 5,
  },
  {
    quote:
      "Our warehouse has heavy foot traffic and machinery all day. Bright Cleaning comes in overnight and you'd never know anyone was here — except everything is cleaner than when we left.",
    name: "Priya S.",
    title: "Facilities Director",
    company: "Northgate Logistics, Inc.",
    rating: 5,
  },
  {
    quote:
      "The responsiveness alone sets them apart. I texted my account manager at 7am about a spill emergency and they had a crew there by 9. That level of service is rare.",
    name: "James T.",
    title: "General Manager",
    company: "The Maple Club Event Venue",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < count ? "#D4A843" : "none"}
          stroke="#D4A843"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const total = TESTIMONIALS.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const t = TESTIMONIALS[current];

  return (
    <section
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: "#D4A843" }}
          >
            Client Stories
          </span>
          <h2
            id="testimonials-heading"
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            What Our Clients Say
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="relative rounded-3xl p-10 sm:p-14 overflow-hidden"
          style={{ backgroundColor: "#1B4332" }}
        >
          {/* Decorative accent */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
            style={{ backgroundColor: "#D4A843", transform: "translate(30%, -30%)" }}
            aria-hidden="true"
          />

          {/* Quote mark */}
          <div
            className="text-8xl font-serif leading-none mb-4 opacity-30"
            style={{ color: "#D4A843" }}
            aria-hidden="true"
          >
            &ldquo;
          </div>

          {/* Quote text */}
          <blockquote className="relative z-10">
            <p className="text-white text-lg sm:text-xl leading-relaxed mb-8">
              {t.quote}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <footer>
                <StarRating count={t.rating} />
                <div className="mt-2 font-bold text-white">{t.name}</div>
                <div className="text-white/60 text-sm">
                  {t.title} &mdash; {t.company}
                </div>
              </footer>

              {/* Prev / Next */}
              <div className="flex items-center gap-3" aria-label="Carousel controls">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#D4A843] hover:text-[#D4A843] transition-colors"
                  aria-label="Previous testimonial"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-[#D4A843] hover:text-[#D4A843] transition-colors"
                  aria-label="Next testimonial"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </blockquote>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Testimonial indicators">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-200 ${
                i === current ? "w-6 bg-[#1B4332]" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
