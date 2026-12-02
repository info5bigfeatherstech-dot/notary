import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { contact } from "@/data/site";

const siteFont = Noto_Sans_Devanagari({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "700"],
  variable: "--font-site",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${contact.name} | Advocate and Notary Public`,
  description: "Professional notary public services for affidavits, document certification and more. Request an appointment to confirm availability and requirements.",
  ...(contact.canonicalUrl ? { alternates: { canonical: contact.canonicalUrl } } : {}),
  openGraph: {
    title: `${contact.name} | Advocate and Notary Public`,
    description: "Professional notary services with a careful, convenient appointment process.",
    ...(contact.canonicalUrl ? { url: contact.canonicalUrl } : {}),
    siteName: `${contact.name} — Advocate and Notary Public`,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={siteFont.variable}>
      <body>{children}</body>
    </html>
  );
}
