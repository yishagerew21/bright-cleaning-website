"use client";

/**
 * ContactForm.tsx — Quote request / contact form
 *
 * Submits via the Next.js API route at /api/contact-cleaning
 *
 * Fields: name, email, phone, company, service interest, facility size,
 *         preferred schedule, message.
 *
 * State: idle | submitting | success | error
 */

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const SERVICE_OPTIONS = [
  "Office Cleaning",
  "Commercial Cleaning",
  "Janitorial Services",
  "Post-Construction Cleaning",
  "Disinfection & Sanitization",
  "Medical Facility Cleaning",
  "Floor Care & Restoration",
  "Window & Glass Cleaning",
  "Event Cleanup",
  "Multiple / Not Sure",
];

const FACILITY_SIZES = [
  "Under 2,000 sq ft",
  "2,000 – 5,000 sq ft",
  "5,000 – 15,000 sq ft",
  "15,000 – 50,000 sq ft",
  "50,000+ sq ft",
];

const SCHEDULES = [
  "Daily",
  "Several times per week",
  "Weekly",
  "Bi-weekly",
  "Monthly",
  "One-time / As needed",
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  facilitySize: string;
  schedule: string;
  message: string;
};

const INITIAL: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  facilitySize: "",
  schedule: "",
  message: "",
};

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-semibold text-gray-700 mb-1.5"
    >
      {children}
      {required && (
        <span className="text-red-500 ml-0.5" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/40 focus:border-[#1B4332] transition-colors";

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact-cleaning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      setForm(INITIAL);
    } catch {
      setStatus("error");
      setErrorMsg(
        "Something went wrong. Please call us directly at 773-386-2127."
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#f9f6f0" }}
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left: intro */}
          <div className="lg:col-span-2">
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "#D4A843" }}
            >
              Get in Touch
            </span>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Request a Free Quote
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Fill out the form and we&apos;ll get back to you within one
              business day with a custom quote. Prefer to talk? Call or text
              us directly.
            </p>

            {/* Contact info cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <span
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#f0f7f4" }}
                  aria-hidden="true"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12 19.79 19.79 0 0 1 1.9 3.35 2 2 0 0 1 3.9 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Phone / Text</div>
                  <a
                    href="tel:7733862127"
                    className="font-bold text-gray-900 hover:text-[#1B4332] transition-colors"
                  >
                    773-386-2127
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <span
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#f0f7f4" }}
                  aria-hidden="true"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Service Area</div>
                  <div className="font-bold text-gray-900">Chicago, IL &amp; Chicagoland</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <span
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#f0f7f4" }}
                  aria-hidden="true"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Response Time</div>
                  <div className="font-bold text-gray-900">Within 1 Business Day</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100">
              {status === "success" ? (
                <div className="text-center py-12">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: "#f0f7f4" }}
                    aria-hidden="true"
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message Received!
                  </h3>
                  <p className="text-gray-500">
                    We&apos;ll be in touch within one business day. If you
                    need immediate help, call{" "}
                    <a href="tel:7733862127" className="font-semibold" style={{ color: "#1B4332" }}>
                      773-386-2127
                    </a>
                    .
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-105"
                    style={{ backgroundColor: "#1B4332" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <FieldLabel htmlFor="name" required>Full Name</FieldLabel>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Jane Smith"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <FieldLabel htmlFor="company">Company / Organization</FieldLabel>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Acme Corp"
                        value={form.company}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <FieldLabel htmlFor="email" required>Email</FieldLabel>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jane@acme.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(312) 555-0100"
                        value={form.phone}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <FieldLabel htmlFor="service">Service Needed</FieldLabel>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select a service…</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Facility size */}
                    <div>
                      <FieldLabel htmlFor="facilitySize">Facility Size</FieldLabel>
                      <select
                        id="facilitySize"
                        name="facilitySize"
                        value={form.facilitySize}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Approximate size…</option>
                        {FACILITY_SIZES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Schedule */}
                    <div className="sm:col-span-2">
                      <FieldLabel htmlFor="schedule">Preferred Cleaning Frequency</FieldLabel>
                      <select
                        id="schedule"
                        name="schedule"
                        value={form.schedule}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">How often?</option>
                        {SCHEDULES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <FieldLabel htmlFor="message">Additional Details</FieldLabel>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your space, specific concerns, or anything else we should know…"
                        value={form.message}
                        onChange={handleChange}
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  {/* Error message */}
                  {status === "error" && (
                    <p className="mt-4 text-red-600 text-sm">{errorMsg}</p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-6 w-full py-4 rounded-full font-bold text-white text-base transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg"
                    style={{ backgroundColor: "#1B4332" }}
                  >
                    {status === "submitting" ? "Sending…" : "Request My Free Quote"}
                  </button>

                  <p className="text-center text-xs text-gray-400 mt-4">
                    No spam. No commitment. Just a free, detailed quote.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
