import { Check, ChevronRight, Layers, Play, RotateCcw } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormatBadge } from "@/components/course-bits";
import { ProgressBar, ProgressRing, StatusPill } from "@/components/ui";
import { setStatusForm } from "@/lib/actions";
import { ACCENT, LANGUAGE_LABELS } from "@/lib/course-meta";
import { getStageBySlug } from "@/lib/queries";

export const dynamic = "force-dynamic";

const iconButton =
  "grid h-8 w-8 place-items-center rounded-lg border transition disabled:opacity-40";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stage = await getStageBySlug(slug);
  return { title: stage?.title ?? "Этап" };
}

export default async function StagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stage = await getStageBySlug(slug);

  if (!stage) notFound();

  const palette = ACCENT[stage.accent];

  return (
    <div className="space-y-6">
      <Link
        href="/roadmap"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-white"
      >
        Roadmap
        <ChevronRight className="h-4 w-4" />
        <span className="text-slate-500">{stage.title}</span>
      </Link>

      <section
        className={`relative overflow-hidden rounded-3xl border bg-panel/80 p-6 sm:p-8 ${palette.border}`}
      >
        <div
          className={`pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl ${palette.glow}`}
        />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <span
              className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${palette.bg} ${palette.border} ${palette.text}`}
            >
              {stage.months}
            </span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {stage.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              {stage.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <span>{stage.total} материалов</span>
              <span className={palette.text}>{stage.done} пройдено</span>
              <span>{stage.inProgress} в процессе</span>
              <span>~{stage.hoursPlanned} ч оценки</span>
            </div>
          </div>

          <ProgressRing value={stage.percent} caption="этап пройден" size={128} stroke={10} />
        </div>

        <div className="relative mt-6">
          <ProgressBar value={stage.percent} accent={stage.accent} />
        </div>
      </section>

      <div className="space-y-3">
        {stage.courses.map((course, index) => (
          <div
            key={course.id}
            className="rounded-2xl border border-line bg-panel/70 p-4 transition hover:border-white/15"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-xs font-semibold ${palette.bg} ${palette.border} ${palette.text}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/courses/${course.id}`}
                    className="font-medium text-white transition hover:text-sky-200"
                  >
                    {course.title}
                  </Link>
                  <FormatBadge format={course.format} />
                  {course.childCount > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/25 bg-sky-400/10 px-1.5 py-0.5 text-[10px] font-medium text-sky-300">
                      <Layers className="h-3 w-3" />
                      {course.childCount} подкурсов
                    </span>
                  )}
                  <span className="text-[11px] text-slate-500">
                    {LANGUAGE_LABELS[course.language]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {course.provider} · ~{course.estimatedHours} ч
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <ProgressBar
                    value={course.percent}
                    accent={course.accent}
                    size="sm"
                    className="max-w-md"
                  />
                  <span className="w-8 shrink-0 text-right text-[11px] text-slate-400">
                    {course.percent}%
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <StatusPill percent={course.percent} />

                {course.childCount === 0 &&
                  (course.percent < 100 ? (
                    <>
                      <form action={setStatusForm}>
                        <input type="hidden" name="courseId" value={course.id} />
                        <input type="hidden" name="status" value="in_progress" />
                        <button
                          type="submit"
                          aria-label={`Начать: ${course.title}`}
                          title="Начать / продолжить"
                          className={`${iconButton} border-sky-400/25 bg-sky-400/10 text-sky-300 hover:bg-sky-400/20`}
                        >
                          <Play className="h-3.5 w-3.5" />
                        </button>
                      </form>
                      <form action={setStatusForm}>
                        <input type="hidden" name="courseId" value={course.id} />
                        <input type="hidden" name="status" value="done" />
                        <button
                          type="submit"
                          aria-label={`Отметить пройденным: ${course.title}`}
                          title="Отметить пройденным"
                          className={`${iconButton} border-emerald-400/25 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20`}
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      </form>
                    </>
                  ) : (
                    <form action={setStatusForm}>
                      <input type="hidden" name="courseId" value={course.id} />
                      <input type="hidden" name="status" value="todo" />
                      <button
                        type="submit"
                        aria-label={`Сбросить прогресс: ${course.title}`}
                        title="Сбросить прогресс"
                        className={`${iconButton} border-line bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white`}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  ))}

                <Link
                  href={`/courses/${course.id}`}
                  aria-label={`Открыть: ${course.title}`}
                  className={`${iconButton} border-line text-slate-400 hover:border-white/20 hover:text-white`}
                >
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {stage.nextCourse && stage.percent < 100 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-gradient-to-br from-panel to-canvas p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Следующий шаг этапа
            </p>
            <p className="mt-1 text-sm font-medium text-white">{stage.nextCourse.title}</p>
          </div>
          <Link
            href={`/courses/${stage.nextCourse.id}`}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 text-xs font-medium text-sky-200 transition hover:bg-sky-400/20"
          >
            Открыть материал
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
