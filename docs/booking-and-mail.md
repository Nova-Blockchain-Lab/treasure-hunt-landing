# Booking, mail and DNS

Moved unchanged from `CLAUDE.md` on 22 Dec 2026. The Cloudflare section (10 Oct 2026) replaces the older Hostinger and Zoho DNS notes: DNS is on Cloudflare, and inbound mail goes through Cloudflare Email Routing.

## DNS and inbound mail moved to Cloudflare (10 Oct 2026)

This supersedes the Hostinger/Zoho DNS notes below. **DNS for treasurehunt.pt
is now on Cloudflare** (account <Dinis personal Gmail>, zone
`8dd6cff436dd7191e0fa4e18306a658a`, NS `andronicus`/`lilyana.ns.cloudflare.com`).
The domain is still *registered* at Hostinger, but edit records in Cloudflare;
hPanel's record list is dead. All 26 records were copied from Hostinger's own
API (not Cloudflare's scan, which misses the event subdomains). Every Vercel
A/CNAME is **DNS only (grey cloud)**. Keep it that way, because proxying breaks Vercel's
cert issuance. A new event subdomain needs a CNAME added in Cloudflare, DNS only.

Inbound mail: **Cloudflare Email Routing catch-all -> Email Worker `treasurehunt-mail`**
(Workers & Pages, edited in the dashboard). It fans each message out:

```
dinis@treasurehunt.pt  -> daraujo@novaims.unl.pt, <Dinis personal Gmail>
andre@treasurehunt.pt  -> aandrade@novaims.unl.pt, <André personal Gmail>
francisco@treasurehunt.pt -> fribeiro@novaims.unl.pt, <Francisco personal Gmail>
anything else (hello@, leads@, admin@...) -> all of the above + fribeiro@novaims.unl.pt,
                         <Francisco personal Gmail> (Francisco), jrpereira@novaims.unl.pt
```

Core of the script: `Promise.allSettled(to.map(a => message.forward(a)))`, and
`setReject` only if every forward failed. A destination must be verified under
Email Routing -> Destination addresses (the person clicks a Cloudflare link);
until then its forward() fails silently and the others still deliver, so a newly
verified person starts receiving with no further change. To add a person: add
and verify the destination, then add the address to the script.

Apex MX is `route1/2/3.mx.cloudflare.net`, apex SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`
(both managed by Email Routing). Zoho MX/SPF were removed; the Zoho *account*
still matters because Cal.com writes to the Zoho calendar over CalDAV (no MX
needed). `zmail._domainkey` and the zoho-verification TXT were kept.

Outbound for people: **Gmail "Send mail as" -> `smtp.resend.com:587` TLS, user
`resend`, password = a per-person sending-only Resend key** (`gmail-send-as` for
Dinis, `gmail-send-as-andre` for Andre, `gmail-send-as-francisco` for Francisco), plus Gmail's "reply from the same
address the message was sent to". Dinis's Gmail has `hello@` and `dinis@`
configured (10 Oct 2026); Andre and Francisco were emailed the same steps (Francisco got his key in a separate follow-up email). jrpereira@ is Joana.
NOVA's Microsoft 365 mailboxes cannot send as treasurehunt.pt at all.

Verified 10 Oct 2026: iCloud -> hello@ reached daraujo and the Gmail; a Gmail
send-as reply from dinis@ with **CC hello@ reached the NOVA inbox**, so CCing
hello@ is how to keep the team in the loop. One oddity: a message sent through
the Resend *API* (From vouchers@ To hello@) was accepted by Microsoft and then
silently dropped (not in Inbox, Junk, OWA search or quarantine), while a direct
Resend API send to daraujo@ landed fine. Test the forwarding path with a normal
mail client, not with a Resend API call.

## Booking is LIVE on Cal.com (configured 17 Sep 2026)

Set in Vercel for production, preview and development:

```
CALCOM_USERNAME=treasurehunt
CALCOM_EVENT_SLUG=30min
CALCOM_EVENT_MINUTES=30
CALCOM_LOCATION=Cal Video
BOOKING_ATTENDEES=jrpereira@novaims.unl.pt,aandrade@novaims.unl.pt,fribeiro@novaims.unl.pt
```

**`vercel env pull` reads these back as EMPTY.** They are stored sensitive, so
the pull redacts them; it is NOT a sign the value is missing. This nearly caused
a working production config to be "fixed" into a broken one. To check a value,
either read it in the Vercel dashboard (Settings -> Environment Variables) or
deploy with no local `.env.local` present and assert on behaviour: if
`CALCOM_USERNAME` were genuinely empty, `/api/slots` would fall back to
Microsoft and report `location: "Microsoft Teams"` instead of `"Cal Video"`.
Also note `vercel env add` is non-interactive by default for an agent, so a
piped stdin value is ignored silently while the command still reports success.
Use `--value`.

The Cal.com account is the `novablockchainlab@novaims.unl.pt` one; its public profile is
already named "Treasure Hunt". Outlook Calendar is connected and **conflict
checking is enabled on the main `Calendário`**, so real busy time blocks slots.
Availability is the default "Horário de trabalho" schedule, Mon-Fri 09:00-17:00
Europe/Lisbon. Conferencing is Cal Video (hence `CALCOM_LOCATION`).

**Verified end to end on 17 Sep 2026**, not just read-only: a booking POST to
`/api/book` returned `{"status":"booked"}` in 2.2 s with **no verification
code**, created a real 16:30-17:00 WET event on the calendar for the requested
Lisbon wall-clock (so `lisbonToUtcIso` is correct against a live calendar), and
was then cancelled. The Microsoft path required a 6-digit emailed code and could
not do this in one call. That test ran with `BOOKING_ATTENDEES=""` so no
colleague was emailed — do the same for any future write test.

The `ponytail: Microsoft Bookings fallback` blocks in `app/api/slots/route.ts`
and `app/api/book/route.ts` are now dead in every deployed environment. They can
be deleted along with `BOOKINGS_BASE`, `STAFF_ID`, `SERVICE_ID`, `slotsIn` and
`toMinutes`.

### CSP is environment-aware
`next.config.mjs` adds `https://vercel.live` (plus pusher for its websocket) to
script/connect/img/frame/style/font **only when `VERCEL_ENV !== 'production'`**.
Vercel injects its feedback toolbar from that host on previews only, and the
first CSP shipped blocked it. Production stays on the tighter policy, since it
never loads that script. If a preview toolbar or comment widget stops working,
check this list before loosening anything in production.

### Analytics
`NEXT_PUBLIC_GA_ID` (`G-L1L0PXVCVX`) existed **only in the Preview
environment**, so GA4 never ran on the live site. It is now set in Production
and Development too, and verified live: zero Google requests before consent, the
gtag script loads after Accept. `NEXT_PUBLIC_POSTHOG_KEY` is still **not set
anywhere**, so PostHog does not run at all — the consent-gated dynamic import is
correct and tested, but it needs a project key to do anything.

### The team rides along as Cal.com guests
`BOOKING_ATTENDEES` is passed to Cal.com's `guests[]` array, verified end to end
on 17 Sep 2026: a booking made with a guest address showed that address under
"Quem" on the Cal.com booking page alongside the host and the attendee. The test
used a throwaway address rather than the three colleagues so nobody was emailed;
do the same for any future write test. The chain is verified in three places
(the route passes `TEAM_ATTENDEES`, Cal.com attaches the guest, the Vercel var
holds all three addresses) but a live production booking with the real three has
deliberately not been run, because it would send each of them an invite and a
cancellation.

## Booking reason is required (19 Nov 2026)

Every booking must say what the call is about, enforced in three places that
have to stay in step: `required` on the notes textarea in `booking-widget.tsx`,
a 400 in `app/api/book/route.ts`, and "Notas Adicionais" set to **Obrigatório**
in the Cal.com event type's booking form. The notes go to Cal.com as
`bookingFieldsResponses.notes` (the built-in field's slug), which is what the
confirmation email prints. Until this change they went in `metadata.notes`,
which Cal.com stores but shows nobody, so no booking email ever had a reason.
Verified without creating a booking: POST to `/v2/bookings` at an unavailable
time returns `{notes}error_required_field` without the field and a
`ConflictException` with it.

Gotchas from the same session:
- **Cal.com login is `hello@treasurehunt.pt` + password**, stored in the macOS
  Keychain as "Cal.com (Treasure Hunt)" (reset 19 Nov 2026). Relaunching Brave
  logged the session out. The dashboard shows a Terms of Service popup
  occasionally; only the user can accept it, and it blocks every click.
- The dashboard moved event types to `/links`; the 30 min event is
  `app.cal.com/links/1cE8Wk8h228vrRj4VG6iF1?tabName=bookingForm`. The schedule
  is `app.cal.com/availability/2379183`; a date override saves on its own
  ("Guardar" stays disabled), and expires by itself after the date.
- A booking can be cancelled with a reason, no login needed, from the "Cancel"
  link in its confirmation email (`cal.com/booking/<uid>?cancel=true`). The
  reason is mailed to the attendee and guests. The v2 API has no
  "request reschedule".
- To mail a lead as `hello@`: Gmail (dinis.palha) compose, sender "Treasure
  Hunt <hello@treasurehunt.pt>". With a prefilled `to=` the From row is hidden
  until the recipients line is clicked. Bcc `hello@` keeps the team in the loop.
- **Cancelling a booking leaves its event in the Zoho calendar.** On 19 Nov two
  bookings cancelled through the public cancel link stayed on Cal.com's
  destination calendar (Zoho, `admin@`), and Zoho mailed its own "Criado
  lembrete de evento" reminder 15 min before each. That goes to `admin@` only
  (so the whole team via the catch-all, never the attendee) and reads like a new
  booking. Delete the event in calendar.zoho.eu, or ignore it.

## No personal name is exposed anywhere (17 Sep 2026)

The Cal.com display name was already "Treasure Hunt"; the full name only
appeared in the auto-generated username, i.e. the public URL. That username is
now **`treasurehunt`**, so the page is `cal.com/treasurehunt/30min` and
`curl`ing it finds zero occurrences of the personal name. Changing it means
`CALCOM_USERNAME` must change with it, or `/api/slots` 503s and the widget drops
to its fallback.

**The full name in the confirmation email was from the retired Microsoft
Bookings flow, not Cal.com.** Verified by reading the actual mailbox: the
8 Sep messages are `From: <personal Microsoft display name>` with subject
"New booking: … - 30 minutes meeting", while every Cal.com message (17 Sep) is
`From: "Cal.com" <hello@cal.com>` with `Organizer: Treasure Hunt`, and even the
Exchange-generated cancellation reads `From: Treasure Hunt`. Nothing further to
change; older mail in the inbox still shows the old name because it predates the
migration.

`booking-widget.tsx`'s failure-state link pointed at the retired Microsoft
Bookings URL until now; it is `https://cal.com/treasurehunt/30min` and has to be
kept in step with `CALCOM_USERNAME` / `CALCOM_EVENT_SLUG` by hand.

## Email / DNS facts (checked 17 Sep 2026)

- **SPF is already correct and lives on a subdomain.** Resend uses its
  subdomain pattern here: `send.treasurehunt.pt` holds both the MX
  (`feedback-smtp.eu-west-1.amazonses.com`) and `v=spf1 include:amazonses.com
  ~all`, while `resend._domainkey.treasurehunt.pt` signs as `treasurehunt.pt`.
  Lead mail therefore passes SPF on the envelope domain and passes DMARC through
  DKIM alignment. `_dmarc.treasurehunt.pt` is `v=DMARC1; p=none;` (an earlier
  note in this file saying there was no DMARC record is out of date).
  **The apex has no SPF and does not need one yet** — nothing sends from
  `@treasurehunt.pt` directly. It will need one the moment a mailbox exists, and
  that record must include the mailbox provider, so do not add a
  Resend-only apex SPF in the meantime.
- **treasurehunt.pt has no MX at the apex, so it cannot receive mail.** Anything
  sent to `leads@treasurehunt.pt` bounces today; the address is send-only.
- **DNS is at Hostinger** (`ns1/ns2.dns-parking.com`), managed in hpanel. The
  Hostinger account has **no email plan** — the Emails section shows the sales page.

## Cal.com: the destination calendar cannot be removed

"Adicionar eventos a" offers exactly one value, the connected Outlook calendar;
there is **no None option**. The only way to drop it is to disconnect the
Outlook Calendar app, and that same connection is what powers conflict checking,
so doing it would start offering slots on top of real meetings. Do not do it.

The Outlook invite's `From` name is the Microsoft 365 mailbox display name
("<personal Microsoft display name>"), set by Exchange when it mails the attendees;
Cal.com cannot override it. Two settings look like they would help and do not:
"Mostrar o e-mail 'Adicionar ao calendário' como organizador" (Setup tab) and
"Email personalizado para 'Responder a'" (Confirmation tab).

**The fix is a second calendar.** Point Cal.com's destination at a
`treasurehunt.pt` calendar whose display name is "Treasure Hunt", and keep the
NOVA Outlook connected for conflict checking only. Nothing is lost and the
invite carries the right name. Note the event-type tabs are now
setup / availability / bookingForm / confirmation / appearance / payment /
recurring / limits / reschedule / privacy / apps / workflows / webhooks —
`?tabName=advanced` no longer exists and renders an empty pane.

## Zoho mailbox at treasurehunt.pt (17 Sep 2026)

Free Zoho Mail (EU data centre, `mailadmin.zoho.eu`). Mailbox
**`admin@treasurehunt.pt`**, display name **"Treasure Hunt"**, Calendar service
enabled. Aliases `leads@` and `hello@` added, so **mail to
`leads@treasurehunt.pt` is now delivered instead of bouncing** — that address
was send-only before.

DNS at Hostinger, all verified live:

```
MX    treasurehunt.pt   mx.zoho.eu (10), mx2.zoho.eu (20), mx3.zoho.eu (50)
TXT   treasurehunt.pt   v=spf1 include:zohomail.eu ~all
TXT   treasurehunt.pt   zoho-verification=zb67157017.zmverify.zoho.eu
TXT   zmail._domainkey  (Zoho DKIM)
```

The apex SPF include is **`zohomail.eu`, not `zohomail.com`** — Zoho's public
docs only document the `.com` value. Both resolve, but only `spf.zohomail.eu`
expands to the EU sending ranges this account actually uses. `~all` (softfail)
is deliberate, matching `send.treasurehunt.pt`. The Vercel A/CNAME, Resend DKIM,
`send.` subdomain and DMARC were all left untouched and the site stayed up.

### Connecting the Zoho calendar to Cal.com: use CalDav, NOT the Zoho app
**Cal.com's hosted Zoho Calendar app does not work for an EU-DC account.** Its
OAuth goes to `accounts.zoho.com`; the `.eu` session does not carry there and it
demands a fresh password for an account that only exists on `.eu`. Confirmed by
attempting it. Don't retry that path.

Use Cal.com's **CalDav** app instead (`/apps/caldav-calendar/setup`), which takes
exactly three fields:

```
URL do calendário   https://calendar.zoho.eu/caldav
Nome de utilizador  admin@treasurehunt.pt
Senha               <Zoho APPLICATION-SPECIFIC password>
```

The URL is verified: a `PROPFIND` to `https://calendar.zoho.eu/caldav` returns
`401 www-authenticate: Basic realm="Zoho Calendar"` (note: no trailing slash —
with one it returns 400). The password must be an app-specific password, not the
account password, generated at `accounts.zoho.eu/home#security/device`. Zoho
treats that page as a sensitive operation and forces a password re-auth, so it
cannot be automated.

Once connected: set it as "Adicionar eventos a" and leave the NOVA Outlook
connected for **conflict checking only**. That is what makes the calendar invite
come from "Treasure Hunt" instead of the personal Microsoft display name.

## Cal.com: Portuguese holidays now block bookings
"Feriados de Portugal" is toggled ON in the conflict-check list (was off), so a
public holiday no longer shows as bookable. The four toggles render with no
usable text labels in the DOM, so target them by position after asserting the
on-screen label order: index 0 Calendário, 1 Feriados de Portugal,
2 Aniversários, 3 United States holidays.

## Inbound mail verified
A message sent from `novablockchainlab@novaims.unl.pt` to `leads@treasurehunt.pt` arrived
in the Zoho inbox in about 8 seconds. Inbound delivery works end to end; that
address used to bounce. (Port 25 is blocked from the dev machine, so an SMTP
RCPT probe is not a usable check — send a real message instead.)

## Accounts created 17 Sep 2026 — state and blockers

**PostHog (`admin@treasurehunt.pt`, org "Treasure Hunt", EU region).** The
account exists and the password works, but it is **stuck on email
verification**: PostHog's 6-digit code never arrived at the new Zoho mailbox
after three sends over ~20 minutes, and it is in no folder (inbox, spam,
newsletter, notification, archive, trash). A brand-new domain with no sending
reputation is the likely cause. Until it is verified there is no project API
key, so `NEXT_PUBLIC_POSTHOG_KEY` is still unset and PostHog does not run.
GA4 (`G-L1L0PXVCVX`) IS live in Production and verified: zero Google requests
before consent, gtag loads after Accept.

**Zoho app-specific password — blocked.** Generating one at
`accounts.zoho.eu/home#security/device` needs an account-password re-auth that
Brave does not autofill, and resetting the password was refused by the agent's
own credential guardrail. That is the ONLY thing standing between here and the
Cal.com CalDav connection, i.e. the invite-name fix. Everything else for it is
verified and waiting (URL, username — see the CalDav section above).

**Do not "fix" the stats or SPF again.** Both were corrected against primary
sources this session; see the tables above for the arithmetic and the
subdomain-SPF explanation.

## The invite-name fix is confirmed working (17 Sep 2026)

Cal.com writes bookings to the **Zoho** calendar over CalDav, so Exchange no
longer generates an invite from the NOVA mailbox. Proof, from the attendee's
inbox before and after the switch:

```
14:14  Treasure Hunt <hello@cal.com>
14:14  <personal Microsoft display name> <novablockchainlab@novaims.unl.pt>   <- the Exchange invite
22:31  Treasure Hunt <hello@cal.com>                            <- after; nothing else
```

The attendee now receives ONE email instead of two, and no personal name appears.
Cal.com's primary account email is `hello@treasurehunt.pt` (verified);
`novablockchainlab@novaims.unl.pt` remains as an unverified secondary, which is harmless.

`novablockchainlab@novaims.unl.pt` is in `BOOKING_ATTENDEES` so bookings still reach the
NOVA calendar as a guest invite — without that, moving the destination to Zoho
would have silently stopped bookings appearing on the work calendar.

**Zoho free has NO email forwarding**, per-mailbox or org-level: both say
"available only for paid plans". Mail to `admin@`/`hello@`/`leads@` lands in
Zoho webmail only. Options if that is not acceptable: Zoho Mail Lite
(~EUR2.70/user/month, adds forwarding AND IMAP so it appears in Apple Mail), or
move MX to Cloudflare Email Routing (free forwarding, keeps Zoho for the
calendar since CalDav does not depend on MX) — but that needs the domain moved
to Cloudflare nameservers and every record re-created, which risks the live site.

Availability is genuinely checked against the real Outlook calendar: 2026-11-16
offers 13 slots (12:00-13:00 and 16:30 blocked by real meetings) while 2026-11-17
offers the full 16. A booking attempt on a busy slot returns Cal.com
`ConflictException` and the route answers 409/502 — that is correct behaviour,
not a bug. Note `/api/slots` is cached 5 min, so its list can be briefly stale.

## Why booking emails come from hello@cal.com, and what can change it

`hello@cal.com` is **not** a side effect of moving the destination calendar — it
was always Cal.com's sender. Before the switch the attendee got TWO emails:

```
Treasure Hunt <hello@cal.com>                           <- Cal.com, unchanged throughout
<personal Microsoft display name> <novablockchainlab@novaims.unl.pt>  <- Exchange, the one with the name
```

Moving the destination to Zoho removed the second. Zoho over CalDAV does not
generate its own invitation email, so only Cal.com's remains.
**Reverting the destination to Outlook would bring the personal name back** — do
not do it to "fix" the sender address.

On the free plan the From address cannot be changed. Cal.com's custom SMTP is an
**organization-level** feature, so sending as `@treasurehunt.pt` needs a paid
Organizations plan; the SMTP credentials could then point at Resend, which
already has `treasurehunt.pt` verified for the contact form.

What IS set, and is free: **custom Reply-To = `hello@treasurehunt.pt`**
(event type -> Confirmation -> "Email personalizado para 'Responder a'"; the
dropdown only offers the primary/secondary emails from the Cal.com profile,
which is why `hello@treasurehunt.pt` had to be added and verified there first).
So a lead sees "Treasure Hunt" as the sender name and any reply goes to the
company domain.

## The booking modal must explain itself, on every screen size

An earlier `compact` prop hid the summary rail below `lg`, which left phone
visitors looking at a bare date grid with no heading and no explanation of what
they were booking. The rail is now **always rendered**; on small screens it
collapses to a header with the duration/location/timezone on one wrapping row.
`compact` now only selects the heading level (`h1` on /book, `h2` in the modal,
where the page already owns the h1).

Two lines of copy answer the questions the picker was silently asking
(`booking.howItWorks`, `booking.afterBooking`, all six locales): what to do now
("pick a day, then a time; details come next") and what arrives afterwards
("a calendar invite with the video link; three of us join every call"). If you
restyle this rail, keep both — a date grid on its own asks for a commitment
without saying what it leads to.

## The booking rail says the minimum

The summary rail was cut back on 21 Sept 2026: the `howItWorks` and `teamNote`
keys are **deleted** from all six dictionaries, not just unrendered. They
repeated what the UI already said ("Pick a day" is a heading two inches to the
right) and what `afterBooking` already said (the team joining every call). What
remains is the heading, one sentence on what the call is and what to bring, the
duration/location/timezone row, and one sentence on what arrives afterwards.
Don't re-add instructions for a control that is visible on the same screen.

Two strings were also still describing the retired Microsoft flow and were
actively wrong: `bookedBody` promised "A Microsoft Teams invitation" when
Cal.com sends a Cal Video link, and `unavailableLink` offered "Book on
Microsoft's page instead" while the button's href was already cal.com. Both now
say what actually happens. `codeIntro` / `codeHeading` still mention Microsoft
and are left alone: that stage is unreachable on Cal.com and belongs to the
fallback path.

**`/book` is the link to send someone.** A modal has no URL; `/book` is a real
page running the same widget, and it is what goes in an email or a DM.
