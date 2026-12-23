import { ArrowRight, Award, HeartHandshake, ShieldCheck, Video } from "lucide-react";
import Link from "next/link";
import { PhotoCard3D } from "@/components/media/PhotoCard3D";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Sobre ${siteConfig.name} — Psicóloga Clínica (TCC)`,
  description: `Conheça a trajetória, princípios éticos e a abordagem clínica de ${siteConfig.name}, psicóloga com atendimento 100% online em Terapia Cognitivo-Comportamental (TCC).`,
  path: "/sobre-thalita",
  keywords: ["sobre Thalita Nery", "psicóloga clínica TCC", "psicoterapia online ética"],
});

export default function SobreThalitaPage() {
  return (
    <div className="pb-16 pt-10 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Sobre a psicóloga</p>
            <h1
              className="mt-3 font-serif text-5xl font-normal leading-tight sm:text-6xl"
              style={{ color: "var(--text)" }}
            >
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-sm font-medium" style={{ color: "var(--rose-deep)" }}>
              {siteConfig.shortRole} • {siteConfig.crp}
            </p>

            <div
              className="mt-7 space-y-5 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              <p>
                Minha prática clínica parte de uma convicção simples: cuidar da saúde
                emocional exige técnica baseada em evidências, mas sobretudo respeito
                profundo pela singularidade de cada pessoa que senta — ainda que por
                videochamada — diante de mim.
              </p>
              <p>
                Atuo com a{" "}
                <strong className="font-semibold" style={{ color: "var(--text)" }}>
                  Terapia Cognitivo-Comportamental (TCC)
                </strong>
                , uma abordagem colaborativa que nos permite observar pensamentos,
                emoções e comportamentos com clareza, sem culpa e sem promessas
                milagrosas. O objetivo não é apagar sentimentos difíceis, mas construir
                recursos concretos para atravessá-los com mais autonomia.
              </p>
              <p>
                O atendimento 100% online amplia o acesso ao cuidado psicológico com a
                mesma seriedade, sigilo e enquadre ético do consultório presencial,
                seguindo rigorosamente o Código de Ética Profissional do Psicólogo e a
                regulamentação do Conselho Federal de Psicologia.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link
                href="/agendar"
                className="btn-rose inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Agendar conversa inicial
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/abordagem-tcc"
                className="btn-outline-rose inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Entender a abordagem TCC
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PhotoCard3D
              src={siteConfig.photos.about.src}
              alt={siteConfig.photos.about.alt}
              priority
              badgeText="Prática Ética"
              floatingLabel={siteConfig.name}
              floatingSublabel={siteConfig.crp}
            />
            <p
              className="mt-10 text-center text-[0.7rem]"
              style={{ color: "var(--text-subtle)" }}
            >
              {siteConfig.photos.about.caption}
            </p>
          </div>
        </div>

        {/* Values grid */}
        <ScrollReveal>
          <section className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Sigilo e Ética",
                text: "Atuação guiada pelo Código de Ética do Psicólogo (CFP) e proteção de dados conforme a LGPD.",
              },
              {
                icon: Award,
                title: "Evidência Científica",
                text: "Intervenções fundamentadas na Terapia Cognitivo-Comportamental (TCC).",
              },
              {
                icon: HeartHandshake,
                title: "Escuta Sóbria e Humana",
                text: "Acolhimento sem sensacionalismo, respeitando sua história, cultura e tempo de mudança.",
              },
              {
                icon: Video,
                title: "Presença Digital Segura",
                text: "Atendimento 100% online por videochamada privada com duração de 50 minutos.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-editorial rounded-3xl p-7">
                  <span
                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: "var(--rose-tint)",
                      color: "var(--rose-deep)",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </section>
        </ScrollReveal>

        {/* Editable credentials notice */}
        <div
          className="mt-14 rounded-3xl p-7 text-sm leading-relaxed"
          style={{
            backgroundColor: "var(--bg-soft)",
            border: "1px solid var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <p className="font-semibold" style={{ color: "var(--text)" }}>
            Registro e Transparência Profissional
          </p>
          <p className="mt-2">
            Número de registro configurado: <strong>{siteConfig.crp}</strong>.{" "}
            {siteConfig.ePsiNote} Caso deseje inserir sua formação acadêmica detalhada
            (universidade, pós-graduação e cursos em TCC), basta editar este texto em{" "}
            <code>src/app/sobre-thalita/page.tsx</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
