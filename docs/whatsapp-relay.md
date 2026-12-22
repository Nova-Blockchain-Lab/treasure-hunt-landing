# WhatsApp and Instagram webhook relay

Moved unchanged from `CLAUDE.md` on 22 Dec 2026. Read it before touching `app/api/webhooks/whatsapp` or its env vars.

## The WhatsApp webhook relay (`app/api/webhooks/whatsapp`)

This site owns the **only** Meta callback URL for every edition of the game, and
forwards each delivery to all of them. It is here rather than on a game
deployment because Meta allows one callback per app and one app serves every
edition: whichever game held the URL received everyone's verification messages
and silently dropped the ones minted elsewhere, with a 200, so nothing looked
broken. This site is not an edition, outlives all of them, owns the apex, and has
no Neon compute to wake, so a stray inbound "hi" costs nothing here.

- **Flow:** verify Meta's `x-hub-signature-256` against `WHATSAPP_APP_SECRET` →
  re-POST the **raw body** to each origin in `WHATSAPP_RELAY_TARGETS` with an
  `x-th-relay-signature` HMAC under `WEBHOOK_RELAY_SECRET` → always answer 200.
- **It is deliberately dumb.** No marker parsing, no routing. Each edition
  ignores a code it did not mint, and a plain "hi" with no code still has to
  reach every edition because it opens Meta's 24h free-form window for whichever
  one holds that number. Routing would drop exactly those.
- ⚠️ **The body is forwarded byte for byte.** The HMAC covers raw bytes, so
  nothing here may parse and re-serialise it.
- ⚠️ **Always 200 once the signature is good.** Meta retries a non-2xx for days,
  and a retry replays the delivery to *every* target, including ones that already
  took it. A target being down is logged, never signalled back.
- **Instagram rides the same route** (2026-09-23). The Instagram product on the
  same Meta app sends its webhooks here too, for the NEI edition's follow check,
  and **signs them with the Instagram app secret**, not the Meta one. So a POST
  is genuine if either `WHATSAPP_APP_SECRET` or `INSTAGRAM_APP_SECRET` verifies
  it. The Instagram callback is registered as `…/api/webhooks/whatsapp?src=ig`,
  the query being only a marker to tell the two apart in the logs.
- **Env:** `WHATSAPP_APP_SECRET` and `WHATSAPP_VERIFY_TOKEN` (copied from the game
  projects, same Meta app), `INSTAGRAM_APP_SECRET` (Instagram > API setup), `WEBHOOK_RELAY_SECRET` (shared with every target,
  byte-identical), `WHATSAPP_RELAY_TARGETS` (comma-separated origins). Adding an
  edition is an env edit plus a redeploy, not a code change.
