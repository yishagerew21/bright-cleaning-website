/**
 * WhyUs.tsx — Differentiators section
 *
 * Two-column layout: left is a visual accent block, right is a list of
 * differentiating benefits with icons.
 *
 * Update BENEFITS to reflect real competitive advantages.
 */

const BENEFITS = [
  {
    title: "Consistent, Named Cleaning Teams",
    description:
      "You get the same team every visit. No strangers, no re-training — just people who know your space and your standards.",
  },
  {
    title: "Quality Inspections After Every Service",
    description:
      "A supervisor checks every job before we leave. If anything is less than perfect, we make it right — guaranteed.",
  },
  {
    title: "OSHA-Trained & Certified Technicians",
    description:
      "All staff complete formal safety training. We follow proper chemical handling, PPE use, and hazardous-waste protocols.",
  },
  {
    title: "Flexible Scheduling Around Your Hours",
    description:
      "Early morning, overnight, weekend — we work when you don&apos;t, so your operations never skip a beat.",
  },
  {
    title: "Green Cleaning Options",
    description:
      "EPA-certified, fragrance-free, and biodegradable products available. Better for your staff, better for the planet.",
  },
  {
    title: "Responsive Account Management",
    description:
      "A dedicated account manager is reachable by phone or text. No ticket queues, no runaround — just fast answers.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#f9f6f0" }}
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left visual block */}
          <div className="relative">
            {/* Main card */}
            <div
              className="relative rounded-3xl p-10 text-white overflow-hidden"
              style={{ backgroundColor: "#1B4332" }}
            >
              {/* Background circles */}
              <div
                className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-20"
                style={{ backgroundColor: "#D4A843" }}
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10"
                style={{ backgroundColor: "#D4A843" }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
                  style={{ backgroundColor: "rgba(212,168,67,0.2)" }}
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D4A843"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <blockquote className="text-xl font-medium leading-relaxed mb-8 text-white/90">
                  &ldquo;We don&apos;t just clean buildings — we protect the
                  environments where your people work, heal, and grow.&rdquo;
                </blockquote>
                <cite className="not-italic">
                  <div className="font-bold text-white">Marcus B.</div>
                  <div className="text-white/60 text-sm">
                    Founder, Bright Cleaning Service
                  </div>
                </cite>
              </div>
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100 text-center"
              aria-hidden="true"
            >
              <div
                className="text-3xl font-bold"
                style={{ color: "#D4A843" }}
              >
                98%
              </div>
              <div className="text-xs text-gray-500 font-semibold tracking-wide uppercase mt-0.5">
                Client Retention
              </div>
            </div>
          </div>

          {/* Right: benefits list */}
          <div>
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "#D4A843" }}
            >
              Why Bright Cleaning
            </span>
            <h2
              id="why-us-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 mb-10"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              The Standard Others
              <br />
              Struggle to Match
            </h2>

            <ul className="space-y-6" role="list">
              {BENEFITS.map((benefit, i) => (
                <li key={benefit.title} className="flex gap-4">
                  {/* Number badge */}
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5"
                    style={{ backgroundColor: "#1B4332" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {benefit.title}
                    </h3>
                    <p
                      className="text-gray-500 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: benefit.description }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
