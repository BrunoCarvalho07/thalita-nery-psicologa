import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { blogArticles } from "@/data/blog";

export function BlogPreview() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Psicoeducação</p>
              <h2
                className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
                style={{ color: "var(--text)" }}
              >
                Leituras calmas sobre saúde emocional
              </h2>
            </div>
            <Link
              href="/blog"
              className="btn-outline-rose inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              Ver todos os artigos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {blogArticles.map((article, idx) => (
            <ScrollReveal key={article.slug} delay={idx * 80}>
              <Link
                href={`/blog/${article.slug}`}
                className="card-editorial group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="flex items-center justify-between gap-3">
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
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h3
                  className="mt-5 font-serif text-2xl font-medium leading-snug transition-colors group-hover:opacity-85"
                  style={{ color: "var(--text)" }}
                >
                  {article.title}
                </h3>

                <p
                  className="mt-3 flex-1 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {article.excerpt}
                </p>

                <span
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: "var(--rose-deep)" }}
                >
                  Ler artigo
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
