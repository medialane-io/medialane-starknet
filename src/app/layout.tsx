import type { Metadata } from "next";
import { Inter, Urbanist } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Providers } from "./providers";
import { JsonLd } from "@medialane/ui/json-ld";
import { APP_URL, defaultRobots } from "@/lib/seo";
import "@medialane/ui/styles";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const urbanist = Urbanist({ subsets: ["latin"], display: "swap", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "Medialane Creator Launchpad & NFT Marketplace",
    template: "%s | Medialane",
  },
  description: "Create and trade digital assets with privacy by design. Creators and owners receive 99% of every sale.",
  keywords: ["NFT", "Launchpad", "Creator", "Marketplace"],
  authors: [{ name: "Medialane" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  robots: defaultRobots,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Medialane",
    description: "Create and trade digital assets with privacy by design. Creators and owners receive 99% of every sale.",
    siteName: "Medialane",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Medialane" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@medialane_io",
    images: ["/og-image.jpg"],
  },
};

const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Medialane",
    url: APP_URL,
    logo: `${APP_URL}/medialane.png`,
    sameAs: [
      "https://x.com/medialane_io",
      "https://docs.medialane.io",
      "https://www.youtube.com/@MedialaneIO",
      "https://github.com/medialane-io",
      "https://www.instagram.com/medialane_io/",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Medialane",
    url: APP_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${APP_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
];

export const viewport = {
  themeColor: "black",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const BACKEND_ORIGIN = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_MEDIALANE_BACKEND_URL ?? "").origin;
  } catch {
    return null;
  }
})();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>

        {BACKEND_ORIGIN && (
          <>
            <link rel="preconnect" href={BACKEND_ORIGIN} />
            <link rel="dns-prefetch" href={BACKEND_ORIGIN} />
          </>
        )}
      </head>
      <body className={`${inter.className} ${urbanist.variable}`}>

        <GoogleAnalytics gaId="AW-18112836088" />
        <JsonLd data={siteJsonLd} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
