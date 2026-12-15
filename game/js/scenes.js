// The twelve watches of EMBER LOOKOUT: 12 scenes, 10 differences each,
// 120 in all, and one lying cat. Clearing a scene earns one of Sable's
// twelve tells for the casebook (G).
import { harbourDawn, fishDock } from "./scenes-harbour.js";
import { nightMarket, lanternFestival } from "./scenes-town.js";
import { lighthouseInterior, stormNight } from "./scenes-keeper.js";
import { tidePools, theFerry, chandlery, regattaDay, fogBell, dawnReturn }
  from "./scenes-extra.js";

export const SCENES = [harbourDawn, nightMarket, lighthouseInterior,
  fishDock, lanternFestival, stormNight, tidePools, theFerry, chandlery,
  regattaDay, fogBell, dawnReturn];
export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.diffs.length, 0);

// One tell per scene, unlocked in the casebook as each watch is cleared.
export const TELLS = [
  "Tell 1: Sable always sits where the last change is.",
  "Tell 2: her tail stops moving near a market stall she touched.",
  "Tell 3: she never looks at the logbook she rewrote.",
  "Tell 4: fish scales on her chin mean the count is wrong.",
  "Tell 5: she hums when a lantern string is one light short.",
  "Tell 6: in a storm she hides under the thing she moved.",
  "Tell 7: wet paw prints circle the pool she edited.",
  "Tell 8: she boards ferries before the sign is painted.",
  "Tell 9: rope fibres on her whiskers betray the chandlery.",
  "Tell 10: she judges regattas she has already rigged.",
  "Tell 11: the fog bell rings softer after her visits.",
  "Tell 12: at dawn she wears the evidence as a bow.",
];
