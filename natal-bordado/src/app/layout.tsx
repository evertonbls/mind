import type { Metadata, Viewport } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import { ACTIVE_CAMPAIGN as c } from "@/campaigns";
import { TrackingScripts } from "@/components/TrackingScripts";
import { site } from "@/config/site";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-fraunces", display: "swap" });
const work = Work_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-work", display: "swap" });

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
    <html lang="pt-BR" className={`${fraunces.variable} ${work.variable}`}>
      <body>
        {children}
        <TrackingScripts />
      </body>
    </html>
  );
}
