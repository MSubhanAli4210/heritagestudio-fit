import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.BETTER_AUTH_URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
        width: 448,
        height: 600,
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
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${siteUrl}/#organization`,
                  name: "Heritage Studio",
                  url: siteUrl,
                  logo: `${siteUrl}/icons/HS%20Logo%20mark%20b.png`,
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Heritage Studio",
                  inLanguage: "en-PK",
                  publisher: {
                    "@id": `${siteUrl}/#organization`,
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