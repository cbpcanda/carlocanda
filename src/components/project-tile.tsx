import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";
import type { Project } from "@/types/project";

function websiteHref(project: Project): string | undefined {
  return project.links.find((l) => l.label === "Website")?.href;
}

export interface ProjectTileProps {
  project: Project;
}

export function ProjectTile({ project }: ProjectTileProps) {
  const external = websiteHref(project);
  const isPaused = project.status === "paused";
  const href = external ?? `/projects/${project.slug}`;

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-zinc-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <div className="flex items-start gap-3">
        <div className="relative size-10 shrink-0 overflow-hidden rounded-xl bg-zinc-50 ring-1 ring-zinc-200/80 dark:bg-zinc-950 dark:ring-zinc-800">
          <Image
            src={project.coverImage}
            alt=""
            fill
            sizes="40px"
            className="object-contain p-1"
          />
        </div>
        <h3 className="font-display min-w-0 flex-1 pt-2 text-base font-semibold leading-tight text-zinc-950 group-hover:text-teal-700 dark:text-zinc-50 dark:group-hover:text-teal-400">
          {project.title}
        </h3>
        <div className="flex shrink-0 items-center gap-1.5 pt-1.5">
          {project.isClientWork ? (
            <span className="inline-flex items-center rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-medium text-sky-800 ring-1 ring-inset ring-sky-500/25 dark:text-sky-200">
              Client
            </span>
          ) : null}
          {project.repositoryPhase === "upcoming" && !isPaused ? (
            <span className="inline-flex items-center rounded-full bg-zinc-500/15 px-2.5 py-0.5 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-zinc-500/20 dark:text-zinc-300">
              Soon
            </span>
          ) : (
            <StatusBadge status={project.status} />
          )}
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-snug text-zinc-600 dark:text-zinc-400">
        {project.tagline}
      </p>
      <div className="mt-auto flex justify-end pt-4 text-xs text-zinc-500 dark:text-zinc-400">
        <span
          aria-hidden
          className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-700 dark:group-hover:text-teal-400"
        >
          {external ? "↗" : "→"}
        </span>
      </div>
    </Link>
  );
}
