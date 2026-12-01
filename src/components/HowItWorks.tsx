import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Radio, Sparkles, TrendingUp } from "lucide-react";
import { HOW_STEPS } from "../data/content";
import { Avatar, SectionHead, Sparkline, SplitBar } from "./ui";

const STEP_MS = 5000;
const DEMO = { q: "Whose jollof is the best?", a: "Nigeria", b: "Ghana" };
const SPLITS = [50, 63.4, 68.9];
const BACKERS = [
  { h: "lagosledger", side: "A", amt: 420 },
  { h: "accra_alpha", side: "B", amt: 180 },
  { h: "jollofmaxi", side: "A", amt: 1250 },
  { h: "spicymargin", side: "A", amt: 90 },
];

function DemoCard({ step }: { step: number }) {
  const pctA = SPLITS[step];
  return (
    <div className="card relative overflow-hidden p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <span className="chip">Culture</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={step}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
              step === 2 ? "bg-up/15 text-up" : step === 1 ? "bg-accent/15 text-accent" : "bg-primary/15 text-primary"
            }`}
          >
            {step === 0 && <><Radio className="h-3.5 w-3.5" /> Opened</>}
            {step === 1 && <><span className="pulse-dot h-2 w-2 rounded-full bg-accent" /> Live</>}
            {step === 2 && <><CheckCircle2 className="h-3.5 w-3.5" /> Settled</>}
          </motion.span>
        </AnimatePresence>
      </div>
      <h4 className="relative mt-4 font-display text-xl font-bold">{DEMO.q}</h4>
      <p className="relative mt-1 text-sm text-muted">
        {step === 0 ? "$500 creator seed" : step === 1 ? "$84.2K prize pool · 1,206 backers" : "$212.7K final pool · 2,931 backers"}
      </p>
      <div className="relative mt-5 space-y-3">
        <div className="flex justify-between text-sm font-semibold">
          <span className="text-primary">{DEMO.a} {pctA.toFixed(2)}%</span>
          <span className="text-accent">{(100 - pctA).toFixed(2)}% {DEMO.b}</span>
        </div>
        <SplitBar pctA={pctA} height="h-3" />
      </div>

      <div className="relative mt-5 min-h-[150px]">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-primary/30 bg-primary/10 p-3 text-center text-sm font-semibold">Back {DEMO.a}</div>
              <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-center text-sm font-semibold">Back {DEMO.b}</div>
              <p className="col-span-2 text-center text-xs text-muted">Closes in 7d 00h 00m</p>
            </motion.div>
          )}
          {step === 1 && (
            <motion.ul key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              {BACKERS.map((b, i) => (
                <motion.li
                  key={b.h}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.5 }}
                  className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] px-3 py-2 text-sm"
                >
                  <Avatar handle={b.h} size={22} />
                  <span className="font-medium">@{b.h}</span>
                  <span className={`ml-auto font-semibold ${b.side === "A" ? "text-primary" : "text-accent"}`}>
                    +${b.amt.toLocaleString()} {b.side === "A" ? DEMO.a : DEMO.b}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          )}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="rounded-xl border border-up/30 bg-up/5 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-up" />
                  <span className="font-display font-bold">$JOLLOF minted</span>
                </div>
                <span className="flex items-center gap-1 text-sm font-semibold text-up">
                  <TrendingUp className="h-4 w-4" /> +18.4%
                </span>
              </div>
              <div className="mt-3">
                <Sparkline data={[1, 1.1, 1.05, 1.3, 1.25, 1.5, 1.45, 1.7, 1.9, 1.85, 2.1]} height={56} />
              </div>
              <p className="mt-2 text-xs text-muted">Winning backers received the stock and earn swap fees.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), STEP_MS);
    return () => clearTimeout(t);
  }, [step, paused]);

  return (
    <section id="how" className="container-x scroll-mt-24 py-24">
      <SectionHead eyebrow="How it works" title="From hot take to tradable asset" sub="Three phases. One debate. Watch it play out." center />
      <div className="grid items-center gap-8 lg:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="space-y-3">
          {HOW_STEPS.map((s, i) => {
            const active = i === step;
            return (
              <button
                key={s.title}
                onClick={() => setStep(i)}
                className={`relative w-full overflow-hidden rounded-2xl border p-5 text-left transition ${
                  active ? "border-primary/40 bg-primary/[0.07]" : "border-white/[0.06] bg-surface/50 hover:border-white/15"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display font-bold transition ${
                      active ? "bg-primary text-white" : "bg-white/5 text-muted"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold">{s.title}</p>
                    <p className={`text-sm font-medium ${active ? "text-primary" : "text-muted"}`}>{s.lead}</p>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pt-2 text-sm text-muted">
                          {s.body}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                {active && (
                  <motion.span
                    key={`bar-${step}-${paused}`}
                    className="absolute bottom-0 left-0 h-0.5 bg-primary"
                    initial={{ width: "0%" }}
                    animate={{ width: paused ? "0%" : "100%" }}
                    transition={{ duration: paused ? 0 : STEP_MS / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <DemoCard step={step} />
      </div>
    </section>
  );
}
