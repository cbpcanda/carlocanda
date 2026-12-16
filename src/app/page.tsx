import Image from "next/image";
import Link from "next/link";
import { AppearanceCard } from "@/components/appearance-card";
import { HighlightTile } from "@/components/highlight-tile";
import {
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons";
import { ProjectTile } from "@/components/project-tile";
import { eventsSortedNewestFirst } from "@/data/events";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import type { Project } from "@/types/project";

const phaseRank: Record<Project["repositoryPhase"], number> = {
  working: 0,
  upcoming: 1,
  worked: 2,
};

const statusRank: Record<Project["status"], number> = {
  live: 0,
  "in-progress": 1,
  acquired: 2,
  paused: 3,
  archived: 4,
};

const sortedProjects = [...projects].sort(
  (a, b) =>
    phaseRank[a.repositoryPhase] - phaseRank[b.repositoryPhase] ||
    statusRank[a.status] - statusRank[b.status],
);

const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-offset-zinc-950";

const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-offset-zinc-950";

const iconLink =
  "inline-flex size-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50";

export default function Home() {
  const events = eventsSortedNewestFirst();
  const highlights = events
    .filter(
      (e) =>
        e.kind === "highlight" || e.kind === "press" || e.kind === "feature",
    )
    // Milestones (Slush, the Takle acquisition) first, then press/features.
    .sort((a, b) => Number(b.kind === "highlight") - Number(a.kind === "highlight"))
    .slice(0, 4);
  const talks = events.filter((e) => e.speaker && e.joined);
  const recentTalks = talks.slice(0, 3);

  const shippedCount = projects.filter(
    (p) => p.status === "live" || p.status === "acquired",
  ).length;
  const acquiredCount = projects.filter((p) => p.status === "acquired").length;
  const linkedIn =
    site.social.find((s) => s.label === "LinkedIn") ?? site.social[0];

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-6 sm:pt-14 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-10 lg:self-start">
          <div className="relative size-[88px] overflow-hidden rounded-full shadow-[0_0_0_4px_rgb(255_255_255),0_0_0_6px_rgb(45_212_191/0.35),0_10px_30px_-8px_rgb(20_184_166/0.45)] dark:shadow-[0_0_0_4px_rgb(9_9_11),0_0_0_6px_rgb(45_212_191/0.3),0_10px_30px_-8px_rgb(20_184_166/0.35)]">
            <Image
              src="/carlo-canda.png"
              alt={site.name}
              width={88}
              height={88}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-zinc-950 lg:text-[40px] dark:text-zinc-50">
            {site.name}
          </h1>
          <p className="font-display mt-5 text-xl font-semibold leading-snug text-zinc-950 lg:text-[22px] dark:text-zinc-50">
            {site.hook.lead}
          </p>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {site.hook.sub}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <strong className="font-semibold text-zinc-950 dark:text-zinc-50">
              {shippedCount}
            </strong>{" "}
            products shipped ·{" "}
            <strong className="font-semibold text-zinc-950 dark:text-zinc-50">
              {acquiredCount}
            </strong>{" "}
            acquired ·{" "}
            <strong className="font-semibold text-zinc-950 dark:text-zinc-50">
              {talks.length}
            </strong>{" "}
            talks given
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={linkedIn.href}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              Follow on LinkedIn
            </a>
            <a href={`mailto:${site.contact.email}`} className={secondaryButton}>
              Email me
            </a>
          </div>

          <ul className="-ml-2 mt-5 flex items-center gap-1">
            <li>
              <a
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={iconLink}
              >
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                aria-label={`Email ${site.contact.email}`}
                className={iconLink}
              >
                <MailIcon />
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.contact.phoneTel}`}
                aria-label={`Call ${site.contact.phoneLabel}`}
                className={iconLink}
              >
                <PhoneIcon />
              </a>
            </li>
            <li>
              <a
                href={site.company.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={site.company.label}
                className={iconLink}
              >
                <GlobeIcon />
              </a>
            </li>
            <li className="ml-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span aria-hidden="true">🇵🇭</span> {site.location}
            </li>
          </ul>
        </aside>

        {/* Content */}
        <div className="mt-14 min-w-0 lg:mt-0">
          <section aria-labelledby="projects-heading">
            <div className="flex items-baseline justify-between gap-4 border-b border-zinc-200 pb-3 dark:border-zinc-800">
              <h2
                id="projects-heading"
                className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                Projects
              </h2>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                {projects.length}
              </span>
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {sortedProjects.map((p) => (
                <li key={p.slug}>
                  <ProjectTile project={p} />
                </li>
              ))}
            </ul>
          </section>

          {recentTalks.length > 0 ? (
            <section aria-labelledby="talks-heading" className="mt-14">
              <div className="flex items-baseline justify-between gap-4 border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <h2
                  id="talks-heading"
                  className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  Talks
                </h2>
                <Link
                  href="/features"
                  aria-label="All talks"
                  className="rounded text-sm text-zinc-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                  All →
                </Link>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recentTalks.map((e) => (
                  <li key={e.slug}>
                    <AppearanceCard event={e} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {highlights.length > 0 ? (
            <section
              aria-labelledby="highlights-heading"
              className="mt-14 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2
                  id="highlights-heading"
                  className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  Highlights
                </h2>
                <Link
                  href="/features"
                  aria-label="All highlights"
                  className="rounded text-sm text-zinc-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                  All →
                </Link>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((e) => (
                  <li key={e.slug}>
                    <HighlightTile event={e} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section
            aria-labelledby="cta-heading"
            className="mt-14 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2
              id="cta-heading"
              className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Building something too?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              I post what I&apos;m shipping on LinkedIn. Always up for trading
              notes with other builders.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                Follow on LinkedIn
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className={secondaryButton}
              >
                Email me
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
