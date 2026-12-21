"use client";
import { defaultEpisode } from "@/episodes/registry";
import { StudioApp } from "@/studio/StudioApp";

export default function Studio() {
  return <StudioApp episode={defaultEpisode} />;
}
