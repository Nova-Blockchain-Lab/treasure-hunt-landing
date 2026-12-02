import type { LandingContent } from "@/lib/landing/types"
import { SITE, approx } from "@/data/events"

export const content: LandingContent = {
  slug: "team-building-eventos",
  locale: "pt",
  title: "Team Building para Eventos | Treasure Hunt",
  description:
    "Atividades de team building para eventos, com etiquetas NFC e QR no telemóvel. Sem app, classificação ao vivo e relatório no fim. Já usado na NOVA IMS.",

  eyebrow: "TEAM BUILDING DIGITAL",
  headline: "Team Building para Eventos",
  headlineHighlight: "Que Toda a Gente Joga",
  subhead:
    "Transforme a sua conferência, offsite ou ação de empresa numa caça ao tesouro. Os participantes tocam em etiquetas NFC com o telemóvel e jogam no browser, sem nada para instalar, a competir por uma classificação ao vivo.",
  trust: "Usado na NOVA IMS, no Portugal Smart Cities Summit e no ETHDenver",
  primaryCta: "Planear o meu evento",

  stats: [
    { value: approx(SITE.finds, "pt"), label: "tesouros encontrados" },
    { value: approx(SITE.players, "pt"), label: "jogadores" },
    { value: approx(SITE.prizes, "pt"), label: "prémios trocados" },
    { value: String(SITE.events), label: "eventos" },
  ],

  benefitsHeading: "Porque o NFC ganha às",
  benefitsHighlight: "atividades outdoor tradicionais",
  benefitsIntro:
    "As atividades de team building ao ar livre dependem do tempo, de transporte e de monitores. Um jogo NFC corre no espaço onde já está toda a gente e mede-se sozinho.",
  benefits: [
    {
      icon: "Nfc",
      title: "Toca, não procura",
      description:
        "Um toque numa etiqueta NFC escondida abre o desafio na hora. Sem câmara para apontar, sem mapa de papel, sem monitor a explicar as regras a cada grupo.",
    },
    {
      icon: "Smartphone",
      title: "Sem app para instalar",
      description:
        "Os participantes entram e começam a jogar no browser do telemóvel em cerca de 30 segundos. Nada se interpõe entre eles e o primeiro toque.",
    },
    {
      icon: "Trophy",
      title: "Classificação ao vivo",
      description:
        "Cada descoberta atualiza uma tabela em tempo real que mantém as equipas em movimento e a competir por todo o espaço do evento.",
    },
    {
      icon: "Clock",
      title: "Não depende do tempo nem de logística",
      description:
        "Ao contrário de uma atividade outdoor, o jogo acontece dentro do recinto que já reservou. Não há autocarros, seguros de aventura nem um plano B para a chuva.",
    },
    {
      icon: "BarChart3",
      title: "Análise em tempo real",
      description:
        "Veja descobertas, jogadores e zonas mais visitadas a acontecer, e leve no fim um relatório completo do evento.",
    },
    {
      icon: "Gift",
      title: "Recompensas reais",
      description:
        "Os pontos trocam-se por merch numa loja dentro da aplicação, por isso o jogo termina com algo que os participantes levam para casa.",
    },
  ],

  steps: {
    heading: "Como corre uma atividade de team building",
    items: [
      {
        title: "Escondemos as etiquetas",
        description:
          "Mapeamos o seu espaço e colocamos checkpoints NFC em salas, stands e nos cantos onde quer levar as pessoas. Pode ser numa conferência, num offsite ou num dia aberto.",
      },
      {
        title: "As equipas tocam para jogar",
        description:
          "Os participantes tocam numa etiqueta, entram no telemóvel e começam a procurar checkpoints. Não há nada para instalar nem fila numa mesa de inscrições.",
      },
      {
        title: "Acompanha tudo ao vivo",
        description:
          "Vê descobertas e fluxo de pessoas em tempo real, premeia os líderes na hora e recebe um relatório de análise no fim.",
      },
    ],
  },

  faqHeading: "Team building para eventos: perguntas frequentes",
  faq: [
    {
      q: "Isto serve mesmo como team building para eventos?",
      a: "Sim. É uma atividade de team building para empresas e eventos pensada para correr no recinto onde já está toda a gente: os participantes formam equipas, procuram checkpoints e competem numa classificação ao vivo, tudo a partir do telemóvel.",
    },
    {
      q: "Os participantes precisam de instalar uma app?",
      a: "Não. O jogo corre todo no browser do telemóvel. As pessoas entram e começam a tocar nos checkpoints em cerca de 30 segundos.",
    },
    {
      q: "Funciona em qualquer telemóvel?",
      a: "Os iPhones e Android recentes leem etiquetas NFC sem configuração. Onde o telemóvel não tocar, o mesmo checkpoint funciona como código QR, por isso ninguém fica de fora.",
    },
    {
      q: "Funciona melhor para grupos pequenos ou grandes?",
      a: "Dos dois. Já corremos edições com poucas dezenas de participantes e outras com centenas de jogadores e mais de 100 checkpoints num único espaço.",
    },
    {
      q: "Dá para levar as pessoas a stands de parceiros ou patrocinadores?",
      a: "Sim. Colocar checkpoints em zonas de patrocinadores é um dos usos mais frequentes e leva fluxo de pessoas a pontos específicos de forma fiável.",
    },
    {
      q: "Como medimos se a atividade correu bem?",
      a: "Durante o jogo há um painel ao vivo com a classificação e as descobertas a entrar. No fim recebe um relatório com o total de descobertas, quantas pessoas jogaram, que checkpoints puxaram mais gente e a que horas. No Spring Bootcamp da NOVA IMS foram 7 equipas e 220 descobertas em 42 checkpoints.",
    },
  ],

  ctaHeading: "Leve uma atividade de team building ao seu evento",
  ctaSubhead:
    "Diga-nos o espaço e as datas. Montamos um plano e um orçamento à medida do seu evento.",
  ctaButton: "Planear o meu evento",
}
