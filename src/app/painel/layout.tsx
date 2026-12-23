import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Painel da Psicóloga",
  robots: { index: false, follow: false },
};

export default function PainelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>{children}</div>;
}
