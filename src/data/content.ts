import { CONFIG } from "../config";
import { CHAIN } from "../lib/ca";

const T = `$${CONFIG.ticker}`;

export const FAQ = [
  {
    q: `What is ${CONFIG.brandName}?`,
    a: `${CONFIG.brandName} is an Opinion Market: a place to trade the arguments no referee can settle. Prediction markets ask "will this happen?"; ${CONFIG.brandName} asks "who's right?". Back your view on music, sport, tech, culture and everything people argue about.`,
  },
  {
    q: "What is an Opinion Market?",
    a: `A market for subjective questions like "greatest footballer ever?" or "best album of the decade?", where no official result exists. Prediction markets need a future event with a checkable answer; Opinion Markets are settled by the crowd. ${CONFIG.brandName} is built for exactly that.`,
  },
  {
    q: "How do Opinion Markets resolve?",
    a: "There's no oracle and no judge. Each outcome has a price that moves as people trade. When one outcome holds at least 60% through the closing window, the market locks it in as the winner. Sustained conviction settles it, not one lucky moment.",
  },
  {
    q: `Is ${CONFIG.brandName} gambling?`,
    a: "No. There's no house and no random draw. You trade a view you can research and argue for, against other people, and you can exit your position any time before a market settles. Results come from the crowd's sustained conviction, not chance.",
  },
  {
    q: "How do I get paid?",
    a: `A small fee on every trade fills the market's prize pool. When the market settles, backers of the winning outcome split that pool by stake, and the losing side funds the payout. Winnings go straight to your own wallet.`,
  },
  {
    q: "How do market creators and early backers earn?",
    a: "A slice of every trade's fee goes to the people who backed a debate early, split by how much each one put in. The busier a market gets, the more its early backers earn, including the creator. When a market settles, the winning take becomes an Opinion Stock, and its holders share its trading fees.",
  },
  {
    q: `What are ${CONFIG.brandName}'s fees?`,
    a: `${CONFIG.protocolFeePct}% per trade (a placeholder until launch). It isn't lost: it fills prize pools and rewards early backers, so it flows back to the people trading. There's no house edge.`,
  },
  {
    q: "Do I need crypto experience or a wallet?",
    a: "Not to look around. Every market, chart and leaderboard is open right now without connecting anything. A wallet is only needed to trade once markets go live.",
  },
  {
    q: `What blockchain is ${CONFIG.brandName} built on?`,
    a: `${CHAIN.name}, chosen for fast confirmations and low fees (paid in ${CHAIN.gas}), so a five-dollar trade makes sense. Your funds stay in your own wallet.`,
  },
  {
    q: `How is ${CONFIG.brandName} different from Polymarket or Kalshi?`,
    a: `Prediction markets need a future event with a checkable answer and an oracle to report it. ${CONFIG.brandName} is for the questions with no official answer, like who the greatest is or what's overrated, and the crowd's sustained conviction settles them. No oracle, no referee.`,
  },
  {
    q: `Is ${CONFIG.brandName} safe? Has it been audited?`,
    a: "Before launch nothing here touches real funds: everything shown is demo data. Settlement is designed to run on-chain with no one able to tip a result, and the audit details will be published alongside the contract address.",
  },
  {
    q: `What does ${T} do?`,
    a: `${T} is the protocol token. Stake it on debates, earn a share of protocol fees and unlock premium debates. Part of every fee buys back and burns ${T}.`,
  },
  {
    q: "When does it launch?",
    a: `${T} launches fairly on ${CHAIN.name}${CHAIN.launchpad ? ` via ${CHAIN.launchpad.name}` : ""}, with no presale and no team allocation. Follow us on X for the exact time; the contract address appears on this site the moment it's live.`,
  },
  {
    q: "What happens to the demo data at launch?",
    a: "Everything shown before launch is demo data that illustrates the product. At launch, markets, pools and leaderboards switch to live on-chain activity.",
  },
];

export const UTILITY = [
  { title: "Stake to back debates", body: `Use ${T} as stake on any debate and get boosted payout weight versus stablecoin stakes.`, icon: "coins" },
  { title: "Earn from every settled pool", body: `Holders who stake ${T} receive a share of the protocol fee from every debate that settles.`, icon: "pie" },
  { title: `Fees buy back & burn ${T}`, body: `Half of all protocol fees market-buy ${T} and send it to the burn address. Supply only goes down.`, icon: "flame" },
  { title: "Create premium debates", body: `Holding ${T} unlocks premium debates: featured placement, custom durations and creator fee share.`, icon: "crown" },
];

export const DOCS = [
  {
    id: "overview",
    title: "Overview",
    body: [
      `${CONFIG.brandName} is an Opinion Market on ${CHAIN.name}: a market for the debates no referee can settle. Prediction markets ask what will happen; ${CONFIG.brandName} asks what people actually believe, and lets them back it.`,
      "There is no oracle and no resolution committee. Each outcome has a price that moves as people trade, and sustained crowd conviction decides the winner.",
    ],
  },
  {
    id: "proposals",
    title: "Proposals",
    body: [
      "Anyone can propose a debate: a question, two to five outcomes, a category and optional context. A proposal goes live once backers fund it to its target.",
      "Backing a proposal early is how you share in its future volume: a slice of every trade's fee goes to early backers, split by how much each one put in.",
    ],
  },
  {
    id: "settlement",
    title: "Settlement",
    body: [
      "Each outcome's price is its share of the total stake, so the percentages always add up to 100.",
      "A market settles when one outcome holds at least 60% through the closing window, so a late spike can't fake a result. If no side holds the line by the deadline, the side leading at the close wins.",
      `Backers of the winning outcome split the prize pool by stake. The pool is filled by a ${CONFIG.protocolFeePct}% fee on every trade, and the losing side funds the payout.`,
    ],
  },
  {
    id: "stocks",
    title: "Opinion Stocks",
    body: [
      "When a market settles, the winning take is minted as an Opinion Stock with its own price, chart and holders. Part of the pool seeds its liquidity.",
      "Winning backers receive stock in proportion to their stake and how early they backed. Holders earn a share of the stock's trading fees for as long as it trades.",
    ],
  },
  {
    id: "live",
    title: "Live debates",
    body: ["Live events (finals, keynotes, award nights) open short debates that run while the event happens. They settle on the same rules as every other market."],
  },
  {
    id: "fees",
    title: "Fees",
    body: [
      `A ${CONFIG.protocolFeePct}% fee applies to each trade and Opinion Stock swap. It fills prize pools and rewards early backers; the protocol share is split ${CONFIG.feeSplit.map((f) => `${f.pct}% ${f.label.toLowerCase()}`).join(", ")}.`,
      "Fee parameters shown here are design placeholders and will be published on-chain at launch.",
    ],
  },
  {
    id: "token",
    title: `${T} token`,
    body: [
      `${T} has a fixed supply of ${CONFIG.totalSupply.toLocaleString("en-US")} and launches on ${CHAIN.name} as a ${CONFIG.launchType.toLowerCase()}. Team allocation: ${CONFIG.teamAllocation}.`,
      `Stake it on debates, earn a share of protocol fees, and unlock premium debates. Part of every fee buys back and burns ${T}.`,
    ],
  },
  {
    id: "risk",
    title: "Risk disclosure",
    body: [
      "Opinion Markets carry risk. Prices move with the crowd, and you can lose the full amount you stake. Only stake what you can afford to lose.",
      `Nothing on this site is financial advice. ${T} is a utility token with no promise of value.`,
    ],
  },
  {
    id: "demo",
    title: "Demo notice",
    body: [
      "Everything shown before launch is demo data: markets, prices, pools, traders and leaderboards illustrate how the product works and are not on-chain activity.",
      "At launch the app switches to live data and the contract address appears on this site.",
    ],
  },
];
