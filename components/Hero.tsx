"use client";
import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import DuneCanvas from "./DuneCanvas";
import Magnetic from "./Magnetic";
import { useLang } from "@/lib/i18n";
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const btn = "inline-flex items-center whitespace-nowrap rounded-full px-7 py-3.5 font-medium transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.97]";
export default function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-carbon">
      <motion.div style={{ y: canvasY }} className="absolute inset-0"><DuneCanvas /></motion.div>
      <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-carbon/75 to-transparent" aria-hidden />
      <div className="grain" aria-hidden />
      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pb-32 pt-24 md:px-10">
        <h1 className="max-w-6xl font-display text-[clamp(2.25rem,5.6vw,5.25rem)] font-semibold leading-[1.02] tracking-tight">
          <span className="line"><span style={d(0.1)}>{t.hero.l1}</span></span>
          <span className="line"><span style={d(0.2)}>{t.hero.l2}</span></span>
        </h1>
        <p className="fade mt-7 max-w-xl text-lg text-beige/85 md:text-xl" style={d(0.55)}>{t.hero.sub}</p>
        <div className="fade mt-9 flex flex-wrap items-center gap-3" style={d(0.65)}>
          <Magnetic><a href="#contacto" className={`${btn} bg-arena text-carbon hover:bg-beige`}>{t.hero.cta}</a></Magnetic>
          <a href="#servicios" className={`${btn} border border-beige/45 bg-carbon/35 text-beige backdrop-blur-sm hover:border-beige`}>{t.hero.more}</a>
        </div>
      </motion.div>
    </section>
  );
}