import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import { ACTIVE_CAMPAIGN as c } from "@/campaigns";
import { TrackingScripts } from "@/components/TrackingScripts";
import { site } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cormorant", display: "swap" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.brand,
    title: c.seo.title,
    description: c.seo.description,
    images: [{ url: c.seo.ogImage, width: 1200, height: 630, alt: `${c.productName}, ${site.brand}` }],
  },
  twitter: { card: "summary_large_image", title: c.seo.title, description: c.seo.description, images: [c.seo.ogImage] },
};

export const viewport: Viewport = { themeColor: "#26483B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${lato.variable}`}>
      <body>
        {children}
        <TrackingScripts />
      </body>
    </html>
  );
}
