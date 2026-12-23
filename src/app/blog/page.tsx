import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { blogArticles } from "@/data/blog";
import { buildPageMetadata } from "@/lib/seo";
import { formatDateBR } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Artigos sobre Ansiedade, Burnout e Regulação Emocional",
  description:
    "Conteúdos psicoeducativos com linguagem ética e acessível sobre ansiedade, burnout, limites e regulação emocional na perspectiva da TCC.",
  path: "/blog",
  keywords: ["blog psicologia", "artigos ansiedade", "burnout", "regulação emocional"],
});

export default function BlogIndexPage() {
  return (
    <div className="pb-16 pt-10 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Psicoeducação & Leitura</p>
          <h1
            className="mt-3 font-serif text-5xl font-normal leading-tight sm:text-6xl"
            style={{ color: "var(--text)" }}
          >
            Artigos temáticos
          </h1>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Reflexões éticas e informativas para apoiar sua compreensão sobre saúde
            emocional. Estes textos não substituem acompanhamento individualizado.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {blogArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="card-editorial group flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: "var(--rose-tint)",
                    color: "var(--rose-deep)",
                  }}
                >
                  {article.category}
                </span>
                <span
                  className="inline-flex items-center gap-1 text-xs"
                  style={{ color: "var(--text-subtle)" }}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>
              <h2
                className="mt-5 font-serif text-3xl font-normal leading-snug"
                style={{ color: "var(--text)" }}
              >
                {article.title}
              </h2>
              <p
                className="mt-3 flex-1 text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {article.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--border)" }}>
                <span className="text-xs" style={{ color: "var(--text-subtle)" }}>
                  {formatDateBR(article.publishedAt)}
                </span>
                <span
                  className="inline-flex items-center gap-1 text-sm font-semibold"
                  style={{ color: "var(--rose-deep)" }}
                >
                  Ler
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
