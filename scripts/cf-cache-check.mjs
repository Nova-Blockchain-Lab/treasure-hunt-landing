// Asserts the caching rule in worker.ts, so one player's response is never stored for everyone. Run: pnpm cf:check
import { strict as a } from "node:assert"
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
const src = readFileSync(new URL("../worker.ts", import.meta.url), "utf8").replace(/^import app.*$/m, "const app: any = null")
const tmp = join(mkdtempSync(join(tmpdir(), "cf-")), "worker.ts")
writeFileSync(tmp, src)
const { edgeCacheControl: f, browserCacheControl: g } = await import(pathToFileURL(tmp).href)
const q = (p, h = {}) => new Request("https://x.pt" + p, { headers: h }), r = (cc, i = {}) => new Response("", { ...i, headers: { ...(cc ? { "cache-control": cc } : {}), ...(i.headers ?? {}) } })
const J = { cookie: "a=1; jwt_token=z" }
a.equal(f(q("/api/auth/status"), r()), "no-store")
a.equal(f(q("/admin", J), r("s-maxage=31536000")), "no-store")
a.equal(f(q("/api/lb", J), r("public, s-maxage=10, stale-while-revalidate=30")), "public, max-age=10, stale-while-revalidate=30, stale-if-error=0")
a.match(f(q("/"), r("s-maxage=31536000")), /max-age=31536000/)
for (const x of [r("private, s-maxage=9"), r("s-maxage=9", { status: 404 }), r("s-maxage=9", { headers: { "set-cookie": "a=b" } }), r("public, max-age=0, must-revalidate"), r("max-age=5")]) a.equal(f(q("/api/x"), x), "no-store")
a.equal(f(q("/api/x", { authorization: "Bearer z" }), r("s-maxage=9")), "no-store")
a.match(f(q("/api/images/a.png", J), r("public, max-age=604800")), /max-age=604800/)
a.equal(g("s-maxage=31536000"), "public, max-age=0, must-revalidate"); a.equal(g("public, max-age=3600, s-maxage=86400"), "public, max-age=3600"); a.equal(g("no-store"), "no-store"); a.equal(g("public, s-maxage=10, stale-while-revalidate=30"), "public, max-age=0, must-revalidate")
console.log("cache rule ok")
