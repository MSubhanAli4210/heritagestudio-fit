import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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
      <section className="px-[7%] py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-[10px] font-bold tracking-[3px] text-accent">OUR STORY</p>
          <h1
            className="mt-3 max-w-4xl font-serif text-[clamp(42px,7vw,72px)] leading-tight"
            style={{ color: "#000000" }}
          >
            From an artist&apos;s hand to a brand made for your expression.
          </h1>
          <p className="mt-7 max-w-2xl text-sm leading-8 text-muted">
            Heritage Studio began with an artist who saw every blank surface as a chance to create something personal.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl bg-accent-dark p-8 text-background">
            <p className="text-[10px] font-bold tracking-[3px] text-[#d8d2c8]">THE BEGINNING</p>
            <p className="mt-5 font-serif text-3xl leading-tight">A paintbrush came first.</p>
            <p className="mt-4 text-sm leading-7 text-[#d8d2c8]">
              The journey started with painting: learning how color, balance, and detail could turn an idea into something people could feel.
            </p>
          </div>

          <div className="space-y-10 text-sm leading-8 text-muted">
            <div>
              <p className="text-[10px] font-bold tracking-[3px] text-accent">01 · PAINTING</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground">The eye for detail</h2>
              <p className="mt-3">
                Painting taught our artist to observe closely, experiment freely, and make each piece carry a distinct point of view.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[3px] text-accent">02 · JEWELRY</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground">A new form of expression</h2>
              <p className="mt-3">
                That creative instinct grew into jewelry. Small details became meaningful keepsakes, and every design was shaped to feel personal, wearable, and lasting.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[3px] text-accent">03 · PRINTING</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground">Art moved onto apparel</h2>
              <p className="mt-3">
                Printing opened a bigger canvas. Artwork and ideas could now live on hoodies, sweatshirts, and everyday garments without losing their original character.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[3px] text-accent">04 · HERITAGE STUDIO</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground">A brand built around you</h2>
              <p className="mt-3">
                Heritage Studio brings that full journey together. We create premium apparel that gives you the space to wear your own story, artwork, and expression.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}