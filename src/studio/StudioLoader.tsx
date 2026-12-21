"use client";
import {
  defaultEpisode,
  episodeEntries,
  getEpisodeBySlug,
} from "@/episodes/registry";
import { StudioApp } from "@/studio/StudioApp";

export function StudioLoader({ slug }: { slug?: string }) {
  const episode = (slug && getEpisodeBySlug(slug)) || defaultEpisode;

  return (
    <StudioApp
      key={episode.slug}
      episode={episode}
      entries={episodeEntries}
    />
  );
}
