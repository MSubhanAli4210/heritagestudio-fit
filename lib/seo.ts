import type { Metadata } from "next";

export const DEFAULT_SOCIAL_IMAGE = "/images/branding/hero-hoodie.png";

type PageMetadataOptions = {
  title: string;
  description: string;
  canonical: string;
  images?: string[];
  type?: "website" | "article";
  publishedTime?: string;
};

export function createPageMetadata({
  title,
  description,
  canonical,
  images = [DEFAULT_SOCIAL_IMAGE],
  type = "website",
  publishedTime,
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | Heritage Studio`;
  const openGraphBase = {
    siteName: "Heritage Studio",
    locale: "en_PK" as const,
    title: socialTitle,
    description,
    url: canonical,
    images: images.map((url) => ({ url, alt: title })),
  };
  const openGraph = type === "article"
    ? { ...openGraphBase, type, publishedTime }
    : { ...openGraphBase, type };

  return {
    title,
    description,
    alternates: { canonical },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
  };
}
