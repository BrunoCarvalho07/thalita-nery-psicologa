import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { blogArticles, getArticleBySlug } from "@/data/blog";
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatDateBR } from "@/lib/utils";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="pb-16 pt-10 sm:pt-16">
      <JsonLd data={buildArticleJsonLd(article)} />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium"
          style={{ color: "var(--rose-deep)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para todos os artigos
        </Link>

        <header className="mt-8 border-b pb-8" style={{ borderColor: "var(--border)" }}>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              className="rounded-full px-3 py-1 font-semibold uppercase tracking-[0.14em]"
              style={{
                backgroundColor: "var(--rose-tint)",
                color: "var(--rose-deep)",
              }}
            >
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1" style={{ color: "var(--text-subtle)" }}>
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
            <span style={{ color: "var(--text-subtle)" }}>
              Publicado em {formatDateBR(article.publishedAt)}
            </span>
          </div>

          <h1
            className="mt-5 font-serif text-4xl font-normal leading-tight sm:text-5xl"
            style={{ color: "var(--text)" }}
          >
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {article.subtitle}
          </p>
          <p className="mt-4 text-xs" style={{ color: "var(--text-subtle)" }}>
            Por <strong style={{ color: "var(--text)" }}>{siteConfig.name}</strong> •{" "}
            {siteConfig.crp}
          </p>
        </header>

        <div className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2
                className="font-serif text-3xl font-normal"
                style={{ color: "var(--text)" }}
              >
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-base leading-[1.8]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul
                  className="space-y-2.5 rounded-2xl p-6 text-sm leading-relaxed"
                  style={{
                    backgroundColor: "var(--bg-soft)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                  }}
                >
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--rose)" }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside
          className="mt-12 rounded-3xl p-7"
          style={{
            backgroundColor: "var(--bg-soft)",
            border: "1px solid var(--border)",
          }}
        >
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {article.closingNote}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif text-2xl" style={{ color: "var(--text)" }}>
              Deseja conversar sobre este tema em sessão?
            </p>
            <Link
              href="/agendar"
              className="btn-rose inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Calendar className="h-4 w-4" />
              Agendar horário
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
