import type { Metadata, Viewport } from "next";
import { Ysabeau, Ysabeau_Office } from "next/font/google";
import { person, seo, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Ysabeau({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const text = Ysabeau_Office({ subsets: ["latin", "latin-ext"], variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  authors: [{ name: person.name, url: siteUrl }],
  creator: person.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "tr_TR",
    url: "/",
    siteName: person.name,
    title: seo.title,
    description: seo.description,
    firstName: "Eylül Su",
    lastName: "Saral Acarca",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#102f40" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
