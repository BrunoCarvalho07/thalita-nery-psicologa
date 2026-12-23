import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PhotoCard3D } from "@/components/media/PhotoCard3D";
import { EditorialParallax } from "@/components/motion/EditorialParallax";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

export function AboutPreview() {
  return (
    <section
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: "var(--bg-soft)" }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <ScrollReveal>
            <EditorialParallax strength={20}>
              <PhotoCard3D
                src={siteConfig.photos.about.src}
                alt={siteConfig.photos.about.alt}
                aspectClassName="aspect-[3/4]"
                floatAnimation={false}
                badgeText="Escuta Acolhedora"
              />
            </EditorialParallax>
            <p
              className="mt-5 text-center text-[0.7rem]"
              style={{ color: "var(--text-subtle)" }}
            >
              {siteConfig.photos.about.caption}
            </p>
          </ScrollReveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <ScrollReveal delay={80}>
            <p className="eyebrow">Sobre a psicóloga</p>
            <h2
              className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl"
              style={{ color: "var(--text)" }}
            >
              Um encontro humano,{" "}
              <em className="italic" style={{ color: "var(--rose-deep)" }}>
                sem julgamentos
              </em>{" "}
              e com clareza clínica.
            </h2>

            <div
              className="mt-6 space-y-4 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              <p>
                Acredito que procurar psicoterapia é um gesto de cuidado consigo mesmo.
                No consultório online, construímos juntos um ambiente reservado,
                respeitoso e colaborativo para compreender o que tem pesado na sua
                rotina, nas relações e na forma como você se percebe.
              </p>
              <p>
                Meu trabalho une o rigor científico da{" "}
                <strong className="font-semibold" style={{ color: "var(--text)" }}>
                  Terapia Cognitivo-Comportamental (TCC)
                </strong>{" "}
                a uma presença sensível e transparente — sem fórmulas prontas e sem
                promessas irreais. Cada processo é singular e respeita o seu tempo.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <span
                className="rounded-full px-4 py-2 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
              >
                {siteConfig.crp}
              </span>
              <span
                className="rounded-full px-4 py-2 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
              >
                Abordagem TCC
              </span>
              <span
                className="rounded-full px-4 py-2 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
              >
                Adultos • Online
              </span>
            </div>

            <Link
              href="/sobre-thalita"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-transform hover:translate-x-1"
              style={{ color: "var(--rose-deep)" }}
            >
              Conheça minha trajetória e forma de trabalho
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
