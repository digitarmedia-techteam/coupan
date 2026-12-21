import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { AuthModalProvider } from "@/components/providers/AuthModalProvider";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildSiteSchemaGraph } from "@/lib/seo";
import {
  FEEDICO_SITE_VERIFICATION,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} — Verified Coupons & Exclusive Deals`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: `${SITE_NAME} — Verified Coupons & Exclusive Deals`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/crazyoffers-logo.png", width: 1024, height: 512, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Verified Coupons & Exclusive Deals`,
    description: SITE_DESCRIPTION,
    images: ["/crazyoffers-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    other: {
      "feedico-site-verification": FEEDICO_SITE_VERIFICATION,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <JsonLd data={buildSiteSchemaGraph()} />
        <AuthModalProvider>
          <Navbar />
          <main>{children}</main>
        </AuthModalProvider>
      </body>
    </html>
  );
}
