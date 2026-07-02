import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://brobakery.id"),

  title: {
    default: "BRO Bakery & Cake | Fresh • Premium • Homemade",
    template: "%s | BRO Bakery & Cake",
  },

  description:
    "BRO Bakery & Cake menyediakan roti fresh, cake premium, snack box, hampers, dan berbagai produk bakery berkualitas di Tegal Alur, Kalideres, Jakarta Barat.",

  keywords: [
    "BRO Bakery",
    "BRO Bakery & Cake",
    "Bakery Jakarta Barat",
    "Roti Jakarta Barat",
    "Roti Kalideres",
    "Cake Jakarta Barat",
    "Snack Box Jakarta Barat",
    "Hampers Bakery",
    "Bakery Tegal Alur",
    "Fresh Bread",
    "Birthday Cake",
    "Roti Premium",
    "Bakery Indonesia",
  ],

  authors: [
    {
      name: "BRO Bakery & Cake",
    },
  ],

  creator: "BRO Bakery & Cake",

  publisher: "BRO Bakery & Cake",

  applicationName: "BRO Bakery & Cake",

  category: "Bakery",

  alternates: {
    canonical: "/",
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

    url: "https://brobakery.id",

    title: "BRO Bakery & Cake",

    siteName: "BRO Bakery & Cake",

    description:
      "Fresh • Premium • Homemade. Menyediakan roti, cake, snack box, hampers, dan aneka bakery berkualitas di Jakarta Barat.",

    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "BRO Bakery & Cake",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "BRO Bakery & Cake",

    description:
      "Fresh • Premium • Homemade Bakery di Jakarta Barat.",

    images: ["/twitter-image.png"],
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
    ],

    apple: [
      {
        url: "/apple-icon.png",
        sizes: "180x180",
      },
    ],

    shortcut: "/favicon.ico",
  },

  manifest: "/manifest.webmanifest",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  verification: {
    google: "ISI_NANTI_DARI_GOOGLE_SEARCH_CONSOLE",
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