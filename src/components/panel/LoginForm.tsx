"use client";

import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PsiLogo } from "@/components/brand/PsiLogo";
import { siteConfig } from "@/config/site";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState(siteConfig.email);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Não foi possível entrar.");
        return;
      }
      router.push("/painel");
      router.refresh();
    } catch {
      setError("Erro de conexão ao autenticar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="editorial-backdrop flex min-h-screen items-center justify-center px-4 py-12">
      <div className="card-editorial w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <PsiLogo size={54} />
          <p className="eyebrow mt-5">Área Restrita</p>
          <h1 className="mt-2 font-serif text-3xl font-normal" style={{ color: "var(--text)" }}>
            Painel da Psicóloga
          </h1>
          <p className="mt-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
            Acesso exclusivo para gestão da agenda, pacientes e créditos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              E-mail profissional
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              Senha
            </label>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
              style={{
                backgroundColor: "var(--bg)",
                border: "1px solid var(--border-strong)",
                color: "var(--text)",
              }}
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs"
              style={{
                backgroundColor: "var(--crisis-bg)",
                border: "1px solid var(--rose)",
                color: "var(--rose-deep)",
              }}
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-rose inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            Entrar no painel
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium"
            style={{ color: "var(--text-subtle)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao site público
          </Link>
        </div>
      </div>
    </div>
  );
}
