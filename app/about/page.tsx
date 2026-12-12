import Navbar from "@/components/layout/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Heritage Studio",
  description:
    "Learn about Heritage Studio and our process for turning personal ideas into premium custom apparel.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-[7%] max-w-3xl py-16 md:py-24">
        <p className="text-[10px] font-bold tracking-[3px] text-accent">OUR STUDIO</p>
        <h1
          className="mt-3 font-serif text-[clamp(42px,7vw,72px)] leading-tight"
          style={{ color: "#000000" }}
        >
          Wear Your Own Expression.
        </h1>
        <p className="mt-7 max-w-2xl text-sm leading-8 text-muted">
          Heritage Studio creates premium everyday apparel and one-of-a-kind pieces that carry your own ideas.
          Choose a garment, upload your artwork, preview it, and make it yours.
        </p>
      </section>
    </main>
  );
}