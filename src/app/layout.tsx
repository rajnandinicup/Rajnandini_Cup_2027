import type { Metadata, Viewport } from "next";
import "@fontsource/baloo-da-2/latin-700.css";
import "@fontsource/baloo-da-2/latin-800.css";
import "@fontsource/baloo-da-2/bengali-700.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "./globals.css";
import { site } from "@/content/site";
import { findAsset } from "@/lib/assets";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import LiveBanner from "@/components/LiveBanner";

const ogImage = findAsset("images/og") || findAsset("images/hero");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Rajnandini Cup", "রাজনন্দিনী কাপ", "tennis ball cricket", "Burdwan cricket tournament", "Bardhaman", "West Bengal tennis cricket", "Rajnandini Sporting Club"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: "/",
    locale: "en_IN",
    images: ogImage ? [{ url: ogImage }] : undefined,
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: findAsset("images/favicon") || findAsset("images/logo") || "/favicon.svg",
    apple: findAsset("apple-touch-icon") || undefined,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#07061a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: site.organiser.name,
  sport: "Cricket",
  url: site.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.organiser.city,
    addressRegion: site.organiser.state,
    addressCountry: "IN",
  },
  event: {
    "@type": "SportsEvent",
    name: `${site.name} Season ${site.season.number}`,
    sport: "Tennis-ball cricket",
    ...(site.season.startDate ? { startDate: site.season.startDate, endDate: site.season.endDate || site.season.startDate } : {}),
    location: { "@type": "Place", name: site.venue.name, address: site.venue.address },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const logo = findAsset("images/logo");
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body suppressHydrationWarning>
        <Header logo={logo} />
        <main>{children}</main>
        <Footer logo={logo} />
        <LiveBanner />
        <Reveal />
      </body>
    </html>
  );
}
