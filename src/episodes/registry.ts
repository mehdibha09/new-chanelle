import type { EpisodeDefinition } from "../engine/types.ts";
import { episode as EP001 } from "./EP001-bridge-from-scratch/index.ts";

export const episodes: EpisodeDefinition[] = [EP001];
export const defaultEpisode: EpisodeDefinition = EP001;

export function getEpisodeBySlug(slug: string): EpisodeDefinition | undefined {
  return episodes.find((episode) => episode.slug === slug);
}
