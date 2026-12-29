import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Custom Hoodie Studio Coming Soon",
  description: "Heritage Studio's custom hoodie design studio is coming soon. Discover a preview of the custom apparel experience.",
  canonical: "/customize",
});

export default function CustomizeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
