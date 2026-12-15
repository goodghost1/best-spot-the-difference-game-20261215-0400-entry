// The six watches of EMBER LOOKOUT: 6 scenes, 10 differences each, 60 in all.
import { harbourDawn, fishDock } from "./scenes-harbour.js";
import { nightMarket, lanternFestival } from "./scenes-town.js";
import { lighthouseInterior, stormNight } from "./scenes-keeper.js";

export const SCENES = [harbourDawn, nightMarket, lighthouseInterior,
  fishDock, lanternFestival, stormNight];
export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.diffs.length, 0);
export const HINTS_PER_RUN = 3;
