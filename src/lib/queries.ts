import { asc, eq, sql } from "drizzle-orm";
import { db, ensureDb } from "@/db/client";
import { courses, progress, scheduleItems, settings, stages } from "@/db/schema";
import type { Accent, CourseFormat, CourseStatus, Language } from "@/lib/course-meta";
import { statusOf } from "@/lib/course-meta";
import { addDays, diffDays, startOfWeek, todayIso } from "@/lib/dates";
import { defaultScheduleSettings, parseStudyDays } from "@/lib/schedule";

export type CourseView = {
  id: number;
  stageId: number;
  parentId: number | null;
  parentTitle: string | null;
  childCount: number;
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

export async function getCourses(): Promise<CourseView[]> {
  await ensureDb();

  const rows = await db
    .select({
      id: courses.id,
      stageId: courses.stageId,
      parentId: courses.parentId,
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
    .orderBy(asc(stages.position), asc(courses.position), asc(courses.id))
    .all();

  const titleById = new Map(rows.map((row) => [row.id, row.title]));
  const childrenByParent = new Map<number, typeof rows>();

  for (const row of rows) {
    if (row.parentId === null) continue;
    const list = childrenByParent.get(row.parentId);
    if (list) list.push(row);
    else childrenByParent.set(row.parentId, [row]);
  }

  return rows.map((row) => {
    const children = childrenByParent.get(row.id) ?? [];
    const parentTitle = row.parentId === null ? null : (titleById.get(row.parentId) ?? null);

    // Курс-контейнер не имеет собственного прогресса: он агрегирует подкурсы.
    if (children.length === 0) {
      return { ...row, parentTitle, childCount: 0 };
    }

    const started = children
      .map((child) => child.startedAt)
      .filter((value): value is string => Boolean(value))
      .sort();
    const allDone = children.every((child) => child.percent >= 100);
    const completed = children
      .map((child) => child.completedAt)
      .filter((value): value is string => Boolean(value))
      .sort();

    return {
      ...row,
      parentTitle,
      childCount: children.length,
      estimatedHours: children.reduce((sum, child) => sum + child.estimatedHours, 0),
      hoursSpent: roundHours(children.reduce((sum, child) => sum + child.hoursSpent, 0)),
      percent: weightedPercent(children),
      notes: "",
      startedAt: started[0] ?? null,
      completedAt: allDone ? (completed[completed.length - 1] ?? null) : null,
      updatedAt:
        children
          .map((child) => child.updatedAt)
          .sort()
          .at(-1) ?? "",
    };
  });
}

export function isProgram(course: CourseView): boolean {
  return course.childCount > 0;
}

/** Материалы без вложенных подкурсов — именно они попадают в график и статистику. */
export async function getLeafCourses(): Promise<CourseView[]> {
  return (await getCourses()).filter((course) => course.childCount === 0);
}

/** Курсы верхнего уровня: программы и самостоятельные материалы. */
export async function getTopLevelCourses(): Promise<CourseView[]> {
  return (await getCourses()).filter((course) => course.parentId === null);
}

export async function getChildCourses(parentId: number): Promise<CourseView[]> {
  return (await getCourses()).filter((course) => course.parentId === parentId);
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

export async function getOverview(): Promise<Overview> {
  const all = await getLeafCourses();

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

export async function getStageViews(): Promise<StageView[]> {
  await ensureDb();
  const stageRows = await db.select().from(stages).orderBy(asc(stages.position)).all();
  const all = await getCourses();
  const leaves = all.filter((course) => course.childCount === 0);
  const topLevel = all.filter((course) => course.parentId === null);

  return stageRows.map((stage) => {
    const items = leaves.filter((item) => item.stageId === stage.id);

    return {
      ...stage,
      total: items.length,
      done: items.filter((item) => item.percent >= 100).length,
      inProgress: items.filter((item) => item.percent > 0 && item.percent < 100).length,
      percent: weightedPercent(items),
      hoursPlanned: items.reduce((sum, item) => sum + item.estimatedHours, 0),
      hoursSpent: roundHours(items.reduce((sum, item) => sum + item.hoursSpent, 0)),
      nextCourse: pickNextCourse(items),
      courses: topLevel.filter((item) => item.stageId === stage.id),
    };
  });
}

export async function getActiveCourses(limit = 4): Promise<CourseView[]> {
  return (await getLeafCourses())
    .filter((item) => item.percent > 0 && item.percent < 100)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export async function getFirstCourse(): Promise<CourseView | undefined> {
  return (await getLeafCourses()).find((item) => item.percent === 0);
}

export async function getCourseById(id: number): Promise<CourseView | undefined> {
  return (await getCourses()).find((item) => item.id === id);
}

export async function getStageBySlug(slug: string): Promise<StageView | undefined> {
  return (await getStageViews()).find((stage) => stage.slug === slug);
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

export type ScheduleSettingsView = {
  startDate: string;
  weeklyHours: number;
  studyDays: number[];
};

export async function getScheduleSettings(): Promise<ScheduleSettingsView> {
  await ensureDb();
  const row = await db.select().from(settings).where(eq(settings.id, 1)).get();

  if (!row) return defaultScheduleSettings();

  return {
    startDate: row.startDate,
    weeklyHours: row.weeklyHours,
    studyDays: parseStudyDays(row.studyDays),
  };
}

export type ScheduleEntryView = {
  course: CourseView;
  startDate: string;
  endDate: string;
  plannedHours: number;
  position: number;
};

export async function getSchedule(): Promise<ScheduleEntryView[]> {
  await ensureDb();
  const rows = await db.select().from(scheduleItems).orderBy(asc(scheduleItems.position)).all();
  const courseById = new Map((await getCourses()).map((course) => [course.id, course]));

  return rows.flatMap((row) => {
    const course = courseById.get(row.courseId);
    if (!course) return [];

    return [
      {
        course,
        startDate: row.startDate,
        endDate: row.endDate,
        plannedHours: row.plannedHours,
        position: row.position,
      },
    ];
  });
}

export type ScheduleWeekView = {
  index: number;
  weekStart: string;
  weekEnd: string;
  isCurrent: boolean;
  items: ScheduleEntryView[];
  plannedHours: number;
  doneHours: number;
  percent: number;
};

export async function getScheduleWeeks(): Promise<ScheduleWeekView[]> {
  const entries = await getSchedule();
  const groups = new Map<string, ScheduleEntryView[]>();

  for (const entry of entries) {
    const key = startOfWeek(entry.startDate);
    const list = groups.get(key);
    if (list) list.push(entry);
    else groups.set(key, [entry]);
  }

  const currentKey = startOfWeek(todayIso());
  const keys = [...groups.keys()].sort();

  return keys.map((weekStart, index) => {
    const items = groups.get(weekStart) ?? [];
    const plannedHours = roundHours(items.reduce((sum, item) => sum + item.plannedHours, 0));

    const earned = items.reduce(
      (sum, item) =>
        sum +
        (Math.min(Math.max(item.course.percent, 0), 100) / 100) * item.plannedHours,
      0,
    );

    return {
      index: index + 1,
      weekStart,
      weekEnd: addDays(weekStart, 6),
      isCurrent: weekStart === currentKey,
      items,
      plannedHours,
      doneHours: roundHours(earned),
      percent: plannedHours === 0 ? 0 : Math.round((earned / plannedHours) * 100),
    };
  });
}

export type TodayAgenda = {
  today: string;
  overdue: ScheduleEntryView[];
  dueToday: ScheduleEntryView[];
  upcoming: ScheduleEntryView[];
  currentWeek: ScheduleWeekView | null;
};

export async function getTodayAgenda(): Promise<TodayAgenda> {
  const today = todayIso();
  const open = (await getSchedule()).filter((entry) => entry.course.percent < 100);
  const weeks = await getScheduleWeeks();

  return {
    today,
    overdue: open
      .filter((entry) => entry.endDate < today)
      .sort((a, b) => a.endDate.localeCompare(b.endDate)),
    dueToday: open.filter((entry) => entry.startDate <= today && entry.endDate >= today),
    upcoming: open
      .filter((entry) => entry.startDate > today)
      .sort((a, b) => a.startDate.localeCompare(b.startDate))
      .slice(0, 3),
    currentWeek: weeks.find((week) => week.isCurrent) ?? null,
  };
}

export async function getScheduleSummary(): Promise<{
  firstDate: string | null;
  lastDate: string | null;
  weeks: number;
  plannedHours: number;
}> {
  const entries = await getSchedule();

  if (entries.length === 0) {
    return { firstDate: null, lastDate: null, weeks: 0, plannedHours: 0 };
  }

  const dates = entries.map((entry) => entry.endDate).sort();
  const lastDate = dates[dates.length - 1];
  const spanDays = diffDays(entries[0].startDate, lastDate) + 1;

  return {
    firstDate: entries[0].startDate,
    lastDate,
    weeks: Math.max(1, Math.ceil(spanDays / 7)),
    plannedHours: roundHours(entries.reduce((sum, entry) => sum + entry.plannedHours, 0)),
  };
}
