import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeCatalog from "@/components/home/HomeCatalog";
import { HomeCatalogSkeleton } from "@/components/ui/PageSkeleton";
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
      <section className="grid min-h-[520px] grid-cols-1 items-center gap-10 overflow-hidden px-[7%] pb-[60px] pt-10 lg:grid-cols-2 lg:pt-[60px]">
        <div className="relative z-[2] max-w-[600px]">
          <p className="text-xs font-bold tracking-[2.4px] text-accent">
            HERITAGE STUDIO — CUSTOM APPAREL
          </p>
          <h1 className="my-5 font-serif text-[clamp(48px,6.5vw,84px)] font-normal leading-[1.05] tracking-[-0.03em]">
            Wear Your
            <br />
            <span className="italic text-[#8b785f]">Own Expression.</span>
          </h1>
          <p className="mb-8 max-w-[460px] text-base leading-[1.8] text-muted">
            Premium apparel. Custom printing. Endless possibilities. Turn your
            ideas into something you can wear.
          </p>
          <Link
            href="/customize"
            className="inline-flex items-center gap-4 bg-foreground px-6 py-3.5 text-sm font-bold tracking-[1px] text-white transition hover:-translate-y-0.5 hover:bg-accent-dark"
          >
            Design Your Own <span>↗</span>
          </Link>
        </div>

        <div className="relative flex items-center justify-center px-5 py-[30px]">
          <div className="relative w-full max-w-[380px] overflow-hidden rounded-xl bg-cloth shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <Image
              src="/images/branding/hero-hoodie.png"
              alt="Heritage Studio black hoodie"
              width={760}
              height={900}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 90vw, 380px"
              quality={75}
              className="block h-[380px] w-full object-contain p-3"
            />
            <span className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded border border-dashed border-white/70 bg-black/45 px-4 py-2.5 text-xs font-bold tracking-[1.5px] text-white backdrop-blur-sm">
              YOUR DESIGN HERE
            </span>
          </div>
          <div className="absolute right-[5%] top-[5%] -rotate-6 rounded-lg border border-line bg-background px-3.5 py-2.5 font-serif text-sm italic leading-snug">
            <span className="mb-0.5 block text-lg">✳</span>
            Upload your design
            <br />&amp; see it live!
          </div>
          <div className="absolute bottom-[8%] left-[5%] -rotate-10 font-serif text-base italic text-accent">
            CUSTOM
            <br />
            PRINTING
          </div>
        </div>
      </section>

      <Suspense fallback={<HomeCatalogSkeleton />}>
        <HomeCatalog />
      </Suspense>

      {/* How It Works */}
      <section className="mx-[7%] my-10 grid gap-8 rounded-[18px] bg-card px-9 py-12 lg:grid-cols-[220px_repeat(4,1fr)] lg:items-start lg:gap-6">
        <div>
          <p className="text-xs font-bold tracking-[2.4px] text-accent">SIMPLE PROCESS</p>
          <h2 className="my-2.5 font-serif text-4xl font-normal">How It Works?</h2>
          <p className="text-[15px] leading-relaxed text-muted">
            Turn your ideas into wearable art in just a few steps.
          </p>
        </div>

        {steps.map((step) => (
          <div key={step.n} className="px-2 text-center">
            <span className="text-xs font-bold tracking-[1.5px] text-accent">{step.n}</span>
            <div className="my-2.5 text-[32px]" aria-hidden="true">
              {step.icon}
            </div>
            <h3 className="mb-1.5 text-[15px] font-bold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{step.text}</p>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}