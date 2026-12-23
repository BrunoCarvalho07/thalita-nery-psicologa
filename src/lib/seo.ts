import type { Metadata } from "next";
import { getInstagramUrl, siteConfig } from "@/config/site";
import type { BlogArticle } from "@/data/blog";

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const canonicalUrl = `${siteConfig.url}${options.path}`;
  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: options.type || "website",
      locale: siteConfig.locale,
      url: canonicalUrl,
      siteName: `${siteConfig.name} — Psicologia Online`,
      title: options.title,
      description: options.description,
      ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
      images: [
        {
          url: `${siteConfig.url}${siteConfig.photos.hero.src}`,
          width: 1200,
          height: 1600,
          alt: `${siteConfig.name} — Psicóloga Online (TCC)`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [`${siteConfig.url}${siteConfig.photos.hero.src}`],
    },
  };
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Psicóloga Clínica (TCC)",
    description: siteConfig.description,
    url: siteConfig.url,
    email: `mailto:${siteConfig.email}`,
    telephone: `+${siteConfig.whatsappDigits}`,
    image: `${siteConfig.url}${siteConfig.photos.hero.src}`,
    sameAs: [getInstagramUrl()],
    knowsAbout: [
      "Terapia Cognitivo-Comportamental",
      "Psicoterapia Online",
      "Ansiedade",
      "Burnout",
      "Regulação Emocional",
    ],
    identifier: {
      "@type": "PropertyValue",
      name: "CRP",
      value: siteConfig.crp,
    },
  };
}

export function buildMedicalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${siteConfig.name} — Psicologia Online (TCC)`,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsappDigits}`,
    medicalSpecialty: "Psychiatric",
    availableService: {
      "@type": "MedicalTherapy",
      name: "Psicoterapia Online em Terapia Cognitivo-Comportamental (TCC)",
      description: "Atendimento psicológico individual 100% online por videochamada.",
    },
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    priceRange: "$$",
    image: `${siteConfig.url}${siteConfig.photos.hero.src}`,
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article: BlogArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: `${siteConfig.url}/sobre-thalita`,
    },
    publisher: {
      "@type": "Organization",
      name: `${siteConfig.name} — Psicologia Online`,
      url: siteConfig.url,
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}`,
    keywords: article.keywords.join(", "),
  };
}
