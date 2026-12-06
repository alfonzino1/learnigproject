"use client";

import { Check, Loader2, Play, RotateCcw, Save } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { saveCourseProgress } from "@/lib/actions";
import { ProgressBar, StatusPill } from "./ui";

type Feedback = { text: string; ok: boolean };

export function ProgressEditor({
  courseId,
  initialPercent,
  initialHours,
  initialNotes,
  estimatedHours,
}: {
  courseId: number;
  initialPercent: number;
  initialHours: number;
  initialNotes: string;
  estimatedHours: number;
}) {
  const [percent, setPercent] = useState(initialPercent);
  const [hours, setHours] = useState(String(initialHours));
  const [notes, setNotes] = useState(initialNotes);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 3200);
    return () => clearTimeout(timer);
  }, [feedback]);

  const commit = (nextPercent: number, nextHours = hours, nextNotes = notes) => {
    const safe = Math.min(100, Math.max(0, Math.round(nextPercent)));
    setPercent(safe);

    startTransition(async () => {
      const result = await saveCourseProgress({
        courseId,
        percent: safe,
        hoursSpent: Number(nextHours.replace(",", ".")) || 0,
        notes: nextNotes,
      });

      setFeedback(
        result.ok
          ? { text: "Сохранено", ok: true }
          : { text: result.error ?? "Не удалось сохранить", ok: false },
      );
    });
  };

  return (
    <section className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Ваш прогресс</h2>
          <p className="mt-0.5 text-sm text-muted">
            Отметьте процент, потраченные часы и заметки. Всё сохраняется локально.
          </p>
        </div>
        <StatusPill percent={percent} />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_150px] sm:items-start">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor={`percent-${courseId}`} className="font-medium text-muted">
              Прогресс
            </label>
            <span className="font-semibold text-white">{percent}%</span>
          </div>
          <input
            id={`percent-${courseId}`}
            type="range"
            min={0}
            max={100}
            step={5}
            value={percent}
            onChange={(event) => setPercent(Number(event.target.value))}
            className="mt-3"
          />
          <ProgressBar value={percent} size="sm" className="mt-3" />

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => commit(percent === 0 ? 10 : percent)}
              disabled={pending || percent >= 100}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 text-xs font-medium text-sky-200 transition hover:bg-sky-400/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5" />
              {percent === 0 ? "Начать" : "Продолжить"}
            </button>
            <button
              type="button"
              onClick={() => commit(100)}
              disabled={pending || percent >= 100}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 text-xs font-medium text-emerald-200 transition hover:bg-emerald-400/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Check className="h-3.5 w-3.5" />
              Завершить
            </button>
            <button
              type="button"
              onClick={() => commit(0)}
              disabled={pending || percent === 0}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white/[0.03] px-3 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить
            </button>
          </div>
        </div>

        <div>
          <label htmlFor={`hours-${courseId}`} className="text-xs font-medium text-muted">
            Потрачено часов
          </label>
          <input
            id={`hours-${courseId}`}
            type="number"
            min={0}
            max={100000}
            step={0.5}
            value={hours}
            onChange={(event) => setHours(event.target.value)}
            className="mt-3 h-10 w-full rounded-xl border border-line bg-canvas/60 px-3 text-sm text-white outline-none transition focus:border-sky-400/60"
          />
          <p className="mt-1.5 text-[11px] text-slate-500">Оценка курса: ~{estimatedHours} ч</p>
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor={`notes-${courseId}`} className="text-xs font-medium text-muted">
          Заметки
        </label>
        <textarea
          id={`notes-${courseId}`}
          rows={4}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Что изучили, что осталось, ссылки на свои ноутбуки и проекты…"
          className="mt-3 w-full resize-y rounded-xl border border-line bg-canvas/60 px-3 py-2.5 text-sm leading-relaxed text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-sky-400/60"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => commit(percent)}
          disabled={pending}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Сохранить
        </button>

        {feedback && (
          <span
            className={
              feedback.ok
                ? "text-xs font-medium text-emerald-300"
                : "text-xs font-medium text-rose-300"
            }
            role="status"
          >
            {feedback.text}
          </span>
        )}

        <span className="ml-auto hidden text-[11px] text-slate-600 sm:block">
          data/tracker.db
        </span>
      </div>
    </section>
  );
}
