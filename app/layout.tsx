import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/estate-ui";
import { Footer } from "@/components/site-sections";

export const metadata: Metadata = {
  metadataBase: new URL("https://parma-nature-estate.fondbee1024.chatgpt.site"),
  title: {
    default: "PARMA — Private Nature Estate | Sierra Nevada Foothills",
    template: "%s | PARMA",
  },
  description:
    "Discover PARMA, a 25-acre private nature estate near Nevada City, California. Private residences, camping, RV stays, wellness, creative spaces, and gatherings.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "PARMA",
    title: "PARMA — Somewhere out of the ordinary",
    description:
      "25 acres. Endless possibilities. A private sanctuary in the Sierra Nevada foothills.",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "PARMA — Private Nature Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PARMA — Private Nature Estate",
    description: "Stay. Create. Gather. Restore.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Place",
              name: "PARMA",
              description:
                "A 25-acre private nature estate in the Sierra Nevada foothills near Nevada City, California.",
              url: "https://parma-nature-estate.fondbee1024.chatgpt.site",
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
