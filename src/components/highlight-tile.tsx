import { EventParticipationBadges } from "@/components/event-participation-badges";
import type { FeaturedEvent } from "@/types/event";

export interface HighlightTileProps {
  event: FeaturedEvent;
}

export function HighlightTile({ event }: HighlightTileProps) {
  const body = (
    <>
      <EventParticipationBadges event={event} />
      <p className="font-display mt-3 line-clamp-2 text-sm font-semibold leading-snug text-zinc-950 group-hover:text-teal-700 dark:text-zinc-50 dark:group-hover:text-teal-400">
        {event.title}
      </p>
      <p className="mt-auto pt-3 text-xs text-zinc-500 dark:text-zinc-400">
        {event.dateLabel}
        {event.link ? <span aria-hidden> ↗</span> : null}
      </p>
    </>
  );

  const className =
    "group flex h-full flex-col rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-200/70 transition-colors dark:bg-zinc-950/60 dark:ring-zinc-800";

  if (!event.link) {
    return <div className={className}>{body}</div>;
  }

  return (
    <a
      href={event.link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} hover:bg-white hover:ring-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:hover:bg-zinc-900 dark:hover:ring-zinc-700`}
    >
      {body}
    </a>
  );
}
