import type { Metadata } from "next";
import { Zilla_Slab } from "next/font/google";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const zillaSlab = Zilla_Slab({
  variable: "--font-zilla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jeylen Handyman Services | Mississauga & GTA | 4.9★ Rated",
  description:
    "Julio at Jeylen Handyman Services brings skilled, detail-obsessed craftsmanship to Mississauga and the GTA. Drywall, painting, plumbing fixtures, tiling, and more. 4.9 stars across 33 Google reviews. Call 647-491-4235.",
  openGraph: {
    title: "Jeylen Handyman Services | Mississauga & GTA",
    description:
      "Professional handyman serving Mississauga and the GTA. 4.9★/33 reviews. Fair prices, attention to detail, 7-day availability.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Jeylen Handyman Services",
    description:
      "Professional handyman services in Mississauga and GTA. Drywall, painting, plumbing fixtures, shower door installation, and more.",
    telephone: "647-491-4235",
    areaServed: ["Mississauga", "Toronto", "GTA"],
    openingHours: "Mo-Su 07:00-21:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "33",
      bestRating: "5",
    },
    url: "https://jeylen-handyman-services.vercel.app",
  };

  return (
    <html
      lang="en"
      className={`${zillaSlab.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
