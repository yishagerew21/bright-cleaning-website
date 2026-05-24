/**
 * About.tsx — Company story / About Us section
 *
 * Split layout: left has the story copy, right has a styled stat card grid.
 * Replace placeholder copy with real company history when provided.
 */

const STATS = [
  { value: "2008", label: "Year Founded" },
  { value: "500+", label: "Commercial Clients" },
  { value: "45+", label: "Trained Staff" },
  { value: "98%", label: "Client Retention Rate" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: story */}
          <div>
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "#D4A843" }}
            >
              Our Story
            </span>
            <h2
              id="about-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Chicago-Rooted,
              <br />
              Locally Committed
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Bright Cleaning Service, Inc. was founded in Chicago with a
                single mission: deliver commercial cleaning so thorough and so
                consistent that our clients never have to think about it again.
                We started with a small crew and a handful of office accounts on
                the North Side. Today, we serve hundreds of facilities across
                Chicagoland.
              </p>
              <p>
                What has never changed is our commitment to the people we
                serve — both our clients and our cleaning staff. We pay living
                wages, invest in training, and promote from within. We believe
                a team that is treated well cleans better, shows up reliably,
                and takes pride in their work.
              </p>
              <p>
                We are fully insured, bonded, and OSHA-trained. Every member of
                our team passes a background check. And every account has a
                dedicated manager you can actually reach.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-block px-7 py-3.5 rounded-full font-semibold text-white text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow"
                style={{ backgroundColor: "#1B4332" }}
              >
                Contact Our Team
              </a>
              <a
                href="tel:7733862127"
                className="inline-block px-7 py-3.5 rounded-full font-semibold text-sm border-2 transition-all duration-200 hover:scale-105 active:scale-95"
                style={{ color: "#1B4332", borderColor: "#1B4332" }}
              >
                773-386-2127
              </a>
            </div>
          </div>

          {/* Right: stats grid */}
          <div className="grid grid-cols-2 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl p-8 flex flex-col items-center justify-center text-center"
                style={{ backgroundColor: "#f9f6f0" }}
              >
                <div
                  className="text-4xl font-bold mb-2"
                  style={{ color: "#1B4332" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}

            {/* Accent card */}
            <div
              className="col-span-2 rounded-2xl p-8 flex items-center gap-5"
              style={{ backgroundColor: "#1B4332" }}
            >
              <div
                className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(212,168,67,0.2)" }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4A843"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12 19.79 19.79 0 0 1 1.9 3.35 2 2 0 0 1 3.9 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-lg">
                  773-386-2127
                </div>
                <div className="text-white/60 text-sm">
                  Call or text anytime — Chicago, IL
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
