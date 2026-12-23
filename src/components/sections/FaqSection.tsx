"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: "var(--bg-soft)" }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2
              className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
              style={{ color: "var(--text)" }}
            >
              Perguntas sobre o atendimento
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 space-y-3.5">
          {siteConfig.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={item.question} delay={idx * 45}>
                <div
                  className="overflow-hidden rounded-2xl transition-colors"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    border: isOpen
                      ? "1px solid var(--border-strong)"
                      : "1px solid var(--border)",
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span
                      className="text-base font-medium sm:text-[1.02rem]"
                      style={{ color: "var(--text)" }}
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      style={{ color: "var(--rose-deep)" }}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      className="border-t px-6 pb-6 pt-4 text-sm leading-relaxed"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
