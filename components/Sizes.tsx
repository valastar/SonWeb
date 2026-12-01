"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/i18n";
const ease = [0.23, 1, 0.32, 1] as const;
export default function Sizes() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const cur = t.sizes.items[i];
  return (
    <section id="negocios" className="bg-carbon-2 px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl">{t.sizes.title}</h2>
        <div role="tablist" className="mt-10 flex flex-wrap gap-2">
          {t.sizes.items.map((s, k) => (
            <button key={s.tab} role="tab" aria-selected={i === k} onClick={() => setI(k)}
              className={`relative rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:border-arena ${i === k ? "border-transparent text-carbon" : "border-beige/25 text-beige"}`}>
              {i === k && <motion.span layoutId="size-pill" className="absolute inset-0 rounded-full bg-arena" transition={{ type: "spring", bounce: 0, duration: 0.35 }} />}
              <span className="relative">{s.tab}</span>
            </button>))}
        </div>
        <div className="relative mt-12 border-t border-beige/20 pt-10">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={i} role="tabpanel" className="grid gap-10 md:grid-cols-2"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease }}>
              <p className="font-display text-2xl leading-snug md:text-3xl">{cur.d}</p>
              <ul className="min-w-0 space-y-4 border-l border-terracota pl-6 text-lg text-beige/80">{cur.l.map((x) => <li key={x}>{x}</li>)}</ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
