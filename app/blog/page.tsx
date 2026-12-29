import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { blogArticles } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Custom Apparel Journal",
  description: "Explore practical guides about custom hoodies, clothing printing, artwork preparation, and streetwear design.",
  canonical: "/blog",
});

export default function BlogPage() {
  return (
    <main>
      <Navbar />
      <section className="px-[7%] py-12 md:py-20">
        <p className="text-[10px] font-bold tracking-[3px] text-accent">THE JOURNAL</p>
        <h1 className="mt-3 font-serif text-[clamp(42px,7vw,72px)] leading-tight">
          Custom apparel guides
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-8 text-muted">
          Artwork, garment, and print advice to help you create clothing that looks
          clear, balanced, and uniquely yours.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col rounded-[18px] border border-line bg-card/70 p-6"
            >
              <p className="text-[10px] font-bold tracking-[2px] text-accent uppercase">
                {article.category}
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-tight">
                <Link
                  href={`/blog/${article.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                {article.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
                <span className="text-xs text-muted">{article.readTime}</span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-bold text-accent"
                  aria-label={`Read ${article.title}`}
                >
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </div>

        <aside className="mt-12 rounded-[18px] bg-foreground px-7 py-8 text-background">
          <p className="text-[10px] font-bold tracking-[3px] text-[#c0b8ac]">
            READY TO CREATE?
          </p>
          <h2 className="mt-2 font-serif text-3xl">Make a garment your own.</h2>
          <Link
            href="/customize"
            className="mt-5 inline-flex rounded-full border border-background/30 px-5 py-3 text-xs font-bold"
          >
            Customize apparel
          </Link>
        </aside>
      </section>
    </main>
  );
}
