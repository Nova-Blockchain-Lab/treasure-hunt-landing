# Treasure Hunt — Landing

Marketing site for **Treasure Hunt**, an interactive event-engagement game (QR & NFC scavenger hunt) that started at NOVA Blockchain Lab (NOVA IMS). Deployed at https://www.treasurehunt.pt.

## Marketing Skills

When marketing-related tasks are requested (CRO, copywriting, SEO, A/B testing, analytics, etc.), load and follow the relevant skill instructions. On the original author's machine these live at `c:\Users\Franc\Marketing\marketingskills\skills\` (a local path — adjust to wherever the skills are checked out on your machine).

Available skills: ab-test-setup, ad-creative, ai-seo, analytics-tracking, churn-prevention, cold-email, competitor-alternatives, content-strategy, copy-editing, copywriting, email-sequence, form-cro, free-tool-strategy, launch-strategy, marketing-ideas, marketing-psychology, onboarding-cro, page-cro, paid-ads, paywall-upgrade-cro, popup-cro, pricing-strategy, product-marketing-context, programmatic-seo, referral-program, revops, sales-enablement, schema-markup, seo-audit, signup-flow-cro, site-architecture, social-content.

## Commands

```bash
pnpm install
pnpm dev          # next dev
pnpm build        # next build
pnpm start        # next start (after build)
pnpm lint         # eslint .
pnpm check:dict   # assert every dictionaries/<locale>.json matches en.json's key shape

# Cal.com preflight: confirms the event type resolves, is publicly bookable
# without an API key, and actually returns slots. Read-only, never books.
CALCOM_USERNAME=... CALCOM_EVENT_SLUG=... node scripts/check-booking.mjs
```

`pnpm lint` works now (ESLint 9 flat config in `eslint.config.mjs`; it used to
fail outright, because the script existed but neither eslint nor a config was
installed). It currently reports ~28 pre-existing `react-hooks/static-components`
and `react-hooks/set-state-in-effect` errors, in `consent-context.tsx`, the report
`_components` and a few other non-home files (the home components are clean
since the Nov 2026 redesign). Left alone deliberately: they touch the consent
paths. `next build` does not run eslint, so they don't block a deploy. Pinned to
eslint 9 because `eslint-plugin-react` 7.x breaks on eslint 10.

## Hosting (Cloudflare Workers)

- Worker `treasure-hunt-landing`, built with OpenNext. Push to `main` deploys it (`.github/workflows/deploy.yml`); by hand: `pnpm cf:deploy`.
- `treasurehunt.pt` redirects to `www` through a second Worker, `apex/` (`wrangler deploy -c apex/wrangler.jsonc`).
- Public `NEXT_PUBLIC_*` values are in `.env.production`. Secrets: `wrangler secret put NAME`. They cannot be read back, and a deploy does not touch them.
- Pages are served as built and `revalidate` does nothing. Data that must refresh goes in a dynamic route with `s-maxage`, like `app/api/slots`.
- `worker.ts` holds the CDN caching rule. Run `pnpm cf:check` after editing it.

## Locales / i18n

Six locales: `en` (default, unprefixed) plus `pt`, `es`, `it`, `de`, `fr` under
`/<locale>`. `localePrefix: 'as-needed'`, `localeDetection: false`.

- `i18n/config.ts` is the single source of truth: `locales`, `defaultLocale`,
  `localeTags` (BCP-47 for `<html lang>`/hreflang — note `pt` → **`pt-PT`**) and
  `ogLocales`. Adding a locale means adding it here **and** adding
  `dictionaries/<locale>.json`; `pnpm check:dict` fails if the key shapes drift
  (340 leaves). Run it after touching any dictionary.
- **Only the home page is fully localised.** Every locale's home is a complete
  translation of `dictionaries/en.json`, so all six sit in one reciprocal
  hreflang cluster (self-referencing + `x-default` → EN), built from
  `homeLanguages` in `app/[lang]/layout.tsx` and mirrored in `app/sitemap.ts`.
- Everything else is EN-only or EN+PT and **cross-locale canonicals to its EN
  original**: the EN landing pages, the blog, and the four non-dictionary
  reports all canonical to `/<path>` from `/<locale>/<path>`. Only
  `ethdenver-report` and `futuremaker-report` are genuinely bilingual and
  self-canonical under `/pt`. Do not add `es/it/de/fr` hreflang to those pages
  without writing real translated copy first — chrome-only locale pages are the
  scaled-content failure mode.
- Per-locale home `title`/`description`/`keywords` live in the `homeMeta` map in
  `app/[lang]/layout.tsx`, written per market (e.g. "digitale Schnitzeljagd",
  "caccia al tesoro aziendale"), not machine-swapped.
- Each non-EN locale also has **one hand-written landing page** (see below):
  `pt` has three, and `es`/`it`/`de`/`fr` have one each. The footer's Solutions
  list is per locale (`LOCALE_SOLUTIONS` in `site-footer.tsx`) so a German page
  never links a list of English landing pages.
- `components/language-switcher.tsx` renders crawlable `<Link>`s for all six and
  always points at the **locale home**, not the current path, since only the
  home is translated.
- `getDictionary` **must not throw on an unknown locale.** `proxy.ts` excludes
  any path with a dot from the locale middleware, so `/foo.txt` reaches
  `app/[lang]/page.tsx` with `lang="foo.txt"`; layouts and pages render
  concurrently, so an unguarded `dictionaries[lang]()` threw before the layout's
  `notFound()` landed and Vercel served **HTTP 500 instead of 404 for every
  dotted URL**. It falls back to the default locale — keep that guard.

## Root layout

`app/[lang]/layout.tsx` **is** the root layout: it owns `<html>`/`<body>`, the
fonts and the providers. There is deliberately no `app/layout.tsx` and no
`app/page.tsx` — that is what lets `<html lang>` be correct per locale (with a
parent root layout there was no access to the `[lang]` segment and the site
shipped no `lang` attribute at all). The old `app/page.tsx` was also dead code:
the proxy rewrites `/` → `/en`, so `app/[lang]` serves the homepage, and the
stale file declared a different title and description than what shipped. Don't
reintroduce either file.

## SEO landing pages (content-driven)

Standalone keyword-targeted landing pages live under `app/[lang]/<slug>/` and are
**content-driven** so they stay consistent by construction:

- `lib/landing/types.ts` — the `LandingContent` model (hero, stats, benefits,
  optional comparison table, optional steps, FAQ, CTA).
- `data/landing/<slug>.ts` — each page is one `export const content: LandingContent`.
  This is the ONLY thing that differs per page.
- `components/landing/landing-page.tsx` — the single renderer (`<LandingPage>`);
  reuses `SiteFooter` + `ContactModal`. `icon-map.ts` resolves `benefit.icon`
  names. `landing-jsonld.tsx` emits FAQPage + BreadcrumbList + WebPage schema.
- `lib/landing/metadata.ts#landingMetadata(content)` builds canonical + hreflang
  from `content.locale`: EN pages live at `/<slug>` (canonical EN, en+x-default);
  PT pages at `/pt/<slug>` (canonical PT). Every route file is identical except
  the `data/landing/<slug>` import.
- Route folder name MUST equal `content.slug` (else canonical ≠ actual URL).
- Pages are registered in `app/sitemap.ts` (`landingPages[]`, per-locale) and
  linked site-wide from the footer "Solutions" / "Soluções" section
  (`components/site-footer.tsx`, locale-aware).
- Current set: EN — nfc-treasure-hunt, event-gamification, qr-scavenger-hunt-events,
  goosechase-alternative, scavify-alternative, actionbound-alternative,
  loquiz-alternative, scavenger-hunt-universities,
  trade-show-booth-traffic, team-building-scavenger-hunt; PT —
  caca-ao-tesouro-digital-empresas, peddy-paper-digital, team-building-eventos;
  ES — caza-del-tesoro-digital-empresas; IT — caccia-al-tesoro-aziendale;
  DE — digitale-schnitzeljagd-firmenevent; FR — chasse-au-tresor-entreprise.
- `content.locale` is a full `Locale`, and the page is **single-language**: the
  canonical points at that locale's URL and the hreflang set is that locale plus
  `x-default`. Never add a cross-language alternate to a landing page without
  writing real copy in that language.
- Copy is grounded in real product facts only (no invented stats). Authored +
  critiqued via a multi-agent loop; keep that bar when adding pages.
- Competitor pages (`*-alternative`) state only what the competitor's own site
  says, and say where the competitor fits better. `actionbound-alternative` and
  `loquiz-alternative` (24 Nov 2026) name the pages their facts were checked
  against in a header comment; re-check there before editing a claim.

## Blog

- The `/blog` hub carries its own intro copy (what the posts cover, where the
  numbers come from, the recurring questions). It was 250 words of card links and
  Search Console returned "Crawled, currently not indexed" for it. A listing page
  needs its own reason to exist. Post cards are `h3` under an "All posts" `h2`,
  and they link `/blog/<slug>` unprefixed because posts are EN-only.
- Posts live in `data/blog-posts.ts` (slug/title/description/date/content). 8 posts as of 25 Nov 2026 (the ETHDenver case study became a 301 to its report; see the 25 Nov section of `docs/site-history.md`). The three July posts are event case studies (PSCS trade-fair, Data Summit one-day, Spring Bootcamp teams); the three September posts are the checkpoint-ratio analysis across all six deployments, the Cadaval festival case study and the Future Maker career-fair case study. **Every number must trace to `data/*/report-snapshot.json` or the report TS files, no invented stats** — and check the attribution too, not just the value (the most-found "player-hidden" tag at Future Maker was hidden by `0xchefmike`, i.e. us, not by a student).
- The array is stored oldest-first; the `/blog` hub sorts a copy newest-first at render time. Don't rely on array order for recency anywhere else.
- Posts and the hub carry `robots: { index: false, follow: true }` on off-locale variants (`generateMetadata` reads `lang`), because those serve EN content under a wrong `<html lang>` and already canonical to the EN URL.
- The renderer (`BlogContent` in `app/[lang]/blog/[slug]/page.tsx`) supports `##`, `**bold**`, `*em*`, `- lists`, and `[text](/internal-path)` links (internal only, href must start with `/`). Use those links to point posts at their report + landing pages.
- New posts are picked up by the sitemap automatically, but bump the `/blog` listing `lastModified` in `app/sitemap.ts` when publishing.
- **Set `updated` on a post when you edit its body or title.** It feeds the sitemap `lastmod` and `BlogPosting.dateModified`. The three March posts were rewritten on 18-21 Sept but kept advertising 6 March, and sat in "Crawled - currently not indexed" from their last crawl in April/May.
- If a stale `.next` incremental cache makes new post routes 404 locally under `next start`, `rm -rf .next && pnpm build` (hit July 2026).

## Report charts

Six reports, two rendering paths, **no chart dependency anywhere**.

- `app/[lang]/{cadaval,datasummit,smartcities}-report/_components/charts.tsx`
  are three near-duplicate copies of the same hand-written SVG module.
  `cadaval` and `datasummit` are byte-identical apart from their `@/lib/*-report`
  import and one comment; **`smartcities` has genuinely diverged** (it adds
  `StackedArea72`, `LorenzCurve`, `HourGrid` and `ReturnerBar`, and its
  `HourLineChart` hardcodes three `MAY 12-14` day labels plus an opening-hours
  band instead of taking `eventDays`). Do not try to merge the three into one
  shared module without rewriting `smartcities`'s report first. The duplication
  is cheaper than that reconciliation.
- `ethdenver`, `futuremaker` and `springbootcamp` are TS-data-driven and import
  **`BarRow` + `Histogram` from the `cadaval` copy** (`../cadaval-report/_components/charts`).
  That is the canonical copy for cross-report reuse: it is the parameterised one
  and `lib/cadaval-report.ts` has no imports of its own, so nothing else rides
  along. Unused exports tree-shake out.
- Rules when adding a chart: a horizontal `BarRow` list beats a pie or donut
  (it reads on mobile and its labels and values are real DOM text, so no
  colour-only encoding); `Histogram` covers every vertical bar chart. Both take
  a `color`, and **`BarRow`'s `color` is a CSS `background`**, so a
  `linear-gradient(...)` string reproduces a gradient bar exactly. `Histogram`'s
  is an SVG `fill`, so gradients there flatten to one colour.
- `Histogram` geometry is load-bearing: bar width is capped at 110 units so a
  1-bin chart is not a full-bleed slab, bars are scaled to `height - 14` so the
  value label never overlaps the tallest bar, and past ~8 bins only every
  `ceil(n/8)`-th bar is labelled (plus always the peak). The `aria-label` always
  enumerates every label/value pair, so nothing is lost to a screen reader.
  Pass `ariaLabel` to prepend the chart's name.
- Never use `HEX.axis` (`#484F58`) for readable text in these charts. Axis and
  value text is `HEX.text` (`#8B949E`).

## Key conventions

- **Home section order** (`page-client.tsx`, redesigned Nov 2026): Hero (pitch + playable demo) → Results (`#results`) → What you control (`#organizer`) → Packages → FAQ → Booking (`#cta`) → Footer. See **Home redesign (Nov 2026)** in `docs/site-history.md`. Backgrounds alternate `#06080F` / `#0A0E14`, so there are no divider components and no eyebrow ordinals.
- **Two corals, and the split is a contrast rule, not taste.** `#C9433F` is the
  **button** coral: white on it is 4.82:1 (AA); white on `#F0605D` is only
  3.21:1, which failed AA on every primary CTA. So any surface carrying white
  text or a white icon uses `bg-[#C9433F]`, and `#F0605D` stays for decoration
  that carries no text — section dashes, the navbar underline, the carousel
  pill, gradients and glows. The rule in code is literal: if a className has
  both `bg-[#F0605D]` and `text-white`, it is a bug.
- **Accent system:** coral (`#F0605D`→`#FF9A76`) is the brand accent — logo, headings, CTAs, section eyebrows + dashes, demo stat numbers, the how-it-works callout. Blue (`#58A6FF`) is reserved for *functional* tints only (feature/infra icons, packages category labels/notes). Don't use blue for navigational/brand emphasis.
- **Dark-theme text colors:** body `#E6EDF3`, secondary `#8B949E`, muted `#7D8590` (the `--text-muted` token — was `#484F58`, which failed WCAG AA at ~2.4:1 on the near-black bg). Don't reintroduce `#484F58` for readable text. Keyboard focus uses one global `:focus-visible` coral outline in `globals.css` — don't add bare `focus:outline-none` without a replacement.
- **next/image + transparent PNG + AVIF gotcha:** Next's AVIF encoder can flatten a transparent PNG's alpha to opaque black at *some* widths (hit on `cadaval-festival-logo.png` at w=256, fine at 384/640). If a transparent logo renders with a black box, set `unoptimized` on that `<Image>` (it serves the PNG as-is). Clearing `.next/cache/images` alone is not enough — the dev server caches optimized variants in memory.
- **Metadata is generated per-locale** in `app/[lang]/layout.tsx` from the `homeMeta` map. Each page-level `Metadata` adds its own `alternates` (canonical + hreflang) and OG/Twitter card images. Report pages use `generateMetadata` for locale-aware copy. Keep meta descriptions ≤ ~158 chars and `<title>` ≤ ~60 — the June 2026 audit found blog titles at 85–98 chars because `generateMetadata` appended `" | Treasure Hunt Blog"`; that suffix is gone, don't re-add it.
- **og:image gotchas (two, both hit in the June 2026 SEO audit):** (1) the `proxy.ts` matcher must exclude `opengraph-image` — the path has no file extension, so without the exclusion next-intl rewrites it to `/[lang]/opengraph-image` → 404. (2) A child segment's `openGraph` object replaces the parent's **wholesale**, so any `openGraph` block without `images` silently drops the OG image — always include `images: [OG_IMAGE]` (from `lib/og-image.ts`) when defining `openGraph` in a new page's metadata. (3) X, LinkedIn and Slack cache a card by its image URL, and the metadata sets that URL by hand (no Next hash), so **bump `?v=` in `lib/og-image.ts` whenever `app/opengraph-image.tsx` changes**. The card (Nov 2026) is the Data Summit tap photo plus factsheet figures, keeps its bottom-left empty for X's link label, and reads its fonts (`assets/`) and images (`public/`) with `readFile` at build time. The cadaval, smartcities, ethdenver and futuremaker reports set their own images.
- **Home page composition lives in `components/page-client.tsx`.** `app/[lang]/page.tsx` is the only entry point (see **Root layout**): it resolves the dictionary, renders `<PageClient dict lang>` and `<HomeJsonLd lang>`. Pass `lang` through to `SiteFooter` so its link prefixes are correct.
- **Booking is the primary CTA.** Every "Plan Your Event" button opens
  `components/plan-event-modal.tsx` (renamed from `contact-modal.tsx`) on its
  **booking** tab: the slot picker, with the first open day preselected. The
  message form is the secondary tab behind `contactForm.messageHint/messageLink`.
  The modal is a native `<dialog>` + `showModal()` — that is where the focus
  trap, Escape, inert background and focus restore come from; do not hand-roll
  them again.
- **Booking backend: Cal.com, with Microsoft Bookings as a fallback.** Setting
  `CALCOM_USERNAME` + `CALCOM_EVENT_SLUG` switches both booking routes to
  Cal.com (`lib/calcom.ts`); without them they use the old Microsoft path.
  **Neither Cal.com call needs an API key while the event type is public** —
  verified by a bare unauthenticated POST, which returned field-level validation
  rather than 401. `CALCOM_API_KEY` is sent only if set.
  Verified live 2026-09-16:
  `GET /v2/slots?eventTypeSlug=&username=&start=&end=&timeZone=` with header
  `cal-api-version: 2024-09-04` → `{ data: { "YYYY-MM-DD": [{ start: ISO }] } }`,
  **0.21–0.56 s** for a 60-day window; `POST /v2/bookings` with header
  `cal-api-version: 2026-02-25`. Note the two endpoints take **different**
  version headers. Asking for `timeZone=Europe/Lisbon` means `start.slice(0,16)`
  is already the Lisbon wall-clock the widget wants — no Date parsing.
  `lisbonToUtcIso()` converts back for the booking POST and resolves the offset
  from the instant (Lisbon is +00/+01), so it is correct across DST.
  Why the migration: **Microsoft forces a 6-digit emailed verification code on
  every self-service booking, server-side and unskippable**, putting an inbox
  round-trip in the middle of the funnel. Cal.com books in one POST, so the
  widget's `code` stage is simply never reached.
  Once Cal.com is live in production, delete the blocks marked
  `ponytail: Microsoft Bookings fallback` in both routes.
- **The widget's meeting location comes from `/api/slots`** (`location` field),
  not a hardcoded string — it said "Microsoft Teams" while Cal.com would create
  a Cal Video link. Override with `CALCOM_LOCATION`.
- **`/api/slots` must never be on a visitor's critical path.** Microsoft's
  `getStaffAvailability` takes ~15 s on EVERY call, warm or cold (measured 13.9 /
  15.5 / 15.4 s). The route is therefore `dynamic = "force-static"` +
  `revalidate = 300`, so it is prerendered and regenerated in the background:
  verified at 1.8 ms served vs 15.4 s upstream. Two consequences, both load-bearing:
  (1) the response body **must not depend on the time it was generated** — that is
  why past slots are filtered client-side in `booking-widget.tsx`, not in the route;
  (2) do not add a `cache:` option to the inner `fetch` — under `force-static`
  Next pins a `no-store` fetch to `force-cache` and the Data Cache entry freezes.
  `lib/slots.ts` memoises one request per page load; `PageClient` and `LandingPage`
  call `getSlots()` on mount so the picker opens already filled (~40 ms click → times).
- **An abandoned booking still produces a lead.** Microsoft forces a 6-digit
  emailed verification code and there is no way to skip it, so `app/api/book`
  mails the name/email/slot through `lib/notify.ts` at the `code_sent` branch.
  Before that, anyone who stopped at the code step was lost silently.
- **There is no A/B test.** `lib/ab-test.ts` was deleted (Sept 2026): the
  hero-CTA experiment could not reach significance at this traffic level, so it
  was pure complexity in `page-client.tsx`. The surviving behaviour is the old
  `control` arm — the hero primary CTA opens the booking modal directly, which
  is the right call now that it paints in ~40 ms. The dead `secondaryIsButton` /
  `onSecondaryAction` / `trustBadgeClassName` props went with it, and the
  secondary CTA is now unconditionally the link. If an experiment is ever
  reinstated, keep the variant resolution **client-side**: `cookies()` on the
  server would opt the home + locale routes into dynamic rendering and force
  `private, no-store`, which is the P0 caching regression this file records.
- **Analytics:** GA4 (`components/ga4-script.tsx`) and PostHog
  (`components/posthog-provider.tsx`) are both gated behind cookie consent
  (`lib/consent-context.tsx`). **Components must import `capture` from
  `lib/posthog.ts`, never `usePostHog` from `posthog-js/react`** — the latter is
  a static import of the whole 57 KB gz library, which put PostHog in the
  first-load JS of every page and started it before consent. `lib/posthog.ts`
  holds a module singleton loaded by a dynamic `import()` only once consent is
  granted; pre-consent events are dropped, not queued. `ConsentProvider` must
  stay OUTSIDE `PostHogProvider` in the layout.
- **No unthrottled scroll listeners.** `hooks/use-scroll-position.ts` was deleted:
  it called `setState` per scroll event and one consumer lived inside
  `PageClient`, so every tick reconciled the whole home tree. The navbar writes
  its progress bar straight to the DOM via a ref inside a rAF; the sticky bar and
  the analytics hook keep a boolean / no state at all. Don't reintroduce a hook
  that puts a continuous scroll number into React state.
- **Footer nav links are home-ABSOLUTE** (`/#what`, `/pt#what`), never bare
  `#what`. `SiteFooter` ships on every page, so bare anchors resolved to
  nothing on `/book`, the landing pages, the blog and the reports. They are
  `next/link`, which still soft-scrolls (no reload) when already on the home.
- **Logos are sized optically, not by matching CSS height.** The footer marks
  have different aspect ratios (2.35:1 vs 2.81:1) and different amounts of
  transparent padding, so equal heights look wrong. `treasure-hunt-logo.png`
  is the full stacked lockup (icon + wordmark + tagline) and needs ~120px+ to
  be legible; compact placements (navbar, `/book` header) use
  `treasure-hunt-name.png`, the wordmark-only asset. Keep `width`/`height`
  equal to the real file dimensions or the reserved box is wrong and the image
  shifts on load. **Both marks are now 1600x682** — they were 6250 px sources
  (410 KB / 217 KB) rendered at 720 px and 240 px, and the navbar and landing
  header additionally declared `240x32` (7.5:1) for a 2.35:1 asset. If you
  re-export either PNG, update `width`/`height` at every call site together.
- **Internal links must use `next/link`** (not `<a>` for non-anchor navigation) so the locale prefix logic can stay simple.
- **PT copy uses proper PT-PT diacritics** (`dictionaries/pt.json` and the PT metadata in `app/[lang]/layout.tsx`). Don't add new PT strings without accents.
- **Locale prefix:** `en` is at `/`; `pt`, `es`, `it`, `de`, `fr` are at `/<locale>/...`. `/en/*` → `/*` is a permanent 308 via `redirects()` in `next.config.mjs` (config redirects run before middleware; next-intl's own strip is only a 307). **Footer links point at each resource's canonical URL, not at a `/<locale>/` variant** — only the two bilingual reports take a `/pt` prefix (`ptPrefix` in `site-footer.tsx`); the blog, the other four reports and the EN landing pages are always linked unprefixed, so no internal link targets a URL that canonicalises elsewhere.
- **Sections on the home page link to each other via `#anchor`** (`#hero`, `#results`, `#organizer`, `#packages`, `#faq`, `#cta`). The old `#demo`, `#what`, `#how` and `#media` anchors are gone; inbound links to them land on the top of the page.
- **JSON-LD:** `components/json-ld.tsx` exports two components. `<JsonLd>` (in `[lang]/layout.tsx`, so every page) carries **only** site-wide nodes: `Organization` + `WebSite`, wired by `@id`. `<HomeJsonLd lang>` (only `[lang]/page.tsx`) adds the home `WebPage` + `SoftwareApplication`. Page-specific nodes belong to the page: `landing-jsonld.tsx` emits `WebPage` + `BreadcrumbList` + `FAQPage`, blog posts emit `BlogPosting` + `BreadcrumbList` inline.
  Three things the Sept 2026 audit removed — do not put them back: (1) **`WebPage`/`BreadcrumbList` in the site-wide graph** — it described the home page on all 11 landing pages and 6 blog posts, giving each two conflicting `WebPage` nodes and two `BreadcrumbList`s; (2) **six past `Event` nodes injected site-wide** (Feb–Jun 2026, still `EventScheduled` with bookable "Free Entry" offers) — they matched neither the page they sat on nor anything upcoming, and made the site surface for other organisers' event names (`/ethdenver-report`: 406 impressions, 0 clicks in 90 days); (3) **`price: "0"` on all three `SoftwareApplication` offers** — the packages in `data/packages.ts` are quote-only via mailto, so that was pricing the product doesn't have. `SoftwareApplication` now ships no `offers` at all.
- **Static SSG** for everything except `/api/book` and `/api/contact`.
  `/api/slots`, `/feed.xml`, `/llms.txt` and `/opengraph-image` are all
  prerendered (`○`). **`/opengraph-image` must not declare `runtime = "edge"`:**
  on Vercel it threw `NEXT_DEPLOYMENT_ID is missing but runtimeServerDeploymentId
  is enabled` and served **HTTP 500 for three days**, killing every og:image,
  twitter:image and `BlogPosting.image` on the site, while working fine locally.
  `next/og` runs on Node; edge is the legacy target.

## Two gotchas that bit during the Sept 2026 work

- **`demo.stats` values and labels are SEPARATE JSON fields.** A find/replace on
  `"500+ Venue Checkpoints"` silently matches nothing, because the file holds
  `{ "value": "500+", "label": "Venue Checkpoints" }`. The hero badge is one
  string and the demo stats are not, so a stat correction has to touch both, and
  the demo values need per-locale separators (`14,000+` en, `14.000+` pt/es/it/de,
  `14 000+` fr, and `1,7M+` rather than `1.7M+` everywhere but en).
  When editing the dictionaries programmatically, patch them **line by line**:
  re-serialising with `json.dumps` unescapes every `\uXXXX` and expands the
  compact `{ "value": …, "label": … }` objects, which turned a 40-line change
  into an 800-line diff across six files.
- **`PlanEventModal` renders its `<dialog>` (and therefore `BookingWidget`) even
  while closed**, so `useState(initialNotes)` had already run with `""` by the
  time a packages CTA set the tier. The widget carries
  `key={packageTier ?? "default"}` to remount on a tier change. If you add
  another prop that seeds state, it needs the same treatment.
- **`HEX.axis` (`#484F58`) in the report `charts.tsx` files is for LINES only.**
  It was also being used as a text `fill` for tick and category labels at
  2.42:1; those now use `HEX.text` (`#8B949E`). The distinction is commented in
  all three copies — don't collapse them back together.

## Landing page FAQ sets must be disjoint

Every landing page emits its FAQ as `FAQPage` JSON-LD, so a question and answer
repeated verbatim across pages ships duplicate structured data and reads as
scaled content. "What do we get after the event?" was on four EN pages with a
byte-identical answer on two of them. The rule when adding or editing a landing
page: no question **and** answer pair may be verbatim-identical to another page
in the same language. Differentiate with that page's own numbers rather than by
reshuffling adjectives. The PT set (three pages) needs the same check.

`/trade-show-booth-traffic` is the worked example: it carries the PSCS 2026
distribution (103 booths, median 77 finds, 79 booths past 50) in the stats
strip, the benefits intro, a `comparison` table and one FAQ answer, which is
what took it from 807 to ~1,350 words of copy nothing else on the site repeats.
Since 30 Nov 2026 it also carries Lisboa Games Week figures (one-tag stand
median 702 players, 33-46% reach; zone reach; 60% same-zone moves) from
`treasure-hunt-lisbongamesweek/data/lisbongamesweek/report.json`, because every
"booth traffic" query lands on this page (position 20-25), not on the PSCS blog
post. The Goosechase page names LGW as the largest run and answers peak load.

## 2 Dec 2026: event totals come from data/events.ts

- `data/events.ts` lists every event with public play (15 so far) and computes
  `SITE` (events with a published report, the totals the site shows) and `ALL`
  (every event, used off the site: LinkedIn About, outreach). Never type a
  global total by hand; this replaces the hand-typed copies listed under 25 Nov.
- Wired in: `hero.trustBadge` placeholders `{finds} {players} {prizes} {events}`
  (filled in `dictionaries/index.ts`), the stats strip of 16 landing pages
  (`approx()`), the Goosechase FAQ and Scavify benefit (`num()`, `word()`), the
  llms.txt totals line, the OG card, and `OG_IMAGE`'s `?v=`, which includes the
  totals so a new event busts X/LinkedIn card caches.
- New event: add the row, set `report` when its report ships (only then do the
  site totals move), and add its llms.txt line. The copies off the site are
  listed in the file's header.

## Attribution: Treasure Hunt, not the lab (18 Dec 2026)

Owner's decision: the site names **Treasure Hunt** as copyright holder,
publisher and contact. NOVA Blockchain Lab appears only as where it started
and as host of the Nova Cidade chain. Concretely: `footer.copyright` is
"Treasure Hunt. All rights reserved." (six dictionaries); the footer label over
the lab logo is `projectBy` = "Started at" (the key name is historical, the old
"A project by" was an ownership claim); `builtOn` reads "Runs on Nova Cidade
Chain · Started at NOVA Blockchain Lab"; the site-wide `Organization` node in
`components/json-ld.tsx` is Treasure Hunt (`hello@treasurehunt.pt`, logo
`treasure-hunt-mark.png`), and blog/report JSON-LD `author`/`publisher` point at
it by `@id`; page metadata `authors/creator/publisher`, the three snapshot
report footers (`© 2026 Treasure Hunt`), llms.txt and the booking-widget eyebrow
follow. The public contact is `hello@treasurehunt.pt` everywhere (footer, modal
error, package mailtos, `PUBLIC_CONTACT` default), which the Cloudflare worker
fans out to the whole team. Lead notifications (`lib/notify.ts` recipients) and
the Cal.com account still use NOVA mailboxes; those are internal. Historical
data (merch names, "Pizza Night, Nova Blockchain Lab") stays as it happened.
Don't reintroduce the lab as author, publisher, copyright holder or contact.

## More detail, read when needed

| Before you | Read |
|---|---|
| run an SEO audit or change metadata, sitemap or indexing | `docs/seo-history.md` |
| touch booking, Cal.com, mail or DNS | `docs/booking-and-mail.md` |
| restore a removed section, rewrite copy or change the home page | `docs/site-history.md` |
| touch the webhook relay | `docs/whatsapp-relay.md` |

Rules from those files that apply every time:

- No em dashes in visitor-facing copy (`data/landing/*.ts`, `data/blog-posts.ts`, `dictionaries/*.json`). En dashes in
  ranges are fine.
- Every number must be traceable to a report. Never quote an outside benchmark we cannot source.
- The home h1 is the LCP element: never animate it.
- How to play is exactly three steps: tap a treasure, use the map, redeem at the store.
- DNS is on Cloudflare. The site records belong to the Workers: change them through the Worker's domains, not by hand.
- Test bookings with `BOOKING_ATTENDEES=""`, so colleagues are not emailed.
- The webhook relay forwards the raw body byte for byte and always answers 200 once the signature is good.
- `PHOTO_MASTER_KEY` exists only in the Vercel project `treasure-hunt-landing`, which must not be deleted before the key is saved elsewhere: stored passport photos cannot be decrypted without it.
