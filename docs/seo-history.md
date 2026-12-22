# SEO history

Moved unchanged from `CLAUDE.md` on 22 Dec 2026: audits, Search Console findings, and what was left alone on purpose. Read it before an SEO audit or before undoing an SEO choice.

## SEO notes

- The hero has a **visible `<h1>`** (`hero-section.tsx`); the visible H2s are per
  section. It is deliberately **not** animated, and neither is the LCP logo: the
  hero used to be five framer `initial={{opacity:0}}` wrappers, which is inline
  `opacity:0` in the prerendered HTML, so nothing above the fold painted until
  ~260 KB of JS had hydrated. The supporting lines fade in via the `.hero-rise`
  CSS keyframe in `globals.css` (which the existing `prefers-reduced-motion`
  block neutralises for free). Don't put `motion.*` back around the logo or h1.
- Canonical for the home is `https://www.treasurehunt.pt` (English at root, no `/en` prefix).
- Sitemap (`app/sitemap.ts`, 40 URLs). Landing entries default to `2026-11-25`; a page edited since sets its own `lastModified` in `landingPages[]` (trade-show and goosechase: 2026-11-30). **Every `lastModified` is hand-maintained: bump it when the page changes.** On 7 Oct 2026 they were three to seven months stale (reports said March-June, landing pages 27 June, all edited 21-26 Sept), so Google had no reason to recrawl. Use `git log -1 --format=%as -- <path>` for the real date. emits one `<url>` per locale for the home page, each carrying the full six-locale hreflang set plus `x-default`. The two bilingual reports emit an EN and a PT entry (`bilingual: true`). The other 4 reports + the blog are **EN-only**: `en` + `x-default` only, and their `/<locale>/` variants canonical to the EN URL, so those variants are absent from the sitemap entirely. Advertising a non-EN hreflang for English content is a quality-signal problem — keep the `bilingual` flags in sync with each page's `generateMetadata`.
- **Language switcher** (`components/language-switcher.tsx`) is in the navbar (desktop + mobile) and `SiteFooter`, making every locale reachable (`/pt` was once an orphan locale — no internal link pointed into it). It links locale **homes** only. `localeDetection` stays off.
- **Every landing page needs a footer link.** `/scavify-alternative` was omitted from the footer's Solutions list and Search Console reported no referring URLs for it at all. The footer is the only site-wide internal link these pages get — when adding a landing page, add it to `site-footer.tsx` and `app/sitemap.ts` together.
- **Unknown-locale URLs must 404, not 500.** See the `getDictionary` guard under **Locales / i18n**; every single-segment URL containing a dot used to return HTTP 500, and repeated 5xx makes Google throttle crawling site-wide.
- **Caching is fixed (was a P0 SEO drag):** the home + locale routes are static/SSG again (verify with `next build` → `/` shows `○`). The old `private, no-store` came from the server-side A/B cookie read + the middleware cookie-set; both are gone (A/B is client-side now, `proxy.ts` only does locale routing). Do not reintroduce `cookies()` into the home/locale page render path.
- **First-party `Review` JSON-LD was removed** from `components/json-ld.tsx` (self-serving reviews are against Google's review-snippet guidelines). Testimonials remain as on-page content only. Don't re-add Review/AggregateRating without independent, attributable reviews.
- **Contact form** (`app/api/contact/route.ts`) sends via Resend's HTTP API. Requires the operator to set `RESEND_API_KEY` (and verify the `treasurehunt.pt` sending domain in Resend); optionally `CONTACT_EMAIL`. Without the key it returns an explicit 503 (no silent lead drop).
- **Self-serve booking is first-party** (`app/[lang]/book`): our own
  Calendly-style widget (`components/booking-widget.tsx`) on the site's own
  dark theme, backed by two routes that talk to Microsoft Bookings anonymously.
  No Entra app registration, no admin consent, no credentials anywhere.
  - `app/api/slots/route.ts` — `POST <BOOKINGS_BASE>/getStaffAvailability`
    returns live free/busy for the staff id. The public booking page serves
    signed-out visitors, so its backing API is anonymous; verified with a bare
    curl. Slots are Lisbon wall-clock strings and are never parsed as `Date`.
    Query the *Lisbon* date (`lisbonNow()`), not the UTC one — they differ for
    an hour either side of midnight — and filter past slots, since upstream
    happily returns this morning's.
  - `app/api/book/route.ts` — `POST <BOOKINGS_BASE>/appointments`. Microsoft
    enforces email verification server-side, so booking is TWO calls:
    `verificationCode: ""` → `SelfServiceBookingEmailVerificationRequired`
    (which emails a 6-digit code) → same payload with the code → 200, real
    event + Teams meeting. Wrong code → `InvalidCode`. Both failures come back
    as **HTTP 500 with the reason in the body**, not a 4xx. There is no way to
    skip the code step.
  - Copy is dictionary-driven (`booking` object, 29 keys x 6 locales); month
    and weekday names come from `Intl.DateTimeFormat` with the `localeTags`
    BCP-47 tag, not hardcoded arrays. Slot keys are plain calendar strings and
    are never parsed as instants (always `Date.UTC` + `timeZone: "UTC"`).
  - The rest of the team rides along in the `customers` array
    (`BOOKING_ATTENDEES`, defaulting to jrpereira/aandrade/fribeiro) — a
    Bookings-with-me page is a 1:1 product, so that array is the only attendee
    list the API exposes.
  - Ids (`STAFF_ID`, `SERVICE_ID`) come from `GET <BOOKINGS_BASE>/services`.
    Upstream is slow on a cold hit (~14 s), hence the 60 s `revalidate`.
    Availability is the *service's* configured window intersected with the
    calendar, so a narrow meeting-type window silently caps the whole picker.
  - This is an internal Microsoft API, not a documented one. Treat a shape
    change as expected maintenance: `/api/slots` returns 503 and the widget
    falls back to a link.
  Two verified constraints, don't waste time rediscovering them:
  1. **Microsoft's own page cannot be embedded.** `outlook.office.com` and
     `bookings.cloud.microsoft` both serve `frame-ancestors 'self'
     *.office.com teams.microsoft.com …`; an iframe on our domain renders an
     empty box. That is why the widget is first-party.
  2. Creating a *shared* Bookings page (the "Multiple staff" option, which
     would show slots where all three lab members are free) is blocked by NOVA
     IMS IT: `BookingsMailboxCreationEnabled:$false` on the OWA mailbox policy.
- **Contact form** (`app/api/contact/route.ts`) sends via Resend's HTTP API. Requires the operator to set `RESEND_API_KEY` (and verify the `treasurehunt.pt` sending domain in Resend); optionally `CONTACT_EMAIL`. Without the key it returns an explicit 503 (no silent lead drop).
- **`/book` is a real page, not a redirect** (`app/[lang]/book`). It is
  `noindex, follow` and linked from the footer Contact column — it is the
  *shareable* booking URL (you can paste it in an email; a modal you cannot), so
  keep that link. The same `BookingWidget` powers it and the modal; on `/book`
  its heading is the page `h1`, in the modal (`compact`) it drops to `h2`.

## Sept 2026 audit — things that were wrong, don't reintroduce

- **`runtime = 'edge'` on `app/opengraph-image.tsx`** returned HTTP 500 on
  Vercel for three days while working locally. See **Static SSG** above.
- **PostHog before consent.** See **Analytics** above.
- **Hero rendered at `opacity:0`.** See the H1 note under **SEO notes**.
- **hreflang said `pt`, the sitemap said `pt-PT`.** Google discards a pair whose
  two annotations disagree. `i18n/config.ts#localeTags` is the single source —
  use it in `lib/landing/metadata.ts` and the two bilingual report pages rather
  than writing a locale code by hand.
- **Landing-page JSON-LD hardcoded `inLanguage: "en"`** for the ES/IT/DE/FR
  pages, contradicting `<html lang>`. Now `localeTags[content.locale]`.
- **Off-locale landing variants.** The 17 landing routes prerender under all six
  locales (102 URLs), so `/es/nfc-treasure-hunt` serves English inside
  `<html lang="es">`. `landingMetadata(content, lang)` now marks any
  `lang !== content.locale` variant `noindex, follow`. Each route passes `lang`
  via `generateMetadata` — keep that when adding a landing page.
- **The three snapshot reports linked nowhere.** Their `_components/site-header`
  brand mark pointed at `#headline`; it is now a `next/link` to `/`. Use
  `next/link`, not `<a>`, or `@next/next/no-html-link-for-pages` fails lint.
- **Published stats didn't reconcile. The verified sums across the six reports are:**

  | figure | sum | source |
  |---|---|---|
  | treasure finds | **14,885** | 992 + 2,591 + 8,123 + 2,182 + 220 + 777 |
  | checkpoints / tags | **401** | 59 + 115 + 103 + 57 + 42 + 25 |
  | players | **1,027** | 207 + 265 + 351 + 126 + 20 + 58 |
  | reward tokens minted | **1,794,280** | 462,255 + 1,024,700 + 159,000 + 76,775 + 45,650 + 25,900 |

  The site had claimed "10,000+ finds, 500+ checkpoints, 500+ players": two
  understated and **checkpoints overstated**. Now 14,000+ / 400+ / 1,000+ in
  `hero.trustBadge` and `demo.stats` across all six dictionaries, with the exact
  sums in `llms.txt`. **"1.7M+ Rewards Minted" is correct** (1,794,280) — an
  earlier pass wrongly flagged it as unsupported. `llms.txt` had also omitted
  Future Maker's 265 players entirely, which is why the player figure looked
  like 762. Re-run the arithmetic whenever a report ships; per-event mint
  figures live in `data/<event>-report.ts` (`HERO_STATS`) and
  `data/<event>/report-snapshot.json` (`kpis.tokensDistributed`).
  `demo.stats` still says "8 Events" while six have public reports — that is the
  deployment count, not a report count, and `llms.txt` now says so explicitly.
- **Accessibility.** The modal is a native `<dialog>`; every form field has an
  accessible name; the date picker uses `aria-current`, not `aria-pressed`;
  async outcomes carry `role="status"` / `role="alert"`; the sticky bar is
  `inert` while hidden; nav/footer sit OUTSIDE `<main>` (a `<header>` inside
  `<main>` is not exposed as `banner`) and there is a skip link in the layout.
  Framer's infinite loops read `useReducedMotion()` — the `globals.css`
  reduced-motion block only reaches CSS animations, never framer's inline styles.

### Known, deliberately not done
- **framer-motion (51 KB gz)** still ships on the home + 11 landing pages for a
  background gradient loop, `SpotlightCard`, `TextShimmer` and `NumberTicker` —
  all of which are CSS-expressible.
- `public/media/interview.mp4` is 18 MB (`preload="none"`, so only on click) and
  `public/datasummit-venue-map.png` is 2.2 MB (a link target, not rendered inline).

## Sept 18 2026 SEO pass — what was found and fixed

Search Console (`sc-domain:treasurehunt.pt`, 90 days): 40 clicks, 2,465
impressions, 1.62% CTR, avg position 17.2. The trend is **up** — 5 clicks/150
impressions in March to 15 clicks/476 impressions in the first 18 days of
September. Average position "worsening" is a composition effect from surfacing
on far more queries, not a decline.

Fixed this pass:
- **`components/json-ld.tsx` keyed off `lang === 'pt'`**, a two-way switch on a
  six-locale site, so `/de` `/es` `/it` `/fr` each shipped a `WebPage` node
  claiming the English homepage URL with `inLanguage: "en"`, contradicting their
  own canonical, `<html lang>` and title. Now keys off the full locale using
  `homeMeta`, which moved to **`i18n/home-meta.ts`** — importing it from
  `app/[lang]/layout.tsx` would be circular, since that layout renders `JsonLd`.
- **`components/demo-section.tsx` prefixed every report link with the locale**,
  pointing 28 internal links from the locale homes at URLs that canonicalise to
  the EN version. It now mirrors the `ptPrefix` rule in `site-footer.tsx`: only
  `ethdenver-report` and `futuremaker-report` take `/pt`. Keep these two files in
  step — the footer was fixed for this exact reason and the demo section was missed.
- Landing `isPartOf` was an **inline duplicate `WebSite` node**, forking the
  entity the `@id` wiring exists to keep singular. Now `{"@id": BASE/#website}`.
- Landing breadcrumb leaf used the raw `<title>`, so the SERP crumb read
  "NFC Treasure Hunt for Events | Treasure Hunt". Now the brand suffix is stripped.
- Single-language landing pages declared themselves `x-default`, which means
  "serve this when no language matches" — a German-only page is not that.
- The ETHDenver report h1 was "TREASURE HUNT RECAP", omitting the event name it
  exists to rank for. Now names the event in all six locales.
- The three March blog posts linked to no landing page or report; the three July
  posts already did. All six now link out.

### Not fixed, and why
- **The event subdomains are indexable again** (2026-11-09, user decision: every
  edition should be in search). The 21 Sep noindex was reverted in all twelve
  game repos and their sitemaps were resubmitted under `sc-domain:treasurehunt.pt`.
  `futuremaker.treasurehunt.pt/futuremaker-report` still duplicates
  `/futuremaker-report` here.
- `/trade-show-booth-traffic`: 482 impressions, 2 clicks, position 18 ("booth
  traffic" alone is 236 impressions at 17.9). Title and description are fine —
  this is a position problem, and 807 words is thin for that query.
- `/es` `/it` `/de` `/fr` returned **zero impressions over 90 days**. The copy is
  genuinely per-market, not scaled translation, so this is an authority problem
  rather than a quality one — but it is worth deciding whether to keep investing.
- Off-locale report and blog variants are still `index, follow` while off-locale
  landing variants are `noindex, follow`; the 8 report pages still emit exactly
  one outbound link (`/`); four landing FAQ questions are duplicated verbatim
  across pages. All real, none urgent.

## Page indexing report, 7 Oct 2026

Search Console mailed "Excluded by 'noindex' tag" as a new reason. The domain
property showed 107 not indexed / 39 indexed across five reasons, and most of it
is expected:

- **Page with redirect (3):** `http://treasurehunt.pt`, `https://treasurehunt.pt`,
  `http://www.` -> `https://www.` by 308. Correct; leave it.
- **Excluded by noindex (1):** `nei.treasurehunt.pt/`, the game screen.
  Intentional at the time; reverted 2026-11-09 (see **Not fixed, and why**).
- **Soft 404 (1):** `datasummit.treasurehunt.pt/leaderboard`, already noindex.
- **Crawled, not indexed (74):** ~55 are `_next/static` JS/CSS/woff2 on the game
  subdomains (render resources; never indexable, ignore), plus game screens,
  `www/favicon.ico`, `www/feed.xml`, and the three March blog posts (the real
  problem; see the `updated` note under **Blog**).
- **Discovered, not indexed (28):** game screens plus 14 www URLs: the four
  es/it/de/fr homes and their landing pages, `/blog`, `/goosechase-alternative`,
  `/springbootcamp-report`, `/datasummit-report`, and both `/pt` reports.
  Not technical: all return 200, `index, follow`, self-canonical, and have 2-23
  internal inlinks. Google had fetched the www sitemap exactly once (25 Sept).

**Request indexing has no API** (the Indexing API is JobPosting/BroadcastEvent
only). It is done in the UI, and the `/search-console/inspect?id=` deep link
404s: open `search-console?resource_id=sc-domain%3Atreasurehunt.pt`, type the
URL in the top search box, press Enter, click "Request indexing". The quota is
about 10 per day per property. A URL Inspection API pass over the sitemap
(`POST searchconsole.googleapis.com/v1/urlInspection/index:inspect`) gives
per-URL coverage state and is the quickest way to see what is still missing.

**Request indexing works fast here.** The 12 URLs requested on 7 Oct were all
indexed within hours (22 -> 34 of 39 the same day). The five that stayed out
were exactly the five not requested: `/springbootcamp-report`, both `/pt`
reports, `/it/caccia-al-tesoro-aziendale`, `/fr/chasse-au-tresor-entreprise`.

**Cloud check.** Service account `th-gsc-readonly@graphic-ring-205711` has no
GCP roles and Restricted (read-only) access to `sc-domain:treasurehunt.pt`,
subwayskaters.pt, 40lovelisbon.pt, ringverde.pt, www.blockchainconfluence2026.com
and wattswap.vercel.app (added through the GSC Users page; there is no API for
it). The Claude Code routine `trig_01ALosGjzipz1CNUVeqbAuQA` embeds one of its
keys and runs every Monday 08:07 UTC with no end date. Since 9 Nov 2026 it
covers every sitemap of every property the account can read (so a new edition
is covered once its sitemap is submitted under `sc-domain:treasurehunt.pt`),
about 180 URLs. It clones all 19 site repos, inspects each URL, fetches the
un-indexed ones as Googlebot, opens `claude/indexing-<date>` PRs for technical
causes (never pushes to main) and push-notifies the URLs to request by hand.
Edit or stop it at claude.ai/code/routines. URL Inspection answers about one
call every 2 to 7 s per account however many run in parallel, so a full pass
takes 5 to 30 min. The routine API drops `environment_variables`, so the key
stays in the prompt.
Mint a token from a key with a JWT signed by `openssl dgst -sha256 -sign`; a
brand-new key returns `invalid_grant` for about a minute.

## SEO audit, 24 Nov 2026

Search Console, 90 days: the www pages had 82 clicks and 2,629 impressions.
The biggest impression pages are `/trade-show-booth-traffic` (488, position 24,
almost all "booth traffic"), the home (513, position 6.4),
`/qr-scavenger-hunt-events` (321, position 10.9) and `/nfc-treasure-hunt` (320,
position 6.0, the best performer). `/goosechase-alternative` sits on page two for
"goosechase alternatives" (60 impressions, position 11).

Fixed:
- **next-intl was sending its own hreflang as an HTTP `Link` header** on every
  response: all six locales for every path, with `pt` instead of `pt-PT`. On the
  EN-only pages it advertised five noindex variants that canonicalise back, and
  it contradicted the HTML tags and the sitemap. `alternateLinks: false` in
  `i18n/routing.ts`. The same file now has `localeCookie: false`: the
  `NEXT_LOCALE` cookie only feeds detection, which is off, yet it was a
  `Set-Cookie` on every static page. Check with `curl -I` that neither header
  comes back after a next-intl upgrade.
- **The sitemap gave the seven non-EN landing pages an `x-default`** that their
  HTML had dropped in September. It now follows `lib/landing/metadata.ts`.
- **The four `*-alternative` pages had no in-body inbound link**, only the footer
  on the home and EN landing pages. URL Inspection: scavify "Crawled, not
  indexed" (last crawl 2 Jul), actionbound "Discovered", loquiz unknown.
  `LandingContent.related` renders an optional link list (the reports'
  `ReportRelated`) after the final CTA; the four pages link each other, and the
  platform-guide post links all four.
- **PT landing pages are barely indexed** (caca-ao-tesouro "Crawled, not
  indexed" since 27 Jun, peddy-paper unknown, team-building-eventos
  "Discovered"). The `/pt` ETHDenver and Future Maker reports linked EN landing
  pages with EN labels; they now link `/pt/caca-ao-tesouro-digital-empresas`
  and `/pt/peddy-paper-digital` (`ReportContent` takes `lang`).
- Future Maker report h1 was "FUTURE MAKER HUNT RECAP" in English on the
  self-canonical `/pt` page and named no year anywhere. It now mirrors the
  ETHDenver title in all six dictionaries. Spring Bootcamp's h1 names 2026.
- Actionbound FAQ said 351 players "found 8,123 checkpoints" (8,123 is finds;
  there were 103 checkpoints). Now the median stand's 77 finds, from
  `data/pscs2026/report-snapshot.json`.
- Landing stats strips said "8 events", the count before NEI. Now 9, the
  factsheet's "nine measured events" and llms.txt's "Nine events deployed".
- The university FAQ answer about phones was byte-identical to the NFC page's.
- Landing `WebPage.publisher` was an inline Organization; now `@id` to the
  site-wide node. Comparison-table row labels are `<th scope="row">`.
- Sitemap: landing default `lastModified` is 2026-11-24 (every page but
  trade-show changed), plus the three edited reports.

Left alone, on purpose:
- Titles and descriptions. No page has a CTR problem at a position where a
  snippet change would show; trade-show and qr-scavenger rank 20 to 25 on their
  head terms, which is a position problem.
- Five of nine blog posts are "Crawled, currently not indexed": the three July
  case studies (last crawled 2-3 Jul, before their 8 Sept edit), the ETHDenver
  case study and the platform guide (both crawled 7 Oct, after their edit). The
  last two repeat the ETHDenver report's figures, so Google keeps the report.
  That is an editorial call, not a markup bug.
- Mixed-case paths (`/NFC-treasure-hunt`) return 200 with the lowercase
  canonical. Harmless.
- Lighthouse (mobile): home 93 performance, LCP 3.1 s with 75% render delay on a
  text h1; landing pages 98-100. `comic-quest-poster.jpg` is 122 KB shown at
  370 px, below the fold. The landing header logo is squeezed to 48x32 at 412 px
  (flex shrink), a visual bug, not SEO.
- GSC still shows `/#demo`, `/#what`, `/#how`, `/#media` as sitelinks; the home
  was last crawled 20 Nov, a day before the redesign removed them.

## Noite Europeia dos Investigadores 2026 (added 26 Sep 2026)

The seventh edition with a public report, and the first whose report is **not
hosted here**: it lives at `https://nei.treasurehunt.pt/report` (Portuguese
only, built in the `treasure-hunt-nei` repo). So there is no `/nei-report`
route and no sitemap entry. The edition appears in four places: the `neiCard`
in `demo-section.tsx` (first of the six secondary cards, 3+3 on desktop; it
uses the shared `seeReport` label, since that report is PT + EN), `footer.neiReport`
in `site-footer.tsx`, the logo strip (`public/nei-logo.png`, the official
lockup; the strip is now a 3-up grid for nine logos), and `llms.txt`.
Its figures are **per phone, not per player** (families shared one phone), so
they are deliberately kept OUT of the 14,885 / 401 / 1,027 totals. The
"Events Deployed" stat and the demo heading went 8 -> 9. `cta.trustSignal` no
longer quotes the six-report totals (it said "eight events" next to a 9); it now
names the range of events instead, with no numbers beyond the count.
If a landing-hosted NEI report is ever built, it needs a sitemap entry, a
footer link change and a bilingual/EN-only decision like the others.
