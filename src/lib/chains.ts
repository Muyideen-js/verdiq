/**
 * The chains a launch can run on. CONFIG.chain picks one; every chain
 * mention on the site (name, gas token, launchpad, explorer, chart links,
 * address format, wallets) reads from here, so switching chain is one line.
 *
 * Links take the contract address. Elysium has no public mainnet block
 * explorer yet, so its "explorer" is its token page on GMGN; check the link
 * once the token is live and override in CONFIG if it moves.
 */

export interface Wallet {
  name: string;
  icon: string;
  tag?: string;
}

export interface Chain {
  key: ChainKey;
  name: string;
  gas: string;
  /** Address format, for the hint under an empty CA. */
  addressKind: "evm" | "solana";
  launchpad?: { name: string; url: (ca: string) => string };
  explorer: { name: string; url: (ca: string) => string };
  chart: { name: string; url: (ca: string) => string };
  wallets: Wallet[];
}

export type ChainKey = "solana" | "bnb" | "elysium";

/* Official wallet icons, as shipped in each wallet's own adapter/connector package. */
const SOLANA_WALLETS: Wallet[] = [
  { name: "Phantom", icon: "/wallets/phantom.svg", tag: "Popular" },
  { name: "Solflare", icon: "/wallets/solflare.svg" },
  { name: "Backpack", icon: "/wallets/backpack.png" },
];
const EVM_WALLETS: Wallet[] = [
  { name: "MetaMask", icon: "/wallets/metamask.svg", tag: "Popular" },
  { name: "Rabby", icon: "/wallets/rabby.svg" },
  { name: "OKX Wallet", icon: "/wallets/okx.svg" },
];

export const CHAINS: Record<ChainKey, Chain> = {
  solana: {
    key: "solana",
    name: "Solana",
    gas: "SOL",
    addressKind: "solana",
    launchpad: { name: "pump.fun", url: (ca) => `https://pump.fun/coin/${ca}` },
    explorer: { name: "Solscan", url: (ca) => `https://solscan.io/token/${ca}` },
    chart: { name: "DexScreener", url: (ca) => `https://dexscreener.com/solana/${ca}` },
    wallets: SOLANA_WALLETS,
  },
  bnb: {
    key: "bnb",
    name: "BNB Chain",
    gas: "BNB",
    addressKind: "evm",
    launchpad: { name: "four.meme", url: (ca) => `https://four.meme/token/${ca}` },
    explorer: { name: "BscScan", url: (ca) => `https://bscscan.com/token/${ca}` },
    chart: { name: "DexScreener", url: (ca) => `https://dexscreener.com/bsc/${ca}` },
    wallets: EVM_WALLETS,
  },
  elysium: {
    key: "elysium",
    name: "Elysium",
    gas: "HYPE",
    addressKind: "evm",
    explorer: { name: "GMGN", url: (ca) => `https://gmgn.ai/elysium/token/${ca}` },
    chart: { name: "GMGN chart", url: (ca) => `https://gmgn.ai/elysium/token/${ca}` },
    wallets: EVM_WALLETS,
  },
};
