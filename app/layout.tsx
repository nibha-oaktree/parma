import type { Metadata } from "next";
import "./globals.css";
import "./creative.css";
import { Navigation } from "@/components/estate-ui";
import { PublicChrome } from "@/components/public-chrome";
import { publishedOne } from "@/lib/cms-server";
import { settingsDefault } from "@/lib/cms-shared";
import { Footer } from "@/components/site-sections";

const baseMetadata: Metadata = {
  metadataBase: new URL("https://parma-nature-estate.nibha-swarup11.chatgpt.site"),
  title: {
    default: "PARMA by Nibha — Private Nature Estate | Sierra Nevada Foothills",
    template: "%s | PARMA by Nibha",
  },
  description:
    "Discover PARMA by Nibha, a 25-acre private nature estate near Nevada City, California. Private residences, camping, RV stays, wellness, creative spaces, and gatherings.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "PARMA by Nibha",
    title: "PARMA by Nibha — Somewhere out of the ordinary",
    description:
      "25 acres. Endless possibilities. A private sanctuary in the Sierra Nevada foothills.",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "PARMA by Nibha — Private Nature Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PARMA by Nibha — Private Nature Estate",
    description: "Stay. Create. Gather. Restore.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const s = (await publishedOne("settings", "site")) || settingsDefault;
  return {
    ...baseMetadata,
    title: { default: String(s.seoTitle), template: "%s | " + String(s.name) },
    description: String(s.seoDescription),
    icons: { icon: String(s.favicon || "/favicon.svg") },
    twitter: {
      card: "summary_large_image",
      title: String(s.seoTitle),
      description: String(s.seoDescription),
    },
    openGraph: {
      ...baseMetadata.openGraph,
      siteName: String(s.name),
      title: String(s.seoTitle),
      description: String(s.seoDescription),
    },
  };
}
export const dynamic = "force-dynamic";
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = (await publishedOne("settings", "site")) || settingsDefault;
  return (
    <html lang="en">
      <body>
        <PublicChrome>
          <Navigation
            openForStays={settings.stayStatus === "Open"}
            name={String(settings.name)}
            logo={String(settings.logo)}
            tagline={String(settings.tagline)}
          />
        </PublicChrome>
        <main id="main">{children}</main>
        <PublicChrome>
          <Footer />
        </PublicChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Place",
              name: String(settings.name),
              description:
                "A 25-acre private creative sanctuary and retreat destination in the Sierra Nevada foothills near Nevada City, California.",
              url: "https://parma-nature-estate.nibha-swarup11.chatgpt.site",
              address: {
                "@type": "PostalAddress",
                addressRegion: "CA",
                addressCountry: "US",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
