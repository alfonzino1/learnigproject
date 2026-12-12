import { AlertTriangle, CalendarDays, CheckCircle2, Clock, Flag, Layers } from "lucide-react";
import Link from "next/link";
import { ProgressBar, SectionHeader, StatCard, StatusPill } from "@/components/ui";
import { saveScheduleSettings } from "@/lib/actions";
import { ACCENT } from "@/lib/course-meta";
import { WEEKDAY_SHORT, formatIsoDate, formatIsoRange, todayIso } from "@/lib/dates";
import { getScheduleSettings, getScheduleSummary, getScheduleWeeks } from "@/lib/queries";

export const dynamic = "force-dynamic";

type CalendarSearchParams = Promise<{ saved?: string; error?: string }>;

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: CalendarSearchParams;
}) {
  const params = await searchParams;
  const settings = await getScheduleSettings();
  const weeks = await getScheduleWeeks();
  const summary = await getScheduleSummary();
  const today = todayIso();

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="График"
        title="Календарь обучения"
        description="Укажите дату старта, недельную нагрузку и учебные дни — трекер распределит материалы по дням и посчитает дедлайны."
        action={
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            <Flag className="h-4 w-4" />
            Roadmap этапов
          </Link>
        }
      />

      {params.saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-3 text-sm text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          График пересчитан. Прогресс по материалам сохранён.
        </div>
      )}

      {params.error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-400/[0.07] px-4 py-3 text-sm text-rose-200">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {params.error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Старт"
          value={formatIsoDate(settings.startDate, { withYear: false })}
          hint={formatIsoDate(settings.startDate, { weekday: true })}
          icon={<CalendarDays className="h-3.5 w-3.5" />}
          accent="sky"
        />
        <StatCard
          label="Финиш плана"
          value={summary.lastDate ? formatIsoDate(summary.lastDate, { withYear: false }) : "—"}
          hint={summary.lastDate ? formatIsoDate(summary.lastDate, { weekday: true }) : "график не построен"}
          icon={<Flag className="h-3.5 w-3.5" />}
          accent="violet"
        />
        <StatCard
          label="Недель"
          value={summary.weeks}
          hint={`${settings.weeklyHours} ч в неделю`}
          icon={<Layers className="h-3.5 w-3.5" />}
          accent="emerald"
        />
        <StatCard
          label="Часов в плане"
          value={summary.plannedHours}
          hint="сумма оценок материалов"
          icon={<Clock className="h-3.5 w-3.5" />}
          accent="amber"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
        <form
          action={saveScheduleSettings}
          className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-6 lg:sticky lg:top-6"
        >
          <h2 className="text-lg font-semibold text-white">Настройки графика</h2>
          <p className="mt-1 text-sm text-muted">
            После сохранения план пересобирается заново. Отмеченный прогресс не теряется.
          </p>

          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-slate-300">Дата старта</span>
              <input
                type="date"
                name="startDate"
                required
                defaultValue={settings.startDate}
                className="mt-1.5 w-full rounded-xl border border-line bg-canvas/60 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/20"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-300">Часов в неделю</span>
              <input
                type="number"
                name="weeklyHours"
                min={1}
                max={80}
                step={0.5}
                required
                defaultValue={settings.weeklyHours}
                className="mt-1.5 w-full rounded-xl border border-line bg-canvas/60 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/20"
              />
              <span className="mt-1 block text-[11px] text-slate-500">
                Реалистичный диапазон — 10–15 часов.
              </span>
            </label>

            <fieldset>
              <legend className="text-xs font-medium text-slate-300">Учебные дни</legend>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {WEEKDAY_SHORT.map((label, index) => {
                  const day = index + 1;
                  return (
                    <label
                      key={label}
                      className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-line bg-canvas/50 px-2 py-2 text-xs text-slate-300 transition has-[:checked]:border-sky-400/40 has-[:checked]:bg-sky-400/10 has-[:checked]:text-sky-200"
                    >
                      <input
                        type="checkbox"
                        name="studyDays"
                        value={day}
                        defaultChecked={settings.studyDays.includes(day)}
                        className="h-3.5 w-3.5 accent-sky-400"
                      />
                      {label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            Пересчитать график
          </button>
        </form>

        <div className="space-y-4">
          {weeks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-panel/40 px-6 py-14 text-center">
              <p className="text-sm font-medium text-white">График ещё не построен</p>
              <p className="mx-auto mt-1 max-w-md text-sm text-muted">
                Задайте дату старта и нагрузку слева — план появится здесь.
              </p>
            </div>
          ) : (
            weeks.map((week) => (
              <section
                key={week.weekStart}
                className={`rounded-2xl border p-5 transition ${
                  week.isCurrent
                    ? "border-sky-400/30 bg-sky-400/[0.04]"
                    : "border-line bg-panel/60"
                }`}
              >
                <header className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border text-xs font-semibold ${
                        week.isCurrent
                          ? "border-sky-400/30 bg-sky-400/10 text-sky-200"
                          : "border-line bg-white/[0.04] text-slate-300"
                      }`}
                    >
                      {week.index}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Неделя {week.index}
                        {week.isCurrent && (
                          <span className="ml-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] font-medium text-sky-200">
                            сейчас
                          </span>
                        )}
                      </h3>
                      <p className="text-[11px] text-slate-500">{formatIsoRange(week.weekStart, week.weekEnd)}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-400">
                      {week.plannedHours} ч · {week.percent}%
                    </p>
                    <div className="mt-1 w-28">
                      <ProgressBar value={week.percent} accent={week.isCurrent ? "sky" : "violet"} size="sm" />
                    </div>
                  </div>
                </header>

                <ul className="mt-4 space-y-1.5">
                  {week.items.map((item) => {
                    const palette = ACCENT[item.course.accent];
                    const overdue = item.course.percent < 100 && item.endDate < today;

                    return (
                      <li key={item.course.id}>
                        <Link
                          href={`/courses/${item.course.id}`}
                          className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-white/[0.04]"
                        >
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${palette.dot}`} />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-slate-200">
                              {item.course.title}
                            </span>
                            <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                              {formatIsoRange(item.startDate, item.endDate)} · {item.plannedHours} ч
                            </span>
                          </span>
                          {overdue && (
                            <span className="hidden shrink-0 rounded-full border border-rose-400/30 bg-rose-400/10 px-2 py-0.5 text-[10px] font-medium text-rose-200 sm:inline-flex">
                              просрочено
                            </span>
                          )}
                          <StatusPill percent={item.course.percent} className="shrink-0" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
