"use client";
import { createContext, useContext, useState, ReactNode } from "react";
export type Lang = "es" | "en";
export const CONTACT = { email: "sonwebdevs@gmail.com", whatsapp: "https://wa.me/526622050077" }; // TODO: datos reales
const es = {
  nav: { services: "Servicios", sizes: "Para tu negocio", process: "Proceso", cta: "Cotizar mi página" },
  hero: { l1: "Páginas web que se ven como", l2: "la empresa que quieres ser.",
    sub: "Diseñamos y programamos sitios para negocios chicos, medianos y grandes. Más visibilidad, más clientes.",
    cta: "Cotizar mi página", more: "Ver servicios" },
  services: { title: "Lo que hacemos", items: [
    { n: "Páginas web a la medida", d: "Diseño y desarrollo desde cero, pensado para tu marca y rápido en cualquier celular." },
    { n: "Tiendas en línea", d: "Catálogo, pagos y envíos configurados para que vendas todos los días." },
    { n: "Rediseño de sitios", d: "Tomamos tu página actual y la convertimos en una que sí convierte visitas en clientes." },
    { n: "Posicionamiento y velocidad", d: "SEO técnico, Google Business y optimización para que te encuentren primero." } ] },
  sizes: { title: "Una página para cada etapa de tu negocio", items: [
    { tab: "Negocio local", d: "Tu primera presencia en línea, clara y lista para recibir clientes desde Google y redes.",
      l: ["Página de una sección o multipágina", "Botón directo a WhatsApp", "Mapa, horarios y Google Business"] },
    { tab: "Empresa en crecimiento", d: "Un sitio que acompaña tu expansión y empieza a medir qué trae resultados.",
      l: ["Sitio multipágina con blog o catálogo", "Tienda en línea y pagos", "Analítica y SEO técnico"] },
    { tab: "Compañía establecida", d: "Plataformas web a escala, con equipo dedicado y la calidad de tu marca.",
      l: ["Sistema de diseño y componentes", "Integraciones con tus sistemas", "Soporte y mejora continua"] } ] },
  process: { title: "Cómo trabajamos", items: [
    { n: "Conocemos tu negocio", d: "Una llamada para entender tus clientes, tu competencia y qué quieres lograr." },
    { n: "Diseñamos", d: "Propuesta visual y estructura. Ajustamos contigo antes de programar." },
    { n: "Desarrollamos", d: "Código limpio, rápido y listo para celular, con tu contenido real." },
    { n: "Lanzamos y damos seguimiento", d: "Publicamos, medimos y seguimos mejorando contigo." } ] },
  contact: { title: "Cuéntanos de tu negocio.", sub: "Te respondemos en menos de 24 horas con una propuesta.", cta: "Cotizar mi página" },
  foot: "Estudio de diseño y desarrollo web.",
};
const en: typeof es = {
  nav: { services: "Services", sizes: "For your business", process: "Process", cta: "Get a quote" },
  hero: { l1: "Websites that look like", l2: "the company you want to be.",
    sub: "We design and build sites for small, mid-size and large businesses. More visibility, more customers.",
    cta: "Get a quote", more: "See services" },
  services: { title: "What we do", items: [
    { n: "Custom websites", d: "Design and development from scratch, built around your brand and fast on any phone." },
    { n: "Online stores", d: "Catalog, payments and shipping set up so you can sell every day." },
    { n: "Website redesign", d: "We take your current site and turn it into one that converts visitors into customers." },
    { n: "SEO and speed", d: "Technical SEO, Google Business and optimization so people find you first." } ] },
  sizes: { title: "A website for every stage of your business", items: [
    { tab: "Local business", d: "Your first online presence, clear and ready to receive customers from Google and social media.",
      l: ["One-page or multi-page site", "Direct WhatsApp button", "Map, hours and Google Business"] },
    { tab: "Growing company", d: "A site that grows with you and starts measuring what brings results.",
      l: ["Multi-page site with blog or catalog", "Online store and payments", "Analytics and technical SEO"] },
    { tab: "Established company", d: "Web platforms at scale, with a dedicated team and the quality your brand deserves.",
      l: ["Design system and components", "Integrations with your systems", "Support and continuous improvement"] } ] },
  process: { title: "How we work", items: [
    { n: "We get to know your business", d: "One call to understand your customers, your competition and your goals." },
    { n: "We design", d: "Visual proposal and structure. We adjust with you before building." },
    { n: "We build", d: "Clean, fast, mobile-ready code with your real content." },
    { n: "We launch and follow up", d: "We publish, measure and keep improving with you." } ] },
  contact: { title: "Tell us about your business.", sub: "We reply within 24 hours with a proposal.", cta: "Get a quote" },
  foot: "Web design and development studio.",
};
const dict = { es, en };
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: typeof es }>({ lang: "es", setLang: () => {}, t: es });
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");
  return <Ctx.Provider value={{ lang, setLang: (l) => { setLang(l); document.documentElement.lang = l; }, t: dict[lang] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
