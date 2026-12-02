import { SITE } from '@/data/events'
// The site-wide card image (app/opengraph-image.tsx). The metadata sets it by
// hand rather than letting Next inject its hashed URL, because a child
// segment's openGraph replaces the parent's wholesale. X, LinkedIn and Slack
// cache card images by URL, so bump ?v= whenever the design changes. The
// totals on the card are part of the URL, so a new event busts the cache.
export const OG_IMAGE = `https://www.treasurehunt.pt/opengraph-image?v=3.${SITE.events}.${SITE.finds}`
