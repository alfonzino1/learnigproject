"use client";

import clsx from "clsx";
import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import {
  FORMAT_LABELS,
  LANGUAGE_LABELS,
  STATUS_LABELS,
  type CourseFormat,
  type CourseStatus,
  type Language,
} from "@/lib/course-meta";

type StageOption = { slug: string; title: string };

const STATUS_OPTIONS: (CourseStatus | "all")[] = ["all", "todo", "in_progress", "done"];
const FORMAT_OPTIONS = Object.keys(FORMAT_LABELS) as CourseFormat[];
const LANGUAGE_OPTIONS: (Language | "all")[] = ["all", "ru", "en"];

const selectClass =
  "h-10 w-full rounded-xl border border-line bg-canvas/60 px-3 text-xs font-medium text-slate-300 outline-none transition hover:border-white/20 focus:border-sky-400/60 sm:w-auto";

export function CourseFilters({
  stages,
  current,
  shown,
  total,
}: {
  stages: StageOption[];
  current: {
    q: string;
    stage: string;
    status: CourseStatus | "all";
    format: CourseFormat | "all";
    language: Language | "all";
  };
  shown: number;
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [query, setQuery] = useState(current.q);

  const currentQuery = searchParams.get("q") ?? "";

  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

  const push = (mutate: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    const queryString = params.toString();
    startTransition(() => {
      router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    });
  };

  const setValue = (key: string, value: string) => {
    push((params) => {
      if (!value || value === "all") params.delete(key);
      else params.set(key, value);
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValue("q", query.trim());
  };

  const hasFilters =
    Boolean(current.q) ||
    current.stage !== "all" ||
    current.status !== "all" ||
    current.format !== "all" ||
    current.language !== "all";

  return (
    <div
      className={clsx(
        "rounded-2xl border border-line bg-panel/60 p-4 transition",
        pending && "opacity-60",
      )}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <form onSubmit={submit} className="relative flex-1" role="search">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск: MLflow, Docker, Stepik…"
            aria-label="Поиск по материалам"
            className="h-10 w-full rounded-xl border border-line bg-canvas/60 pl-9 pr-9 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/60"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setValue("q", "");
              }}
              aria-label="Очистить поиск"
              className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-slate-500 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>

        <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
          <select
            aria-label="Фильтр по этапу"
            value={current.stage === "all" ? "all" : current.stage}
            onChange={(event) => setValue("stage", event.target.value)}
            className={selectClass}
          >
            <option value="all">Все этапы</option>
            {stages.map((stage) => (
              <option key={stage.slug} value={stage.slug}>
                {stage.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Фильтр по формату"
            value={current.format}
            onChange={(event) => setValue("format", event.target.value)}
            className={selectClass}
          >
            <option value="all">Все форматы</option>
            {FORMAT_OPTIONS.map((format) => (
              <option key={format} value={format}>
                {FORMAT_LABELS[format]}
              </option>
            ))}
          </select>

          <select
            aria-label="Фильтр по языку"
            value={current.language}
            onChange={(event) => setValue("language", event.target.value)}
            className={selectClass}
          >
            <option value="all">Любой язык</option>
            {LANGUAGE_OPTIONS.filter((language) => language !== "all").map((language) => (
              <option key={language} value={language}>
                {LANGUAGE_LABELS[language as Language]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {STATUS_OPTIONS.map((option) => {
          const active = current.status === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setValue("status", option === "all" ? "" : option)}
              aria-pressed={active}
              className={clsx(
                "rounded-full border px-3 py-1.5 text-[11px] font-medium transition",
                active
                  ? "border-sky-400/40 bg-sky-400/10 text-sky-200"
                  : "border-line text-slate-400 hover:border-white/20 hover:text-slate-200",
              )}
            >
              {option === "all" ? "Все" : STATUS_LABELS[option]}
            </button>
          );
        })}

        <span className="ml-auto text-[11px] text-slate-500">
          {pending ? "Обновляем…" : `Найдено ${shown} из ${total}`}
        </span>

        {hasFilters && (
          <button
            type="button"
            onClick={() => startTransition(() => router.push(pathname, { scroll: false }))}
            className="text-[11px] font-medium text-slate-400 underline-offset-4 transition hover:text-white hover:underline"
          >
            Сбросить
          </button>
        )}
      </div>
    </div>
  );
}
