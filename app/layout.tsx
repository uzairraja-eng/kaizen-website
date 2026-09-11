import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kaizenoutsourcing.com"),
  title: {
    default: "Kaixen | Software, Tax Filing & Accounting Services",
    template: "%s | Kaixen"
  },
  description: "Kaixen delivers custom software development, tax filing services, accounting support, and business support solutions.",
  keywords: ["software development company", "tax filing services", "accounting services", "bookkeeping", "business support", "Kaixen"],
  authors: [{ name: "Kaixen" }],
  creator: "Kaixen",
  openGraph: {
    title: "Kaixen | Software, Tax Filing & Accounting Services",
    description: "Trusted partner for software development, tax filing, accounting, and business support services.",
    url: "https://kaizenoutsourcing.com",
    siteName: "Kaixen",
    images: [{ url: "/images/kaizen-global-tech.svg", width: 1536, height: 900, alt: "Kaixen business services visual" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaixen",
    description: "Software development, tax filing, accounting, and business support services.",
    images: ["/images/kaizen-global-tech.svg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
  }
};

export const viewport: Viewport = { themeColor: "#07111f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
