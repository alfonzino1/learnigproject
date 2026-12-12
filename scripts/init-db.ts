import { sql } from "drizzle-orm";
import { db, ensureDb } from "../src/db/client";
import { courses, progress, scheduleItems, settings, stages } from "../src/db/schema";

function plural(value: number, one: string, few: string, many: string): string {
  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

async function main() {
  await ensureDb();

  const stageCount = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(stages)
    .get();
  const courseCount = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(courses)
    .get();
  const programCount = await db
    .select({ count: sql<number>`count(distinct parent_id)`.mapWith(Number) })
    .from(courses)
    .get();
  const progressCount = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(progress)
    .get();
  const settingRow = await db.select().from(settings).get();
  const scheduleCount = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(scheduleItems)
    .get();

  const programTotal = programCount?.count ?? 0;
  const materialTotal = (courseCount?.count ?? 0) - programTotal;

  console.log(
    `База готова: ${stageCount?.count ?? 0} ${plural(stageCount?.count ?? 0, "этап", "этапа", "этапов")}, ${programTotal} ${plural(programTotal, "программа", "программы", "программ")}, ${materialTotal} ${plural(materialTotal, "материал", "материала", "материалов")}, ${progressCount?.count ?? 0} записей прогресса.`,
  );
  console.log(
    settingRow
      ? `График: старт ${settingRow.startDate}, ${settingRow.weeklyHours} ч/нед, дни ${settingRow.studyDays}, ${scheduleCount?.count ?? 0} дат.`
      : `График: настройки отсутствуют, ${scheduleCount?.count ?? 0} дат.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
