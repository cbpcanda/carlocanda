import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "bidbird",
    title: "BidBird",
    tagline:
      "Discover and manage Philippine government bids — powered by PhilGEPS data",
    status: "live",
    repositoryPhase: "working",
    period: "Personal project",
    role: "Product · engineering",
    description:
      "A SaaS platform for contractors and suppliers in the Philippines to discover and manage government bidding opportunities, primarily sourced from PhilGEPS. Users can filter by category, budget, and location, get alerts for new bids, and track a bidding pipeline. The aim is to cut manual work, improve win rates, and streamline the full process — with room to grow into analytics, collaboration, and richer notifications.",
    links: [{ label: "Website", href: "https://bidbird.io/" }],
    coverImage: "/projects/bidbird-app-icon.png",
    snapshots: ["/projects/bidbird-app-icon.png"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "mochimon",
    title: "Mochimon",
    tagline: "A pocket pet on your Garmin watch that grows from your real steps",
    status: "live",
    repositoryPhase: "working",
    period: "Personal project",
    role: "Product · engineering",
    description:
      "A tiny pixel pet that lives on your Garmin watch. Walk to hatch it, earn snacks from steps and playtime from active minutes, and raise it through 15 creatures whose evolution depends on how you care for it. Battle friends with an 8-letter code, set traps on walks to catch new creatures, and fill your Book. Works fully offline: no phone, no account, no data collected.",
    links: [
      {
        label: "Website",
        href: "https://apps.garmin.com/en-US/apps/e3912006-8b15-483f-8ed4-7bfff2a520a7",
      },
    ],
    coverImage: "/projects/mochimon-icon.png",
    snapshots: ["/projects/mochimon-banner.png"],
  },
  {
    slug: "notebook",
    title: "Notebook",
    tagline: "Internal CRM and project management for a design-and-build studio",
    status: "live",
    repositoryPhase: "working",
    isClientWork: true,
    period: "Client build",
    role: "Custom software",
    description:
      "Notebook (notebook.pencilstudio.ph) — an internal CRM and project management app built for Pencil Studio, a design-and-build firm for homes and condo fit-outs.",
    links: [{ label: "Website", href: "https://notebook.pencilstudio.ph/" }],
    coverImage: "/projects/notebook-icon.svg",
    snapshots: ["/projects/notebook-icon.svg"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "jta-logistics",
    title: "JTA Logistics App",
    tagline: "Internal operating system for a local logistics company",
    status: "live",
    repositoryPhase: "working",
    isClientWork: true,
    period: "Client build",
    role: "Custom software",
    description:
      "A custom operations platform that centralizes core workflows for a local logistics business: inventory and parts, fleet visibility, manpower coordination, billing and invoicing, and day-to-day operational tasks. It acts as the company’s internal OS to improve efficiency, visibility, and control across the operation.",
    links: [],
    coverImage: "/projects/jta-app-icon.png",
    snapshots: ["/projects/jta-app-icon.png"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "parqpay",
    title: "ParqPay",
    tagline: "Pay for your spot from your phone",
    status: "paused",
    repositoryPhase: "upcoming",
    period: "Ongoing",
    role: "Product · engineering",
    description:
      "ParqPay (parqpay.com) — pay for parking on your phone: enter the code on the meter or sign, and pay with card or e-wallet.",
    links: [],
    coverImage: "/projects/parqpay-icon.svg",
    snapshots: ["/projects/parqpay-icon.svg"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "libstat",
    title: "libstat",
    tagline: "Find it. Open it. Prove it.",
    status: "paused",
    repositoryPhase: "working",
    period: "Ongoing",
    role: "Product · engineering",
    description:
      "libstat (libstat.vercel.app) — a unified discovery and management platform for library e-resources. Patrons search across every database and ebook from one interface and jump in with single sign-on (ProQuest, EBSCO, OverDrive, JSTOR, Gale, ScienceDirect), while cross-platform analytics track searches, access launches, and dead links so librarians can prove value at budget-renewal time. Aimed at libraries underserved by the major vendors.",
    links: [{ label: "Website", href: "https://libstat.vercel.app" }],
    coverImage: "/projects/libstat-icon.svg",
    snapshots: ["/projects/libstat-icon.svg"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "jta-prime",
    title: "JTA Prime",
    tagline: "From pre-alert to billing, one container view",
    status: "in-progress",
    repositoryPhase: "working",
    isClientWork: true,
    period: "Client build",
    role: "Product · engineering",
    description:
      "JTA Prime (jta-prime.vercel.app) — a container operations platform that manages the full lifecycle of a shipping container, from forwarder pre-alert through final billing. It tracks containers across 16 lifecycle stages, coordinates company-owned and third-party hauler fleets, and brings pre-alerts, tracking, fleet logistics, billing automation, reporting, and master data into one container view — with audit logging on every status update. Built for 3PL and freight operations teams.",
    links: [{ label: "Website", href: "https://jta-prime.vercel.app" }],
    coverImage: "/projects/jta-prime-icon.svg",
    snapshots: ["/projects/jta-prime-icon.svg"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "wishtherewas",
    title: "Wish There Was",
    tagline:
      "A repository of real problems — where people wish a solution already existed",
    status: "paused",
    repositoryPhase: "upcoming",
    period: "Early",
    role: "Product · concept",
    description:
      "wishtherewas.com — a place to collect problems real people face and wish a solution already existed: honest gaps, not polished pitch decks. Meant to surface demand and ideas worth building.",
    links: [],
    coverImage: "/projects/wishtherewas-icon.svg",
    snapshots: ["/projects/wishtherewas-icon.svg"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "teks",
    title: "Teks",
    tagline: "AI Trust Layer — evolved from SMS access to any AI model",
    status: "archived",
    repositoryPhase: "worked",
    period: "Personal project",
    role: "Founder · CTO",
    description:
      "Teks is an AI Trust Layer, evolved from SMS-based tech that let anyone reach any AI model and get answers by text.",
    links: [
      {
        label: "Company",
        href: "https://www.linkedin.com/company/tekssmstoai",
      },
      {
        label: "Press — tech.eu",
        href: "https://tech.eu/2025/02/14/startup-teks-aims-to-service-the-3-45b-people-lacking-mobile-internet-access-globally/",
      },
    ],
    coverImage: "/projects/teks-app-icon.png",
    snapshots: ["/projects/teks-app-icon.png"],
    snapshotsObjectFit: "contain",
  },
  {
    slug: "takle",
    title: "takle.io",
    tagline: "Two-sided UGC marketplace — brands meet content creators",
    status: "acquired",
    repositoryPhase: "worked",
    period: "2022 — 2024",
    role: "CTO · Bubble / no-code delivery",
    description:
      "Takle was a two-sided user-generated content (UGC) marketplace: brands found and briefed creators; creators produced content and got paid — matchmaking, workflows, and payouts in one place. Technically demanding, full of lessons, and harder in practice than on paper. I led engineering and shipped complex Bubble-based products while the company iterated on product–market fit. The business was later acquired; I’m proud of what the team shipped and grateful for everyone who backed the journey. The product continues under new leadership with ongoing feature work on the Bubble stack.",
    links: [
      {
        label: "Acquisition announcement (LinkedIn)",
        href: "https://www.linkedin.com/posts/carlo-baltazar-canda-430207b8_exciting-news-takleio-has-been-acquired-activity-7181549091632431104-yS9F?utm_source=share&utm_medium=member_desktop&rcm=ACoAABjyiaQBQX5w5QR4cuExlO_KT5-Uq-L7J5I",
      },
      {
        label: "Company",
        href: "https://www.linkedin.com/company/takle-io",
      },
    ],
    coverImage: "/projects/takle-app-icon.png",
    snapshots: ["/projects/takle-app-icon.png"],
    snapshotsObjectFit: "contain",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
