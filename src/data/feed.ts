import { pick } from "../lib/random";
import { HANDLES } from "./people";
import type { Market } from "./markets";
import type { OpinionStock } from "./stocks";

export interface Backer {
  id: string;
  handle: string;
  side: "A" | "B";
  amount: number;
  ts: number;
}

let uid = 0;
const nextId = () => `${Date.now()}-${uid++}`;

const amount = () => {
  const r = Math.random();
  if (r > 0.95) return Math.round(2_000 + Math.random() * 8_000);
  if (r > 0.75) return Math.round(300 + Math.random() * 1_700);
  return Math.round(10 + Math.random() * 290);
};

export function randomBacker(m: Market, ts = Date.now()): Backer {
  return { id: nextId(), handle: pick(HANDLES), side: Math.random() * 100 < m.pctA ? "A" : "B", amount: amount(), ts };
}

export function seedBackers(m: Market, n = 8): Backer[] {
  return Array.from({ length: n }, (_, i) => randomBacker(m, Date.now() - (i + 1) * (20_000 + Math.random() * 60_000)));
}

export type ActivityKind = "backed" | "bought" | "sold" | "created" | "claimed" | "minted";

export interface Activity {
  id: string;
  kind: ActivityKind;
  handle: string;
  amount: number;
  target: string;
  side?: string;
  href: string;
  ts: number;
}

export function randomActivity(markets: Market[], stocks: OpinionStock[], ts = Date.now()): Activity {
  const roll = Math.random();
  const handle = pick(HANDLES);
  if (roll < 0.55) {
    const m = pick(markets);
    const sideA = Math.random() * 100 < m.pctA;
    return { id: nextId(), kind: "backed", handle, amount: amount(), target: m.question, side: sideA ? m.a : m.b, href: `/market/${m.id}`, ts };
  }
  if (roll < 0.8) {
    const s = pick(stocks);
    return { id: nextId(), kind: Math.random() > 0.4 ? "bought" : "sold", handle, amount: amount(), target: `$${s.ticker}`, href: "/stocks", ts };
  }
  if (roll < 0.9) {
    const s = pick(stocks);
    return { id: nextId(), kind: "claimed", handle, amount: Math.round(5 + Math.random() * 400), target: `$${s.ticker} LP fees`, href: "/stocks", ts };
  }
  const m = pick(markets);
  return { id: nextId(), kind: "created", handle, amount: Math.round(50 + Math.random() * 950), target: `a ${m.category} debate`, href: "/markets", ts };
}

export interface Comment {
  handle: string;
  side: "A" | "B";
  text: string;
  likes: number;
  minsAgo: number;
}

const TEMPLATES_A = [
  "Not even close. {A} has had this locked for a while, and the stake is just catching up.",
  "Loaded more on {A}. The {B} crowd is loud but the money says otherwise.",
  "Every time {B} gets a narrative pump, I buy more {A}. Easy.",
];
const TEMPLATES_B = [
  "{B} at these odds is free money. The crowd is overreacting to the headlines.",
  "Contrarian bag on {B}. When this settles, that Opinion Stock is going to rip.",
  "People forget how fast sentiment flips. Sitting on {B} until close.",
];
const NEUTRAL = ["Wild how much this split moved in 24h. Watching the last hours closely.", "Best debate on the board right now. The comments are better than the timeline."];

export function makeComments(m: Market): Comment[] {
  const fill = (s: string) => s.replace(/\{A\}/g, m.a).replace(/\{B\}/g, m.b);
  return [
    { handle: HANDLES[(m.id.length * 3) % HANDLES.length], side: "A", text: fill(TEMPLATES_A[0]), likes: 214, minsAgo: 4 },
    { handle: HANDLES[(m.id.length * 5) % HANDLES.length], side: "B", text: fill(TEMPLATES_B[0]), likes: 167, minsAgo: 11 },
    { handle: HANDLES[(m.id.length * 7) % HANDLES.length], side: "A", text: fill(TEMPLATES_A[1]), likes: 98, minsAgo: 26 },
    { handle: HANDLES[(m.id.length * 11) % HANDLES.length], side: "B", text: fill(TEMPLATES_B[1]), likes: 73, minsAgo: 48 },
    { handle: HANDLES[(m.id.length * 13) % HANDLES.length], side: m.pctA > 50 ? "A" : "B", text: NEUTRAL[m.id.length % 2], likes: 41, minsAgo: 95 },
  ];
}
