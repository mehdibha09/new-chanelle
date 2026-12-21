import { redirect } from "next/navigation";
import { episodeEntries } from "@/episodes/registry";
import { StudioLoader } from "@/studio/StudioLoader";

export default async function Studio({
  searchParams,
}: {
  searchParams: Promise<{ episode?: string | string[] }>;
}) {
  const { episode } = await searchParams;
  const slug = Array.isArray(episode) ? episode[0] : episode;
  const legacy = slug
    ? episodeEntries.find(
        (entry) => entry.kind === "legacy" && entry.slug === slug,
      )
    : undefined;

  if (legacy) redirect(legacy.href);

  return <StudioLoader slug={slug} />;
}
