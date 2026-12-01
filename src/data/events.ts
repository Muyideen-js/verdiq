import type { Category } from "./markets";

/** Live-event debates (proposals open while something is happening). Demo data. */
export interface LiveEvent {
  id: string;
  title: string;
  category: Category;
  group: string;
  /** Minutes from now; negative = already ended. */
  startsIn: number;
  proposals: number;
}

export const EVENT_GROUPS = [
  { head: "Trending", items: ["Football", "Basketball", "Esports"] },
  { head: "Sports", items: ["Football", "Basketball", "Tennis", "Combat", "Motorsport", "Athletics"] },
  { head: "Culture", items: ["Awards", "Music", "Film & TV"] },
  { head: "Tech", items: ["Keynotes", "Launches"] },
];

export const EVENTS: LiveEvent[] = [
  { id: "e-keynote", title: "Flagship phone keynote", category: "Tech", group: "Keynotes", startsIn: 86, proposals: 5 },
  { id: "e-awards", title: "Music awards night", category: "Culture", group: "Awards", startsIn: 116, proposals: 4 },
  { id: "e-final", title: "Continental cup final", category: "Sports", group: "Football", startsIn: 207, proposals: 6 },
  { id: "e-derby", title: "City derby: North vs South", category: "Sports", group: "Football", startsIn: 716, proposals: 3 },
  { id: "e-esports", title: "Esports world finals: day 2", category: "Gaming", group: "Esports", startsIn: 1346, proposals: 4 },
  { id: "e-hoops", title: "Basketball rivalry night", category: "Sports", group: "Basketball", startsIn: 2050, proposals: 3 },
  { id: "e-launch", title: "Indie game showcase", category: "Gaming", group: "Launches", startsIn: 2110, proposals: 3 },
  { id: "e-fight", title: "Title fight: main card", category: "Sports", group: "Combat", startsIn: 2880, proposals: 5 },
  { id: "e-premiere", title: "Season finale premiere", category: "Culture", group: "Film & TV", startsIn: 3170, proposals: 3 },
  { id: "e-gp", title: "Night race grand prix", category: "Sports", group: "Motorsport", startsIn: -620, proposals: 2 },
  { id: "e-open", title: "Tennis open: semi-final", category: "Sports", group: "Tennis", startsIn: -1440, proposals: 3 },
  { id: "e-summit", title: "Founder summit closing talk", category: "Business", group: "Keynotes", startsIn: -1700, proposals: 1 },
  { id: "e-track", title: "Sprint championship final", category: "Sports", group: "Athletics", startsIn: -2600, proposals: 4 },
  { id: "e-chart", title: "Album release week chart", category: "Culture", group: "Music", startsIn: -2900, proposals: 6 },
];
