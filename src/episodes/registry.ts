import type { EpisodeDefinition } from "../engine/types.ts";
import { episode as EP001 } from "./EP001-bridge-from-scratch/index.ts";
import { episode as EP002 } from "./EP002-tunnel-through-earth/index.ts";

export const episodes: EpisodeDefinition[] = [EP001, EP002];
export const defaultEpisode: EpisodeDefinition = EP001;

export type EpisodeEntryKind = "native" | "legacy";

export interface EpisodeEntry {
  slug: string;
  label: string;
  title: string;
  kind: EpisodeEntryKind;
  href: string;
}

const legacyEpisodes: EpisodeEntry[] = [
  {
    slug: "EP002-tunnel-through-earth",
    label: "EP. 002",
    title: "نفق عبر الأرض",
    kind: "legacy",
    href: "/ep002",
  },
];

export const episodeEntries: EpisodeEntry[] = [
  ...episodes.map((episode) => ({
    slug: episode.slug,
    label: episode.standalone.epLabel,
    title: episode.title,
    kind: "native" as const,
    href: `/?episode=${encodeURIComponent(episode.slug)}`,
  })),
  ...legacyEpisodes.filter(
    (entry) => !episodes.some((episode) => episode.slug === entry.slug),
  ),
];

export function getEpisodeBySlug(slug: string): EpisodeDefinition | undefined {
  return episodes.find((episode) => episode.slug === slug);
}
