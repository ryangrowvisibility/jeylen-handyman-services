"use client";

export default function ContactSection() {
  return (
    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
      {/* Left: info */}
      <div>
        <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}>
          Get in Touch
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold leading-tight mb-8"
          style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
        >
          Ready to get it done?
        </h2>
        <p
          className="text-base leading-relaxed mb-10"
          style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}
        >
          Call or text Julio directly. He responds promptly and will give you honest pricing before any work begins.
        </p>

        <div className="space-y-5">
          <a
            href="tel:6474914235"
            className="flex items-center gap-4 p-5 rounded-sm border transition-all duration-200"
            style={{ background: "var(--bg)", borderColor: "var(--border)" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
          >
            <div
              className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
              style={{ background: "oklch(72% 0.155 58 / 0.15)", color: "var(--accent)" }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.73 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.49 6.49l1.02-1.02a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <p className="text-lg font-bold" style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}>647-491-4235</p>
              <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>Call or text anytime · 7 AM – 9 PM daily</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-5 rounded-sm border" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
            <div
              className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
              style={{ background: "oklch(72% 0.155 58 / 0.15)", color: "var(--accent)" }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <p className="text-base font-semibold" style={{ fontFamily: "var(--font-dmsans)", color: "var(--text-primary)" }}>Hours</p>
              <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>Monday – Sunday · 7:00 AM to 9:00 PM</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-sm border" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
            <div
              className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
              style={{ background: "oklch(72% 0.155 58 / 0.15)", color: "var(--accent)" }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <p className="text-base font-semibold" style={{ fontFamily: "var(--font-dmsans)", color: "var(--text-primary)" }}>Service Area</p>
              <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>Mississauga · Toronto · GTA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: map embed */}
      <div className="rounded-sm overflow-hidden border" style={{ borderColor: "var(--border)" }}>
        <iframe
          title="Jeylen Handyman Services service area map"
          width="100%"
          height="400"
          style={{ border: 0, display: "block" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=Mississauga+ON+Canada&output=embed"
          aria-label="Map showing Mississauga, Ontario — Jeylen Handyman's service area"
        />
      </div>
    </div>
  );
}
