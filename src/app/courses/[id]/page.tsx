import { ArrowLeft, ChevronRight, Clock, ExternalLink, Layers, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FormatBadge, FreeBadge, LanguageBadge } from "@/components/course-bits";
import { ProgressEditor } from "@/components/progress-editor";
import { ProgressBar, StatusPill } from "@/components/ui";
import { ACCENT, FORMAT_LABELS, LANGUAGE_LABELS } from "@/lib/course-meta";
import { getChildCourses, getCourseById, getStageBySlug } from "@/lib/queries";

export const dynamic = "force-dynamic";

function formatDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function MetaRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-slate-200">{value}</dd>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourseById(Number(id));
  return { title: course?.title ?? "Материал" };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const courseId = Number(id);

  if (!Number.isInteger(courseId) || courseId <= 0) notFound();

  const course = await getCourseById(courseId);
  if (!course) notFound();

  const stage = await getStageBySlug(course.stageSlug);
  const palette = ACCENT[course.accent];
  const children = course.childCount > 0 ? await getChildCourses(course.id) : [];

  return (
    <div className="space-y-6">
      <Link
        href="/courses"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Все материалы
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={`/stages/${course.stageSlug}`}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium ${palette.bg} ${palette.border} ${palette.text}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${palette.dot}`} />
          {course.stageTitle}
        </Link>
        <FormatBadge format={course.format} />
        <LanguageBadge language={course.language} />
        <FreeBadge free={course.isFree} />
        <StatusPill percent={course.percent} />
        {course.parentId !== null && course.parentTitle && (
          <Link
            href={`/courses/${course.parentId}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-1 text-[11px] font-medium text-sky-300 transition hover:bg-sky-400/20"
          >
            <Layers className="h-3 w-3" />
            {course.parentTitle}
          </Link>
        )}
      </div>

      <div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-2 text-sm text-muted">{course.provider}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_330px]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Описание
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{course.description}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-line-soft bg-canvas/40 p-3">
                <p className="text-[11px] text-slate-500">Оценка времени</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />~{course.estimatedHours} ч
                </p>
              </div>
              <div className="rounded-xl border border-line-soft bg-canvas/40 p-3">
                <p className="text-[11px] text-slate-500">Формат</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                  <Layers className="h-3.5 w-3.5 text-slate-400" />
                  {FORMAT_LABELS[course.format]}
                </p>
              </div>
              <div className="rounded-xl border border-line-soft bg-canvas/40 p-3">
                <p className="text-[11px] text-slate-500">Статус</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                  <Target className="h-3.5 w-3.5 text-slate-400" />
                  {course.percent}% пройдено
                </p>
              </div>
            </div>

            {course.url ? (
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                Открыть материал
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <p className="mt-5 rounded-xl border border-dashed border-line bg-canvas/40 px-4 py-3 text-sm text-muted">
                Это практический шаг без внешней ссылки — требования и результат описаны выше.
              </p>
            )}
          </section>

          {children.length > 0 ? (
            <section className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Подкурсы программы · {children.length}
                </h2>
                <span className="text-[11px] text-muted">
                  {children.filter((child) => child.percent >= 100).length} из {children.length}{" "}
                  пройдено
                </span>
              </div>

              <ul className="mt-4 divide-y divide-line-soft">
                {children.map((child, index) => (
                  <li key={child.id} className="py-3">
                    <div className="flex items-start gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-line bg-white/[0.04] text-[10px] font-semibold text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/courses/${child.id}`}
                          className="text-sm font-medium text-slate-200 transition hover:text-sky-200"
                        >
                          {child.title}
                        </Link>
                        <p className="mt-0.5 truncate text-[11px] text-slate-500">
                          {child.provider} · ~{child.estimatedHours} ч
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <ProgressBar
                            value={child.percent}
                            accent={child.accent}
                            size="sm"
                            className="max-w-sm"
                          />
                          <span className="w-8 shrink-0 text-right text-[11px] text-slate-400">
                            {child.percent}%
                          </span>
                        </div>
                      </div>
                      <StatusPill percent={child.percent} />
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-[11px] text-muted">
                Прогресс программы агрегируется по подкурсам: отметьте каждый, чтобы закрыть
                программу.
              </p>
            </section>
          ) : (
            <ProgressEditor
              key={course.id}
              courseId={course.id}
              initialPercent={course.percent}
              initialHours={course.hoursSpent}
              initialNotes={course.notes}
              estimatedHours={course.estimatedHours}
            />
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-line bg-panel/70 p-5">
            <h2 className="text-sm font-semibold text-white">Карточка материала</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <MetaRow
                label="Этап"
                value={
                  <Link href={`/stages/${course.stageSlug}`} className="text-sky-300 hover:text-sky-200">
                    {course.stageTitle}
                  </Link>
                }
              />
              <MetaRow label="Формат" value={FORMAT_LABELS[course.format]} />
              <MetaRow label="Язык" value={LANGUAGE_LABELS[course.language]} />
              <MetaRow
                label="Стоимость"
                value={course.isFree ? "Бесплатно" : "Проверьте на странице"}
              />
              <MetaRow label="Оценка" value={`~${course.estimatedHours} ч`} />
              <MetaRow label="Начато" value={formatDate(course.startedAt)} />
              <MetaRow label="Завершено" value={formatDate(course.completedAt)} />
            </dl>
          </div>

          {stage && (
            <div className="rounded-2xl border border-line bg-gradient-to-br from-panel to-canvas p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {stage.months}
              </p>
              <h2 className="mt-1 text-base font-semibold text-white">{stage.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{stage.description}</p>
              <div className="mt-4">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-muted">
                    {stage.done} из {stage.total} пройдено
                  </span>
                  <span className="text-slate-200">{stage.percent}%</span>
                </div>
                <ProgressBar value={stage.percent} accent={stage.accent} size="sm" />
              </div>
              <Link
                href={`/stages/${stage.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-300 transition hover:text-sky-200"
              >
                Все материалы этапа
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
