"use client";

import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import type { PlanType, TimeSlot } from "@/lib/types";
import {
  cn,
  formatCurrencyBRL,
  formatDateBR,
  formatPhoneBR,
  formatWeekdayBR,
  getTodaySaoPaulo,
} from "@/lib/utils";

interface BookingWizardProps {
  initialPlan?: PlanType;
}

interface BookingResult {
  appointment: {
    id: string;
    protocol: string;
    planType: PlanType;
    date: string;
    time: string;
    durationMin: number;
    modality: string;
    status: string;
    patientName: string;
  };
  subscription: {
    sessionsPerCycle: number;
    sessionsRemaining: number;
  } | null;
  notifications: {
    emailStatus: string;
    whatsappStatus: string;
  };
  whatsappDirectUrl: string;
}

export function BookingWizard({ initialPlan = "AVULSA" }: BookingWizardProps) {
  const [planType, setPlanType] = useState<PlanType>(initialPlan);
  const [selectedDate, setSelectedDate] = useState<string>(getTodaySaoPaulo());
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotNotice, setSlotNotice] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [patientNote, setPatientNote] = useState("");
  const [lgpdAccepted, setLgpdAccepted] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);

  useEffect(() => {
    let active = true;
    async function loadSlots() {
      setLoadingSlots(true);
      setSlotNotice(null);
      setSelectedTime("");
      try {
        const res = await fetch(`/api/availability?date=${encodeURIComponent(selectedDate)}`);
        const data = (await res.json()) as {
          blocked?: boolean;
          reason?: string;
          slots?: TimeSlot[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setSlots([]);
          setSlotNotice(data.error || "Não foi possível consultar horários.");
        } else {
          setSlots(data.slots || []);
          if (data.blocked || (data.slots && data.slots.length === 0)) {
            setSlotNotice(data.reason || "Sem horários disponíveis nesta data.");
          }
        }
      } catch {
        if (!active) return;
        setSlots([]);
        setSlotNotice("Falha de conexão ao carregar horários.");
      } finally {
        if (active) setLoadingSlots(false);
      }
    }
    loadSlots();
    return () => {
      active = false;
    };
  }, [selectedDate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!selectedTime) {
      setError("Selecione um horário disponível para continuar.");
      return;
    }
    if (!lgpdAccepted || !termsAccepted) {
      setError("Confirme o aceite da Política de Privacidade (LGPD) e dos Termos.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planType,
          date: selectedDate,
          time: selectedTime,
          fullName,
          email,
          phone,
          patientNote,
          lgpdAccepted,
          termsAccepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Não foi possível concluir seu agendamento.");
        return;
      }
      setResult(data as BookingResult);
    } catch {
      setError("Erro de comunicação ao registrar o agendamento. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="card-editorial mx-auto max-w-3xl rounded-[2rem] p-8 sm:p-12">
        <div className="flex flex-col items-center text-center">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              backgroundColor: "var(--rose-tint)",
              border: "1px solid var(--border-strong)",
              color: "var(--rose-deep)",
            }}
          >
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <p className="eyebrow mt-6">Solicitação registrada</p>
          <h2
            className="mt-2 font-serif text-4xl font-normal"
            style={{ color: "var(--text)" }}
          >
            Obrigada, {result.appointment.patientName.split(" ")[0]}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Seu agendamento foi registrado com o protocolo{" "}
            <strong style={{ color: "var(--text)" }}>{result.appointment.protocol}</strong>.{" "}
            Você receberá a confirmação final e o link exclusivo da videochamada.
          </p>
        </div>

        <dl
          className="mt-8 grid grid-cols-1 gap-4 rounded-2xl p-6 text-sm sm:grid-cols-2"
          style={{
            backgroundColor: "var(--bg-soft)",
            border: "1px solid var(--border)",
          }}
        >
          <div>
            <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--text-subtle)" }}>
              Data e horário
            </dt>
            <dd className="mt-1 font-semibold" style={{ color: "var(--text)" }}>
              {formatDateBR(result.appointment.date)} às {result.appointment.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--text-subtle)" }}>
              Modalidade
            </dt>
            <dd className="mt-1 font-semibold" style={{ color: "var(--text)" }}>
              {result.appointment.modality} ({result.appointment.durationMin} min)
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--text-subtle)" }}>
              Tipo escolhido
            </dt>
            <dd className="mt-1 font-semibold" style={{ color: "var(--rose-deep)" }}>
              {result.appointment.planType === "MENSAL"
                ? "Plano Mensal (4 sessões)"
                : "Sessão Avulsa"}
            </dd>
          </div>
          {result.subscription && (
            <div>
              <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--text-subtle)" }}>
                Créditos no ciclo mensal
              </dt>
              <dd className="mt-1 font-semibold" style={{ color: "var(--text)" }}>
                {result.subscription.sessionsRemaining} de {result.subscription.sessionsPerCycle} sessão(ões) restante(s)
              </dd>
            </div>
          )}
        </dl>

        {/* Status das notificações automáticas */}
        <div className="mt-6 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
          <div
            className="flex items-center gap-2.5 rounded-xl px-4 py-3"
            style={{
              backgroundColor: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Mail className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
            <span>
              E-mail para psicóloga:{" "}
              <strong style={{ color: "var(--text)" }}>
                {result.notifications.emailStatus === "SENT"
                  ? "Enviado"
                  : result.notifications.emailStatus === "SKIPPED"
                    ? "Pendente de chave RESEND"
                    : "Em fila de reenvio"}
              </strong>
            </span>
          </div>
          <div
            className="flex items-center gap-2.5 rounded-xl px-4 py-3"
            style={{
              backgroundColor: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <FaWhatsapp className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
            <span>
              WhatsApp automático:{" "}
              <strong style={{ color: "var(--text)" }}>
                {result.notifications.whatsappStatus === "SENT"
                  ? "Disparado"
                  : result.notifications.whatsappStatus === "SKIPPED"
                    ? "Use o botão abaixo"
                    : "Em fila de reenvio"}
              </strong>
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={result.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-rose inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            <FaWhatsapp className="h-4 w-4" />
            Enviar resumo no WhatsApp agora
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setSelectedTime("");
              setPatientNote("");
            }}
            className="btn-outline-rose inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
          >
            Fazer novo agendamento
          </button>
        </div>
      </div>
    );
  }

  const activePlan =
    planType === "MENSAL" ? siteConfig.plans.mensal : siteConfig.plans.avulsa;

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left interactive steps */}
      <div className="space-y-7 lg:col-span-8">
        {/* Step 1: Plan */}
        <section className="card-editorial rounded-3xl p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
            1. Escolha o formato de atendimento
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(["MENSAL", "AVULSA"] as const).map((id) => {
              const plan = id === "MENSAL" ? siteConfig.plans.mensal : siteConfig.plans.avulsa;
              const selected = planType === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPlanType(id)}
                  className={cn(
                    "flex flex-col rounded-2xl p-5 text-left transition-all duration-200"
                  )}
                  style={{
                    backgroundColor: selected ? "var(--rose-tint)" : "var(--bg)",
                    border: selected
                      ? "1.5px solid var(--rose)"
                      : "1px solid var(--border)",
                  }}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                      {plan.name}
                    </span>
                    {id === "MENSAL" && (
                      <Sparkles className="h-4 w-4" style={{ color: "var(--rose-deep)" }} />
                    )}
                  </div>
                  <span className="mt-1 text-lg font-semibold" style={{ color: "var(--rose-deep)" }}>
                    {formatCurrencyBRL(plan.priceCents)}
                  </span>
                  <span className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                    {plan.billingLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Date & Time */}
        <section className="card-editorial rounded-3xl p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
            2. Data e horário disponíveis
          </h2>
          <p className="mt-1 text-xs" style={{ color: "var(--text-subtle)" }}>
            Horários exibidos no fuso de Brasília (America/Sao_Paulo).
          </p>

          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label
                htmlFor="booking-date"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                Selecione a data
              </label>
              <input
                id="booking-date"
                type="date"
                min={getTodaySaoPaulo()}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
                className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--text)",
                }}
              />
              <p className="mt-2 text-xs capitalize" style={{ color: "var(--rose-deep)" }}>
                {formatWeekdayBR(selectedDate)}
              </p>
            </div>

            <div className="sm:col-span-7">
              <p
                className="mb-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                Horários ({siteConfig.sessionDurationMinutes} min)
              </p>

              {loadingSlots ? (
                <div
                  className="flex items-center gap-2 rounded-2xl px-4 py-5 text-sm"
                  style={{
                    backgroundColor: "var(--bg-soft)",
                    color: "var(--text-muted)",
                  }}
                >
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Consultando agenda...
                </div>
              ) : slotNotice && slots.length === 0 ? (
                <div
                  className="rounded-2xl px-4 py-5 text-sm"
                  style={{
                    backgroundColor: "var(--bg-soft)",
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  {slotNotice} Experimente escolher outro dia útil (segunda a sexta).
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {slots.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot.time)}
                        title={slot.reason || "Disponível"}
                        className={cn(
                          "rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                          !slot.available && "cursor-not-allowed opacity-40 line-through"
                        )}
                        style={{
                          backgroundColor: isSelected
                            ? "var(--rose)"
                            : "var(--bg)",
                          color: isSelected ? "#fffbfc" : "var(--text)",
                          border: isSelected
                            ? "1px solid var(--rose)"
                            : "1px solid var(--border)",
                        }}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Step 3: Patient Info & LGPD */}
        <section className="card-editorial rounded-3xl p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
            3. Seus dados e consentimento
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Nome completo *
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Como prefere ser chamado(a)"
                className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                E-mail *
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                WhatsApp com DDD *
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                placeholder="(11) 99999-9999"
                className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="patientNote"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Observação breve (opcional — evite dados clínicos sensíveis aqui)
              </label>
              <textarea
                id="patientNote"
                rows={3}
                maxLength={600}
                value={patientNote}
                onChange={(e) => setPatientNote(e.target.value)}
                placeholder="Ex.: Primeira consulta online, preferência de contato por WhatsApp..."
                className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--text)",
                }}
              />
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              <input
                type="checkbox"
                checked={lgpdAccepted}
                onChange={(e) => setLgpdAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-[#c46d85]"
              />
              <span>
                Li e concordo com a{" "}
                <Link
                  href="/politica-de-privacidade"
                  target="_blank"
                  className="font-semibold underline"
                  style={{ color: "var(--rose-deep)" }}
                >
                  Política de Privacidade (LGPD)
                </Link>{" "}
                e autorizo o uso destes dados exclusivamente para gestão do agendamento.
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-[#c46d85]"
              />
              <span>
                Li e aceito os{" "}
                <Link
                  href="/termos"
                  target="_blank"
                  className="font-semibold underline"
                  style={{ color: "var(--rose-deep)" }}
                >
                  Termos de Atendimento e Política de Reagendamento
                </Link>
                , ciente de que este site não oferece atendimento de emergência.
              </span>
            </label>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl px-4 py-3.5 text-sm"
              style={{
                backgroundColor: "var(--crisis-bg)",
                border: "1px solid var(--rose)",
                color: "var(--rose-deep)",
              }}
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </section>
      </div>

      {/* Right Summary */}
      <aside className="lg:col-span-4">
        <div className="card-editorial sticky top-28 rounded-3xl p-6 sm:p-7">
          <p className="eyebrow">Resumo da reserva</p>
          <h3 className="mt-2 font-serif text-3xl font-normal" style={{ color: "var(--text)" }}>
            {activePlan.name}
          </h3>
          <p className="mt-1 text-2xl font-semibold" style={{ color: "var(--rose-deep)" }}>
            {formatCurrencyBRL(activePlan.priceCents)}
          </p>
          <p className="mt-0.5 text-xs" style={{ color: "var(--text-subtle)" }}>
            {activePlan.billingLabel}
          </p>

          <ul
            className="mt-6 space-y-3 border-y py-5 text-sm"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <li className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
              <span>{formatDateBR(selectedDate)}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
              <span>
                {selectedTime
                  ? `${selectedTime} (${siteConfig.sessionDurationMinutes} min)`
                  : "Selecione um horário"}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
              <span>{siteConfig.modality}</span>
            </li>
          </ul>

          <button
            type="submit"
            disabled={submitting}
            className="btn-rose mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Confirmando...
              </>
            ) : (
              "Confirmar agendamento"
            )}
          </button>

          <p className="mt-4 text-center text-[0.72rem] leading-relaxed" style={{ color: "var(--text-subtle)" }}>
            Ao confirmar, enviamos automaticamente os dados para o e-mail e WhatsApp
            profissional de {siteConfig.name}.
          </p>
        </div>
      </aside>
    </form>
  );
}
