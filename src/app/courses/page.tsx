import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { CourseFilters } from "@/components/course-filters";
import { EmptyState } from "@/components/ui";
import {
  FORMAT_LABELS,
  NAV_STAGES,
  type CourseFormat,
  type CourseStatus,
  type Language,
} from "@/lib/course-meta";
import { filterCourses, getStageViews, getTopLevelCourses } from "@/lib/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const STATUSES: CourseStatus[] = ["todo", "in_progress", "done"];

function pick(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function parseStatus(value: string): CourseStatus | "all" {
  return STATUSES.includes(value as CourseStatus) ? (value as CourseStatus) : "all";
}

function parseFormat(value: string): CourseFormat | "all" {
  return value in FORMAT_LABELS ? (value as CourseFormat) : "all";
}

function parseLanguage(value: string): Language | "all" {
  return value === "ru" || value === "en" ? value : "all";
}

function parseStage(value: string): string {
  return NAV_STAGES.some((stage) => stage.slug === value) ? value : "all";
}

export default async function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const current = {
    q: pick(params.q),
    stage: parseStage(pick(params.stage)),
    status: parseStatus(pick(params.status)),
    format: parseFormat(pick(params.format)),
    language: parseLanguage(pick(params.language)),
  };

  const all = await getTopLevelCourses();
  const stages = await getStageViews();
  const items = filterCourses(all, current);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300/80">
            Библиотека
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Все материалы пути
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {all.length} материалов: курсы, тренажёры, статьи, документация и сообщества.
            Фильтруйте по этапу, формату и статусу — цена отмечена на карточках.
          </p>
        </div>
        <Link
          href="/roadmap"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-white/[0.03] px-4 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06]"
        >
          Roadmap
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <CourseFilters
        stages={stages.map((stage) => ({ slug: stage.slug, title: stage.title }))}
        current={current}
        shown={items.length}
        total={all.length}
      />

      {items.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((course) => (
            <CourseCard key={course.id} course={course} showStage />
          ))}
        </div>
      ) : (
        <div className="mt-5">
          <EmptyState
            title="Ничего не найдено"
            description="Попробуйте изменить запрос или сбросить фильтры: возможно, материал называется иначе."
          />
        </div>
      )}
    </div>
  );
}
