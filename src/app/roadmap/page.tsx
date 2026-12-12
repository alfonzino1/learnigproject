import { ChevronRight, Map } from "lucide-react";
import Link from "next/link";
import { ProgressBar } from "@/components/ui";
import { ACCENT, STATUS_LABELS, statusOf, TOTAL_WEEKS, WEEKLY_HOURS } from "@/lib/course-meta";
import { getStageViews } from "@/lib/queries";

export const dynamic = "force-dynamic";

const DOT: Record<"todo" | "in_progress" | "done", string> = {
  todo: "bg-slate-600",
  in_progress: "bg-amber-400",
  done: "bg-emerald-400",
};

export default async function RoadmapPage() {
  const stages = await getStageViews();
  const totalCourses = stages.reduce((sum, stage) => sum + stage.total, 0);
  const totalHours = stages.reduce((sum, stage) => sum + stage.hoursPlanned, 0);
  const done = stages.reduce((sum, stage) => sum + stage.done, 0);

  return (
    <div>
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300/80">
          <Map className="h-3.5 w-3.5" />
          Roadmap
        </p>
        <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          24 недели до системного аналитика
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Последовательность этапов из бесплатных материалов. Двигайтесь сверху вниз, закрепляйте
          каждый этап мини-проектом и не пытайтесь пройти все курсы целиком — выбирайте нужное.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            `${stages.length} этапов`,
            `${totalCourses} материалов`,
            `~${totalHours} ч контента`,
            `${WEEKLY_HOURS} · ~${TOTAL_WEEKS} недель`,
            `${done} пройдено`,
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-8 space-y-5">
        <div
          className="absolute bottom-8 left-[19px] top-8 w-px bg-line md:left-[23px]"
          aria-hidden="true"
        />

        {stages.map((stage, index) => {
          const palette = ACCENT[stage.accent];

          return (
            <div key={stage.id} className="relative flex gap-4 md:gap-6">
              <div
                className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 bg-canvas text-sm font-semibold md:h-12 md:w-12 ${palette.border} ${palette.text}`}
              >
                {index + 1}
              </div>

              <div className="min-w-0 flex-1 rounded-2xl border border-line bg-panel/70 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${palette.bg} ${palette.border} ${palette.text}`}
                    >
                      {stage.months}
                    </span>
                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">
                      <Link href={`/stages/${stage.slug}`} className="transition hover:text-sky-200">
                        {stage.title}
                      </Link>
                    </h2>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">
                      {stage.description}
                    </p>
                  </div>
                  <span className="text-lg font-semibold text-white">{stage.percent}%</span>
                </div>

                <div className="mt-4">
                  <ProgressBar value={stage.percent} accent={stage.accent} size="sm" />
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    <span>
                      {stage.done} из {stage.total} пройдено
                    </span>
                    <span>~{stage.hoursPlanned} ч</span>
                  </div>
                </div>

                <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {stage.courses.map((course) => {
                    const status = statusOf(course.percent);

                    return (
                      <li key={course.id}>
                        <Link
                          href={`/courses/${course.id}`}
                          title={`${course.title} — ${STATUS_LABELS[status]}`}
                          className="group flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT[status]}`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{course.title}</span>
                          {status === "done" && (
                            <span className="ml-auto shrink-0 text-[10px] text-emerald-400">
                              ✓
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href={`/stages/${stage.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-300 transition hover:text-sky-200"
                >
                  Открыть этап
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-gradient-to-br from-panel to-canvas p-5 sm:p-6">
        <h2 className="text-base font-semibold text-white">Как не сорвать план</h2>
        <div className="mt-3 grid gap-3 text-sm leading-relaxed text-slate-400 sm:grid-cols-3">
          <p>
            <span className="font-medium text-slate-200">Мини-проект после этапа.</span> Иначе знания
            не закрепятся: один маленький результат важнее трёх просмотренных курсов.
          </p>
          <p>
            <span className="font-medium text-slate-200">Не копите материалы.</span> Берите только то,
            что нужно для текущего проекта, остальное — по мере необходимости.
          </p>
          <p>
            <span className="font-medium text-slate-200">Ищите работу параллельно.</span> Стажировки и
            junior-позиции аналитика — нормальный вход в профессию.
          </p>
        </div>
      </div>
    </div>
  );
}
