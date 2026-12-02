import type { LandingContent } from "@/lib/landing/types"
import { SITE, approx } from "@/data/events"

export const content: LandingContent = {
  slug: "team-building-scavenger-hunt",
  locale: "en",
  title: "Team Building Scavenger Hunt | Treasure Hunt",
  description:
    "Run a team building scavenger hunt at your offsite: NFC and QR checkpoints, no app download, live leaderboard and analytics. Deployed at ETHDenver.",

  eyebrow: "CORPORATE TEAM BUILDING",
  headline: "A Team Building Scavenger Hunt",
  headlineHighlight: "Your Whole Company Plays",
  subhead:
    "Turn an offsite, an onboarding week or a company day into a game. People tap NFC checkpoints around the venue in their phone browser, with nothing to install, chasing a live leaderboard and real rewards.",
  trust: "Deployed at ETHDenver, Future Maker and the Portugal Smart Cities Summit",
  primaryCta: "Plan Your Offsite",

  stats: [
    { value: approx(SITE.finds), label: "treasures found" },
    { value: approx(SITE.players), label: "players" },
    { value: approx(SITE.prizes), label: "prizes redeemed" },
    { value: String(SITE.events), label: "events" },
  ],

  benefitsHeading: "Why it works for",
  benefitsHighlight: "team building",
  benefitsIntro:
    "A team building scavenger hunt gets people moving, talking and competing without a facilitator reading off a clipboard. It scales from a small team to the whole company.",
  benefits: [
    {
      icon: "Smartphone",
      title: "No app, no setup",
      description:
        "Everyone plays in the mobile browser and starts within about 30 seconds. No installs, no IT tickets, no one stuck at the door before the game starts.",
    },
    {
      icon: "Users",
      title: "Mixes people up",
      description:
        "Checkpoints spread across the venue pull people out of their usual cliques and into new corners of the building, talking to colleagues they'd otherwise never cross.",
    },
    {
      icon: "Trophy",
      title: "Live leaderboard",
      description:
        "Every find updates a real-time leaderboard. The competition is what keeps a team building scavenger hunt moving, all the way to the last checkpoint.",
    },
    {
      icon: "Nfc",
      title: "Tap, don't scan",
      description:
        "A single tap on a hidden NFC tag opens the challenge. No camera to launch, no tiny QR code to line up in a crowded room.",
    },
    {
      icon: "BarChart3",
      title: "You see it live",
      description:
        "Watch finds, players and hotspots as they happen from an organizer dashboard, then take home a full post-event report.",
    },
    {
      icon: "Gift",
      title: "Rewards they keep",
      description:
        "Points convert to real merch in an in-app store, so the winners walk away with something tangible instead of a slide on a screen.",
    },
  ],

  steps: {
    heading: "How a team hunt runs",
    items: [
      {
        title: "Hide the checkpoints",
        description:
          "We map your venue and place NFC tags and QR checkpoints across rooms, floors and the spaces you want people to explore. Hidden challenges and bonus drops keep it from getting predictable.",
      },
      {
        title: "Everyone taps to play",
        description:
          "Your team taps a tag, signs in on their phone and starts finding checkpoints. There is nothing to install and no briefing to sit through first.",
      },
      {
        title: "You watch it live",
        description:
          "Follow finds and movement in real time on the dashboard, call out the leaders on the spot, and get a full report when it's over.",
      },
    ],
  },

  faqHeading: "Team building scavenger hunt FAQ",
  faq: [
    {
      q: "Does a team building scavenger hunt need an app?",
      a: "No. The whole game runs in the mobile browser. People sign in and start tapping checkpoints within about 30 seconds, on the phone they already carry.",
    },
    {
      q: "How big a group can play?",
      a: "From a small team to the whole company. We've run events with hundreds of players and more than 100 checkpoints across a single venue, and it scales down to a single floor just as well.",
    },
    {
      q: "Can we run it as teams instead of individuals?",
      a: "Yes. We've run team-based editions; the NOVA IMS Spring Bootcamp ran with seven teams of hunters. Tell us how you want people grouped and we set the leaderboard up to match.",
    },
    {
      q: "Will it actually get people talking?",
      a: "That's the point of spreading checkpoints across the venue. People leave their desks and their usual group, end up at the same hidden tag, and start comparing scores. The competition does the work a forced icebreaker can't.",
    },
    {
      q: "What do we get afterwards?",
      a: "A full post-event report: total finds, unique players, the busiest checkpoints and time-of-day patterns, plus the live dashboard during the event itself.",
    },
    {
      q: "Can we add our branding or sponsors?",
      a: "Yes. Checkpoints can sit at partner stands, product displays or branded corners, and the rewards in the store can be your own merch. It works for an internal day and a client-facing one alike.",
    },
  ],

  ctaHeading: "Bring a scavenger hunt to your next offsite",
  ctaSubhead: "Tell us about your venue, your headcount and your dates. We'll put together a plan and a quote.",
  ctaButton: "Plan Your Offsite",
}
