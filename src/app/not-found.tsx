import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center py-10 text-center">
      <div>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-line bg-panel text-sky-300">
          <Compass className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Страница не найдена
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
          Возможно, материал или этап был переименован. Вернитесь к дашборду или в библиотеку.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            На дашборд
          </Link>
          <Link
            href="/courses"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-white/[0.03] px-4 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06]"
          >
            Библиотека
          </Link>
        </div>
      </div>
    </div>
  );
}
