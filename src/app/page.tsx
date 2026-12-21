import { redirect } from "next/navigation";
import type { Metadata } from "next";
import {
  defaultEpisode,
  episodeEntries,
  getEpisodeBySlug,
} from "@/episodes/registry";
import { StudioLoader } from "@/studio/StudioLoader";

type StudioParams = { episode?: string | string[] };

function episodeSlug(params: StudioParams) {
  return Array.isArray(params.episode) ? params.episode[0] : params.episode;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<StudioParams>;
}): Promise<Metadata> {
  const slug = episodeSlug(await searchParams);
  const episode = (slug && getEpisodeBySlug(slug)) || defaultEpisode;

  return {
    title: episode.studio.documentTitle,
    description: episode.studio.documentDescription,
  };
}

export default async function Studio({
  searchParams,
}: {
  searchParams: Promise<StudioParams>;
}) {
  const slug = episodeSlug(await searchParams);
  const legacy = slug
    ? episodeEntries.find(
        (entry) => entry.kind === "legacy" && entry.slug === slug,
      )
    : undefined;

  if (legacy) redirect(legacy.href);

  return <StudioLoader slug={slug} />;
}
