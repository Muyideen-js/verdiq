import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { Bookmark, CheckCircle2, Gift, Rocket, Share2, Smartphone, Sprout, Trophy } from "lucide-react";
import { CONFIG } from "../config";
import { CHAIN } from "../lib/ca";
import { useLive } from "../lib/live";
import { XIcon } from "../components/CABlock";
import { AppPreview } from "../components/landing/AppPreview";
import { MarketCard } from "../components/app/Cards";
import { TokenomicsSection } from "../components/TokenomicsSection";
import { Faq } from "../components/Faq";
import { HalftonePortrait } from "../components/landing/HalftonePortrait";
import { ScrollWords } from "../components/landing/ScrollWords";
import { Avatar, DotField, GlowButton, LogoMark, MASKS, Reveal } from "../components/ui";
import { useToast } from "../components/Toast";

/** Page gutter matching the reference's 112px desktop margin. */
const WRAP = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[112px]";

const X_PATH = "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z";
const PLANE_PATH = "M21.9 2.6 2.7 10.1c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.8c.2.7.4.9.9.9.4 0 .6-.2.9-.4l2.4-2.3 4.9 3.6c.9.5 1.6.2 1.8-.8l3.2-15.2c.3-1.3-.5-1.9-1.4-1.6zM9 13.4l9.6-6.1c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.4L9 13.4z";

// pathLength is animated by framer at runtime; its typings disagree with this @types/react.
const DRAW = { h: { pathLength: 0 }, v: { pathLength: 1 } } as unknown as Variants;

/* ── Hero ─────────────────────────────────────────────────── */
function Hero() {
  const nav = useNavigate();
  return (
    <section className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 -top-16 h-[700px] [mask-image:radial-gradient(ellipse_55%_65%_at_50%_38%,black,transparent)]">
        <DotField paint={MASKS.halo} gap={13} r={4} max={0.36} />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[520px] h-40 w-[420px] -translate-x-1/2 rounded-full bg-primary/20 blur-[90px]" />
      <div className="relative flex min-h-[640px] flex-col items-center justify-center px-4 pb-24 pt-40 text-center sm:min-h-[728px] sm:pt-60">
        <motion.h1
          initial={{ opacity: 0, y: 16, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[620px] font-display text-[44px] font-bold leading-[1.02] tracking-[-0.03em] sm:text-[64px]"
        >
          Opinion Markets for every debate.
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }} className="mt-7 rounded-full border border-white/[0.09] bg-black/50 px-5 py-3 text-sm font-medium backdrop-blur">
          Fair launch · 0% team tokens · Built on {CHAIN.name}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }} className="mt-8">
          <GlowButton onClick={() => nav("/markets")}>Try {CONFIG.brandName}</GlowButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Why / building ───────────────────────────────────────── */
function About() {
  const blocks = [
    {
      icon: <Sprout className="h-4 w-4 text-accent" />,
      label: `Why ${CONFIG.brandName} exists`,
      body: `The internet runs on opinions, and almost none of them cost anything. Posting a take is free, and so is being wrong about it, so the loudest voice wins instead of the most accurate one, and nobody keeps score. ${CONFIG.brandName} exists to change that.`,
    },
    {
      icon: <Rocket className="h-4 w-4 text-[#FF7A45]" />,
      label: "What we are building",
      body: `${CONFIG.brandName} puts a price on having an opinion. When backing one costs real money, the opinions that hold up actually mean something, and being right earns you a track record, not just bragging rights.`,
    },
  ];
  return (
    <section id="about" className={`${WRAP} relative scroll-mt-24 space-y-16 pb-28 pt-[167px]`}>
      <div className="pointer-events-none absolute right-[8%] top-[46%] hidden h-[180px] w-[300px] opacity-70 lg:block">
        <DotField paint={MASKS.field} gap={13} r={2.4} max={0.22} />
      </div>
      {blocks.map((b) => (
        <div key={b.label} className="relative">
          <p className="flex items-center gap-2 text-[18px] font-medium uppercase leading-7 tracking-[-0.01em] text-muted">
            {b.icon} {b.label}
          </p>
          <ScrollWords text={b.body} className="mt-5 max-w-[520px] text-[22px] leading-[1.34] tracking-[-0.02em] sm:text-[24px]" />
        </div>
      ))}
    </section>
  );
}

/* ── "It can be a market" ─────────────────────────────────── */
function Bubble({ text, color, className }: { text: string; color: string; className: string }) {
  return (
    <span className={`absolute z-20 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-[#0b0b0b] shadow-lg ${className}`} style={{ background: color }}>
      {text}
      <span className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 rounded-sm" style={{ background: color }} />
    </span>
  );
}

function AnyDebate() {
  const { markets } = useLive();
  const byId = (id: string) => markets.find((m) => m.id === id) ?? markets[0];
  const [left, mid, right] = [byId("kendrick-or-drake"), byId("messi-or-ronaldo"), byId("remote-work-2030")];
  return (
    <section className="relative overflow-hidden pb-[276px] pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-24 h-[520px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_55%,black,transparent)]">
        <DotField paint={MASKS.globe} gap={13} r={3} max={0.32} />
      </div>
      <span className="drift pointer-events-none absolute left-[14%] top-[58%] h-12 w-12 rounded-full bg-[#c98a4b]/40 blur-md" />
      <span className="drift pointer-events-none absolute right-[14%] top-[36%] h-14 w-14 rounded-full bg-white/15 blur-md" style={{ animationDelay: "-4s" }} />
      <Reveal className={`${WRAP} relative text-center`}>
        <h2 className="mx-auto max-w-[594px] font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[48px]">If people argue about it, it can be a market.</h2>
        <p className="mx-auto mt-6 max-w-[594px] text-[16px] leading-6 text-muted">
          Sports, politics, crypto, culture, taste. Anywhere there's a real disagreement and no clean answer, there's a market waiting to be made.
        </p>
      </Reveal>
      <div className="relative mx-auto mt-16 flex max-w-[900px] items-center justify-center px-4">
        <div className="bob absolute left-4 top-6 hidden w-[300px] opacity-80 md:block lg:-left-6" style={{ ["--r" as string]: "-8deg", animationDelay: "-2s" }}>
          <div className="relative">
            <Bubble text="Kendrick or Drake?" color="#7BA0FF" className="-bottom-3 -left-4 -rotate-[22deg]" />
            <MarketCard m={left} odds={false} />
          </div>
        </div>
        <div className="relative z-10 w-full max-w-[410px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
          <MarketCard m={mid} odds={false} />
        </div>
        <div className="bob absolute right-4 top-4 hidden w-[300px] opacity-80 md:block lg:-right-6" style={{ ["--r" as string]: "9deg", animationDelay: "-5s" }}>
          <div className="relative">
            <Bubble text="Remote or office?" color="#2BE0C8" className="-right-3 -top-5 rotate-[28deg]" />
            <MarketCard m={right} odds={false} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Mobile card ──────────────────────────────────────────── */
function PocketCard() {
  const toast = useToast();
  const { markets } = useLive();
  const m = markets[1];
  const hint = () => toast("Open this site on your phone, then choose “Add to Home Screen”");
  return (
    <section className={`${WRAP} py-16`}>
      <Reveal>
        <div className="panel relative mx-auto flex min-h-[256px] max-w-[896px] overflow-hidden bg-[#141414]">
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <DotField paint={MASKS.field} gap={10} r={2.4} max={0.16} />
          </div>
          <div className="relative z-10 flex flex-1 flex-col justify-center gap-5 p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary">
                <LogoMark className="h-6 w-6" />
              </span>
              <p className="font-display text-[28px] font-bold leading-[1.05] tracking-[-0.04em] sm:text-[32px]">
                Search debates.
                <br />
                Follow trends.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={hint} className="flex items-center gap-2 rounded-[7px] border border-white/50 bg-black px-3 py-1.5 text-left">
                <Smartphone className="h-5 w-5" />
                <span className="leading-none">
                  <span className="block text-[9px]">On iPhone</span>
                  <span className="block text-[16px] font-semibold">Add to Home</span>
                </span>
              </button>
              <button onClick={hint} className="flex items-center gap-2 rounded-[7px] border border-white/50 bg-black px-3 py-1.5 text-left">
                <Smartphone className="h-5 w-5 text-[#3DDC84]" />
                <span className="leading-none">
                  <span className="block text-[9px]">ON ANDROID</span>
                  <span className="block text-[16px] font-semibold">Install app</span>
                </span>
              </button>
            </div>
          </div>
          <div className="relative hidden w-[300px] shrink-0 sm:block">
            <div className="absolute -bottom-24 right-2 h-[360px] w-[230px] rotate-[8deg] rounded-[38px] border-[3px] border-white/80 bg-[#0c0c0c] p-3 shadow-2xl">
              <div className="flex items-center justify-between px-2 text-[10px] font-semibold">
                <span>09:41</span>
                <span className="h-4 w-16 rounded-full bg-black" />
                <span>5G</span>
              </div>
              <div className="mt-3 flex items-center gap-2 px-1 text-[10px]">
                <Avatar handle="you" size={16} /> <span className="font-semibold">$1,240.50</span>
              </div>
              <div className="mt-2 flex gap-1 px-1 text-[8px]">
                <span className="rounded-full bg-primary px-2 py-0.5">Trending</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5">Newest</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5">Ending</span>
              </div>
              <div className="mt-2 rounded-2xl bg-[#171717] p-2">
                <p className="text-[9px] font-semibold leading-tight">{m.question}</p>
                <div className="mt-2 grid grid-cols-3 gap-1">
                  {[m.pctA, 100 - m.pctA, 24].map((v, i) => (
                    <div key={i} className="rounded-lg p-1 text-center" style={{ background: ["#3E8BFF33", "#55C83E33", "#8C86FF33"][i] }}>
                      <span className="block h-8 rounded-md" style={{ background: `linear-gradient(135deg, ${["#3E8BFF", "#55C83E", "#8C86FF"][i]}, #111)` }} />
                      <span className="mt-0.5 block text-[8px] font-bold">{Math.round(v)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ── How it works ─────────────────────────────────────────── */
/** Backers popping in around the "debate starts" card. Demo handles. */
const BACKERS = [
  { who: "Mark112", amt: "$125.50", c: "linear-gradient(135deg,#4f7bff,#1d3fd8)", pos: { left: "56%", top: 40 } },
  { who: "jules.eth", amt: "$80.00", c: "linear-gradient(135deg,#ffb23f,#e0700f)", pos: { right: 6, top: 124 } },
  { who: "0xKade", amt: "$210.00", c: "linear-gradient(135deg,#2bd49a,#0d8a5f)", pos: { left: 4, top: 200 } },
  { who: "Mara", amt: "$300.00", c: "linear-gradient(135deg,#b07bff,#6a2fe0)", pos: { right: 22, top: 246 } },
];

function ConsensusArt() {
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      <line x1="0" y1="118" x2="400" y2="118" stroke="#FF7A45" strokeOpacity=".6" strokeDasharray="2 4" />
      <text x="392" y="112" textAnchor="end" fontSize="9" fill="#FF7A45">
        Settle line: 60%
      </text>
      <motion.path d="M0 170 C 40 150, 60 140, 110 160 S 190 120, 260 150 S 340 175, 400 180" fill="none" stroke="#8a6b2e" strokeWidth="3" strokeOpacity=".45" variants={DRAW} initial="h" whileInView="v" viewport={{ once: true }} transition={{ duration: 1.6 }} />
      <motion.path d="M0 150 C 50 140, 80 175, 130 165 S 220 150, 280 160 S 360 170, 400 168" fill="none" stroke="#6b6b2e" strokeWidth="3" strokeOpacity=".35" variants={DRAW} initial="h" whileInView="v" viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.1 }} />
      <motion.path d="M0 150 C 30 160, 50 180, 80 182 S 120 150, 150 175 S 190 200, 210 160 S 280 110, 330 92 S 370 80, 380 78" fill="none" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round" variants={DRAW} initial="h" whileInView="v" viewport={{ once: true }} transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }} />
      <motion.g initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 2.1, type: "spring" }} style={{ originX: "380px", originY: "78px" }}>
        <circle cx="380" cy="78" r="10" fill="#22D3EE" />
        <path d="M375 78l3.5 3.5 6.5-7" fill="none" stroke="#0b0b0b" strokeWidth="2.4" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

function HowItWorks() {
  const cards = [
    {
      lead: "Debate starts.",
      body: "Anyone can propose a debate. Once enough people back it, it goes live, with a price to trade against from the very first position.",
      art: (
        <>
          <div className="absolute inset-0 opacity-80">
            <DotField paint={MASKS.field} gap={9} r={2.2} max={0.22} />
          </div>
          {BACKERS.map((b, i) => (
            <motion.div
              key={b.who}
              initial={{ opacity: 0, scale: 0.8, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.35, type: "spring", stiffness: 260, damping: 20 }}
              className="absolute z-20 flex items-center gap-2 rounded-lg border border-white/10 bg-[#222]/95 px-2.5 py-1.5 shadow-xl backdrop-blur"
              style={b.pos}
            >
              <span className="h-5 w-5 rounded-full" style={{ background: b.c }} />
              <span className="leading-tight">
                <span className="block text-[8.5px] text-muted">{b.who} backed</span>
                <span className="block text-[11px] font-semibold">{b.amt}</span>
              </span>
            </motion.div>
          ))}
          <div className="relative mx-5 mt-[70px] rounded-2xl border border-white/10 bg-[#161616] p-4 shadow-2xl">
            <div className="flex items-start justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-sm font-bold">HD</span>
              <span className="flex gap-1.5">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white/10">
                  <Bookmark className="h-3 w-3" />
                </span>
                <span className="flex items-center gap-1 rounded-md bg-white/10 px-2 text-[10px]">
                  <Share2 className="h-3 w-3" /> Share
                </span>
              </span>
            </div>
            <p className="mt-3 text-[15px] font-medium leading-snug">Is a hot dog a sandwich?</p>
            <div className="mt-3 h-2 rounded-full bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.25)_0_2px,transparent_2px_4px)]">
              <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} whileInView={{ width: "99%" }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3 }} />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[11px]">
              <span className="font-semibold">
                $990 / $999 <span className="text-muted">(99%)</span>
              </span>
              <span className="flex items-center gap-1 text-muted">
                {["a", "b", "c"].map((h) => (
                  <Avatar key={h} handle={h + "hd"} size={14} />
                ))}
                Backed by 1,242 users
              </span>
            </div>
          </div>
        </>
      ),
    },
    {
      lead: "Consensus builds.",
      body: "Money flows toward the side people actually believe in. One outcome has to hold the lead long enough that a quick spike can't fake it.",
      art: (
        <div className="absolute inset-x-0 top-12 h-56">
          <ConsensusArt />
        </div>
      ),
    },
    {
      lead: "Debate settled.",
      body: `When consensus holds, the market settles on-chain, on its own. No oracle, no referee, and no one at ${CONFIG.brandName} who can tip the result.`,
      art: (
        <>
          <div className="absolute inset-0 opacity-90">
            <DotField paint={MASKS.check} gap={8} r={2.1} max={0.3} />
          </div>
          <div className="relative flex h-full flex-col items-center justify-center">
            <motion.div initial={{ opacity: 0, y: -14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="-mb-2 ml-[-90px] flex items-center gap-2 rounded-xl border border-[#F2A52C]/60 bg-[#1b1710]/90 px-3 py-1.5 text-xs backdrop-blur">
              <Trophy className="h-3.5 w-3.5 text-[#F2A52C]" />
              <span>
                <span className="block text-[9px] text-muted">Prize pool</span>
                <span className="font-semibold">$550.00</span>
              </span>
            </motion.div>
            <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.5 }} className="relative z-10 flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-2xl font-bold shadow-[0_0_60px_rgba(47,91,255,.6)]">
              Not a sandwich <CheckCircle2 className="h-6 w-6" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="-mt-2 mr-[-110px] flex items-center gap-2 rounded-xl border border-[#2BD4B4]/60 bg-[#0f1a18]/90 px-3 py-1.5 text-xs backdrop-blur">
              <Gift className="h-3.5 w-3.5 text-[#2BD4B4]" />
              <span>
                <span className="block text-[9px] text-muted">Backer rewards</span>
                <span className="font-semibold">$550.00</span>
              </span>
            </motion.div>
          </div>
        </>
      ),
    },
  ];
  return (
    <section id="how" className={`${WRAP} scroll-mt-20 pb-28 pt-[14px]`}>
      <Reveal className="text-center">
        <span className="eyebrow">How it works</span>
        <h2 className="mt-3 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[56px]">
          Put your money
          <br />
          <span className="text-[#7C95F5]">where your mouth is.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[576px] text-[16px] leading-6 text-muted">
          Every market is a real debate. Back the side you believe in, and the crowd's conviction settles it on-chain, with no house edge and no oracle.
        </p>
      </Reveal>
      <div className="mt-[52px] grid gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.lead} delay={i * 0.1}>
            <div className="flex h-full min-h-[477px] flex-col overflow-hidden rounded-[20px] bg-[#141414]">
              <div className="relative h-[335px] overflow-hidden">{c.art}</div>
              <p className="mt-auto px-6 pb-6 text-[18px] leading-6 tracking-[-0.01em]">
                <span className="font-semibold text-ink">{c.lead}</span> <span className="text-muted">{c.body}</span>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Team ─────────────────────────────────────────────────── */
/* Names and faces go public at launch: until then each seat is an anon,
   shown masked (generated portraits, no real or invented faces) through
   the portrait screen. Fill CONFIG.team, with `photo` a cut-out PNG under
   public/team/, to show the real people. */
const DEFAULT_TEAM: TeamMember[] = [
  { name: "Anon", role: "Founder · CEO", photo: "/team/anon-hood-grey.png", bio: "Sets the direction: which debates deserve a market, how they settle, and how a winning take becomes an Opinion Stock. Spends most days inside the markets, watching how people argue." },
  { name: "Anon", role: "Co-founder · CPO", photo: "/team/anon-helmet.png", bio: "Owns the product from the first tap on a debate to the final payout, so backing a side feels as quick as posting a reply. Obsessed with real-time trading interfaces and charting." },
  { name: "Anon", role: "Co-founder · CTO", photo: "/team/anon-hood-dark.png", bio: "Builds the settlement engine and the real-time data behind every chart, price and payout, with speed and reliability ahead of everything else." },
  { name: "Anon", role: "CMO · Marketing", photo: "/team/anon-vr.png", bio: "Runs how people find the markets: the launch, the community, and the takes worth sharing. Measures everything by who comes back the next day." },
  { name: "Anon", role: "Head of Growth · Marketing", photo: "/team/anon-beanie.png", bio: "Works on partnerships and distribution, bringing new crowds and new debates onto the board, and making the first trade easy for people who have never held a wallet." },
  { name: "Anon", role: "Platform Engineer", photo: "/team/anon-astronaut.png", bio: "Looks after the infrastructure under the markets: indexing, uptime and the systems that keep prices live while thousands of people trade at once." },
  { name: "Anon", role: "Senior Backend Engineer", photo: "/team/anon-mask.png", bio: `Builds the services and type-safe SDKs that connect the app to ${CHAIN.name} smart contracts, with a focus on event-driven systems that never drop a trade.` },
];

type TeamMember = { name: string; role: string; x?: string; bio: string; photo?: string };

function TeamCard({ t, i }: { t: TeamMember; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full flex-col rounded-[16px] border border-white/[0.07] bg-gradient-to-b from-[#1a1b1f] to-[#121315] px-5 pb-6 pt-5 sm:w-[292px]"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[20px] font-medium leading-7 tracking-[-0.02em]">{t.name}</p>
          <p className="text-[16px] leading-6 text-muted">{t.role}</p>
        </div>
        <a href={t.x ?? CONFIG.socials.x} target="_blank" rel="noreferrer" aria-label={`${t.name} on X`} className="mt-1 text-ink/85 transition hover:text-ink">
          <XIcon className="h-4 w-4" />
        </a>
      </div>
      <div className="mx-auto mt-6 flex h-[200px] w-[232px] items-end justify-center">
        <HalftonePortrait variant={i} src={t.photo} />
      </div>
      <p className="mt-3 text-[14px] leading-[21px] text-[#c8c8c8]">{t.bio}</p>
    </motion.div>
  );
}

function Team() {
  const team: TeamMember[] = CONFIG.team.length ? CONFIG.team : DEFAULT_TEAM;
  const rows = [team.slice(0, 3), team.slice(3)].filter((r) => r.length);
  const marks = [
    ["ON-CHAIN", "font-mono tracking-[0.2em] text-lg"],
    ["No Oracle", "font-serif italic text-2xl"],
    ["NO HOUSE EDGE", "font-display font-extrabold text-xl tracking-tight"],
    ["fair launch", "font-display font-bold text-3xl tracking-[-0.05em]"],
    ["OPINION·STOCKS", "font-display font-black text-xl"],
    ["SOLANA-NATIVE", "font-mono text-sm"],
  ];
  return (
    <section id="team" className={`${WRAP} scroll-mt-20 overflow-x-clip py-28`}>
      <Reveal className="text-center">
        <h2 className="font-display text-[36px] font-bold leading-[52px] tracking-[-0.025em] sm:text-[48px]">The team building {CONFIG.brandName}</h2>
        <p className="mx-auto mt-4 max-w-[672px] text-[16px] leading-6 text-[#777]">
          We're a small team of builders from consumer crypto, trading interfaces, payments and mobile apps. Now we're building Opinion Markets that feel fast, simple, and consumer-native from day one.
        </p>
      </Reveal>
      <div className="relative mt-14">
        <div className="pointer-events-none absolute -inset-x-10 inset-y-10 rounded-full bg-primary/[0.07] blur-[100px]" />
        <div className="relative flex flex-col items-center gap-4">
          {rows.map((row, r) => (
            <div key={r} className="flex w-full flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
              {row.map((t, i) => (
                <TeamCard key={t.role} t={t} i={r * 3 + i} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <Reveal className="mt-[155px] text-center">
        <p className="text-xs font-medium uppercase text-muted">Built around</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-ink/90">
          {marks.map(([t, cls]) => (
            <span key={t} className={cls}>
              {t}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ── Community + CTA ──────────────────────────────────────── */
function Community() {
  const nav = useNavigate();
  const cards = [
    { href: CONFIG.socials.x, icon: <XIcon className="h-6 w-6" />, path: X_PATH, lead: "Follow on X.", body: "Daily build-in-public updates, launches, and market hot takes." },
    {
      href: CONFIG.socials.telegram,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d={PLANE_PATH} />
        </svg>
      ),
      path: PLANE_PATH,
      lead: "Join Telegram.",
      body: "Hang out with the community, ask questions, get first access.",
    },
  ];
  return (
    <section className={`${WRAP} pb-24 pt-[49px]`}>
      <h2 className="sr-only">Help us reach more people</h2>
      <Reveal>
        <p className="max-w-[510px] text-[22px] font-medium leading-8 tracking-[-0.02em] text-[#777] sm:text-[24px]">
          <span className="text-ink">Help us reach more people.</span> <span className="font-normal">If you know someone who'd like {CONFIG.brandName} send them this page. Or join us in the community.</span>
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <Reveal key={c.lead}>
            <a href={c.href} target="_blank" rel="noreferrer" className="group relative flex h-[234px] flex-col justify-between overflow-hidden rounded-3xl bg-[#171717] p-6 transition hover:bg-[#1c1c1c]">
              <div className="pointer-events-none absolute inset-0 transition duration-500 group-hover:scale-[1.03]">
                <DotField paint={MASKS.glyph(c.path)} gap={8} r={2.6} max={0.55} />
              </div>
              <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-white/10">{c.icon}</span>
              <p className="relative max-w-[400px] text-[18px] leading-6">
                <span className="font-medium">{c.lead}</span> <span className="text-muted">{c.body}</span>
              </p>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#1a1a1a] px-6 py-16 text-center">
          <div className="pointer-events-none absolute inset-0">
            <DotField paint={MASKS.field} gap={9} r={2} max={0.12} />
          </div>
          <h2 className="relative font-display text-[28px] font-bold leading-9 tracking-[-0.025em] sm:text-[32px]">Ready to trade your view?</h2>
          <p className="relative mx-auto mt-4 max-w-sm text-[16px] leading-6 text-muted">
            Explore demo Opinion Markets before launch.
            <br />
            No access code required.
          </p>
          <GlowButton onClick={() => nav("/markets")} className="relative mt-8">
            Try {CONFIG.brandName}
          </GlowButton>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="-mt-16">
        <Hero />
      </div>
      <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-8 lg:px-[60px]">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <AppPreview />
        </motion.div>
      </div>
      <About />
      <AnyDebate />
      <PocketCard />
      <HowItWorks />
      <Team />
      <Community />
      <TokenomicsSection />
      <Faq />
      <a href="#faq" aria-label="Questions" className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-primary shadow-[0_8px_30px_rgba(47,91,255,.5)] transition hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="10" />
          <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" strokeLinecap="round" />
        </svg>
      </a>
    </>
  );
}
