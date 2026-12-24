import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.BETTER_AUTH_URL ||
      "http://localhost:3000",
  ),
  title: {
    default: "Heritage Studio | Custom Hoodies, Sweatshirts & Printed Apparel",
    template: "%s | Heritage Studio",
  },
  description:
    "Shop premium hoodies and sweatshirts, or create custom printed apparel with your own artwork at Heritage Studio.",
  keywords: [
    "Heritage Studio",
    "custom apparel",
    "custom hoodies",
    "custom sweatshirts",
    "printed clothing",
    "personalized clothing",
  ],
  authors: [{ name: "Heritage Studio" }],
  creator: "Heritage Studio",
  publisher: "Heritage Studio",
  applicationName: "Heritage Studio",
  category: "shopping",
  icons: {
    icon: [
      {
        url: "/icons/hs-mark-square.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    apple: [
      {
        url: "/icons/hs-mark-square.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Heritage Studio",
    title: "Heritage Studio | Wear Your Own Expression",
    description:
      "Premium everyday clothing and custom printed apparel made with your own ideas.",
    images: [
      {
        url: "/images/branding/hero-hoodie.png",
        width: 1200,
        height: 630,
        alt: "Heritage Studio custom apparel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Heritage Studio | Wear Your Own Expression",
    description:
      "Shop premium apparel or customize a garment with your own design.",
    images: ["/images/branding/hero-hoodie.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000"}/#organization`,
                  name: "Heritage Studio",
                  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000",
                  logo: `${process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000"}/icons/HS%20Logo%20mark%20b.png`,
                },
                {
                  "@type": "WebSite",
                  "@id": `${process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000"}/#website`,
                  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000",
                  name: "Heritage Studio",
                  inLanguage: "en-PK",
                  publisher: {
                    "@id": `${process.env.NEXT_PUBLIC_SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000"}/#organization`,
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}