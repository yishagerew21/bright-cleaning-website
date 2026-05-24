/**
 * /api/contact-cleaning — Quote request handler for Bright Cleaning Service
 *
 * Receives form data from the ContactForm component.
 * Sends an email notification via Resend if RESEND_API_KEY is set.
 * Falls back to console.log in development.
 *
 * Required env vars (add to .env.local and Vercel project settings):
 *   RESEND_API_KEY          — Resend API key
 *   CLEANING_NOTIFY_EMAIL   — destination address for quote requests
 *                             (defaults to placeholder if not set)
 */

import { NextRequest, NextResponse } from "next/server";

interface CleaningFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  facilitySize?: string;
  schedule?: string;
  message?: string;
}

// Simple in-memory rate limiter — 10 submissions per IP per hour
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10;
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  if (record.count >= RATE_LIMIT) return true;
  record.count++;
  return false;
}

function buildEmailText(data: CleaningFormData, ip: string): string {
  return `
New Quote Request — Bright Cleaning Service
============================================

Name:             ${data.name}
Email:            ${data.email}
Phone:            ${data.phone || "Not provided"}
Company:          ${data.company || "Not provided"}
Service Needed:   ${data.service || "Not specified"}
Facility Size:    ${data.facilitySize || "Not specified"}
Preferred Freq:   ${data.schedule || "Not specified"}

Message:
${data.message || "(none)"}

---
Submitted: ${new Date().toUTCString()}
IP:        ${ip}
  `.trim();
}

export async function POST(request: NextRequest) {
  try {
    // Resolve client IP
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body: CleaningFormData = await request.json();

    // Basic required-field validation
    if (!body.name?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const emailText = buildEmailText(body, ip);
    const notifyAddress =
      process.env.CLEANING_NOTIFY_EMAIL || "info@brightcleaningservice.com";
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Bright Cleaning Website <noreply@brightcleaningservice.com>",
          to: [notifyAddress],
          reply_to: body.email,
          subject: `[Quote Request] ${body.name}${body.company ? ` — ${body.company}` : ""}`,
          text: emailText,
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend error:", detail);
        throw new Error("Email delivery failed");
      }
    } else {
      // Development fallback
      console.log("=== CLEANING QUOTE REQUEST ===");
      console.log(emailText);
      console.log("==============================");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("contact-cleaning route error:", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong. Please call us at 773-386-2127 or try again.",
      },
      { status: 500 }
    );
  }
}
