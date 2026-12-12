import { addDays, isoWeekday, todayIso } from "./dates";

export type ScheduleSettingsInput = {
  startDate: string;
  weeklyHours: number;
  studyDays: number[];
};

export type SchedulableCourse = {
  id: number;
  estimatedHours: number;
};

export type ScheduleEntry = {
  courseId: number;
  startDate: string;
  endDate: string;
  plannedHours: number;
};

export const DEFAULT_WEEKLY_HOURS = 15;
export const DEFAULT_STUDY_DAYS = [1, 2, 3, 4, 5];

export function defaultScheduleSettings(): ScheduleSettingsInput {
  return {
    startDate: todayIso(),
    weeklyHours: DEFAULT_WEEKLY_HOURS,
    studyDays: [...DEFAULT_STUDY_DAYS],
  };
}

export function normalizeStudyDays(days: number[]): number[] {
  const valid = days.filter((day) => Number.isInteger(day) && day >= 1 && day <= 7);
  return [...new Set(valid)].sort((a, b) => a - b);
}

export function parseStudyDays(value: string): number[] {
  return normalizeStudyDays(value.split(",").map((part) => Number(part.trim())));
}

export function serializeStudyDays(days: number[]): string {
  return normalizeStudyDays(days).join(",");
}

function nextStudyDay(from: string, studyDays: number[]): string {
  let day = from;
  for (let guard = 0; guard < 3660; guard += 1) {
    if (studyDays.includes(isoWeekday(day))) return day;
    day = addDays(day, 1);
  }
  throw new Error("Не удалось найти учебный день");
}

/**
 * Распределяет материалы по учебным дням с учётом недельной нагрузки.
 * Материал может занимать несколько дней; дедлайн — последний день.
 * Функция чистая и детерминированная: одинаковый вход даёт одинаковый график.
 */
export function buildSchedule(
  courses: SchedulableCourse[],
  settings: ScheduleSettingsInput,
): ScheduleEntry[] {
  const studyDays = normalizeStudyDays(settings.studyDays);

  if (studyDays.length === 0) {
    throw new Error("Выберите хотя бы один учебный день");
  }
  if (!Number.isFinite(settings.weeklyHours) || settings.weeklyHours <= 0) {
    throw new Error("Часы в неделю должны быть больше нуля");
  }

  const dailyCapacity = settings.weeklyHours / studyDays.length;
  const usedByDay = new Map<string, number>();
  let cursor = settings.startDate;

  return courses.map((course) => {
    const hours = Math.max(Number(course.estimatedHours) || 0, 0.5);
    let remaining = hours;
    let firstDay: string | null = null;
    let lastDay = "";
    let day = nextStudyDay(cursor, studyDays);

    for (let guard = 0; remaining > 1e-6 && guard < 100000; guard += 1) {
      const used = usedByDay.get(day) ?? 0;
      const free = dailyCapacity - used;

      if (free <= 1e-6) {
        day = nextStudyDay(addDays(day, 1), studyDays);
        continue;
      }

      const allocated = Math.min(remaining, free);
      usedByDay.set(day, used + allocated);
      remaining -= allocated;

      firstDay ??= day;
      lastDay = day;

      if (remaining > 1e-6) {
        day = nextStudyDay(addDays(day, 1), studyDays);
      }
    }

    cursor = lastDay;

    return {
      courseId: course.id,
      startDate: firstDay ?? settings.startDate,
      endDate: lastDay || settings.startDate,
      plannedHours: hours,
    };
  });
}
