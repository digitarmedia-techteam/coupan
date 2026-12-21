import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { AuthModalProvider } from "@/components/providers/AuthModalProvider";
import { Navbar } from "@/components/layout/Navbar";
import {
  FEEDICO_SITE_VERIFICATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Verified Coupons & Exclusive Deals`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} — Verified Coupons & Exclusive Deals`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/crazyoffers-logo.png", width: 1024, height: 512, alt: SITE_NAME }],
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
        <AuthModalProvider>
          <Navbar />
          <main>{children}</main>
        </AuthModalProvider>
      </body>
    </html>
  );
}
