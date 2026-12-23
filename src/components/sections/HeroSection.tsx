import { ArrowRight, Calendar, CheckCircle2, ShieldCheck, Video } from "lucide-react";
import Link from "next/link";
import { PhotoCard3D } from "@/components/media/PhotoCard3D";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="editorial-backdrop relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pt-16">
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Copy */}
        <div className="center-mobile lg:col-span-7">
          <div
            className="enter mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--rose-tint)",
              border: "1px solid var(--border)",
              color: "var(--rose-deep)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--rose)" }}
              aria-hidden="true"
            />
            Psicoterapia 100% online • {siteConfig.crp}
          </div>

          <h1
            className="enter font-serif title-hero font-normal tracking-[-0.015em]"
            style={{ color: "var(--text)", ["--delay" as string]: "100ms" }}
          >
            Cuidado emocional com{" "}
            <em className="font-normal italic" style={{ color: "var(--rose-deep)" }}>
              escuta ética
            </em>
            , método e serenidade.
          </h1>

          <p
            className="enter mt-6 max-w-xl text-base leading-relaxed max-md:mx-auto sm:text-[1.08rem]"
            style={{ color: "var(--text-muted)", ["--delay" as string]: "220ms" }}
          >
            Sou <strong className="font-semibold" style={{ color: "var(--text)" }}>{siteConfig.name}</strong>,
            psicóloga clínica atuante na{" "}
            <strong className="font-semibold" style={{ color: "var(--text)" }}>
              Terapia Cognitivo-Comportamental (TCC)
            </strong>
            . Ofereço atendimentos individuais por videochamada para apoiar seu
            autoconhecimento, regulação emocional e construção de escolhas mais
            conscientes — no seu ritmo.
          </p>

          <div
            className="enter mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center max-md:justify-center"
            style={{ ["--delay" as string]: "340ms" }}
          >
            <Link
              href="/agendar"
              className="btn-rose inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Agendar primeira conversa
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/abordagem-tcc"
              className="btn-outline-rose inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-medium"
            >
              Conhecer a TCC
            </Link>
          </div>

          {/* Sober ethical trust strip */}
          <dl
            className="enter mt-12 grid grid-cols-1 gap-4 border-t pt-7 text-left max-sm:mx-auto max-sm:max-w-xs sm:grid-cols-3"
            style={{ borderColor: "var(--border)", ["--delay" as string]: "460ms" }}
          >
            <div className="flex items-start gap-2.5">
              <Video
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--rose)" }}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold" style={{ color: "var(--text)" }}>
                  100% Online
                </dt>
                <dd className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Videochamada privada ({siteConfig.sessionDurationMinutes} min)
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--rose)" }}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold" style={{ color: "var(--text)" }}>
                  Sigilo & LGPD
                </dt>
                <dd className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Ética CFP e dados protegidos
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--rose)" }}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold" style={{ color: "var(--text)" }}>
                  Baseada em evidências
                </dt>
                <dd className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Terapia Cognitivo-Comportamental
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right 3D Photo Stage */}
        <div className="enter lg:col-span-5" style={{ ["--delay" as string]: "250ms" }}>
          <PhotoCard3D
            src={siteConfig.photos.hero.src}
            alt={siteConfig.photos.hero.alt}
            priority
            badgeText="Atendimento Online"
            floatingLabel={siteConfig.name}
            floatingSublabel={`${siteConfig.shortRole} • ${siteConfig.crp}`}
          />
        </div>
      </div>
    </section>
  );
}
