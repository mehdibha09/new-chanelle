import type { EpisodeDefinition, NarrationManifest } from "../../engine/types.ts";
import meta from "./episode.json";
import narrationData from "./narration.json";
import coverArt from "./assets/canyon.jpg";
import poster from "./assets/cover.jpg";
import layoutData from "./layout.json";
import { scenes } from "./scenes/index.ts";

export const episode: EpisodeDefinition = {
  ...(meta as EpisodeDefinition),
  narration: narrationData as unknown as NarrationManifest,
  layout: layoutData as EpisodeDefinition["layout"],
  scenes,
  assets: {
    font: "./assets/cairo.woff2",
    coverArt,
    poster,
  },
};
