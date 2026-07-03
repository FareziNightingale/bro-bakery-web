import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://brobakery.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "BRO Bakery & Cake | Bakery Premium Kalideres Jakarta Barat",
    template: "%s | BRO Bakery & Cake",
  },

  description:
    "BRO Bakery & Cake adalah toko roti premium di Tegal Alur, Kalideres, Jakarta Barat yang menyediakan roti fresh setiap hari, cake ulang tahun, snack box, hampers, dan berbagai produk bakery berkualitas.",

  keywords: [
    "BRO Bakery",
    "BRO Bakery & Cake",
    "bakery kalideres",
    "bakery jakarta barat",
    "toko roti kalideres",
    "toko roti jakarta barat",
    "roti kalideres",
    "roti jakarta barat",
    "cake ulang tahun jakarta barat",
    "snack box kalideres",
    "snack box jakarta barat",
    "hampers bakery jakarta",
    "bakery tegal alur",
    "roti fresh jakarta barat",
  ],

  authors: [{ name: "BRO Bakery & Cake" }],
  creator: "BRO Bakery & Cake",
  publisher: "BRO Bakery & Cake",
  applicationName: "BRO Bakery & Cake",
  category: "Bakery",

  alternates: {
    canonical: siteUrl,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    title: "BRO Bakery & Cake | Bakery Premium Kalideres Jakarta Barat",
    siteName: "BRO Bakery & Cake",
    description:
      "Roti fresh, cake premium, snack box, dan hampers bakery di Tegal Alur, Kalideres, Jakarta Barat.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "BRO Bakery & Cake - Bakery Premium Jakarta Barat",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "BRO Bakery & Cake",
    description:
      "Fresh • Premium • Homemade Bakery di Kalideres Jakarta Barat.",
    images: ["/twitter-image.png"],
  },

  icons: {
    icon: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },

  manifest: "/manifest.webmanifest",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  verification: {
    google: "jdIBQv23pzp3K2nluVEPqH6dp4_-aBIqOIPqUNLi3qw",
  },

  other: {
    "og:site_name": "BRO Bakery & Cake",
    "application-name": "BRO Bakery & Cake",
    "apple-mobile-web-app-title": "BRO Bakery",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7a2f08",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}