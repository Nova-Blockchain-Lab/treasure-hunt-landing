import type { LandingContent } from "@/lib/landing/types"
import { SITE, approx } from "@/data/events"

export const content: LandingContent = {
  slug: "caca-ao-tesouro-digital-empresas",
  locale: "pt",
  title: "Caça ao Tesouro Digital para Empresas | Treasure Hunt",
  description:
    "Caça ao tesouro digital para empresas e eventos: peddy paper com NFC e QR, sem download de app, com analytics em tempo real e relatório pós-evento.",

  eyebrow: "JOGO PARA EVENTOS",
  headline: "Caça ao tesouro digital",
  headlineHighlight: "para empresas e eventos",
  subhead:
    "Um peddy paper moderno com etiquetas NFC e checkpoints QR espalhados pelo espaço. Os participantes jogam no browser do telemóvel, sem instalar nada, a perseguir um ranking ao vivo e prémios reais.",
  trust: "Já usado no ETHDenver, no Future Maker e no Portugal Smart Cities Summit",
  primaryCta: "Planear o meu evento",

  stats: [
    { value: approx(SITE.finds, "pt"), label: "tesouros encontrados" },
    { value: approx(SITE.players, "pt"), label: "jogadores" },
    { value: approx(SITE.prizes, "pt"), label: "prémios trocados" },
    { value: String(SITE.events), label: "eventos" },
  ],

  benefitsHeading: "Porquê escolher a",
  benefitsHighlight: "caça ao tesouro digital",
  benefitsIntro:
    "Toda a logística do peddy paper de papel desaparece. As etiquetas NFC e os QR fazem o jogo, e o painel mostra-lhe o que está a acontecer enquanto acontece.",
  benefits: [
    {
      icon: "Smartphone",
      title: "Sem download de app",
      description:
        "Os participantes entram no jogo pelo browser do telemóvel e começam a procurar em cerca de 30 segundos. Não há nada para instalar antes da primeira leitura.",
    },
    {
      icon: "Nfc",
      title: "NFC e QR juntos",
      description:
        "Cada checkpoint funciona com um toque na etiqueta NFC ou com a câmara a ler o QR. Onde o telemóvel não tem NFC, o QR garante que ninguém fica de fora.",
    },
    {
      icon: "BarChart3",
      title: "Analytics em tempo real",
      description:
        "Acompanhe descobertas, jogadores e zonas mais movimentadas ao vivo no painel do organizador, e ajuste o jogo durante o próprio evento.",
    },
    {
      icon: "Target",
      title: "Tráfego para onde quiser",
      description:
        "Coloque checkpoints em stands de patrocinadores ou em cantos esquecidos do espaço para atrair pessoas exatamente aos sítios que interessam.",
    },
    {
      icon: "Trophy",
      title: "Ranking ao vivo e prémios",
      description:
        "Cada descoberta atualiza o ranking em tempo real. Os pontos trocam-se por produtos reais numa loja dentro do jogo, por isso a competição vale algo concreto.",
    },
    {
      icon: "CheckCircle2",
      title: "Relatório pós-evento",
      description:
        "No fim recebe um relatório completo: total de descobertas, jogadores únicos, checkpoints mais visitados e padrões ao longo do dia.",
    },
  ],

  steps: {
    heading: "Como funciona",
    items: [
      {
        title: "Escondemos os checkpoints",
        description:
          "Mapeamos o espaço da empresa ou do evento e colocamos etiquetas NFC e QR em stands, salas e nos pontos onde quer levar as pessoas.",
      },
      {
        title: "As equipas jogam",
        description:
          "Cada pessoa toca numa etiqueta ou lê um QR, entra pelo telemóvel e começa a encontrar checkpoints. Sem app, sem fila no balcão de inscrições.",
      },
      {
        title: "Acompanha ao vivo",
        description:
          "Vê as descobertas e o movimento em tempo real, premeia os primeiros do ranking no momento e fica com o relatório completo no fim.",
      },
    ],
  },

  faqHeading: "Perguntas frequentes",
  faq: [
    {
      q: "Os participantes precisam de instalar uma aplicação?",
      a: "Não. A caça ao tesouro digital para empresas corre toda no browser do telemóvel. Os jogadores entram e começam a ler checkpoints em cerca de 30 segundos.",
    },
    {
      q: "Que telemóveis funcionam com NFC?",
      a: "Os iPhones e Android atuais leem etiquetas NFC sem configuração. Quando um telemóvel não tem NFC, o mesmo checkpoint funciona como QR, por isso toda a gente joga.",
    },
    {
      q: "Serve para team building e para eventos abertos?",
      a: "Sim. Já corremos o jogo em conferências, team building de empresas, dias abertos de universidades, festivais, feiras, ativações de marca e hackathons.",
    },
    {
      q: "Conseguimos levar pessoas a stands de patrocinadores?",
      a: "Sim, é um dos usos mais pedidos. Num evento, um stand num canto pouco visível tinha um checkpoint escondido: as pessoas iam lá ler, viam os produtos e compravam.",
    },
    {
      q: "Quantos checkpoints podemos ter?",
      a: "De alguns a centenas. Já corremos eventos com mais de 100 checkpoints NFC e QR num único espaço, como o Future Maker e o Portugal Smart Cities Summit.",
    },
    {
      q: "O que recebemos depois do evento?",
      a: "Um relatório pós-evento completo: total de descobertas, jogadores únicos, checkpoints mais movimentados e padrões por hora, além do painel ao vivo durante o jogo.",
    },
    {
      q: "Quanto custa?",
      a: "Temos pacotes Starter, Pro e Enterprise, com orçamento à medida do espaço e das datas. Diga-nos o que precisa e enviamos uma proposta.",
    },
  ],

  ctaHeading: "Leve uma caça ao tesouro digital à sua empresa",
  ctaSubhead:
    "Conte-nos o espaço e as datas e preparamos um plano e um orçamento.",
  ctaButton: "Planear o meu evento",
}
