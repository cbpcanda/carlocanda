import Image from "next/image";
import Link from "next/link";
import type { FeaturedEvent } from "@/types/event";

export interface AppearanceCardProps {
  event: FeaturedEvent;
}

export function AppearanceCard({ event }: AppearanceCardProps) {
  const external = event.link?.href;
  const className =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-zinc-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700";

  const body = (
    <>
      <div className="relative aspect-[1200/630] w-full bg-zinc-100 dark:bg-zinc-800">
        {event.image ? (
          <Image
            src={event.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 260px"
            className="object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {event.dateLabel}
          {event.location ? ` · ${event.location}` : ""}
        </p>
        <p className="font-display mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-zinc-950 group-hover:text-teal-700 dark:text-zinc-50 dark:group-hover:text-teal-400">
          {event.title}
        </p>
      </div>
    </>
  );

  if (external) {
    return (
      <a
        href={external}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return (
    <Link href="/features" className={className}>
      {body}
    </Link>
  );
}
