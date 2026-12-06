import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { courses, progress, stages } from "@/db/schema";
import type { Accent, CourseFormat, CourseStatus, Language } from "@/lib/course-meta";
import { statusOf } from "@/lib/course-meta";

export type CourseView = {
  id: number;
  stageId: number;
  stageSlug: string;
  stageTitle: string;
  stageMonths: string;
  accent: Accent;
  title: string;
  provider: string;
  url: string | null;
  language: Language;
  format: CourseFormat;
  isFree: boolean;
  estimatedHours: number;
  description: string;
  percent: number;
  hoursSpent: number;
  notes: string;
  startedAt: string | null;
  completedAt: string | null;
  updatedAt: string;
};

export type StageView = {
  id: number;
  slug: string;
  title: string;
  months: string;
  description: string;
  accent: Accent;
  position: number;
  total: number;
  done: number;
  inProgress: number;
  percent: number;
  hoursPlanned: number;
  hoursSpent: number;
  nextCourse: CourseView | null;
  courses: CourseView[];
};

export type Overview = {
  total: number;
  done: number;
  inProgress: number;
  notStarted: number;
  percent: number;
  hoursSpent: number;
  hoursPlanned: number;
};

export function getCourses(): CourseView[] {
  const rows = db
    .select({
      id: courses.id,
      stageId: courses.stageId,
      stageSlug: stages.slug,
      stageTitle: stages.title,
      stageMonths: stages.months,
      accent: stages.accent,
      title: courses.title,
      provider: courses.provider,
      url: courses.url,
      language: courses.language,
      format: courses.format,
      isFree: courses.isFree,
      estimatedHours: courses.estimatedHours,
      description: courses.description,
      percent: sql<number>`coalesce(${progress.percent}, 0)`.mapWith(Number),
      hoursSpent: sql<number>`coalesce(${progress.hoursSpent}, 0)`.mapWith(Number),
      notes: sql<string>`coalesce(${progress.notes}, '')`,
      startedAt: progress.startedAt,
      completedAt: progress.completedAt,
      updatedAt: sql<string>`coalesce(${progress.updatedAt}, '')`,
    })
    .from(courses)
    .innerJoin(stages, eq(courses.stageId, stages.id))
    .leftJoin(progress, eq(progress.courseId, courses.id))
    .orderBy(asc(stages.position), asc(courses.position))
    .all();

  return rows;
}

function weightedPercent(items: { percent: number; estimatedHours: number }[]): number {
  const totalHours = items.reduce((sum, item) => sum + Math.max(item.estimatedHours, 0), 0);
  if (totalHours === 0) return 0;

  const earned = items.reduce(
    (sum, item) =>
      sum +
      (Math.min(Math.max(item.percent, 0), 100) / 100) * Math.max(item.estimatedHours, 0),
    0,
  );

  return Math.round((earned / totalHours) * 100);
}

function roundHours(value: number): number {
  return Math.round(value * 10) / 10;
}

function pickNextCourse(items: CourseView[]): CourseView | null {
  const active = items
    .filter((item) => item.percent > 0 && item.percent < 100)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  if (active.length > 0) return active[0];
  return items.find((item) => item.percent === 0) ?? null;
}

export function getOverview(): Overview {
  const all = getCourses();

  return {
    total: all.length,
    done: all.filter((item) => item.percent >= 100).length,
    inProgress: all.filter((item) => item.percent > 0 && item.percent < 100).length,
    notStarted: all.filter((item) => item.percent === 0).length,
    percent: weightedPercent(all),
    hoursSpent: roundHours(all.reduce((sum, item) => sum + item.hoursSpent, 0)),
    hoursPlanned: all.reduce((sum, item) => sum + item.estimatedHours, 0),
  };
}

export function getStageViews(): StageView[] {
  const stageRows = db.select().from(stages).orderBy(asc(stages.position)).all();
  const all = getCourses();

  return stageRows.map((stage) => {
    const items = all.filter((item) => item.stageId === stage.id);

    return {
      ...stage,
      total: items.length,
      done: items.filter((item) => item.percent >= 100).length,
      inProgress: items.filter((item) => item.percent > 0 && item.percent < 100).length,
      percent: weightedPercent(items),
      hoursPlanned: items.reduce((sum, item) => sum + item.estimatedHours, 0),
      hoursSpent: roundHours(items.reduce((sum, item) => sum + item.hoursSpent, 0)),
      nextCourse: pickNextCourse(items),
      courses: items,
    };
  });
}

export function getActiveCourses(limit = 4): CourseView[] {
  return getCourses()
    .filter((item) => item.percent > 0 && item.percent < 100)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function getCourseById(id: number): CourseView | undefined {
  return getCourses().find((item) => item.id === id);
}

export function getStageBySlug(slug: string): StageView | undefined {
  return getStageViews().find((stage) => stage.slug === slug);
}

export type CourseFilters = {
  q?: string;
  stage?: string;
  status?: CourseStatus | "all";
  format?: CourseFormat | "all";
  language?: Language | "all";
};

export function filterCourses(items: CourseView[], filters: CourseFilters): CourseView[] {
  const query = filters.q?.trim().toLowerCase();

  return items.filter((item) => {
    if (filters.stage && filters.stage !== "all" && item.stageSlug !== filters.stage) {
      return false;
    }
    if (filters.status && filters.status !== "all" && statusOf(item.percent) !== filters.status) {
      return false;
    }
    if (filters.format && filters.format !== "all" && item.format !== filters.format) {
      return false;
    }
    if (filters.language && filters.language !== "all" && item.language !== filters.language) {
      return false;
    }
    if (query) {
      const haystack =
        `${item.title} ${item.provider} ${item.description} ${item.stageTitle}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}
