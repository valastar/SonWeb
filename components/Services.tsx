"use client";
import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
export default function Services() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <section id="servicios" className="px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">{t.services.title}</h2>
        <ul className="border-t border-beige/20">
          {t.services.items.map((s, i) => (
            <li key={s.n} className="border-b border-beige/20">
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`svc-${i}`} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className={`min-w-0 font-display text-2xl font-medium transition-colors duration-150 md:text-3xl ${open === i ? "text-arena" : "group-hover:text-arena"}`}>{s.n}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-beige/30 transition-[transform,background-color,color] duration-250 ease-out ${open === i ? "rotate-45 border-arena bg-arena text-carbon" : ""}`}><Plus size={16} weight="bold" /></span>
              </button>
              <div id={`svc-${i}`} className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden"><p className="max-w-[60ch] pb-6 pr-14 text-lg text-beige/75">{s.d}</p></div>
              </div>
            </li>))}
        </ul>
      </div>
    </section>
  );
}
