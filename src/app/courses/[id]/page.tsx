import { ArrowLeft, ChevronRight, Clock, ExternalLink, Layers, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FormatBadge, FreeBadge, LanguageBadge } from "@/components/course-bits";
import { ProgressEditor } from "@/components/progress-editor";
import { ProgressBar, StatusPill } from "@/components/ui";
import { ACCENT, FORMAT_LABELS, LANGUAGE_LABELS } from "@/lib/course-meta";
import { getCourseById, getStageBySlug } from "@/lib/queries";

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
  const course = getCourseById(Number(id));
  return { title: course?.title ?? "Материал" };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const courseId = Number(id);

  if (!Number.isInteger(courseId) || courseId <= 0) notFound();

  const course = getCourseById(courseId);
  if (!course) notFound();

  const stage = getStageBySlug(course.stageSlug);
  const palette = ACCENT[course.accent];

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
        <FreeBadge />
        <StatusPill percent={course.percent} />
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

          <ProgressEditor
            key={course.id}
            courseId={course.id}
            initialPercent={course.percent}
            initialHours={course.hoursSpent}
            initialNotes={course.notes}
            estimatedHours={course.estimatedHours}
          />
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
              <MetaRow label="Стоимость" value="Бесплатно" />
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
