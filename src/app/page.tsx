import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { ProgressBar, ProgressRing, SectionHeader, StatCard, StatusPill } from "@/components/ui";
import { ACCENT } from "@/lib/course-meta";
import { formatIsoDate, formatIsoRange } from "@/lib/dates";
import {
  getActiveCourses,
  getFirstCourse,
  getOverview,
  getStageViews,
  getTodayAgenda,
  type ScheduleEntryView,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

function AgendaRow({ item }: { item: ScheduleEntryView }) {
  const palette = ACCENT[item.course.accent];

  return (
    <li>
      <Link
        href={`/courses/${item.course.id}`}
        className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 transition hover:bg-white/[0.04]"
      >
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${palette.dot}`} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-medium text-slate-200">
            {item.course.title}
          </span>
          <span className="block truncate text-[10px] text-slate-500">
            {formatIsoRange(item.startDate, item.endDate)} · {item.plannedHours} ч
          </span>
        </span>
      </Link>
    </li>
  );
}

export default async function DashboardPage() {
  const overview = await getOverview();
  const stages = await getStageViews();
  const active = await getActiveCourses(4);
  const firstCourse = await getFirstCourse();
  const agenda = await getTodayAgenda();

  const nextSteps = stages.flatMap((stage) =>
    stage.nextCourse ? [{ stage, course: stage.nextCourse }] : [],
  );

  return (
    <div className="space-y-10">
      <section className="grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel/80 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative flex flex-col items-start gap-7 sm:flex-row sm:items-center">
            <ProgressRing
              value={overview.percent}
              caption={`${overview.done} из ${overview.total} пройдено`}
            />

            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-3 py-1 text-[11px] font-medium text-sky-200">
                <Sparkles className="h-3.5 w-3.5" />
                План на 24 недели
              </p>
              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ваш путь в системный анализ
              </h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                Все материалы подборки в одном месте. Отмечайте прогресс, записывайте часы и
                заметки — и держите темп 10–15 часов в неделю.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/roadmap"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  Открыть roadmap
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-white/[0.03] px-4 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  Библиотека курсов
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-soft pt-4 text-[11px] text-slate-500">
            <span>{overview.total} материалов</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>~{overview.hoursPlanned} ч контента</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>{stages.length} этапов</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>с пометками о цене</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <StatCard
            label="В процессе"
            value={overview.inProgress}
            hint="материалов сейчас"
            icon={<Play className="h-3.5 w-3.5" />}
            accent="amber"
          />
          <StatCard
            label="Пройдено"
            value={overview.done}
            hint={`из ${overview.total} всего`}
            icon={<CheckCircle2 className="h-3.5 w-3.5" />}
            accent="emerald"
          />
          <StatCard
            label="Записано часов"
            value={overview.hoursSpent}
            hint={`план ~${overview.hoursPlanned} ч`}
            icon={<Clock className="h-3.5 w-3.5" />}
            accent="sky"
          />
          <StatCard
            label="Ритм"
            value="10–15 ч"
            hint="в неделю · ~24 недели"
            icon={<Flame className="h-3.5 w-3.5" />}
            accent="violet"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <CalendarDays className="h-4 w-4 text-sky-300" />
            <h2 className="text-lg font-semibold text-white">Сегодня</h2>
            <span className="text-sm text-muted">
              · {formatIsoDate(agenda.today, { weekday: true })}
            </span>
          </div>
          <Link
            href="/calendar"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Календарь
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {agenda.overdue.length === 0 &&
        agenda.dueToday.length === 0 &&
        agenda.upcoming.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            План на сегодня закрыт. Хорошая точка, чтобы сделать мини-проект или отдохнуть.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-rose-400/20 bg-rose-400/[0.05] p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                Просрочено · {agenda.overdue.length}
              </p>
              {agenda.overdue.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">Нет просрочек.</p>
              ) : (
                <ul className="mt-2 space-y-1">
                  {agenda.overdue.slice(0, 3).map((item) => (
                    <AgendaRow key={item.course.id} item={item} />
                  ))}
                </ul>
              )}
              {agenda.overdue.length > 3 && (
                <p className="mt-2 text-[11px] text-rose-300/70">
                  и ещё {agenda.overdue.length - 3}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-sky-400/20 bg-sky-400/[0.05] p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                По плану сегодня · {agenda.dueToday.length}
              </p>
              {agenda.dueToday.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">Сегодня новых материалов нет.</p>
              ) : (
                <ul className="mt-2 space-y-1">
                  {agenda.dueToday.slice(0, 3).map((item) => (
                    <AgendaRow key={item.course.id} item={item} />
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-line bg-white/[0.02] p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Далее · {agenda.upcoming.length}
              </p>
              {agenda.upcoming.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">Следующих материалов нет.</p>
              ) : (
                <ul className="mt-2 space-y-1">
                  {agenda.upcoming.map((item) => (
                    <AgendaRow key={item.course.id} item={item} />
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {agenda.currentWeek && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line-soft pt-3 text-[11px] text-slate-500">
            <span>
              Неделя {agenda.currentWeek.index} ·{" "}
              {formatIsoRange(agenda.currentWeek.weekStart, agenda.currentWeek.weekEnd)}
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>{agenda.currentWeek.plannedHours} ч в плане</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span className="text-slate-400">{agenda.currentWeek.percent}% выполнено</span>
          </div>
        )}
      </section>

      {active.length > 0 ? (
        <section>
          <SectionHeader
            eyebrow="Продолжить"
            title="На чём вы остановились"
            description="Последние материалы, по которым вы двигались."
            action={
              <Link
                href="/courses?status=in_progress"
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 transition hover:text-white"
              >
                Все в процессе
                <ChevronRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {active.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      ) : (
        firstCourse && (
          <section className="relative overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-sky-500/[0.09] via-panel to-violet-500/[0.08] p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl" />
            <p className="relative text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300/80">
              С чего начать
            </p>
            <h2 className="relative mt-2 text-2xl font-semibold tracking-tight text-white">
              Первый шаг — {firstCourse.title}
            </h2>
            <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              {firstCourse.description}
            </p>
            <Link
              href={`/courses/${firstCourse.id}`}
              className="relative mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Открыть материал
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        )
      )}

      <section>
        <SectionHeader
          eyebrow="Этапы"
          title="Пять фаз пути"
          description="Двигайтесь по порядку, но не застревайте: цель — мини-проект после каждого этапа."
          action={
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              Весь roadmap
              <ChevronRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          {stages.map((stage, index) => {
            const palette = ACCENT[stage.accent];

            return (
              <Link
                key={stage.id}
                href={`/stages/${stage.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-line bg-panel/70 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-panel-2/80"
              >
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl ${palette.glow}`}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${palette.bg} ${palette.border} ${palette.text}`}
                    >
                      {stage.months}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-white">{stage.title}</h3>
                  </div>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border text-xs font-semibold ${palette.bg} ${palette.border} ${palette.text}`}
                  >
                    0{index + 1}
                  </span>
                </div>

                <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {stage.description}
                </p>

                <div className="relative mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-muted">
                      {stage.done} из {stage.total} пройдено
                    </span>
                    <span className="font-medium text-slate-200">{stage.percent}%</span>
                  </div>
                  <ProgressBar value={stage.percent} accent={stage.accent} size="sm" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-sky-300" />
            <h2 className="text-lg font-semibold text-white">Ближайшие шаги</h2>
          </div>
          <p className="mt-1 text-sm text-muted">По одному следующему материалу на каждый этап.</p>

          <ul className="mt-4 divide-y divide-line-soft">
            {nextSteps.map(({ stage, course }) => (
              <li key={course.id} className="flex items-center gap-3 py-3">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${ACCENT[stage.accent].dot}`} />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/courses/${course.id}`}
                    className="block truncate text-sm font-medium text-slate-200 transition hover:text-white"
                  >
                    {course.title}
                  </Link>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">
                    {stage.title} · {course.provider}
                  </p>
                </div>
                <StatusPill percent={course.percent} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-gradient-to-br from-panel to-canvas p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-white">Правила, которые работают</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-400">
            {[
              "После каждого этапа — артефакт: BPMN-схема, ER-модель или OpenAPI-спека.",
              "Сертификаты необязательны. Важнее портфолио и умение объяснить решения.",
              "Проверяйте данные сами: SQL экономит дни ожидания выгрузки.",
              "Общайтесь в Telegram-каналах аналитиков — там делятся вакансиями.",
              "Параллельно ищите стажировки и junior-позиции аналитика.",
            ].map((tip, index) => (
              <li key={tip} className="flex gap-3">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-white/[0.04] text-[10px] font-semibold text-slate-300">
                  {index + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <p className="text-center text-[11px] text-slate-600">
        Данные хранятся локально в SQLite. Прогресс не отправляется во внешние сервисы.
      </p>
    </div>
  );
}
