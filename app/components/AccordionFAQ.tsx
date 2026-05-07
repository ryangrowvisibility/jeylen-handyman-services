"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Julio serves Mississauga and the greater GTA area. Whether you're in central Mississauga, near the waterfront, or further into the city, reach out and confirm your address — most GTA locations are covered."
  },
  {
    q: "What kinds of jobs do you take on?",
    a: "Jeylen Handyman handles a wide range of home repairs and installations: drywall installation and patching (including custom builds above windows), glass shower door installation, interior painting and accent features, plumbing fixture replacement (toilets, vanity tops, faucets), and general home repair and maintenance. If you're unsure whether your job qualifies, just call — Julio will tell you straight."
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Julio provides upfront, transparent pricing before work begins. No surprise invoices. Customers consistently mention fair pricing as one of the top reasons they book again."
  },
  {
    q: "How quickly can you get to my home?",
    a: "Availability varies by season, but Julio works 7 days a week, 7 AM to 9 PM. Same-day or next-day bookings are often possible for smaller jobs. Call 647-491-4235 to check current availability."
  },
  {
    q: "Are you insured?",
    a: "Please confirm directly with Julio when you book. He will be able to answer any questions about coverage and provide any documentation you need before work starts."
  },
  {
    q: "How do I book a job?",
    a: "The easiest way is to call or text 647-491-4235. Julio responds promptly and will walk you through the scope, timing, and pricing before anything is confirmed."
  },
];

export default function AccordionFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="divide-y" style={{ borderColor: "var(--border)" }}>
      {faqs.map((faq, i) => (
        <div key={i}>
          <button
            className="w-full flex items-start justify-between gap-4 py-5 text-left transition-colors duration-200"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            aria-expanded={openIdx === i}
          >
            <span
              className="text-base font-semibold leading-snug"
              style={{ color: openIdx === i ? "var(--accent)" : "var(--text-primary)", fontFamily: "var(--font-dmsans)", transition: "color 200ms" }}
            >
              {faq.q}
            </span>
            <span
              className="mt-0.5 shrink-0 transition-transform duration-200"
              style={{ transform: openIdx === i ? "rotate(45deg)" : "rotate(0deg)", color: "var(--accent)" }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </span>
          </button>
          {openIdx === i && (
            <div
              className="pb-5 leading-relaxed text-base"
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}
            >
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
