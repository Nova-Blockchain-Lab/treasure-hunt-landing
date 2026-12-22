# Site history

Moved unchanged from `CLAUDE.md` on 22 Dec 2026: dated passes on copy, the home page and dependencies, with the reason for each removal. Read the matching section before restoring something that was removed. Hand-typed totals in these notes are older than `data/events.ts`, which now computes them.

## Home redesign (Nov 2026)

Designed on a claude.ai canvas, then ported. Goal: compact, explicit,
interactive, no template look. Eleven sections became six.

- **Hero** (`hero-section.tsx`): visible h1 (the LCP, never animated), then a
  playable demo: a floor plan with six maze-logo checkpoints. Tapping adds 100
  points, 300 unlocks "redeem bucket hat", and a second panel shows the
  organizer's live view (visited vs still-quiet spots). All copy is in
  `hero.demo`; the room and spot names are arrays in a fixed order, matched to
  `ROOMS` / `SPOTS` positions in the component.
- **Results** (`results-section.tsx`): one bar per event with a public report
  (7), numbers from `data/home-events.ts`, titles/locations from
  `results.events`. Clicking a row fills the detail card and its report link
  (`ptPrefix` rule as in the footer). NEI's bar is stand visits, not finds; its
  card labels say so. The user asked for it to look like the other bars.
- **What you control** (`features-section.tsx`): the four organizer levers,
  `ComicQuestVideo` (now a plain `<figure>`), two photos, Nick's quote.
- **Packages**: a log-scale attendee slider (20 to 3,000) highlights the fitting
  tier; the CTA passes that tier to the booking modal as `packageTier`.
- **FAQ**: native `<details>`. **Booking** (`cta-section.tsx`): opens the modal.
- The navbar keeps the CTA visible on mobile (beside the hamburger), which is
  why `sticky-cta-bar.tsx` was deleted. The logo there is
  `public/treasure-hunt-mark.png` (128 px, served `unoptimized`).
- **Scroll animations are CSS scroll-driven** (`.sd-rise`, `.sd-grow` in
  `globals.css`, `animation-timeline: view()`), inside `@supports` and
  `prefers-reduced-motion: no-preference`. No JS, no listeners. Browsers
  without support show the page static, which is the intended fallback.
- Deleted with it: `demo-section`, `social-proof-strip`, `media-section`,
  `how-it-works-section`, `testimonials-section`, `sticky-cta-bar`,
  `number-ticker`, `text-shimmer`, `data/demo-phones.ts`, and the `demo`,
  `socialProof`, `howItWorks`, `stickyCta` dictionary sections (288 keys now).
  The partner logo strip and the interview videos are no longer on the home.
- Dictionaries were migrated by text splicing, not a JSON round-trip, so the
  non-home sections kept their bytes. Do the same for the next big change.

## Home copy pass (26 Sep 2026)

The home was cut from ~1,455 to ~1,055 visible words (EN). Removed outright, in
all six locales, keys and components together: the marquee strip
(`marquee-strip.tsx`, a decorative repeat of Features), the how-it-works callout
and "What powers it all" infra card (`glass-card.tsx` went with it), the CTO pull
quote in Media (the interview video above it says the same), the self-authored
"NOVA Blockchain Lab" testimonial, the "Is there a minimum event size?" and
"What does the checkpoint setup look like?" FAQs (the first repeats the tier
cards, the second is merged into the setup answer), the "Most Popular" badge
(no data behind it), "Start free" in the packages intro (packages are
quote-only), and the dead `nav.useCases` key.

**How it works is exactly three player steps, by operator decision:** tap a
treasure (an NFC tag) and get points; use the map to find the ones still
missing; redeem points at the store. Since the Nov 2026 redesign those three
steps are the hero's playable demo, not a section. Do not grow it back into a
longer list or re-add infrastructure copy. The SEO landing pages'
`steps` blocks are organiser-side (we hide / they play / you watch) and were
deliberately left alone; they must stay distinct per page anyway.

## Copy rules learned in the Sept 21 2026 pass

**No em dashes in visitor-facing copy.** The global style rule was being broken
in 31 places across the landing pages, including five hero subheads built on the
identical `browser — no app to download — chasing` shape. All gone; a literal
`—` in `data/landing/*.ts`, `data/blog-posts.ts` or `dictionaries/*.json` is now
a regression. En dashes (`–`) in numeric and date ranges (`50–200`,
`18.–21. Feb.`) are correct typography and deliberately kept.

**Every number must be traceable, including in the guide posts.** The two March
2026 guide posts carried invented benchmark statistics: "download rates hover
between 30-50%", "active usage drops to 15-25%", "expect to lose 70-80% of
potential players". No source, and the `/blog` hub intro explicitly promises the
opposite ("we don't publish benchmark numbers we haven't measured ourselves").
Both posts are rewritten around measured ETHDenver figures, and where an
industry figure would have been useful they now say plainly that we don't have a
trustworthy one. If a post needs an outside statistic to make its argument, the
argument is wrong.

**The landing page stats strips were never updated by the Sept 18 audit.** All
14 carried "10,000+ finds / 500+ checkpoints / 500+ players" long after the
dictionaries were corrected, and **500+ checkpoints was an overstatement** (the
real figure is 401). Since 25 Nov 2026 they are 27,000+ finds / 1,700+ players /
2,500+ prizes redeemed / 9 events, with per-locale separators (`27.000+`
pt/es/it/de, `27 000+` fr). The aggregate lives in three
places that drift independently: `hero.trustBadge` (exact sums since the Nov 2026
redesign) plus `data/home-events.ts` for the home, the `stats` array in every
`data/landing/*.ts`, and `llms.txt`. Update all three when a report ships.

**Orphaned copy is gone.** `data/features.ts`, `data/how-it-works.ts` and
`data/marquee-items.ts` were imported by nothing (the home reads the
dictionaries) and are deleted, along with the `useCases` object that survived in
all six dictionaries after `use-cases-section.tsx` was removed. `useCases` was
serialised into the RSC payload of every home route despite rendering nowhere,
so deleting it cut 1.5-1.8 KB off each locale's HTML (`/` 194,827 -> 193,336,
`/fr` 201,568 -> 199,728), which matches the 1,424-byte JSON block plus
escaping. The rendered visible text is byte-identical to what shipped before.
Dictionaries are now 373 keys.

The commit message for that change claims ~12.4 KB. That number is wrong: it
compared production HTML against a local `next start` build, and roughly 11 KB
of the gap is Vercel's own injected markup, present in production and absent
locally. **Measure a payload change production-against-production**, never
production-against-local.

When checking whether a dictionary section is live, grep for `dict.<key>` in
`app/` and `components/`. `useCases` was the only section with zero hits, and it
had also drifted to a duplicate `"03 / Use Cases"` eyebrow that would have
collided with Media's `03` if it ever rendered. A duplicate ordinal is a good
signal a section is dead.

## 25 Nov 2026: nine events, ETHDenver merge, brand voice

- **The site counts nine events** (owner's decision): six reports live here, and
  NEI, Summer Bootcamp and Lisboa Games Week are on their subdomains. The LGW
  report (`https://lgw.treasurehunt.pt/report`, built in treasure-hunt-lisbongamesweek
  from `data/lisbongamesweek/report.json`) shipped 25 Nov 2026 and is linked from
  the footer. Since 26 Nov it has one URL per language: `/report` is PT-PT,
  `/report/en` English. The `pt` locale links `/report` and every other locale,
  llms.txt and the (English-only) blog link `/report/en` (footer: `lang` check;
  Results card: `ptReport` in `data/home-events.ts`). Every aggregate is the factsheet's nine-event total
  (`../TREASURE_HUNT_FACTSHEET.md`): **3,505 players, 71,346 checkpoint finds,
  3,787 prizes redeemed**, counted per event and not de-duplicated (NEI counts
  phones; LGW's 2,221 players is its report's headline, accounts that earned
  points). LGW alone is 74% of the finds. The totals live in `hero.trustBadge`
  (exact, six dictionaries), the `stats` strip of 16 landing pages (71,000+ /
  3,500+ / 3,700+ / 9; checkpoints dropped, since Summer Bootcamp has no
  checkpoint figure), the Goosechase FAQ, the Scavify benefit, `llms.txt` (lists
  all nine; keeps the six-hunt 1,794,280 token total, labelled as such) and the
  OG card strip (`app/opengraph-image.tsx`, OG_IMAGE at `?v=3`). Per-report
  figures are unchanged. The home Results section (`data/home-events.ts`) lists
  eight events; the LGW card has `prizes: true` (fourth stat is prizes collected,
  since its report has no token figure) and is the card selected on load.
- **The conference how-to post** (`gamifying-conferences-qr-nfc-scavenger-hunts`,
  now "...at a Conference or Expo") was rewritten on 25 Nov 2026 around LGW
  findings used as placement advice (entrance start, zone-by-zone moves, one-tag
  stands, player-hidden tags, afternoon prize hand-out), and links the LGW report.
- **LinkedIn page** (created 26 Nov 2026): https://www.linkedin.com/company/treasurehunt-pt/
  (admin id 145507632). The footer Contact column links it as plain "LinkedIn"
  (a brand name, so there is no dictionary key). It is the site-wide Organization's only `sameAs`
  (since 18 Dec 2026 that node is Treasure Hunt, not NOVA Blockchain Lab).
  Keep it a how-to; don't let it restate the report. Blog markdown links render
  only for `/paths` and `https://<edition>.treasurehunt.pt/...`.
- **The ETHDenver case-study post is merged into `/ethdenver-report`.** Google
  crawled it and the platform guide on 7 Oct and indexed neither, because both
  repeated the report's figures. The post is gone from `data/blog-posts.ts`, and
  `next.config.mjs` sends its URL (and `/<locale>/blog/...`) to `/ethdenver-report`
  with `statusCode: 301` (`permanent: true` would be a 308). Its unique material is
  in the report now: a "How it ran" card (`report.howItRan` / `howItRanBody`, six
  dictionaries) and the sneaker-vendor quote, read from `testimonials.items[1]`.
  The report's Related link points at the conference how-to post instead.
- **The platform guide (`event-gamification-platform-guide-2026`) is an
  organiser's setup guide** (tags, per-tag rewards, player-hidden tags, store and
  redemption, leaderboard, dashboard, report, limits, packages) with **no report
  figures**; it links the six on-site reports. Keep it that way: a guide that
  quotes a report competes with it in the index.
- **Brand voice:** `.claude/brand-voice-guidelines.md` is the guidelines file the
  `brand-voice-enforcement` skill reads (built from the site's copy and the
  owner's style rules). `.claude/` is gitignored, so it was force-added; edit it in
  place. New copy goes through the humanizer skill and those guidelines.
- **Landing header at phone width:** the wordmark link is `shrink-0` (flex had
  squeezed it to 48x32 at 412 px), the CTA is `whitespace-nowrap`, and that
  header's language switcher is `hidden sm:block` (the footer still carries it).
  `/book`, the navbar and the report headers were already fine.
- **`comic-quest-poster.jpg` is a lazy `next/image` overlay** on the video
  (`sizes="(min-width: 900px) 460px, calc(100vw - 40px)"`), not `poster=`, which
  fetched the 122 KB JPEG eagerly; it is now ~48-53 KB AVIF at 2x-2.6x DPR. The
  overlay stays until `playing`, so there is no black flash on click. To test it
  locally in WebKit, strip the CSP header: `upgrade-insecure-requests` makes
  WebKit rewrite `http://localhost` assets to https and the page never hydrates.

## Sept 2026, second pass — dependency and dead-code removal

- **framer-motion is gone** (was 51 KB gz on the home + 11 landing pages). All
  five uses were CSS or platform features:
  `spotlight-card` writes two CSS custom properties in its mousemove instead of
  `useMotionTemplate`; `text-shimmer` and the hero/landing background drifts are
  `@keyframes` in `globals.css` (`text-shimmer`, `ambient-a`, `ambient-b`);
  `number-ticker` is an IntersectionObserver plus a rAF loop that writes
  `textContent`, so a 60 fps count still costs zero React renders.
  Two bugs died with it: the backgrounds were interpolating a full
  `radial-gradient` **string** on the main thread forever, and `TextShimmer`
  called `motion.create()` in its render body, creating a new component type and
  remounting the subtree on every render. CSS animations also finally honour the
  `prefers-reduced-motion` block in `globals.css`, which never reached framer's
  inline styles.
- **Deleted as dead:** `components/use-cases-section.tsx`, `data/use-cases.ts`,
  `data/nav-links.ts`, `hooks/use-animated-counter.ts`, `hooks/use-scroll-position.ts`,
  `data/demo-stats.ts`. `nav-links.ts` was the only thing pointing at `#where`,
  an anchor whose section nothing rendered, so that broken link is gone too
  (and `"where"` is out of `SECTION_IDS` in `use-analytics-tracking.ts`).
  Deleting `use-cases-section.tsx` also removed 7 of the repo's lint errors.
- **`#484F58` is gone from every readable-text position** (blog post dates, the
  og:image footer, the scrollbar thumb, the `TextShimmer` default). It survives
  only on the marquee's 1x1 decorative dot and the report chart axes.
- **CSP** is in `next.config.mjs`. It deliberately keeps `'unsafe-inline'` for
  scripts: Next's bootstrap, the GA4 tag and the JSON-LD blocks are all inline,
  and the nonce alternative forces per-request rendering, which would undo the
  static SSG that CLAUDE.md records as a P0 SEO fix. It still blocks scripts
  from any host but ours and GTM, `<base>` hijacking, offsite form posts, object
  embeds and framing. PostHog needs no entry — it is proxied same-origin via
  `/ingest`. Treat it as defense in depth, not a complete XSS mitigation.
- **Conversion:** the demo section now takes `onOpenContact` + `ctaLabel` and
  renders a booking CTA after the event grid. The A/B variant's hero button
  scrolls there, and before this every exit from that section was outbound or
  lateral. The packages tier a visitor clicked is carried into the modal
  (`packageTier`) and seeds the booking notes, so it reaches the calendar invite
  instead of being analytics-only.
- **recharts is gone** (was 115 KB gz on `/ethdenver-report`,
  `/futuremaker-report`, `/springbootcamp-report`; that page's first-load JS went
  258.8 → 143.5 KB gz). Those three now import `BarRow` and `Histogram` from
  `app/[lang]/cadaval-report/_components/charts.tsx`, the same hand-written SVG
  module the snapshot reports use. See **Report charts** for the rules.
- **Videos** were re-encoded (`-movflags +faststart`, audio dropped from the two
  muted autoplay tiles): `gameplay-tap` 6.2 → 0.70 MB, `winner-reaction`
  2.1 → 0.61 MB, `comic-quest` 15 → 8.9 MB, `interview-teaser` 5.0 → 3.0 MB,
  `interview` 18.4 → 16.1 MB. Originals are in git history if quality regresses.

### Still not done
- **recharts** (115 KB gz on the three TS-driven reports).
- `public/datasummit-venue-map.png` is 2.2 MB, but it is a link target, not
  rendered inline, so it costs nothing until clicked.
- `hero-section.tsx` and `cta-section.tsx` both send "See it live" to
  `hunt.ethdenver.com` in a new tab. It is the only CTA competing with the
  primary one at the top AND bottom of the funnel. Pointing it at `#demo` was
  suggested; left alone because a live hunt is genuine proof and that is an
  editorial call.

## Report "Related" block

`components/report-related.tsx` renders a small `<nav>` at the foot of each of
the six reports. The reports collect more inbound internal links than anything
but the home page and used to emit one outbound link ("back"), so all of that
link equity stopped there. Each report links to the blog post that cites it and
to the landing page for the intent it demonstrates.

Gotcha: the reports do **not** all read the same dictionary slice.
`ethdenver-report` gets `dict.report`, `futuremaker-report` gets
`dict.fmReport`, and the other four are non-dictionary reports that pass the
heading as a literal `"Related"`. A `related` key added to `report` alone
renders nothing on Future Maker and fails silently, because `ReportRelated`
still draws an empty heading. Both `report.related` and `fmReport.related` exist
in all six dictionaries; `pnpm check:dict` enforces the shape.

## Passport photo keys (removed)

`app/api/photo-key` (photo keys for the ETHGlobal Mumbai 2026 passport) was removed
from main on 2026-11-09 and lives on branch `ethglobal-passport`. Its env vars
(`PHOTO_MASTER_KEY`, `PHOTO_KEY_RELAY_SECRET`, `ARKIV_*`) are still set on Vercel;
keep `PHOTO_MASTER_KEY`, stored passport photos cannot be decrypted without it.
