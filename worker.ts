// Cloudflare entry point: the OpenNext worker, plus what Vercel did for us (https redirect and header included).
// @ts-ignore built by `opennextjs-cloudflare build`
import app from "./.open-next/worker.js"

/**
 * 1. Vercel's CDN caching rule.
 *
 * Workers Cache stores any GET without a Cache-Control header for 2 hours and
 * ignores cookies, which would share one user's /api/auth/status or an admin
 * response with everyone. Vercel only stores what asks for it (s-maxage, or
 * max-age with public/immutable) and the routes were written for that.
 */
export function edgeCacheControl(req: Request, res: Response): string {
  const cc = res.headers.get("cache-control") ?? ""
  const ttl = Number((/s-maxage=(\d+)/.exec(cc) ?? (/public|immutable/.test(cc) ? /max-age=(\d+)/.exec(cc) : null))?.[1] ?? 0)
  // This cache answers before proxy.ts runs, so a gated page fetched by an admin
  // must not be stored: only keep pages that an anonymous visitor was given.
  const { pathname } = new URL(req.url)
  const signedInPage = !/^\/(api|_next)\//.test(pathname) && /(^|;\s*)jwt_token=/.test(req.headers.get("cookie") ?? "")
  const shareable =
    ttl > 0 && res.status === 200 && !signedInPage && !/private|no-store/.test(cc) &&
    !res.headers.has("set-cookie") && !req.headers.has("authorization")
  if (!shareable) return "no-store"
  // max-age, not s-maxage: s-maxage switches stale-while-revalidate off.
  const swr = /stale-while-revalidate=(\d+)/.exec(cc)?.[1]
  return `public, max-age=${ttl}${swr ? `, stale-while-revalidate=${swr}` : ""}, stale-if-error=0`
}

/** What the browser sees: s-maxage is for the edge only, as on Vercel. */
export function browserCacheControl(cc: string): string {
  if (!/s-maxage=/.test(cc)) return cc
  const rest = cc.split(",").map((d) => d.trim()).filter((d) => !/^(s-maxage|stale-while-revalidate)=/.test(d))
  return rest.some((d) => /^(max-age=|no-|private)/.test(d)) ? rest.join(", ") : "public, max-age=0, must-revalidate"
}

/**
 * 2. next/image for uploads.
 *
 * The adapter looks for local images among the static files only, but uploaded
 * photos are served by /api/images from the database, so they came back 404.
 */
async function image(req: Request, env: any, ctx: unknown): Promise<Response> {
  const ASSETS = {
    async fetch(input: URL | string): Promise<Response> {
      if (!new URL(input).pathname.startsWith("/api/")) return env.ASSETS.fetch(input)
      const res: Response = await app.fetch(new Request(input), env, ctx)
      return new Response(await res.arrayBuffer(), res)
    },
  }
  try {
    const res: Response = await app.fetch(req, { ...env, ASSETS }, ctx)
    if (res.status < 500) return res
  } catch (err) {
    console.warn("[image] optimizer failed, sending the original:", err)
  }
  // Also the path once the month's free Cloudflare Images quota is used up.
  return app.fetch(req, { ...env, ASSETS, IMAGES: undefined }, ctx)
}

export default {
  async fetch(req: Request, env: any, ctx: unknown): Promise<Response> {
    const url = new URL(req.url)
    if (url.protocol === "http:" && url.hostname !== "localhost") {
      url.protocol = "https:"
      return Response.redirect(url.href, 308)
    }
    const isImage = url.pathname === "/_next/image"
    const res: Response = await (isImage ? image(req, env, ctx) : app.fetch(req, env, ctx))
    if (res.status === 101) return res
    const out = new Response(res.body, res)
    out.headers.set("Cloudflare-CDN-Cache-Control", edgeCacheControl(req, res))
    if (!out.headers.has("Strict-Transport-Security")) out.headers.set("Strict-Transport-Security", "max-age=63072000")
    const cc = res.headers.get("cache-control")
    if (cc) out.headers.set("Cache-Control", browserCacheControl(cc))
    return out
  },
}
