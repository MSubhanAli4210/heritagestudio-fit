import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customize Your Apparel",
  description:
    "Upload your artwork, preview your design, choose a size and placement, and add custom apparel to your cart.",
  alternates: { canonical: "/customize" },
};

export default function CustomizeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
