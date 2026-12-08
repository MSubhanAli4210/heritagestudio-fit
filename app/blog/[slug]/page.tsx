import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { blogArticles, getBlogArticle } from "@/lib/blog";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `/blog/${article.slug}`,
      publishedTime: article.publishedAt,
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");

  return (
    <main>
      <Navbar />
      <article className="mx-auto max-w-3xl px-[7%] py-12 md:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.description,
              datePublished: article.publishedAt,
              dateModified: article.publishedAt,
              inLanguage: "en-PK",
              author: {
                "@type": "Organization",
                name: "Heritage Studio",
              },
              publisher: {
                "@type": "Organization",
                name: "Heritage Studio",
              },
              mainEntityOfPage: `${siteUrl}/blog/${article.slug}`,
            }),
          }}
        />

        <Link
          href="/blog"
          className="text-xs font-bold tracking-[1px] text-accent uppercase"
        >
          Back to the journal
        </Link>
        <p className="mt-8 text-[10px] font-bold tracking-[3px] text-accent uppercase">
          {article.category}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(42px,7vw,66px)] leading-[1.05]">
          {article.title}
        </h1>
        <p className="mt-5 text-sm text-muted">
          {article.readTime} · Heritage Studio
        </p>
        <p className="mt-7 border-l-2 border-accent pl-5 text-lg leading-8 text-muted">
          {article.excerpt}
        </p>

        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-sm leading-8 text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="mt-12 rounded-[18px] bg-foreground px-7 py-8 text-background">
          <h2 className="font-serif text-3xl">Create your own apparel</h2>
          <p className="mt-3 text-sm leading-7 text-[#c0b8ac]">
            Upload your artwork, choose placement, and preview a custom garment
            before placing your order.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/customize"
              className="rounded-full border border-background/30 px-5 py-3 text-xs font-bold"
            >
              Customize apparel
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-background/30 px-5 py-3 text-xs font-bold"
            >
              Shop the collection
            </Link>
          </div>
        </aside>
      </article>
    </main>
  );
}
