import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SocialLinks from "@/components/layout/SocialLinks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact the Studio",
  description:
    "Contact Heritage Studio for custom order and artwork questions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="px-[7%] py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-[10px] font-bold tracking-[3px] text-accent">GET IN TOUCH</p>
          <h1 className="mt-3 font-serif text-[clamp(42px,7vw,72px)] leading-tight">Contact the studio</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">
            Questions about custom orders, artwork, sizes, or delivery? Choose the channel that works best for you.
          </p>

          <SocialLinks
            className="mt-10 grid gap-4 sm:grid-cols-3"
            linkClassName="flex min-h-[130px] flex-col justify-between rounded-2xl border border-line bg-white/55 p-5 transition hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_30px_rgba(41,39,33,0.08)]"
            iconClassName="size-7 text-accent"
            showLabels
          />

          <div className="mt-8 rounded-2xl bg-sand p-6 text-sm leading-7 text-muted">
            <p className="font-semibold text-foreground">Prefer email?</p>
            <p className="mt-2">
              Send your artwork or order questions to{" "}
              <a href="mailto:tmoaiz1@gmail.com" className="font-semibold text-accent underline underline-offset-4">
                tmoaiz1@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}