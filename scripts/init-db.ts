import { sql } from "drizzle-orm";
import { db } from "../src/db/client";
import { courses, progress, stages } from "../src/db/schema";

const stageCount = db.select({ count: sql<number>`count(*)`.mapWith(Number) }).from(stages).get();
const courseCount = db.select({ count: sql<number>`count(*)`.mapWith(Number) }).from(courses).get();
const progressCount = db
  .select({ count: sql<number>`count(*)`.mapWith(Number) })
  .from(progress)
  .get();

console.log(
  `База готова: ${stageCount?.count ?? 0} этапов, ${courseCount?.count ?? 0} материалов, ${progressCount?.count ?? 0} записей прогресса.`,
);
