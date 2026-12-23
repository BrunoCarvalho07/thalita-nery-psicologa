"use client";

import {
  Bell,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  LogOut,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { PsiLogo } from "@/components/brand/PsiLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import type {
  AppointmentStatus,
  AvailabilityRuleRecord,
  DashboardOverview,
} from "@/lib/types";
import {
  APPOINTMENT_STATUS_LABELS,
  SUBSCRIPTION_STATUS_LABELS,
  WEEKDAY_NAMES_BR,
  formatCurrencyBRL,
  formatPhoneBR,
  formatShortDateBR,
} from "@/lib/utils";

type Tab = "agenda" | "assinantes" | "disponibilidade" | "notificacoes";

interface DashboardClientProps {
  userName: string;
}

export function DashboardClient({ userName }: DashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("agenda");
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  // Availability draft state
  const [draftRules, setDraftRules] = useState<AvailabilityRuleRecord[]>([]);
  const [blockDate, setBlockDate] = useState("");
  const [blockReason, setBlockReason] = useState("");

  // Video link editing
  const [videoDrafts, setVideoDrafts] = useState<Record<string, string>>({});

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401) {
        router.push("/painel/login");
        return;
      }
      const json = (await res.json()) as DashboardOverview;
      setData(json);
      setDraftRules(json.rules);
      const drafts: Record<string, string> = {};
      for (const app of json.appointments) {
        drafts[app.id] = app.videoRoomUrl || "";
      }
      setVideoDrafts(drafts);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/painel/login");
    router.refresh();
  }

  async function updateAppointment(
    id: string,
    patch: { status?: AppointmentStatus; videoRoomUrl?: string }
  ) {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      showToast(err.error || "Erro ao atualizar agendamento.");
      return;
    }
    showToast("Agendamento atualizado com sucesso.");
    await loadOverview();
  }

  async function adjustSubscription(
    id: string,
    action: "CONSUME_ONE" | "RESTORE_ONE" | "RESET_CYCLE"
  ) {
    const res = await fetch("/api/admin/subscriptions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action }),
    });
    if (res.ok) {
      showToast("Créditos do plano mensal atualizados.");
      await loadOverview();
    } else {
      showToast("Erro ao atualizar assinatura.");
    }
  }

  async function saveRules() {
    const res = await fetch("/api/admin/availability", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rules: draftRules }),
    });
    if (res.ok) {
      showToast("Grade de horários salva.");
      await loadOverview();
    } else {
      showToast("Falha ao salvar horários.");
    }
  }

  async function handleBlockDate(e: React.FormEvent) {
    e.preventDefault();
    if (!blockDate) return;
    const res = await fetch("/api/admin/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: blockDate, reason: blockReason || "Indisponível" }),
    });
    if (res.ok) {
      setBlockDate("");
      setBlockReason("");
      showToast("Data bloqueada na agenda.");
      await loadOverview();
    }
  }

  async function handleUnblock(id: string) {
    const res = await fetch(`/api/admin/availability?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Bloqueio removido.");
      await loadOverview();
    }
  }

  async function handleRetryNotification(id: string) {
    const res = await fetch(`/api/admin/notifications/${id}/retry`, {
      method: "POST",
    });
    if (res.ok) {
      showToast("Tentativa de reenvio executada.");
      await loadOverview();
    } else {
      showToast("Falha ao reenviar notificação.");
    }
  }

  const filteredAppointments =
    data?.appointments.filter(
      (a) => statusFilter === "ALL" || a.status === statusFilter
    ) || [];

  return (
    <div className="min-h-screen pb-16" style={{ backgroundColor: "var(--bg)" }}>
      {/* Top Bar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          backgroundColor: "var(--surface-strong)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <PsiLogo size={34} withWordmark subtitle="Painel Clínico" />
            {data && (
              <span
                className="hidden rounded-full px-3 py-1 text-[0.68rem] font-medium md:inline-flex"
                style={{
                  backgroundColor: "var(--rose-tint)",
                  color: "var(--rose-deep)",
                  border: "1px solid var(--border)",
                }}
              >
                Banco: {data.storageMode === "prisma" ? "PostgreSQL (Prisma)" : "Local JSON (Dev)"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="btn-outline-rose hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium sm:inline-flex"
            >
              Ver site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="btn-outline-rose inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Heading & Toast */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Bem-vinda, {userName}</p>
            <h1 className="mt-1 font-serif text-4xl font-normal" style={{ color: "var(--text)" }}>
              Gestão da clínica online
            </h1>
          </div>

          <button
            type="button"
            onClick={loadOverview}
            className="btn-outline-rose inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Atualizar dados
          </button>
        </div>

        {toast && (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium"
            style={{
              backgroundColor: "var(--rose-tint)",
              border: "1px solid var(--rose)",
              color: "var(--rose-deep)",
            }}
          >
            <Check className="h-4 w-4" />
            {toast}
          </div>
        )}

        {/* KPI Cards */}
        {data && (
          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Confirmados", value: data.stats.confirmedCount, icon: Check },
              { label: "Pendentes", value: data.stats.pendingCount, icon: Clock },
              { label: "Assinantes ativos", value: data.stats.activeSubscribersCount, icon: Users },
              { label: "Falhas de envio", value: data.stats.failedNotificationsCount, icon: Bell },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="card-editorial rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                      {stat.label}
                    </span>
                    <Icon className="h-4 w-4" style={{ color: "var(--rose)" }} />
                  </div>
                  <p className="mt-2 font-serif text-4xl font-medium" style={{ color: "var(--text)" }}>
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2 border-b pb-3"
          style={{ borderColor: "var(--border)" }}
        >
          {(
            [
              { id: "agenda", label: "Agenda", icon: Calendar },
              { id: "assinantes", label: "Pacientes & Plano Mensal", icon: Users },
              { id: "disponibilidade", label: "Disponibilidade", icon: Clock },
              { id: "notificacoes", label: "Logs de Notificação", icon: Bell },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--rose-tint)" : "transparent",
                  color: active ? "var(--rose-deep)" : "var(--text-muted)",
                  border: active ? "1px solid var(--border-strong)" : "1px solid transparent",
                }}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-7">
          {!data || loading ? (
            <div className="card-editorial rounded-3xl p-10 text-center text-sm" style={{ color: "var(--text-muted)" }}>
              Carregando informações do painel...
            </div>
          ) : tab === "agenda" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className="rounded-full px-3.5 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor:
                        statusFilter === st ? "var(--rose)" : "var(--bg-soft)",
                      color: statusFilter === st ? "#fffbfc" : "var(--text-muted)",
                    }}
                  >
                    {st === "ALL" ? "Todos" : APPOINTMENT_STATUS_LABELS[st]}
                  </button>
                ))}
              </div>

              {filteredAppointments.length === 0 ? (
                <div className="card-editorial rounded-3xl p-10 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  Nenhum agendamento neste filtro.
                </div>
              ) : (
                filteredAppointments.map((app) => (
                  <article key={app.id} className="card-editorial rounded-3xl p-6">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-full px-3 py-0.5 text-[0.7rem] font-semibold"
                            style={{
                              backgroundColor: "var(--rose-tint)",
                              color: "var(--rose-deep)",
                            }}
                          >
                            {APPOINTMENT_STATUS_LABELS[app.status] || app.status}
                          </span>
                          <span className="text-xs font-medium" style={{ color: "var(--text-subtle)" }}>
                            {app.protocol}
                          </span>
                          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                            • {app.planType === "MENSAL" ? "Plano Mensal" : "Sessão Avulsa"}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                          {app.patient.fullName}
                        </h3>
                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                          <strong>{formatShortDateBR(app.date)}</strong> às{" "}
                          <strong>{app.time}</strong> ({app.durationMin} min) •{" "}
                          {app.patient.email} • {formatPhoneBR(app.patient.phone)}
                        </p>
                        {app.patientNote && (
                          <p
                            className="mt-2 rounded-xl px-3.5 py-2 text-xs"
                            style={{
                              backgroundColor: "var(--bg-soft)",
                              color: "var(--text-muted)",
                            }}
                          >
                            Obs.: {app.patientNote}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {app.status !== "CONFIRMED" && app.status !== "COMPLETED" && (
                          <button
                            type="button"
                            onClick={() => updateAppointment(app.id, { status: "CONFIRMED" })}
                            className="btn-rose rounded-full px-4 py-2 text-xs font-semibold"
                          >
                            Confirmar
                          </button>
                        )}
                        {app.status === "CONFIRMED" && (
                          <button
                            type="button"
                            onClick={() => updateAppointment(app.id, { status: "COMPLETED" })}
                            className="btn-outline-rose rounded-full px-4 py-2 text-xs font-medium"
                          >
                            Marcar realizada
                          </button>
                        )}
                        {app.status !== "CANCELLED" && (
                          <button
                            type="button"
                            onClick={() => updateAppointment(app.id, { status: "CANCELLED" })}
                            className="btn-outline-rose rounded-full px-4 py-2 text-xs font-medium"
                          >
                            Cancelar
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Video Room Link Editor */}
                    <div
                      className="mt-5 flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Video className="h-4 w-4 shrink-0" style={{ color: "var(--rose)" }} />
                      <input
                        type="url"
                        value={videoDrafts[app.id] ?? ""}
                        onChange={(e) =>
                          setVideoDrafts((prev) => ({ ...prev, [app.id]: e.target.value }))
                        }
                        placeholder="https://meet.google.com/sua-sala-privada"
                        className="flex-1 rounded-xl px-3.5 py-2 text-xs outline-none"
                        style={{
                          backgroundColor: "var(--bg)",
                          border: "1px solid var(--border)",
                          color: "var(--text)",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateAppointment(app.id, {
                            videoRoomUrl: videoDrafts[app.id] || "",
                          })
                        }
                        className="btn-outline-rose rounded-xl px-4 py-2 text-xs font-medium"
                      >
                        Salvar link
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          ) : tab === "assinantes" ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {data.subscriptions.map((sub) => (
                  <div key={sub.id} className="card-editorial rounded-3xl p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--rose-deep)" }}>
                          {SUBSCRIPTION_STATUS_LABELS[sub.status] || sub.status}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                          {sub.patient.fullName}
                        </h3>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {sub.planName} • {formatCurrencyBRL(sub.priceCents)}
                        </p>
                      </div>
                      <span
                        className="rounded-2xl px-3.5 py-2 text-center font-serif text-2xl font-semibold"
                        style={{
                          backgroundColor: "var(--rose-tint)",
                          color: "var(--rose-deep)",
                        }}
                      >
                        {sub.sessionsRemaining}/{sub.sessionsPerCycle}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => adjustSubscription(sub.id, "CONSUME_ONE")}
                        className="btn-outline-rose inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium"
                      >
                        <Minus className="h-3.5 w-3.5" /> Descontar 1
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustSubscription(sub.id, "RESTORE_ONE")}
                        className="btn-outline-rose inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium"
                      >
                        <Plus className="h-3.5 w-3.5" /> Repor 1
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustSubscription(sub.id, "RESET_CYCLE")}
                        className="btn-rose inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Renovar 4 créditos
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card-editorial overflow-x-auto rounded-3xl p-6">
                <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                  Pacientes cadastrados ({data.patients.length})
                </h2>
                <table className="mt-4 w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-xs uppercase tracking-wider" style={{ borderColor: "var(--border)", color: "var(--text-subtle)" }}>
                      <th className="py-2.5">Nome</th>
                      <th className="py-2.5">E-mail</th>
                      <th className="py-2.5">WhatsApp</th>
                      <th className="py-2.5">LGPD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.patients.map((p) => (
                      <tr key={p.id} className="border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                        <td className="py-3 font-medium" style={{ color: "var(--text)" }}>{p.fullName}</td>
                        <td className="py-3" style={{ color: "var(--text-muted)" }}>{p.email}</td>
                        <td className="py-3" style={{ color: "var(--text-muted)" }}>{formatPhoneBR(p.phone)}</td>
                        <td className="py-3 text-xs" style={{ color: "var(--rose-deep)" }}>
                          {p.lgpdAccepted ? "Aceito" : "Pendente"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : tab === "disponibilidade" ? (
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
              <div className="card-editorial rounded-3xl p-6 lg:col-span-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                    Grade semanal recorrente
                  </h2>
                  <button
                    type="button"
                    onClick={saveRules}
                    className="btn-rose rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    Salvar grade
                  </button>
                </div>

                <div className="mt-5 space-y-3">
                  {draftRules.map((rule, idx) => (
                    <div
                      key={rule.id}
                      className="flex flex-wrap items-center gap-3 rounded-2xl p-3.5 text-sm"
                      style={{
                        backgroundColor: "var(--bg-soft)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={rule.active}
                        onChange={(e) => {
                          const next = [...draftRules];
                          next[idx] = { ...rule, active: e.target.checked };
                          setDraftRules(next);
                        }}
                        className="h-4 w-4 accent-[#c46d85]"
                      />
                      <span className="w-28 text-xs font-semibold" style={{ color: "var(--text)" }}>
                        {WEEKDAY_NAMES_BR[rule.dayOfWeek]}
                      </span>
                      <input
                        type="time"
                        value={rule.startTime}
                        onChange={(e) => {
                          const next = [...draftRules];
                          next[idx] = { ...rule, startTime: e.target.value };
                          setDraftRules(next);
                        }}
                        className="rounded-lg px-2.5 py-1 text-xs"
                        style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                      />
                      <span className="text-xs" style={{ color: "var(--text-subtle)" }}>até</span>
                      <input
                        type="time"
                        value={rule.endTime}
                        onChange={(e) => {
                          const next = [...draftRules];
                          next[idx] = { ...rule, endTime: e.target.value };
                          setDraftRules(next);
                        }}
                        className="rounded-lg px-2.5 py-1 text-xs"
                        style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-editorial rounded-3xl p-6 lg:col-span-5">
                <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                  Bloquear datas específicas
                </h2>
                <form onSubmit={handleBlockDate} className="mt-4 space-y-3">
                  <input
                    type="date"
                    required
                    value={blockDate}
                    onChange={(e) => setBlockDate(e.target.value)}
                    className="w-full rounded-xl px-3.5 py-2.5 text-sm"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                  />
                  <input
                    type="text"
                    value={blockReason}
                    onChange={(e) => setBlockReason(e.target.value)}
                    placeholder="Motivo (ex.: feriado, recesso)"
                    className="w-full rounded-xl px-3.5 py-2.5 text-sm"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                  />
                  <button type="submit" className="btn-rose w-full rounded-full py-2.5 text-xs font-semibold">
                    Bloquear data
                  </button>
                </form>

                <ul className="mt-6 space-y-2">
                  {data.blockedDates.length === 0 ? (
                    <li className="text-xs" style={{ color: "var(--text-subtle)" }}>
                      Nenhuma data bloqueada no momento.
                    </li>
                  ) : (
                    data.blockedDates.map((b) => (
                      <li
                        key={b.id}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs"
                        style={{ backgroundColor: "var(--bg-soft)", border: "1px solid var(--border)" }}
                      >
                        <span>
                          <strong style={{ color: "var(--text)" }}>{formatShortDateBR(b.date)}</strong> —{" "}
                          <span style={{ color: "var(--text-muted)" }}>{b.reason}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleUnblock(b.id)}
                          aria-label="Remover bloqueio"
                          style={{ color: "var(--rose-deep)" }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          ) : (
            <div className="card-editorial overflow-x-auto rounded-3xl p-6">
              <h2 className="font-serif text-2xl font-medium" style={{ color: "var(--text)" }}>
                Histórico de disparos automáticos (E-mail & WhatsApp)
              </h2>
              <table className="mt-4 w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr className="border-b uppercase tracking-wider" style={{ borderColor: "var(--border)", color: "var(--text-subtle)" }}>
                    <th className="py-2.5">Canal</th>
                    <th className="py-2.5">Destino</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5">Tentativas</th>
                    <th className="py-2.5">Detalhe</th>
                    <th className="py-2.5">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {data.notifications.map((n) => (
                    <tr key={n.id} className="border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                      <td className="py-3 font-semibold" style={{ color: "var(--text)" }}>{n.channel}</td>
                      <td className="py-3" style={{ color: "var(--text-muted)" }}>{n.recipient}</td>
                      <td className="py-3 font-semibold" style={{ color: "var(--rose-deep)" }}>{n.status}</td>
                      <td className="py-3" style={{ color: "var(--text-muted)" }}>{n.attempts}</td>
                      <td className="max-w-[260px] truncate py-3" style={{ color: "var(--text-subtle)" }}>
                        {n.lastError || (n.sentAt ? "Entregue com sucesso" : "-")}
                      </td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => handleRetryNotification(n.id)}
                          className="btn-outline-rose rounded-full px-3 py-1 text-[0.7rem] font-medium"
                        >
                          Reenviar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
