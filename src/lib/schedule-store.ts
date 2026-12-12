import { asc, eq, sql } from "drizzle-orm";
import { db, ensureDb } from "@/db/client";
import { courses, scheduleItems, settings, stages } from "@/db/schema";
import { parseIsoDate } from "./dates";
import {
  buildSchedule,
  normalizeStudyDays,
  serializeStudyDays,
  type ScheduleEntry,
  type ScheduleSettingsInput,
} from "./schedule";

export type ScheduleApplyResult =
  | { ok: true; entries: ScheduleEntry[] }
  | { ok: false; error: string };

/**
 * Проверяет настройки, пересобирает график и сохраняет его в БД.
 * Замена schedule_items и обновление настроек идут одной транзакцией.
 * Прогресс курсов не изменяется.
 */
export async function applyScheduleSettings(
  input: ScheduleSettingsInput,
): Promise<ScheduleApplyResult> {
  const startDate = String(input.startDate ?? "").trim();
  const weeklyHours = Math.round(Number(input.weeklyHours) * 10) / 10;
  const studyDays = normalizeStudyDays(input.studyDays ?? []);

  if (!parseIsoDate(startDate)) {
    return { ok: false, error: "Укажите корректную дату старта в формате ГГГГ-ММ-ДД" };
  }
  if (!Number.isFinite(weeklyHours) || weeklyHours < 1 || weeklyHours > 80) {
    return { ok: false, error: "Часы в неделю должны быть от 1 до 80" };
  }
  if (studyDays.length === 0) {
    return { ok: false, error: "Выберите хотя бы один учебный день" };
  }

  await ensureDb();

  // Курс-контейнер не планируется: в график попадают только материалы без подкурсов.
  const schedulable = await db
    .select({ id: courses.id, estimatedHours: courses.estimatedHours })
    .from(courses)
    .innerJoin(stages, eq(courses.stageId, stages.id))
    .where(sql`not exists (select 1 from courses child where child.parent_id = ${courses.id})`)
    .orderBy(asc(stages.position), asc(courses.position), asc(courses.id))
    .all();

  let entries: ScheduleEntry[];
  try {
    entries = buildSchedule(schedulable, { startDate, weeklyHours, studyDays });
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Не удалось построить график",
    };
  }

  const timestamp = new Date().toISOString();
  const studyDaysValue = serializeStudyDays(studyDays);

  await db.transaction(async (tx) => {
    await tx
      .insert(settings)
      .values({
        id: 1,
        startDate,
        weeklyHours,
        studyDays: studyDaysValue,
        updatedAt: timestamp,
      })
      .onConflictDoUpdate({
        target: settings.id,
        set: { startDate, weeklyHours, studyDays: studyDaysValue, updatedAt: timestamp },
      })
      .run();

    await tx.delete(scheduleItems).run();

    if (entries.length > 0) {
      await tx
        .insert(scheduleItems)
        .values(
          entries.map((entry, index) => ({
            courseId: entry.courseId,
            startDate: entry.startDate,
            endDate: entry.endDate,
            plannedHours: entry.plannedHours,
            position: index,
          })),
        )
        .run();
    }
  });

  return { ok: true, entries };
}
