"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { SunHorizon } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-colors duration-200 ease-out ${solid ? "bg-carbon/85 backdrop-blur-md" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-6 md:px-10">
        {/* Marca provisional: icono de la libreria hasta tener el logo definitivo */}
        <a href="#" className="flex min-w-0 items-center gap-2.5" aria-label="SonWeb Digital Studio">
          <SunHorizon size={30} weight="bold" className="shrink-0 text-arena" />
          <span className="leading-none"><span className="block font-display text-lg font-bold tracking-wide">SONWEB</span><span className="block text-[10px] tracking-[0.3em] text-arena">DIGITAL STUDIO</span></span>
        </a>
        <div className="hidden gap-8 text-sm lg:flex">
          {([["servicios", t.nav.services], ["negocios", t.nav.sizes], ["proceso", t.nav.process]] as const).map(([id, l]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap text-beige/80 transition-colors duration-150 hover:text-arena">{l}</a>))}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex rounded-full border border-beige/30 p-0.5 text-xs font-medium" role="group" aria-label="Idioma / Language">
            {(["es", "en"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`relative px-3 py-1.5 transition-colors duration-150 ${lang === l ? "text-carbon" : "text-beige"}`}>
                {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-arena" transition={{ type: "spring", bounce: 0, duration: 0.35 }} />}
                <span className="relative">{l.toUpperCase()}</span>
              </button>))}
          </div>
          <a href="#contacto" className="hidden whitespace-nowrap rounded-full bg-arena px-5 py-2 text-sm font-medium text-carbon transition-[transform,background-color] duration-150 ease-out hover:bg-beige active:scale-[0.97] sm:inline-flex">{t.nav.cta}</a>
        </div>
      </nav>
    </header>
  );
}
