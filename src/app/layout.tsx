import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/features/header";
import { Footer } from "@/features/footer";
import { CV } from "@/shared/lib/cv";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${CV.name} — руководитель ИТ-отдела, fullstack и ИИ-разработка`,
    template: `%s — ${CV.name}`,
  },
  description: "Максим Луговской, Москва. Управление ИТ в МСТИЛЬ, системное администрирование и разработка. Проекты Tomilo Lib, переводчик манхвы, Слог и Алиса × Gemini.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={manrope.className}>
      <body id="top">
        <a className="skip" href="#main">Перейти к содержимому</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
