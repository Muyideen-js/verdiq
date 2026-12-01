import type { Category } from "./markets";

/** Debates waiting for enough backing to go live. Demo data. */
export interface Proposal {
  id: string;
  question: string;
  category: Category;
  outcomes: number;
  funded: number;
  target: number;
  backers: number;
  score: "Good" | "Medium";
  by: string;
  hoursAgo: number;
}

const T = 1000;

export const PROPOSALS: Proposal[] = [
  { id: "p-first-scorer", question: "Who scores first in the next derby?", category: "Sports", outcomes: 4, funded: 118, target: T, backers: 3, score: "Good", by: "goatpicker", hoursAgo: 71 },
  { id: "p-best-keeper", question: "Best goalkeeper of the last ten years?", category: "Sports", outcomes: 5, funded: 64, target: T, backers: 1, score: "Medium", by: "verdiqhq", hoursAgo: 96 },
  { id: "p-sequel", question: "Should game sequels change the formula?", category: "Gaming", outcomes: 2, funded: 52, target: T, backers: 2, score: "Medium", by: "savefile", hoursAgo: 9 },
  { id: "p-comeback", question: "Which comeback in sport inspired you most?", category: "Sports", outcomes: 3, funded: 40, target: T, backers: 1, score: "Medium", by: "couchscout", hoursAgo: 12 },
  { id: "p-docuseries", question: "Do sports docuseries tell the real story?", category: "Culture", outcomes: 2, funded: 22, target: T, backers: 1, score: "Medium", by: "crateDigger", hoursAgo: 0.2 },
  { id: "p-shots", question: "Is shooting from distance a lost art?", category: "Sports", outcomes: 2, funded: 0, target: T, backers: 0, score: "Good", by: "dailydebater", hoursAgo: 70 },
  { id: "p-anime-film", question: "Anime films or anime series: better storytelling?", category: "Culture", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "kpopquant", hoursAgo: 0.1 },
  { id: "p-best-club", question: "Best-run football club right now?", category: "Sports", outcomes: 5, funded: 0, target: T, backers: 0, score: "Medium", by: "verdiqhq", hoursAgo: 92 },
  { id: "p-superhero", question: "Which superhero universe tells better stories?", category: "Culture", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "nightowlalpha", hoursAgo: 13 },
  { id: "p-sitcom", question: "Which sitcom has aged the best?", category: "Culture", outcomes: 5, funded: 0, target: T, backers: 0, score: "Medium", by: "coldtakes", hoursAgo: 26 },
  { id: "p-pixel", question: "Pixel art or 3D: the better indie style?", category: "Gaming", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "pixelpilgrim", hoursAgo: 2 },
  { id: "p-wallet", question: "Best wallet for someone new to crypto?", category: "Crypto", outcomes: 4, funded: 0, target: T, backers: 0, score: "Good", by: "verdiqhq", hoursAgo: 99 },
  { id: "p-ref", question: "Should football use full-time VAR?", category: "Sports", outcomes: 3, funded: 0, target: T, backers: 0, score: "Good", by: "basedtake", hoursAgo: 25 },
  { id: "p-beach", question: "Beach holiday or city break?", category: "Lifestyle", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "slowlane", hoursAgo: 23 },
  { id: "p-dance", question: "Which dance style says the most about a culture?", category: "Culture", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "afrobeatbull", hoursAgo: 49 },
  { id: "p-remote-meet", question: "Are in-person offsites worth the cost?", category: "Business", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "deskless", hoursAgo: 4 },
  { id: "p-stadium", question: "Which derby has the loudest stadium?", category: "Sports", outcomes: 2, funded: 0, target: T, backers: 0, score: "Medium", by: "lagosledger", hoursAgo: 0.18 },
  { id: "p-ai-art", question: "Should AI art be allowed in competitions?", category: "Tech", outcomes: 2, funded: 0, target: T, backers: 0, score: "Good", by: "chainphilosopher", hoursAgo: 31 },
];
