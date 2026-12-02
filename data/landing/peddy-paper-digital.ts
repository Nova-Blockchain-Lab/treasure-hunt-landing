import type { LandingContent } from "@/lib/landing/types"
import { SITE, approx } from "@/data/events"

export const content: LandingContent = {
  slug: "peddy-paper-digital",
  locale: "pt",
  title: "Peddy Paper Digital com NFC e QR | Treasure Hunt",
  description:
    "Peddy paper digital sem app: pistas NFC e QR pelo recinto, classificação ao vivo e relatório final. Para empresas, escolas e eventos. Joga-se no telemóvel.",

  eyebrow: "PEDDY PAPER DIGITAL",
  headline: "O peddy paper digital",
  headlineHighlight: "sem app para instalar",
  subhead:
    "Espalhe pistas NFC e pontos QR pelo recinto e transforme o seu evento num jogo. Os participantes jogam no browser do telemóvel, sem nada para instalar, a perseguir uma classificação ao vivo e prémios reais.",
  trust: "Já usado no ETHDenver, no Future Maker e no Portugal Smart Cities Summit",
  primaryCta: "Planear o meu evento",

  stats: [
    { value: approx(SITE.finds, "pt"), label: "tesouros encontrados" },
    { value: approx(SITE.players, "pt"), label: "jogadores" },
    { value: approx(SITE.prizes, "pt"), label: "prémios trocados" },
    { value: String(SITE.events), label: "eventos" },
  ],

  benefitsHeading: "Porque é que este peddy paper digital",
  benefitsHighlight: "funciona melhor que o de papel",
  benefitsIntro:
    "Trocamos o mapa e a folha de pistas por uma etiqueta NFC que abre o desafio com um toque. Sem fotocópias, sem caneta, sem contar pontos à mão no fim.",
  benefits: [
    {
      icon: "Nfc",
      title: "Toca, não procura",
      description:
        "Um toque numa etiqueta NFC escondida abre o desafio na hora. Sem câmara para ligar, sem código minúsculo para apontar no meio da multidão.",
    },
    {
      icon: "Smartphone",
      title: "Sem app para instalar",
      description:
        "Os jogadores entram e começam a jogar no browser do telemóvel em cerca de 30 segundos. Não há nada para descarregar entre eles e a primeira pista.",
    },
    {
      icon: "Trophy",
      title: "Classificação ao vivo",
      description:
        "Cada descoberta atualiza uma classificação em tempo real que mantém os participantes em movimento e a competir por todo o recinto.",
    },
    {
      icon: "Target",
      title: "Leva pessoas onde quer",
      description:
        "Coloque pontos de controlo em stands de patrocinadores e cantos mais vazios para puxar gente exatamente para os sítios que interessam.",
    },
    {
      icon: "BarChart3",
      title: "Análise em tempo real",
      description:
        "Acompanhe descobertas, jogadores e zonas mais movimentadas à medida que acontecem, e leve no fim um relatório completo do evento.",
    },
    {
      icon: "Gift",
      title: "Prémios reais",
      description:
        "Os pontos convertem-se em produtos reais numa loja dentro do jogo, por isso o esforço dos participantes traduz-se em algo que levam para casa.",
    },
  ],

  steps: {
    heading: "Como decorre o peddy paper digital",
    items: [
      {
        title: "Escondemos as pistas",
        description:
          "Mapeamos o recinto e colocamos etiquetas NFC e pontos QR nos stands, palcos e cantos onde quer ver pessoas a chegar.",
      },
      {
        title: "Os participantes tocam para jogar",
        description:
          "Cada jogador toca numa etiqueta, entra no telemóvel e começa a encontrar pontos de controlo. Sem app, sem fila numa mesa de inscrições.",
      },
      {
        title: "Acompanha tudo ao vivo",
        description:
          "Veja descobertas e movimento em tempo real, premeie os líderes na hora e receba no fim um relatório completo do evento.",
      },
    ],
  },

  faqHeading: "Peddy paper digital: perguntas frequentes",
  faq: [
    {
      q: "O que é um peddy paper digital?",
      a: "É a versão moderna do peddy paper de papel: em vez de mapa e folha de pistas, os participantes tocam em etiquetas NFC e leem pontos QR escondidos pelo recinto, tudo a partir do telemóvel. As pistas, a classificação e os pontos são geridos pelo jogo.",
    },
    {
      q: "Os jogadores têm de instalar uma app?",
      a: "Não. O jogo corre todo no browser do telemóvel. Os participantes entram e começam a tocar nos pontos de controlo em cerca de 30 segundos.",
    },
    {
      q: "Serve para empresas, escolas e eventos?",
      a: "Sim. Funciona em team building de empresas, dias abertos e atividades de universidades, festivais, feiras e conferências. Adaptamos o número de pistas e a dificuldade ao público e ao recinto.",
    },
    {
      q: "Que telemóveis funcionam com NFC?",
      a: "Os iPhones e telemóveis Android atuais leem etiquetas NFC sem configuração. Quando um telemóvel não consegue tocar, o mesmo ponto de controlo também funciona como código QR, por isso ninguém fica de fora.",
    },
    {
      q: "Quantos pontos de controlo podemos ter?",
      a: "De alguns a centenas. Já realizámos eventos com mais de 100 pontos de controlo num único recinto.",
    },
    {
      q: "Podemos levar as pessoas até stands de patrocinadores?",
      a: "Sim. Colocar pontos de controlo em stands de patrocinadores e parceiros é uma das utilizações mais procuradas, porque puxa de forma fiável gente para sítios específicos. Num evento, um stand num canto recôndito tinha lá um ponto escondido; as pessoas iam até lá para o ler, viam os produtos e acabavam por comprar.",
    },
    {
      q: "O que recebemos no fim do evento?",
      a: "Um relatório completo: total de descobertas, jogadores únicos, os pontos de controlo mais visitados e os padrões ao longo do dia.",
    },
  ],

  ctaHeading: "Leve um peddy paper digital ao seu evento",
  ctaSubhead:
    "Conte-nos o recinto e as datas. Preparamos um plano e um orçamento à medida.",
  ctaButton: "Planear o meu evento",
}
