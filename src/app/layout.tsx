import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { PsiPreloader } from "@/components/brand/PsiPreloader";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageEffects } from "@/components/motion/PageEffects";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { siteConfig } from "@/config/site";
import { buildMedicalBusinessJsonLd, buildPersonJsonLd } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.fullTitle,
    template: `%s | ${siteConfig.name} — Psicologia`,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} Psicologia`,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "psicóloga online",
    "Thalita Nery",
    "Terapia Cognitivo-Comportamental",
    "TCC online",
    "psicoterapia por videochamada",
    "ansiedade",
    "burnout",
    "regulação emocional",
  ],
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: `${siteConfig.name} — Psicologia Online`,
    title: siteConfig.fullTitle,
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.photos.hero.src}`,
        width: 1200,
        height: 1600,
        alt: `${siteConfig.name} — Psicóloga Online`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFBFC" },
    { media: "(prefers-color-scheme: dark)", color: "#090708" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <JsonLd data={[buildPersonJsonLd(), buildMedicalBusinessJsonLd()]} />
          <PsiPreloader />
          <PageEffects />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
