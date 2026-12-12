import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MobileNav, Sidebar } from "@/components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Analyst Path — трекер пути системного аналитика",
    template: "%s · Analyst Path",
  },
  description:
    "Все материалы пути системного и бизнес-аналитика в одном месте: прогресс, часы, заметки и roadmap на 24 недели.",
  applicationName: "Analyst Path",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Sidebar />
        <MobileNav />
        <main className="lg:pl-72">
          <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:px-10 lg:pt-10">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
