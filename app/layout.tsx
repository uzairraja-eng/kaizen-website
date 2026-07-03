import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kaizenoutsourcing.com"),
  title: {
    default: "Kaizen Outsourcing | Global IT Outsourcing & Software Development",
    template: "%s | Kaizen Outsourcing"
  },
  description: "Kaizen Outsourcing delivers global IT hardware outsourcing, technical support, infrastructure solutions, cloud services, and software development for modern enterprises.",
  keywords: ["IT outsourcing", "software development company", "technical support", "IT hardware outsourcing", "infrastructure management", "cloud solutions", "Kaizen Outsourcing"],
  authors: [{ name: "Kaizen Outsourcing" }],
  creator: "Kaizen Outsourcing",
  openGraph: {
    title: "Kaizen Outsourcing | Global IT Outsourcing & Software Development",
    description: "Trusted international technology partner for IT outsourcing, support, infrastructure, and software engineering.",
    url: "https://kaizenoutsourcing.com",
    siteName: "Kaizen Outsourcing",
    images: [{ url: "/images/kaizen-global-tech.svg", width: 1536, height: 900, alt: "Kaizen Outsourcing global technology operations visual" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaizen Outsourcing",
    description: "Global IT outsourcing, infrastructure, support, and software development solutions.",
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
