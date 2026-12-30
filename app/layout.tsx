import { reviewMode, inquiryEnabled, visitorOrigin } from "@/lib/launch";
import { Reservations } from "@/components/reservations";
import type { Metadata } from "next";
import "./globals.css";
import "./creative.css";
import { Navigation } from "@/components/estate-ui";
import { PublicChrome } from "@/components/public-chrome";
import { publishedOne } from "@/lib/cms-server";
import { settingsDefault } from "@/lib/cms-shared";
import { Footer } from "@/components/estate-footer";
import "./home.css";
import "./messages.css";

async function siteSettings() {
  return (await publishedOne("settings", "site")) || settingsDefault;
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await siteSettings();
  const name = String(settings.name);
  const description = String(settings.location);
  const title = name + " — " + description;
  return {
    metadataBase: new URL(visitorOrigin(settings.webAddress)),
    title: { default: title, template: "%s | " + name },
    description,
    icons: { icon: String(settings.favicon || "/favicon.svg") },
    openGraph: {
      type: "website", locale: "en_US", siteName: name, title, description,
      images: [{ url: "/estate-media/DJI_0236-HDR-2400.jpg", width: 2400, height: 1798, alt: name }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const dynamic = "force-dynamic";
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await siteSettings();
  const name = String(settings.name);
  const place = {
    "@context": "https://schema.org", "@type": "Place", name,
    description: settings.location, url: visitorOrigin(settings.webAddress),
    address: { "@type": "PostalAddress", addressLocality: "Nevada City", addressRegion: "CA", addressCountry: "US" },
  };
  return (
    <html lang="en">
      <body>
        <PublicChrome>
          <Navigation review={reviewMode()} name={name} logo={String(settings.logo || "")} />
        </PublicChrome>
        <main id="main">{children}</main>
        <PublicChrome><Footer settings={settings} review={reviewMode()} forms={reviewMode() || inquiryEnabled()} />
          {reviewMode() && <Reservations />}</PublicChrome>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(place).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
