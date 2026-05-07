"use client";

import { ReactNode } from "react";

interface Service {
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
}

export default function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((svc, i) => (
        <div
          key={i}
          className="rounded-sm p-7 border flex flex-col gap-4 transition-all duration-250"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          <div
            className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
            style={{ background: "oklch(72% 0.155 58 / 0.12)", color: "var(--accent)" }}
            aria-hidden="true"
          >
            {svc.icon}
          </div>
          <div>
            <h3
              className="text-lg font-bold mb-2 leading-snug"
              style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
            >
              {svc.title}
            </h3>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}
            >
              {svc.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {svc.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-sm font-medium"
                  style={{ background: "var(--surface)", color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
