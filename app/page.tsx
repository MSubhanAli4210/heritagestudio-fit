import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeCatalog from "@/components/home/HomeCatalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Hoodies, Sweatshirts & Printed Apparel",
  description:
    "Choose premium hoodies and sweatshirts, upload your artwork, preview it, and create custom apparel that expresses you.",
  alternates: { canonical: "/" },
};

const steps = [
  { n: "01", icon: "♧", title: "Choose Garment", text: "Select a shirt, hoodie or sweatshirt." },
  { n: "02", icon: "↑", title: "Upload Design", text: "Upload artwork or create your own text." },
  { n: "03", icon: "◎", title: "Preview Design", text: "See how your print looks on the garment." },
  { n: "04", icon: "✓", title: "Place Order", text: "Choose your size and complete your order." },
];

export default function Home() {
  return (
    <main>
      <Navbar />
      <Suspense fallback={<div className="min-h-[520px]" aria-label="Loading products" />}>
        <HomeCatalog />
      </Suspense>

      {/* How It Works */}
      <section className="mx-[7%] my-10 grid gap-8 rounded-[18px] bg-card px-9 py-12 lg:grid-cols-[220px_repeat(4,1fr)] lg:items-start lg:gap-6">
        <div>
          <p className="text-[10px] font-bold tracking-[3px] text-accent">SIMPLE PROCESS</p>
          <h2 className="my-2.5 font-serif text-[32px] font-normal">How It Works?</h2>
          <p className="text-[13px] leading-relaxed text-muted">
            Turn your ideas into wearable art in just a few steps.
          </p>
        </div>

        {steps.map((step) => (
          <div key={step.n} className="px-2 text-center">
            <span className="text-[10px] font-bold tracking-[2px] text-accent">{step.n}</span>
            <div className="my-2.5 text-[32px]" aria-hidden="true">
              {step.icon}
            </div>
            <h3 className="mb-1.5 text-[13px] font-semibold">{step.title}</h3>
            <p className="text-[11px] leading-normal text-muted">{step.text}</p>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}