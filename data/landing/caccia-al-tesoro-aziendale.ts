import type { LandingContent } from "@/lib/landing/types"
import { SITE, approx } from "@/data/events"

export const content: LandingContent = {
  slug: "caccia-al-tesoro-aziendale",
  locale: "it",
  title: "Caccia al Tesoro Aziendale Digitale | Treasure Hunt",
  description:
    "Caccia al tesoro aziendale digitale per eventi e team building: checkpoint NFC e QR, senza app da scaricare, con analytics in tempo reale e report finale.",

  eyebrow: "GIOCO PER EVENTI",
  headline: "Caccia al tesoro aziendale",
  headlineHighlight: "per eventi e team building",
  subhead:
    "Una caccia al tesoro moderna con tag NFC e checkpoint QR distribuiti nello spazio. I partecipanti giocano dal browser dello smartphone, senza installare nulla, inseguendo una classifica in diretta e premi reali.",
  trust: "Già utilizzato a ETHDenver, Future Maker e al Portugal Smart Cities Summit",
  primaryCta: "Pianifica il mio evento",

  stats: [
    { value: approx(SITE.finds, "it"), label: "tesori trovati" },
    { value: approx(SITE.players, "it"), label: "giocatori" },
    { value: approx(SITE.prizes, "it"), label: "premi riscattati" },
    { value: String(SITE.events), label: "eventi" },
  ],

  benefitsHeading: "Perché scegliere la",
  benefitsHighlight: "caccia al tesoro digitale",
  benefitsIntro:
    "Tutta la logistica della caccia al tesoro su carta scompare. I tag NFC e i QR portano avanti il gioco, e la dashboard ti mostra cosa succede mentre succede.",
  benefits: [
    {
      icon: "Smartphone",
      title: "Nessuna app da scaricare",
      description:
        "I partecipanti entrano nel gioco dal browser dello smartphone e iniziano a cercare in circa 30 secondi. Non c'è nulla da installare prima della prima scansione.",
    },
    {
      icon: "Nfc",
      title: "NFC e QR insieme",
      description:
        "Ogni checkpoint funziona avvicinando il telefono al tag NFC o inquadrando il QR con la fotocamera. Dove il telefono non ha NFC, il QR fa sì che nessuno resti fuori.",
    },
    {
      icon: "BarChart3",
      title: "Analytics in tempo reale",
      description:
        "Segui ritrovamenti, giocatori e zone più frequentate in diretta dalla dashboard dell'organizzatore, e correggi il gioco durante l'evento stesso.",
    },
    {
      icon: "Target",
      title: "Flusso di visitatori dove vuoi",
      description:
        "Posiziona i checkpoint negli stand degli sponsor o negli angoli dimenticati della sede per portare le persone esattamente dove conta.",
    },
    {
      icon: "Trophy",
      title: "Classifica in diretta e premi",
      description:
        "Ogni ritrovamento aggiorna la classifica all'istante. I punti si scambiano con prodotti reali in un negozio interno al gioco, quindi competere vale qualcosa di concreto.",
    },
    {
      icon: "CheckCircle2",
      title: "Report dopo l'evento",
      description:
        "Alla fine ricevi un report completo: totale dei ritrovamenti, giocatori unici, checkpoint più visitati e andamento nel corso della giornata.",
    },
  ],

  steps: {
    heading: "Come funziona",
    items: [
      {
        title: "Nascondiamo i checkpoint",
        description:
          "Mappiamo lo spazio aziendale o della sede e posizioniamo tag NFC e QR su stand, sale e nei punti dove vuoi portare le persone.",
      },
      {
        title: "Le squadre giocano",
        description:
          "Ognuno avvicina il telefono a un tag o inquadra un QR, entra dallo smartphone e inizia a trovare checkpoint. Nessuna app e nessuna coda al banco registrazioni.",
      },
      {
        title: "Segui tutto in diretta",
        description:
          "Vedi ritrovamenti e movimento in tempo reale, premi sul posto i primi in classifica e alla fine ti resta il report completo.",
      },
    ],
  },

  faqHeading: "Domande frequenti",
  faq: [
    {
      q: "I partecipanti devono installare un'app?",
      a: "No. La caccia al tesoro aziendale digitale funziona interamente nel browser dello smartphone. I giocatori entrano e iniziano a scansionare checkpoint in circa 30 secondi.",
    },
    {
      q: "Quali telefoni funzionano con l'NFC?",
      a: "Gli iPhone e gli Android attuali leggono i tag NFC senza configurazione. Quando un telefono non ha l'NFC, lo stesso checkpoint funziona come QR, così giocano tutti.",
    },
    {
      q: "Va bene per il team building e per eventi aperti al pubblico?",
      a: "Sì. Abbiamo portato il gioco in congressi, team building aziendali, open day universitari, festival, fiere, attivazioni di brand e hackathon.",
    },
    {
      q: "Possiamo portare persone agli stand degli sponsor?",
      a: "Sì, è uno degli usi più richiesti. In un evento, uno stand in un angolo poco visibile aveva un checkpoint nascosto: la gente andava a scansionare, vedeva i prodotti e comprava.",
    },
    {
      q: "Quanti checkpoint possiamo avere?",
      a: "Da pochi a centinaia. Abbiamo gestito eventi con oltre 100 checkpoint NFC e QR in una sola sede, come Future Maker e il Portugal Smart Cities Summit.",
    },
    {
      q: "Cosa riceviamo dopo l'evento?",
      a: "Un report completo post-evento: totale dei ritrovamenti, giocatori unici, checkpoint più frequentati e andamento orario, oltre alla dashboard in diretta durante il gioco.",
    },
    {
      q: "Quanto costa?",
      a: "Abbiamo i pacchetti Starter, Pro ed Enterprise, con preventivo calibrato sullo spazio e sulle date. Dicci cosa ti serve e ti inviamo una proposta.",
    },
  ],

  ctaHeading: "Porta una caccia al tesoro digitale nella tua azienda",
  ctaSubhead: "Raccontaci lo spazio e le date e prepariamo un piano e un preventivo.",
  ctaButton: "Pianifica il mio evento",
}
