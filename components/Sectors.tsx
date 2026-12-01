"use client";
import { useLang } from "@/lib/i18n";

const items = {
  es: ["Restaurantes", "Gimnasios", "Barberías y salones", "Clínicas y consultorios", "Tiendas y comercios", "Constructoras", "Escuelas", "Despachos", "Industria", "Hoteles"],
  en: ["Restaurants", "Gyms", "Barbershops and salons", "Clinics and practices", "Shops and retail", "Construction", "Schools", "Law and accounting firms", "Industry", "Hotels"],
};

export default function Sectors() {
  const { lang } = useLang();
  const group = (dup: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={dup || undefined} data-dup={dup || undefined}>
      {items[lang].map((s) => (
        <li key={s} className="flex items-center gap-10 whitespace-nowrap font-display text-xl text-beige/70 md:text-2xl">
          {s}<span className="h-2 w-2 rounded-full bg-arena" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={lang === "es" ? "Tipos de negocio" : "Business types"} className="marquee-wrap overflow-hidden border-y border-beige/15 bg-carbon py-6 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee">{group(false)}{group(true)}</div>
    </section>
  );
}