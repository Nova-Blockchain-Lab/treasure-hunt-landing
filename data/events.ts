// One row per Treasure Hunt event with public play. The site's global totals
// (hero line, landing stats strips, OG card, llms.txt, Goosechase and Scavify
// copy) are computed from this list, so a new event is one new row. Set
// `report` once the event's report is public: only reported events count
// toward the totals on the site. Then add the event's line to
// app/llms.txt/route.ts by hand.
//
// Players are counted per event, not de-duplicated across events. NEI counts
// phones, LGW counts accounts that earned points. Notes per row:
// ../TREASURE_HUNT_FACTSHEET.md.
//
// Off the site these totals are typed by hand. When they change, update:
// - LinkedIn company About (uses ALL); G2 and AlternativeTo reuse that text
// - outreach email drafts (ALL)
// - ../TREASURE_HUNT_FACTSHEET.md and ../businessplan/

export type HuntEvent = {
  name: string
  dates: string
  players: number
  finds: number
  prizes: number | null // null: no prize store
  report: string | null
}

export const EVENTS: HuntEvent[] = [
  { name: "Blockchain Confluence 2025", dates: "17-18 Nov 2025", players: 36, finds: 450, prizes: 59, report: null },
  { name: "Pizza Night, Nova Blockchain Lab", dates: "10 Dec 2025", players: 24, finds: 25, prizes: 10, report: null },
  { name: "ETHDenver 2026", dates: "18-21 Feb 2026", players: 207, finds: 992, prizes: 137, report: "/ethdenver-report" },
  { name: "Future Maker 2026", dates: "17-19 Mar 2026", players: 265, finds: 2591, prizes: 424, report: "/futuremaker-report" },
  { name: "Spring Bootcamp 2026", dates: "7 Apr 2026", players: 23, finds: 220, prizes: null, report: "/springbootcamp-report" },
  { name: "Caça ao Pato", dates: "8 Apr 2026", players: 7, finds: 11, prizes: null, report: null },
  { name: "Cultural Week, NOVA IMS", dates: "29-30 Apr 2026", players: 64, finds: 1125, prizes: 104, report: null },
  { name: "Portugal Smart Cities Summit 2026", dates: "12-14 May 2026", players: 351, finds: 8123, prizes: 717, report: "/smartcities-report" },
  { name: "Festival da Juventude, Cadaval", dates: "22-23 May 2026", players: 126, finds: 2182, prizes: 421, report: "/cadaval-report" },
  { name: "Data with Purpose Summit 2026", dates: "25 Jun 2026", players: 58, finds: 777, prizes: 39, report: "/datasummit-report" },
  { name: "NOVA IMS Summer Bootcamp 2026", dates: "30 Jun-2 Jul 2026", players: 14, finds: 172, prizes: null, report: "https://summerbc.treasurehunt.pt/report" },
  { name: "Side event, eve of ETHGlobal Lisbon", dates: "23 Jul 2026", players: 17, finds: 101, prizes: 8, report: null },
  { name: "ETHGlobal Lisbon 2026", dates: "25-26 Jul 2026", players: 21, finds: 43, prizes: 5, report: null },
  { name: "European Researchers' Night (NEI) 2026", dates: "25 Sep 2026", players: 240, finds: 3746, prizes: 659, report: "https://nei.treasurehunt.pt/report" },
  { name: "Lisboa Games Week 2026", dates: "19-22 Nov 2026", players: 2221, finds: 52543, prizes: 1390, report: "https://lgw.treasurehunt.pt/report" },
  { name: "Blockchain Confluence 2026", dates: "3-4 Dec 2026", players: 140, finds: 514, prizes: 5, report: null },
]

const total = (events: HuntEvent[]) => ({
  events: events.length,
  players: events.reduce((n, e) => n + e.players, 0),
  finds: events.reduce((n, e) => n + e.finds, 0),
  prizes: events.reduce((n, e) => n + (e.prizes ?? 0), 0),
})

/** Events with a published report: the totals the site shows. */
export const SITE = total(EVENTS.filter((e) => e.report))
/** Every event, reported or not: the totals used off the site. */
export const ALL = total(EVENTS)

const SEP: Record<string, string> = { en: ",", fr: " " }
/** 71346 -> "71,346" (en), "71 346" (fr), "71.346" (pt, es, it, de). */
export const num = (n: number, locale = "en") => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, SEP[locale] ?? ".")

/** Rounded down to two significant digits: 71346 -> "71,000+", 3787 -> "3,700+". */
export const approx = (n: number, locale = "en") => {
  const step = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1)
  return num(Math.floor(n / step) * step, locale) + "+"
}

const WORDS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ")
/** English word up to twenty, digits above: 9 -> "nine". */
export const word = (n: number) => WORDS[n] ?? String(n)
