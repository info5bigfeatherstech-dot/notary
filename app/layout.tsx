import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { contact } from "@/data/site";

const siteFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-site",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${contact.name} | Legal Documentation, Government Services & Online Solutions`,
  description:
    "Deshmukh Stamp and Setu Kendra near Collector Office, RTO Office Road, Chandrapur, Maharashtra — stamp papers, notary, affidavits, government certificates, business registrations, land records and online services.",
  ...(contact.canonicalUrl
    ? { alternates: { canonical: contact.canonicalUrl } }
    : {}),
  openGraph: {
    title: `${contact.name} | Chandrapur, Maharashtra`,
    description:
      "Your One-Stop Destination for Legal Documentation, Government Services and Online Solutions.",
    ...(contact.canonicalUrl ? { url: contact.canonicalUrl } : {}),
    siteName: contact.name,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={siteFont.variable}>
      <body>{children}</body>
    </html>
  );
}
