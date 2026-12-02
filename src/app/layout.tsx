import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/content";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hanken",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F3EF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.seo.studioTitle,
    template: "%s · Antoniele Santos Beauty Studio",
  },
  description: SITE_CONFIG.seo.studioDescription,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_CONFIG.brandName,
    title: SITE_CONFIG.seo.studioTitle,
    description: SITE_CONFIG.seo.studioDescription,
    images: [
      {
        url: "/images/hero-alongamento-nude.jpg",
        width: 1200,
        height: 1600,
        alt: "Antoniele Santos Beauty Studio — Alongamento em gel e nail design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.studioTitle,
    description: SITE_CONFIG.seo.studioDescription,
    images: ["/images/hero-alongamento-nude.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bodoniModa.variable} ${hankenGrotesk.variable}`}
    >
      <body className="min-h-screen bg-porcelana text-cacau font-serif antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-50 focus:bg-porcelana focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-cacau focus:border focus:border-areia"
        >
          Ir para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
