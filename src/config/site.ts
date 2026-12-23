export const siteConfig = {
  name: process.env.NEXT_PUBLIC_THERAPIST_NAME || "Thalita Nery",
  fullTitle: "Thalita Nery | Psicóloga Online — Terapia Cognitivo-Comportamental (TCC)",
  shortRole: "Psicóloga Clínica • TCC",
  tagline: "Um espaço sereno, ético e baseado em evidências para o cuidado da sua saúde emocional.",
  description:
    "Atendimento psicológico 100% online por videochamada com Thalita Nery, fundamentado na Terapia Cognitivo-Comportamental (TCC). Acompanhamento ético, sigiloso e acolhedor para adultos.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://thalitanery.com.br",
  locale: "pt_BR",
  timezone: "America/Sao_Paulo",

  // Registro profissional (configurável via .env ou diretamente aqui)
  crp: process.env.NEXT_PUBLIC_THERAPIST_CRP || "CRP 06/000000",
  crpConfigured:
    Boolean(process.env.NEXT_PUBLIC_THERAPIST_CRP) &&
    process.env.NEXT_PUBLIC_THERAPIST_CRP !== "CRP 06/000000",
  ePsiNote: "Atendimento online conforme regulamentação do Conselho Federal de Psicologia (Resolução CFP nº 11/2018 e nº 09/2024).",

  // Contatos
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "psicologathalitanery@gmail.com",
  whatsappDigits: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511939427028").replace(/\D/g, ""),
  whatsappDisplay: "+55 (11) 93942-7028",
  instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "@thalitanery.psi",

  // Imagens da psicóloga (substitua os arquivos em /public/images/ mantendo os nomes ou alterando os caminhos abaixo)
  photos: {
    hero: {
      src: "/images/thalita-hero.jpg",
      alt: "Ambiente sereno e editorial que representa a prática clínica online de Thalita Nery (substitua pela foto profissional da psicóloga em /public/images/thalita-hero.jpg)",
      caption: "Espaço reservado para o retrato profissional • /public/images/thalita-hero.jpg",
    },
    about: {
      src: "/images/thalita-sobre.jpg",
      alt: "Canto calmo e minimalista de consultório de psicologia com luz natural (substitua pela segunda foto da psicóloga em /public/images/thalita-sobre.jpg)",
      caption: "Espaço reservado para a foto editorial • /public/images/thalita-sobre.jpg",
    },
  },

  // Modalidade e política resumida
  modality: "100% online por videochamada",
  sessionDurationMinutes: 50,
  cancellationPolicy:
    "Cancelamentos e reagendamentos podem ser solicitados com até 24 horas de antecedência, sem cobrança adicional, preservando o cuidado com sua continuidade e a organização da agenda.",

  // Planos e sessões (valores referenciais configuráveis)
  plans: {
    mensal: {
      id: "MENSAL" as const,
      name: "Plano Mensal",
      badge: "Continuidade terapêutica",
      sessions: 4,
      priceCents: 68000, // R$ 680,00 (R$ 170/sessão)
      pricePerSessionCents: 17000,
      billingLabel: "por mês (4 sessões semanais)",
      description:
        "Pensado para quem deseja ritmo, previsibilidade e aprofundamento no processo psicoterapêutico ao longo das semanas.",
      features: [
        "4 sessões de 50 minutos por ciclo mensal",
        "Controle de créditos e sessões restantes",
        "Horário preferencial reservado na agenda",
        "Acompanhamento estruturado em TCC",
        "Link seguro de videochamada enviado previamente",
      ],
    },
    avulsa: {
      id: "AVULSA" as const,
      name: "Sessão Avulsa",
      badge: "Agendamento pontual",
      sessions: 1,
      priceCents: 20000, // R$ 200,00
      pricePerSessionCents: 20000,
      billingLabel: "por sessão individual",
      description:
        "Ideal para a primeira conversa, acolhimento pontual ou retorno eventual conforme sua disponibilidade atual.",
      features: [
        "1 sessão online de 50 minutos",
        "Escolha livre de data e horário disponível",
        "Avaliação inicial e alinhamento de objetivos",
        "Ambiente protegido e sigiloso (LGPD)",
        "Sem fidelidade ou renovação automática",
      ],
    },
  },

  // Navegação principal
  nav: [
    { href: "/sobre-thalita", label: "Sobre" },
    { href: "/abordagem-tcc", label: "Abordagem TCC" },
    { href: "/terapia-online", label: "Terapia Online" },
    { href: "/planos-e-sessoes", label: "Planos" },
    { href: "/blog", label: "Artigos" },
  ],

  // FAQ com schema.org FAQPage
  faq: [
    {
      question: "Como funciona a psicoterapia online por videochamada?",
      answer:
        "As sessões acontecem ao vivo, em sala virtual privada e com link exclusivo enviado após a confirmação do agendamento. Têm duração de 50 minutos e seguem o mesmo rigor ético, sigilo profissional e acolhimento do atendimento presencial.",
    },
    {
      question: "Qual é a diferença entre o Plano Mensal e a Sessão Avulsa?",
      answer:
        "Na Sessão Avulsa, você agenda um encontro pontual (ótimo para primeira consulta ou momentos específicos). No Plano Mensal, você conta com 4 sessões por mês, controle claro de créditos restantes e prioridade na manutenção de um horário fixo semanal, favorecendo a continuidade clínica.",
    },
    {
      question: "O que é a Terapia Cognitivo-Comportamental (TCC)?",
      answer:
        "A TCC é uma abordagem psicológica baseada em evidências científicas que busca compreender a relação entre pensamentos, emoções e comportamentos. De forma colaborativa, respeitosa e estruturada, construímos estratégias práticas para lidar com desafios cotidianos.",
    },
    {
      question: "Posso reagendar ou cancelar minha sessão?",
      answer:
        "Sim. Reagendamentos ou cancelamentos realizados com pelo menos 24 horas de antecedência podem ser remarcados sem custo adicional (ou devolvidos aos créditos do Plano Mensal). Ausências sem aviso prévio podem ser contabilizadas como sessão realizada.",
    },
    {
      question: "Os dados enviados no agendamento são protegidos?",
      answer:
        "Sim. Todas as informações são tratadas conforme a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e o Código de Ética Profissional do Psicólogo, sendo utilizadas exclusivamente para agendamento, contato e prestação do serviço clínico.",
    },
    {
      question: "Este site oferece atendimento de urgência ou emergência?",
      answer:
        "Não. Este serviço não substitui atendimento médico ou psiquiátrico de urgência. Em situações de crise emocional intensa ou risco à integridade, procure o CVV pelo telefone 188 (gratuito e 24h), o SAMU (192), o CAPS ou a unidade de emergência mais próxima.",
    },
  ],

  // Canais de crise (rodapé obrigatório em todas as páginas)
  crisisChannels: [
    {
      name: "CVV — Centro de Valorização da Vida",
      contact: "188",
      href: "tel:188",
      detail: "Ligação gratuita, sigilosa e 24 horas (ou chat em cvv.org.br)",
    },
    {
      name: "SAMU — Emergência Médica",
      contact: "192",
      href: "tel:192",
      detail: "Atendimento de urgência e emergência em todo o Brasil",
    },
    {
      name: "CAPS — Rede Pública de Saúde Mental",
      contact: "SUS / Local",
      href: "https://www.gov.br/saude/pt-br/composicao/saes/desme/raps/caps",
      detail: "Procure o Centro de Atenção Psicossocial ou UPA mais próxima",
    },
  ],
} as const;

export function getInstagramUrl(): string {
  const clean = siteConfig.instagramHandle.replace(/^@/, "").trim();
  return `https://instagram.com/${clean || "thalitanery.psi"}`;
}

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
