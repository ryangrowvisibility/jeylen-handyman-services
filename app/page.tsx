import NavBar from "./components/NavBar";
import StatBlock from "./components/StatBlock";
import AccordionFAQ from "./components/AccordionFAQ";
import HeroCTA from "./components/HeroCTA";
import ServiceCards from "./components/ServiceCards";
import ContactSection from "./components/ContactSection";

const services = [
  {
    title: "Drywall Installation & Repair",
    description:
      "From full wall builds — including custom drywall above window frames — to seamless patch repairs, Julio's drywall work finishes clean and flush. No rough edges, no paint bleeds, no callbacks.",
    tags: ["New Walls", "Patching", "Custom Builds"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
      </svg>
    ),
  },
  {
    title: "Glass Shower Door Installation",
    description:
      "Professional fitting and leveling of glass shower doors. Julio brings experience with multiple door types — frameless, semi-frameless, and hinged — with clean silicone finishes that hold long-term.",
    tags: ["Frameless", "Semi-Frameless", "Hinged"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="1" />
        <line x1="12" y1="2" x2="12" y2="22" />
      </svg>
    ),
  },
  {
    title: "Interior Painting",
    description:
      "Rooms, accent walls, ceilings, and millwork. Clean prep, proper priming, and careful cutting-in produce results that last. No roller splatter on the trim, no thin patches that show through.",
    tags: ["Accent Walls", "Ceilings", "Trim Work"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 16.1A5 5 0 0 1 5.5 8h.5l-.5-3h3l-.5 3H10a5 5 0 0 1 3.9 8.1" />
        <path d="M2 16l4 6h12l4-6" />
        <line x1="12" y1="8" x2="12" y2="2" />
        <line x1="12" y1="2" x2="16" y2="2" />
      </svg>
    ),
  },
  {
    title: "Plumbing Fixture Replacement",
    description:
      "Toilet replacements, vanity tops, sinks, faucets, and water filter installations. Julio works methodically to shut off cleanly, swap without leaks, and test thoroughly before calling the job done.",
    tags: ["Toilets", "Vanity Tops", "Faucets"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14M5 8a2 2 0 1 0-4 0c0 4 4 6 4 6" />
        <path d="M19 8a2 2 0 1 1 4 0c0 4-4 6-4 6" />
        <path d="M5 14s4 2 7 2 7-2 7-2" />
        <line x1="12" y1="16" x2="12" y2="22" />
      </svg>
    ),
  },
  {
    title: "General Home Repairs",
    description:
      "Door adjustments, flooring repairs, baseboards, caulking, and the long list of nagging fixes that stack up around the house. Julio handles them with the same care as bigger jobs — no shortcuts on the small stuff.",
    tags: ["Doors", "Flooring", "Baseboards"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Tiling",
    description:
      "Bathroom tile, backsplashes, and feature walls. Proper adhesive application, consistent spacing, and clean grout lines. Julio brings patience to tiling — it shows in the finished joints.",
    tags: ["Bathrooms", "Backsplash", "Feature Walls"],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
];

const process = [
  {
    step: "01",
    title: "Call or Text",
    body: "Reach Julio at 647-491-4235. Describe the job — no need to have every detail figured out. He will ask the right questions to understand the scope.",
  },
  {
    step: "02",
    title: "Upfront Pricing",
    body: "Julio provides a clear, honest price before any work starts. Customers consistently mention no surprise invoices. What he quotes is what you pay.",
  },
  {
    step: "03",
    title: "Scheduled Visit",
    body: "Book a time that works. Julio is available 7 days a week, 7 AM to 9 PM. He shows up when he says he will — punctuality is one of the things reviewers mention most.",
  },
  {
    step: "04",
    title: "The Work",
    body: "Julio works carefully and cleans up completely. Detail-oriented by nature — he treats each job as if it's his own home. Multiple customers describe discovering new problems they did not notice, addressed without being asked.",
  },
  {
    step: "05",
    title: "Walkthrough & Sign-off",
    body: "Before he leaves, Julio walks through the finished work with you. Everything gets checked. Anything that is not right gets fixed on the spot. No waiting for a follow-up visit.",
  },
];

const testimonials = [
  {
    name: "Krishna K.",
    location: "Mississauga",
    service: "Drywall & Home Repairs",
    quote:
      "Julio came with a long list of repairs to tackle, including drywall work above our window frames. He handled each one methodically and exactly right. He is absolutely the perfect person for current and future home repair needs.",
  },
  {
    name: "Elise P.",
    location: "Mississauga",
    service: "Glass Shower Door Installation",
    quote:
      "Courteous, professional, and experienced from start to finish. The shower door installation went smoothly — no gaps, no wobble, completely solid. Good job at a good price. Will recommend and call again without hesitation.",
  },
  {
    name: "Brenda L.",
    location: "Mississauga",
    service: "Painting, Toilets, Vanity Tops",
    quote:
      "Julio completed multiple jobs in our home — painting, toilet replacement, vanity tops — with confidence and real attention to detail. You can tell he genuinely cares about the result. We will definitely call him back.",
  },
];

export default function Page() {
  return (
    <>
      <NavBar />

      <main>
        {/* HERO: Editorial Split */}
        <section
          className="min-h-[100dvh] pt-16 flex items-center"
          style={{ background: "var(--bg)" }}
          aria-label="Hero"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
            {/* Left column */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs font-semibold uppercase tracking-widest mb-8"
                style={{ background: "oklch(72% 0.155 58 / 0.15)", color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}
              >
                <span aria-hidden="true">★★★★★</span>
                <span>4.9 across 33 Google Reviews</span>
              </div>

              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tight mb-8"
                style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
              >
                Home repairs
                <br />
                done right.
                <br />
                <span style={{ color: "var(--accent)" }}>First time.</span>
              </h1>

              <p
                className="text-lg leading-relaxed mb-10 max-w-lg"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}
              >
                Julio at Jeylen Handyman brings real skill and meticulous attention to every job in Mississauga and the GTA. Drywall, painting, plumbing fixtures, tiling, and whatever else the house has been waiting for.
              </p>

              <HeroCTA />
            </div>

            {/* Right column: trust cards */}
            <div className="grid grid-cols-1 gap-4">
              <div
                className="rounded-sm p-6 border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
              >
                <div className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-zilla)", color: "var(--accent)" }}>7 Days a Week</div>
                <div className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>Available Monday through Sunday, 7 AM to 9 PM</div>
              </div>
              <div
                className="rounded-sm p-6 border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
              >
                <div className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}>Mississauga &amp; GTA</div>
                <div className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>Serving the full GTA region from central Mississauga outward</div>
              </div>
              <div
                className="rounded-sm p-6 border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
              >
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold" style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}>33</span>
                  <span className="text-base font-medium" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>verified Google reviews</span>
                </div>
                <div className="flex gap-1" aria-label="4.9 out of 5 stars">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ color: "var(--accent)" }} aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                  <span className="ml-1 text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>4.9 avg</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STAT BLOCK */}
        <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }} aria-label="Key statistics">
          <div className="max-w-4xl mx-auto px-6">
            <StatBlock />
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-24 lg:py-36" style={{ background: "var(--bg)" }} aria-label="Services">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="mb-16">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}>
                What Julio Does
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight max-w-xl"
                style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
              >
                Every job handled with the same care
              </h2>
            </div>
            <ServiceCards services={services} />
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section
          id="reviews"
          className="py-24 lg:py-36"
          style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
          aria-label="Customer reviews"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="mb-16">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}>
                What Clients Say
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight"
                style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
              >
                The kind of work people
                <br className="hidden md:block" />
                call back for
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="rounded-sm p-7 border flex flex-col justify-between gap-6"
                  style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                >
                  <div>
                    <div className="flex gap-1 mb-5" aria-label="5 stars">
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ color: "var(--accent)" }} aria-hidden="true">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                    <blockquote
                      className="text-base leading-relaxed"
                      style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="border-t pt-5" style={{ borderColor: "var(--border)" }}>
                    <p className="font-semibold text-sm" style={{ color: "var(--text-primary)", fontFamily: "var(--font-dmsans)" }}>{t.name}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>
                      {t.location} &middot; {t.service}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-8 rounded-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border"
              style={{ background: "var(--bg)", borderColor: "var(--border)" }}
            >
              <div>
                <p className="font-bold text-lg" style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}>
                  4.9 stars across 33 Google reviews
                </p>
                <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>
                  Verified reviews from real Mississauga and GTA homeowners
                </p>
              </div>
              <a
                href="https://www.google.com/maps/place/?q=place_id:ChIJSasYsnlrK4gRhADRRmgISnc"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-sm font-semibold underline underline-offset-4"
                style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}
              >
                View on Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="py-24 lg:py-36" style={{ background: "var(--bg)" }} aria-label="How it works">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="mb-16">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}>
                How It Works
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight max-w-lg"
                style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
              >
                From first call to final walkthrough
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {process.map((p, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <div
                    className="text-4xl font-bold leading-none"
                    style={{ fontFamily: "var(--font-zilla)", color: "oklch(72% 0.155 58 / 0.25)" }}
                    aria-hidden="true"
                  >
                    {p.step}
                  </div>
                  <h3
                    className="text-xl font-bold leading-snug"
                    style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}
                  >
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STANDARDS */}
        <section
          id="about"
          className="py-24 lg:py-36"
          style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
          aria-label="Our approach"
        >
          <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-6" style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}>
              The Way Julio Works
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight mb-10"
              style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
            >
              Detail-obsessed by default
            </h2>
            <div className="space-y-6 text-left">
              <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}>
                Most handyman work is invisible when done right. The drywall sits flush. The shower door closes clean. The toilet does not shift. You stop thinking about it because there is nothing to think about. That is the standard Julio holds every job to.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}>
                Customers consistently mention the same things: he shows up when he says he will, he prices fairly before starting, and he cleans up completely when done. These are baseline expectations that should go without saying — but in this trade, they still need to be said. Julio just delivers them without the conversation.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}>
                He is also a listener. More than one client has mentioned that Julio noticed something else in the house that needed attention and flagged it before it became a bigger problem. That is the kind of trade relationship that earns repeat calls — and a lot of five-star reviews.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-dmsans)" }}>
                Seven days a week. Mississauga and the GTA. No minimum job size, no condescension about small fixes. Just careful, honest work from someone who takes the craft seriously.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 lg:py-36" style={{ background: "var(--bg)" }} aria-label="Frequently asked questions">
          <div className="max-w-3xl mx-auto px-6 lg:px-10">
            <div className="mb-12">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-dmsans)" }}>
                Common Questions
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight"
                style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}
              >
                Before you call
              </h2>
            </div>
            <AccordionFAQ />
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="py-24 lg:py-36"
          style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)" }}
          aria-label="Contact information"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <ContactSection />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className="py-10 border-t"
        style={{ background: "var(--bg)", borderColor: "var(--border)" }}
        aria-label="Footer"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-base" style={{ fontFamily: "var(--font-zilla)", color: "var(--text-primary)" }}>
              Jeylen Handyman Services
            </p>
            <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>
              Mississauga &amp; GTA &middot; 647-491-4235
            </p>
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-dmsans)" }}>
            &copy; {new Date().getFullYear()} Jeylen Handyman Services. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
