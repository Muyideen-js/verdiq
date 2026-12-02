import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ } from "../data/content";
import { Reveal } from "./ui";

/** Centred heading, then a single column of hairline-separated questions. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="mx-auto w-full max-w-[1440px] scroll-mt-20 px-4 py-24 sm:px-8 lg:px-[112px]">
      <Reveal className="text-center">
        <span className="eyebrow">FAQ</span>
        <h2 className="mt-3 font-display text-[34px] font-bold leading-[50px] tracking-[-0.01em] sm:text-[40px]">Questions, answered</h2>
        <p className="mt-3 text-[15px] text-ink/85">The things people ask most often.</p>
      </Reveal>
      <div className="mx-auto mt-12 max-w-[768px]">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={Math.min(i, 6) * 0.03}>
              <div className="border-b border-white/[0.08]">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 py-6 text-left" aria-expanded={isOpen}>
                  <span className="text-[16px] font-semibold">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-ink/80">
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="pb-6 text-[15px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
