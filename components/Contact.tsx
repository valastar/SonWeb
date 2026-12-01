"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { CONTACT, useLang } from "@/lib/i18n";

export default function Contact() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  return (
    <>
      <section id="contacto" className="relative overflow-hidden bg-carbon-2 px-6 py-32 md:px-10">
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_130%,rgba(181,83,46,.6),transparent_70%)]"
          initial={{ opacity: 0, y: reduce ? 0 : "25%" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
          aria-hidden
        />
        <div className="grain" aria-hidden />
        <motion.div
          className="relative mx-auto max-w-7xl"
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
            {t.contact.title}
          </h2>
          <p className="mt-6 max-w-lg text-lg text-beige/80">{t.contact.sub}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={CONTACT.whatsapp}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-arena px-7 py-3.5 font-medium text-carbon transition-[transform,background-color] duration-150 ease-out hover:bg-beige active:scale-[0.97]"
            >
              {t.contact.cta}
              <ArrowUpRight size={18} weight="bold" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="min-w-0 break-words text-lg text-beige underline decoration-beige/30 underline-offset-4 transition-colors duration-150 hover:decoration-arena"
            >
              {CONTACT.email}
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-beige/15 bg-carbon px-6 py-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] text-sm text-beige/60 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} SonWeb Digital Studio</span>
          <span>{t.foot}</span>
        </div>
      </footer>
    </>
  );
}