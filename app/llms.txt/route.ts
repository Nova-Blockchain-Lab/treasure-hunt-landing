// Plain-text summary for LLM crawlers and AI search. Lives at /llms.txt.
// Content is grounded in the same event data as the reports — no invented
// numbers. Totals come from data/events.ts; add each new report's line here.
import { SITE, num, word } from '@/data/events'
const BASE = 'https://www.treasurehunt.pt'

const body = `# Treasure Hunt

> Interactive event engagement game (a QR and NFC scavenger hunt) from Lisbon.
> It started at NOVA Blockchain Lab (NOVA IMS) and runs on the lab's Nova Cidade
> chain. Attendees play in the phone browser with
> no app download, scan NFC tags or QR codes placed around a venue, climb a live
> leaderboard, and spend points on real items in a built-in merch store.
> Organisers choose where checkpoints go, so the game drives foot traffic to
> sponsors, booths and under-visited areas, and get real-time analytics plus a
> post-event report.

## What it is used for
- Conferences and summits: turn passive attendees into active explorers, fill
  the gaps between sessions, give sponsors measurable booth traffic.
- Trade shows and expos: pull visitors to specific stands.
- Corporate events and team building: product launches, offsites, internal summits.
- Universities: orientation weeks, open days, campus tours.
- Festivals, brand activations, hackathons.

## How it works
1. Checkpoints (NFC tags and/or QR codes) are placed where the organiser wants traffic.
2. Attendees open a URL, sign in with one tap, and start playing in roughly 30 seconds.
3. Each tap or scan is an instant reward and a tracked data point.
4. A live leaderboard drives competition; points buy real merch in-game.
5. The organiser gets a live dashboard during the event and a full report after.

## Deployments and measured results
- ETHDenver 2026 (Denver, CO, Feb 18-21): 207 players, 992 treasures found,
  462,255 BUFFI minted, 59 checkpoints. Report: ${BASE}/ethdenver-report
- Future Maker 2026 (NOVA IMS, Lisbon, Mar 16-19): 265 players, 2,591 treasures, 115
  checkpoints. Report: ${BASE}/futuremaker-report
- Portugal Smart Cities Summit 2026 (FIL Pavilion 3, Lisbon, May 12-14): 351
  players, 8,123 treasures, 103 checkpoints. Report: ${BASE}/smartcities-report
- Festival da Juventude 2026 (Cadaval, May 22-23): 126 players, 2,182 treasures,
  57 tags. Report: ${BASE}/cadaval-report
- Spring Bootcamp 2026 (NOVA IMS, Apr 7): 7 teams of 23 players (20 unique
  hunters), 220 treasures, 42 tags. Report: ${BASE}/springbootcamp-report
- Data with Purpose Summit 2026 (Taguspark, Oeiras, Jun 25): 58 players, 777 tag
  finds, 25 tags. Report: ${BASE}/datasummit-report
- NOVA IMS Summer Bootcamp 2026 (Campus de Campolide, Lisbon, Jun 30-Jul 2): 14
  players, 172 finds. Report: https://summerbc.treasurehunt.pt/report
- Noite Europeia dos Investigadores 2026 (European Researchers' Night; Jardins do
  Palácio do Marquês de Pombal, Oeiras, Sep 25, 16h-22h; organised by ITQB NOVA
  with the Município de Oeiras; free, all ages, about 4,000 visitors, most of them
  children): an NFC tag on each of 49 stands and points; players earned NEI Coin
  and traded it for giveaways from the participating entities. Families often
  shared one phone, so these counts are phones, not people: 240 phones played,
  3,746 stand visits, a typical phone visited 13 stands in about 70 minutes, 62
  phones visited half or more of the stands, 659 giveaways handed out from 11
  sources, 37% of all visits in the busiest hour (18:50-19:50). Report (in
  Portuguese and English): https://nei.treasurehunt.pt/report
- Lisboa Games Week 2026 (FIL Pavilion 4, Lisbon, Nov 19-22), a four-day games
  fair: 2,221 players, 52,543 finds at 107 tags (61 of them hidden by players),
  1,390 prizes collected by 728 players at nine stands. Report in English:
  https://lgw.treasurehunt.pt/report/en
  (in Portuguese: https://lgw.treasurehunt.pt/report)

Totals across these ${word(SITE.events)} events: ${num(SITE.players)} players, ${num(SITE.finds)} checkpoint finds
and ${num(SITE.prizes)} prizes redeemed. Each event is counted on its own and players are not
de-duplicated across events, and NEI contributes phones rather than people.
The six hunts with a full report on this site (all of the above except Summer
Bootcamp, NEI and Lisboa Games Week) minted 1,794,280 reward tokens between them.

## Technical notes
- Runs entirely in the mobile browser. No app download, no wallet setup, no seed
  phrases; sign-in is one tap.
- Built on Nova Cidade L3, a dedicated Layer 3 chain. A built-in paymaster covers
  all transaction fees, so participants never pay anything.
- Every reward minted, checkpoint scanned and merch purchase is recorded and
  verifiable, which is what lets sponsors audit engagement figures.

## Packages
Starter (up to 100 attendees), Pro (100-1,000), Enterprise (1,000+). Pricing is
quote-based; there is no public price list. NFC checkpoints, custom checkpoint
design and custom reward names start at Pro. On-site staff, custom feature
development, a multi-event dashboard and the post-event analytics report are
Enterprise.

## Key pages
- Home: ${BASE}
- NFC treasure hunt: ${BASE}/nfc-treasure-hunt
- QR scavenger hunt for events: ${BASE}/qr-scavenger-hunt-events
- Event gamification: ${BASE}/event-gamification
- Trade show booth traffic: ${BASE}/trade-show-booth-traffic
- Team building scavenger hunt: ${BASE}/team-building-scavenger-hunt
- Scavenger hunts for universities: ${BASE}/scavenger-hunt-universities
- Goosechase alternative: ${BASE}/goosechase-alternative
- Scavify alternative: ${BASE}/scavify-alternative
- Actionbound alternative: ${BASE}/actionbound-alternative
- Loquiz alternative: ${BASE}/loquiz-alternative
- Blog: ${BASE}/blog

## Languages
English (${BASE}), Portuguese (${BASE}/pt), Spanish (${BASE}/es), Italian
(${BASE}/it), German (${BASE}/de), French (${BASE}/fr). The home page is fully
translated in all six; the landing pages and blog are written per language.

## Contact
Treasure Hunt, Lisbon, Portugal. hello@treasurehunt.pt
`

export const dynamic = 'force-static'

export function GET() {
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
