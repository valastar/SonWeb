"use client";
import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/i18n";
const ease = [0.23, 1, 0.32, 1] as const;
const delays = [0.15, 0.33, 0.48, 0.6]; // pausas que se acortan: se lee como ola, no como metronomo
export default function Process() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  return (
    <section id="proceso" className="px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">{t.process.title}</h2>
        <motion.ol className="relative mt-14 grid gap-10 md:grid-cols-4" initial="hide" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          {/* La linea se dibuja una vez: muestra que los pasos son una secuencia */}
          <motion.span aria-hidden className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-gradient-to-r from-terracota via-desierto to-arena md:block"
            variants={{ hide: { scaleX: reduce ? 1 : 0 }, show: { scaleX: 1 } }} transition={{ duration: 0.9, ease }} />
          {t.process.items.map((p, k) => (
            <motion.li key={p.n} className="relative min-w-0"
              variants={{ hide: { opacity: 0, y: reduce ? 0 : 10 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease, delay: reduce ? 0 : delays[k] }}>
              <span className="relative grid h-10 w-10 place-items-center rounded-full border border-arena bg-carbon font-display text-arena">{k + 1}</span>
              <h3 className="mt-6 font-display text-xl font-semibold">{p.n}</h3>
              <p className="mt-2 max-w-[40ch] text-beige/75">{p.d}</p>
            </motion.li>))}
        </motion.ol>
      </div>
    </section>
  );
}
