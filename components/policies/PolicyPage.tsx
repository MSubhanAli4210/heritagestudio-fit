import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";

export default function PolicyPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main>
      <Navbar />
      <article className="mx-auto max-w-4xl px-[7%] py-12 md:py-20">
        <p className="text-[10px] font-bold tracking-[3px] text-accent">HERITAGE STUDIO POLICIES</p>
        <h1 className="mt-3 font-serif text-[clamp(38px,6vw,64px)] leading-tight">{title}</h1>
        <p className="mt-4 text-xs text-muted">Last updated December 29, 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-muted">{children}</div>
      </article>
    </main>
  );
}
