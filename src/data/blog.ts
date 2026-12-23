export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  closingNote: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "ansiedade-no-cotidiano-como-a-tcc-ajuda-a-organizar-pensamentos",
    title: "Ansiedade no cotidiano: como a TCC ajuda a organizar pensamentos",
    subtitle:
      "Compreender os gatilhos cognitivos e a resposta física da ansiedade é o primeiro passo para recuperar espaço de escolha.",
    category: "Ansiedade",
    readTime: "6 min de leitura",
    publishedAt: "2026-10-12",
    updatedAt: "2026-11-04",
    excerpt:
      "A ansiedade não é um defeito pessoal, mas um sistema de alerta. Veja como a Terapia Cognitivo-Comportamental oferece recursos práticos e respeitosos para lidar com a preocupação excessiva.",
    keywords: [
      "ansiedade",
      "TCC ansiedade",
      "terapia online para ansiedade",
      "pensamentos acelerados",
    ],
    sections: [
      {
        heading: "Quando o alarme dispara alto demais",
        paragraphs: [
          "Sentir ansiedade antes de uma conversa importante, de uma mudança profissional ou de uma decisão relevante faz parte da experiência humana. O problema surge quando esse mecanismo de proteção permanece ativado mesmo na ausência de perigo concreto.",
          "Na Terapia Cognitivo-Comportamental (TCC), observamos que a ansiedade costuma se manter por um ciclo que envolve interpretações ameaçadoras, sensações físicas desconfortáveis (como tensão muscular ou coração acelerado) e comportamentos de evitação que trazem alívio imediato, mas reforçam o medo no longo prazo.",
        ],
      },
      {
        heading: "O papel da reestruturação cognitiva",
        paragraphs: [
          "Em vez de tentar 'pensar positivo' de forma forçada, a TCC convida a uma investigação serena e realista dos próprios pensamentos automáticos. Perguntas simples ajudam a ampliar o olhar:",
        ],
        bullets: [
          "Qual é a evidência concreta que sustenta essa preocupação agora?",
          "Existe outra forma mais equilibrada de interpretar essa situação?",
          "Se alguém que eu respeito passasse por isso, o que eu diria a essa pessoa?",
          "Qual é a menor ação possível que me ajuda a atravessar este momento?",
        ],
      },
      {
        heading: "Pequenos ajustes que respeitam seu ritmo",
        paragraphs: [
          "Na clínica online, cada plano de cuidado é construído em parceria. Além do trabalho com crenças e padrões de pensamento, podem ser utilizadas estratégias de respiração diafragmática, registro de pensamentos e exposição gradual — sempre no ritmo possível para você.",
          "Cuidar da ansiedade não significa eliminar emoções difíceis, e sim desenvolver autonomia emocional para que elas não decidam por você.",
        ],
      },
    ],
    closingNote:
      "Este conteúdo tem caráter psicoeducativo e não substitui avaliação psicológica ou médica individualizada.",
  },
  {
    slug: "burnout-e-esgotamento-profissional-sinais-de-alerta-e-limites",
    title: "Burnout e esgotamento profissional: reconhecendo sinais antes da exaustão",
    subtitle:
      "Como diferenciar o cansaço passageiro de um padrão contínuo de sobrecarga emocional e mental no trabalho.",
    category: "Burnout",
    readTime: "7 min de leitura",
    publishedAt: "2026-10-28",
    updatedAt: "2026-11-18",
    excerpt:
      "Irritabilidade constante, sensação de nunca dar conta e dificuldade de descansar mesmo fora do expediente merecem escuta atenta. Entenda os pilares do esgotamento.",
    keywords: [
      "burnout",
      "esgotamento profissional",
      "limites no trabalho",
      "psicóloga online burnout",
    ],
    sections: [
      {
        heading: "O que caracteriza o esgotamento ocupacional",
        paragraphs: [
          "Diferente de uma semana difícil que melhora após alguns dias de repouso, o burnout envolve um desgaste crônico associado ao contexto de trabalho. Costuma se expressar em três frentes: exaustão física e emocional, distanciamento afetivo das atividades (cinismo ou apatia) e queda na percepção de eficácia pessoal.",
          "Em profissões ou rotinas muito exigentes, muitas pessoas demoram a perceber o próprio limite porque normalizaram a hiperprodutividade e a autocobrança rígida.",
        ],
      },
      {
        heading: "Sinais sutis que merecem atenção",
        paragraphs: [
          "Antes de chegar ao limite máximo, o corpo e a mente costumam emitir avisos graduais:",
        ],
        bullets: [
          "Cansaço que não cede ao fim de semana ou após dormir.",
          "Sensação de urgência permanente, mesmo em tarefas simples.",
          "Dificuldade de concentração, esquecimentos e indecisão frequente.",
          "Culpa ao descansar ou sensação constante de estar devendo algo.",
        ],
      },
      {
        heading: "Como a psicoterapia contribui nesse processo",
        paragraphs: [
          "Na TCC, exploramos crenças nucleares ligadas ao perfeccionismo, à necessidade de aprovação e ao medo de falhar. Também trabalhamos habilidades práticas de comunicação assertiva, estabelecimento de fronteiras e retomada de atividades restauradoras fora do trabalho.",
          "É fundamental ressaltar que o burnout não é apenas uma questão individual — condições organizacionais contam muito. O espaço terapêutico ajuda a fortalecer clareza e recursos para escolhas mais sustentáveis.",
        ],
      },
    ],
    closingNote:
      "Este artigo possui finalidade informativa. Em casos de sofrimento intenso ou prejuízo funcional importante, busque acompanhamento profissional de saúde.",
  },
  {
    slug: "regulacao-emocional-acolher-sem-reprimir-ou-transbordar",
    title: "Regulação emocional: como acolher emoções difíceis sem se perder nelas",
    subtitle:
      "Regular emoções não é deixar de sentir — é ampliar a capacidade de responder com consciência em vez de reagir no automático.",
    category: "Regulação Emocional",
    readTime: "5 min de leitura",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-25",
    excerpt:
      "Tristeza, raiva e frustração trazem informações importantes. Aprenda os fundamentos da regulação emocional sob a perspectiva cognitivo-comportamental.",
    keywords: [
      "regulação emocional",
      "inteligência emocional",
      "terapia cognitivo-comportamental",
      "autoconhecimento",
    ],
    sections: [
      {
        heading: "O mito do controle emocional rígido",
        paragraphs: [
          "Muitas pessoas acreditam que ter saúde emocional significa manter-se calmo o tempo inteiro. Quando uma emoção desconfortável surge — como raiva, medo ou frustração —, a tentativa imediata costuma ser reprimi-la ou fugir dela.",
          "A regulação emocional propõe um caminho oposto: reconhecer o que se sente, nomear a emoção com precisão, compreender o contexto que a despertou e escolher uma ação alinhada aos próprios valores.",
        ],
      },
      {
        heading: "Uma sequência simples para praticar no dia a dia",
        paragraphs: [
          "Quando a intensidade emocional subir, criar uma pausa breve pode transformar a forma como você atravessa o episódio:",
        ],
        bullets: [
          "Perceba o corpo: onde a emoção aparece primeiro (peito, garganta, ombros, mandíbula)?",
          "Nomeie com clareza: 'estou frustrado porque esperava outro retorno' reduz a confusão difusa.",
          "Dê um intervalo de regulação fisiológica: expiração mais longa, água fria nas mãos ou mudar de ambiente por alguns minutos.",
          "Retorne à escolha: qual atitude respeita você e a situação neste momento?",
        ],
      },
      {
        heading: "Construção gradual em terapia",
        paragraphs: [
          "A capacidade de regular emoções é uma habilidade treinável ao longo do tempo. Em sessões online de TCC, identificamos padrões aprendidos na história de vida e praticamos novas respostas com acolhimento, sem julgamento e sem pressa.",
        ],
      },
    ],
    closingNote:
      "Conteúdo educativo alinhado à prática ética em psicologia. Não substitui acompanhamento psicoterapêutico individualizado.",
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
