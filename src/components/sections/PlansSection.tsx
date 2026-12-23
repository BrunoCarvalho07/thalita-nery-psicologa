import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";
import { formatCurrencyBRL } from "@/lib/utils";

export function PlansSection() {
  const plans = [siteConfig.plans.mensal, siteConfig.plans.avulsa];

  return (
    <section
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: "var(--bg-soft)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Planos e sessões</p>
            <h2
              className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
              style={{ color: "var(--text)" }}
            >
              Transparência desde o primeiro agendamento
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Escolha o formato que melhor acompanha a sua fase atual. Ambos garantem
              sigilo, pontualidade e cuidado ético em TCC.
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-7 lg:grid-cols-2">
          {plans.map((plan, idx) => {
            const isMonthly = plan.id === "MENSAL";
            return (
              <ScrollReveal key={plan.id} delay={idx * 90}>
                <article
                  className="relative flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-10"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    border: isMonthly
                      ? "1.5px solid var(--rose)"
                      : "1px solid var(--border)",
                    boxShadow: isMonthly ? "var(--shadow-3d)" : "var(--shadow-soft)",
                  }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em]"
                      style={{
                        backgroundColor: isMonthly
                          ? "var(--rose-tint)"
                          : "var(--bg-soft)",
                        color: isMonthly ? "var(--rose-deep)" : "var(--text-muted)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {isMonthly && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                      {plan.badge}
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {plan.sessions} {plan.sessions === 1 ? "sessão" : "sessões"}
                    </span>
                  </div>

                  <h3
                    className="mt-6 font-serif text-4xl font-normal"
                    style={{ color: "var(--text)" }}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {plan.description}
                  </p>

                  <div
                    className="mt-7 border-y py-6"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <p
                      className="font-serif text-5xl font-medium tracking-tight"
                      style={{ color: "var(--text)" }}
                    >
                      {formatCurrencyBRL(plan.priceCents)}
                    </p>
                    <p className="mt-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                      {plan.billingLabel}
                      {isMonthly &&
                        ` • ${formatCurrencyBRL(plan.pricePerSessionCents)} por sessão`}
                    </p>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3.5 text-sm">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: "var(--rose-tint)",
                            color: "var(--rose-deep)",
                          }}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/agendar?plano=${plan.id}`}
                    className={`${
                      isMonthly ? "btn-rose" : "btn-outline-rose"
                    } mt-9 inline-flex w-full items-center justify-center rounded-full px-6 py-4 text-sm font-semibold`}
                  >
                    {isMonthly ? "Escolher Plano Mensal" : "Agendar Sessão Avulsa"}
                  </Link>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <p
          className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed"
          style={{ color: "var(--text-subtle)" }}
        >
          Valores referenciais exibidos para transparência e configuráveis em{" "}
          <code>src/config/site.ts</code>. {siteConfig.cancellationPolicy}
        </p>
      </div>
    </section>
  );
}
