import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const BASE_URL = "https://regalofficial.com"; // ← update to your domain

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "REGAL — House of Fashion | Lagos",
    template: "%s | REGAL",
  },
  description:
    "REGAL is a Lagos-born contemporary fashion house crafting ready-to-wear, bespoke tailoring, and accessories for extraordinary women. Dressing power, globally.",
  keywords: [
    "Regal fashion",
    "Nigerian fashion brand",
    "Lagos fashion house",
    "African luxury fashion",
    "bespoke tailoring Lagos",
    "African women fashion",
    "ready-to-wear Nigeria",
    "regal.official_",
  ],
  authors: [{ name: "REGAL Official" }],
  creator: "REGAL",
  publisher: "REGAL",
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
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: BASE_URL,
    siteName: "REGAL",
    title: "REGAL — House of Fashion | Lagos",
    description:
      "A Lagos-born contemporary fashion house dressing extraordinary women for the world. Ready-to-wear, bespoke tailoring, and accessories.",
    images: [
      {
        url: "/og-image.jpg", // add a 1200×630 brand image to /public
        width: 1200,
        height: 630,
        alt: "REGAL — House of Fashion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "REGAL — House of Fashion | Lagos",
    description:
      "A Lagos-born contemporary fashion house. Ready-to-wear, bespoke tailoring, and accessories for extraordinary women.",
    images: ["/og-image.jpg"],
    creator: "@regalofficial_",
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    // google: "your-google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Tenor+Sans&family=Raleway:wght@200;300;400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ClothingStore",
              name: "REGAL",
              url: BASE_URL,
              logo: `${BASE_URL}/logo.png`,
              description:
                "A Lagos-born contemporary fashion house crafting ready-to-wear, bespoke tailoring, and accessories for extraordinary women.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Victoria Island",
                addressRegion: "Lagos",
                addressCountry: "NG",
              },
              sameAs: [
                "https://www.instagram.com/regal.official_",
              ],
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "10:00",
                closes: "18:00",
              },
            }),
          }}
        />
      </head>
      <body>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
