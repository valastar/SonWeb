import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
export const metadata: Metadata = {
  title: "SonWeb Digital Studio",
  description: "Diseñamos y desarrollamos páginas web para negocios chicos, medianos y grandes.",
};
export const viewport: Viewport = { themeColor: "#17120F", colorScheme: "dark", viewportFit: "cover", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
