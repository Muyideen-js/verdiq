import { pick } from "../lib/random";
import { HANDLES } from "./people";
import type { Market } from "./markets";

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
