import { defineCloudflareConfig } from "@opennextjs/cloudflare"
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache"

export default {
  // Every page is prerendered, so serve the build output instead of rendering again.
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache, enableCacheInterception: true }),
  // Not `pnpm build`: a newer pnpm reinstalls first and changes the lockfile mid-build.
  buildCommand: "npx next build",
}
