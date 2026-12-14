import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://topnochenterprises.com";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Topnoch Enterprises LLC",
    default: "Topnoch Enterprises LLC — Structure. Capital. Wealth.",
  },
  description:
    "Business coaching and education for entrepreneurs — business structure, financial readiness, and wealth-building strategy with Maurice L. Coleman.",
  keywords: [
    "business coaching",
    "financial literacy",
    "entrepreneur coaching",
    "business structure",
    "small business education",
    "wealth building",
    "SCW Method",
  ],
  authors: [{ name: "Maurice L. Coleman" }],
  creator: "Topnoch Enterprises LLC",
  publisher: "Topnoch Enterprises LLC",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Topnoch Enterprises LLC — Structure. Capital. Wealth.",
    description:
      "Business coaching and education for entrepreneurs — business structure, financial readiness, and wealth-building strategy with Maurice L. Coleman.",
    type: "website",
    locale: "en_US",
    siteName: "Topnoch Enterprises LLC",
    url: SITE_URL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Topnoch Enterprises" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Topnoch Enterprises LLC — Structure. Capital. Wealth.",
    description:
      "Business coaching and education for entrepreneurs — structure, strategy, and wealth building.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6a979c1ae27858db9ecb4aa2"
          strategy="afterInteractive"
          />
      </body>
    </html>
  );
}
