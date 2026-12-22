import type {
  EpisodeDefinition,
  NarrationManifest,
} from "../../engine/types.ts";
import meta from "./episode.json";
import narrationData from "./narration.json";
import layoutData from "./layout.json";
import { scenes } from "./scenes/index.ts";
import { createAudio } from "./sound.ts";
import coverArt from "./assets/poster.png";
import poster from "./assets/poster.png";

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
  soundtrack: createAudio,
};
