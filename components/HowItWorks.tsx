/**
 * HowItWorks.tsx — Three-step process section
 *
 * Horizontal step flow on desktop, vertical on mobile.
 * Connector line between steps renders only on lg+ via CSS.
 *
 * Update STEPS if the client process changes.
 */

const STEPS = [
  {
    step: "01",
    title: "Free On-Site Assessment",
    description:
      "We visit your facility, understand your specific cleaning needs, assess square footage, traffic patterns, and any specialized requirements.",
  },
  {
    step: "02",
    title: "Custom Cleaning Plan & Quote",
    description:
      "Within 24 hours, you receive a tailored cleaning proposal with a transparent line-item quote. No hidden fees, no surprises.",
  },
  {
    step: "03",
    title: "We Get to Work",
    description:
      "Your dedicated team begins on your schedule. Monthly check-ins and a direct account manager keep quality consistently high.",
  },
];

export default function HowItWorks() {
  return (
    <section
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: "#D4A843" }}
          >
            The Process
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Getting Started is Simple
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            From first call to first clean, most clients are up and running in
            under a week.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Horizontal connector line (desktop only) */}
          <div
            className="hidden lg:block absolute top-10 left-[calc(16.6667%+2rem)] right-[calc(16.6667%+2rem)] h-px"
            style={{ backgroundColor: "#e2dcd0" }}
            aria-hidden="true"
          />

          {STEPS.map((step) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              {/* Step circle */}
              <div
                className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-lg"
                style={{ backgroundColor: "#1B4332" }}
              >
                <span
                  className="text-2xl font-bold"
                  style={{ color: "#D4A843" }}
                >
                  {step.step}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA below steps */}
        <div className="text-center mt-14">
          <a
            href="#contact"
            className="inline-block px-8 py-4 rounded-full font-semibold text-white text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            style={{ backgroundColor: "#1B4332" }}
          >
            Start With a Free Assessment
          </a>
        </div>
      </div>
    </section>
  );
}
