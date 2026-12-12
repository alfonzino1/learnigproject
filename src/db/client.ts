import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createClient } from "@libsql/client";
import { asc, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";
import {
  buildSchedule,
  defaultScheduleSettings,
  parseStudyDays,
  serializeStudyDays,
} from "../lib/schedule";
import * as schema from "./schema";
import { seedCourses, seedStages } from "./seed-data";

/**
 * Один драйвер для локального файла и Turso:
 * - локально: file:///.../data/tracker.db
 * - на Vercel: TURSO_DATABASE_URL (+ TURSO_AUTH_TOKEN)
 */
function resolveUrl(): string {
  const remote = process.env.TURSO_DATABASE_URL?.trim();
  if (remote) return remote;

  const configured = process.env.DATABASE_PATH?.trim();
  const file = configured
    ? path.resolve(configured)
    : path.join(process.cwd(), "data", "tracker.db");

  fs.mkdirSync(path.dirname(file), { recursive: true });
  return pathToFileURL(file).href;
}

const client = createClient({
  url: resolveUrl(),
  authToken: process.env.TURSO_AUTH_TOKEN?.trim() || undefined,
});

export const db = drizzle({ client, schema });

const DDL = [
  `CREATE TABLE IF NOT EXISTS stages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    months TEXT NOT NULL,
    description TEXT NOT NULL,
    accent TEXT NOT NULL,
    position INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    stage_id INTEGER NOT NULL REFERENCES stages(id) ON DELETE CASCADE,
    parent_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    provider TEXT NOT NULL,
    url TEXT,
    language TEXT NOT NULL DEFAULT 'ru',
    format TEXT NOT NULL,
    is_free INTEGER NOT NULL DEFAULT 1,
    estimated_hours INTEGER NOT NULL DEFAULT 10,
    description TEXT NOT NULL,
    position INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS courses_stage_idx ON courses(stage_id)`,
  `CREATE TABLE IF NOT EXISTS progress (
    course_id INTEGER PRIMARY KEY REFERENCES courses(id) ON DELETE CASCADE,
    percent INTEGER NOT NULL DEFAULT 0,
    hours_spent REAL NOT NULL DEFAULT 0,
    notes TEXT NOT NULL DEFAULT '',
    started_at TEXT,
    completed_at TEXT,
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE INDEX IF NOT EXISTS progress_updated_idx ON progress(updated_at)`,
  `CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    start_date TEXT NOT NULL,
    weekly_hours REAL NOT NULL DEFAULT 15,
    study_days TEXT NOT NULL DEFAULT '1,2,3,4,5',
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE TABLE IF NOT EXISTS schedule_items (
    course_id INTEGER PRIMARY KEY REFERENCES courses(id) ON DELETE CASCADE,
    start_date TEXT NOT NULL,
    end_date TEXT NOT NULL,
    planned_hours REAL NOT NULL,
    position INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS schedule_end_idx ON schedule_items(end_date)`,
];

async function migrate(sqlite: { execute: (query: string) => Promise<{ rows: unknown[] }> }) {
  const result = await sqlite.execute("PRAGMA table_info(courses)");
  const columns = result.rows as { name?: string }[];

  if (!columns.some((column) => column.name === "parent_id")) {
    await sqlite.execute(
      "ALTER TABLE courses ADD COLUMN parent_id INTEGER REFERENCES courses(id) ON DELETE CASCADE",
    );
  }

  await sqlite.execute("CREATE INDEX IF NOT EXISTS courses_parent_idx ON courses(parent_id)");
}

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

async function seedCatalog(tx: Tx) {
  const stageRows = await tx.insert(schema.stages).values(seedStages).returning().all();
  const stageIdBySlug = new Map(stageRows.map((row) => [row.slug, row.id]));
  const courseIdByKey = new Map<string, number>();

  // Первый проход: вставляем все курсы без родителя.
  for (const course of seedCourses) {
    const stageId = stageIdBySlug.get(course.stageSlug);
    if (!stageId) {
      throw new Error(`Неизвестный этап в сиде: ${course.stageSlug}`);
    }

    const insertedCourse = await tx
      .insert(schema.courses)
      .values({
        stageId,
        title: course.title,
        provider: course.provider,
        url: course.url,
        language: course.language,
        format: course.format,
        isFree: course.isFree,
        estimatedHours: course.estimatedHours,
        description: course.description,
        position: course.position,
      })
      .returning({ id: schema.courses.id })
      .get();

    if (!insertedCourse) {
      throw new Error(`Не удалось вставить курс: ${course.title}`);
    }

    courseIdByKey.set(course.key, insertedCourse.id);
  }

  // Второй проход: связываем подкурсы с курсами-контейнерами.
  for (const course of seedCourses) {
    if (!course.parentKey) continue;

    const courseId = courseIdByKey.get(course.key);
    const parentId = courseIdByKey.get(course.parentKey);
    if (!courseId || !parentId) {
      throw new Error(`Неизвестный родитель в сиде: ${course.parentKey}`);
    }

    await tx
      .update(schema.courses)
      .set({ parentId })
      .where(eq(schema.courses.id, courseId))
      .run();
  }

  const inserted = [...courseIdByKey.values()];

  if (inserted.length > 0) {
    await tx
      .insert(schema.progress)
      .values(inserted.map((courseId) => ({ courseId })))
      .run();
  }
}

async function seedSchedule(tx: Tx, settingsRow: typeof schema.settings.$inferSelect) {
  const schedulable = await tx
    .select({ id: schema.courses.id, estimatedHours: schema.courses.estimatedHours })
    .from(schema.courses)
    .innerJoin(schema.stages, eq(schema.courses.stageId, schema.stages.id))
    .where(sql`not exists (select 1 from courses child where child.parent_id = ${schema.courses.id})`)
    .orderBy(asc(schema.stages.position), asc(schema.courses.position), asc(schema.courses.id))
    .all();

  const entries = buildSchedule(schedulable, {
    startDate: settingsRow.startDate,
    weeklyHours: settingsRow.weeklyHours,
    studyDays: parseStudyDays(settingsRow.studyDays),
  });

  if (entries.length > 0) {
    await tx
      .insert(schema.scheduleItems)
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
}

async function readSettings(tx: Tx) {
  return tx.select().from(schema.settings).where(eq(schema.settings.id, 1)).get();
}

async function ensureSettings(tx: Tx) {
  const existing = await readSettings(tx);
  if (existing) return existing;

  const defaults = defaultScheduleSettings();
  await tx
    .insert(schema.settings)
    .values({
      id: 1,
      startDate: defaults.startDate,
      weeklyHours: defaults.weeklyHours,
      studyDays: serializeStudyDays(defaults.studyDays),
      updatedAt: new Date().toISOString(),
    })
    .run();

  const created = await readSettings(tx);
  if (!created) throw new Error("Не удалось создать настройки графика");
  return created;
}

async function bootstrap() {
  await client.execute("PRAGMA foreign_keys = ON");
  await client.batch(DDL, "write");
  await migrate(client);

  await db.transaction(async (tx) => {
    const courseCount = await tx
      .select({ count: sql<number>`count(*)`.mapWith(Number) })
      .from(schema.courses)
      .get();

    if ((courseCount?.count ?? 0) === 0) {
      await seedCatalog(tx);
    }

    const settingsRow = await ensureSettings(tx);

    const scheduleCount = await tx
      .select({ count: sql<number>`count(*)`.mapWith(Number) })
      .from(schema.scheduleItems)
      .get();

    if ((scheduleCount?.count ?? 0) === 0) {
      await seedSchedule(tx, settingsRow);
    }
  });
}

export type CatalogResetResult = {
  backupSuffix: string;
  stages: number;
  courses: number;
  leaves: number;
  progress: number;
  schedule: number;
};

export type ProgressStats = {
  active: number;
  percent: number;
  hours: number;
};

export class CatalogResetBlockedError extends Error {
  constructor(public readonly stats: ProgressStats) {
    super("В базе есть прогресс — пересборка отменена");
    this.name = "CatalogResetBlockedError";
  }
}

/**
 * Пересоздаёт каталог этапов и материалов по актуальному сиду.
 * Перед удалением копирует таблицы в `backup_<дата>_*`, настройки графика
 * (дата старта, часы, учебные дни) сохраняются, график пересобирается заново.
 * Если есть реальный прогресс, требует `force: true`.
 */
export async function resetCatalog(options: { force?: boolean } = {}): Promise<CatalogResetResult> {
  await ensureDb();

  let blocked: ProgressStats | null = null;

  const result = await db.transaction(async (tx): Promise<CatalogResetResult | null> => {
    const active = await tx
      .select({
        active: sql<number>`count(*)`.mapWith(Number),
        percent: sql<number>`coalesce(sum(percent), 0)`.mapWith(Number),
        hours: sql<number>`coalesce(sum(hours_spent), 0)`.mapWith(Number),
      })
      .from(schema.progress)
      .where(
        sql`percent > 0 or hours_spent > 0 or length(trim(notes)) > 0 or started_at is not null`,
      )
      .get();

    blocked = {
      active: active?.active ?? 0,
      percent: active?.percent ?? 0,
      hours: active?.hours ?? 0,
    };
    if (blocked.active > 0 && !options.force) return null;

    const stamp = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
    const backup = (table: string) => `backup_${stamp}_${table}`;

    for (const table of ["stages", "courses", "progress", "schedule_items"]) {
      await tx.run(sql.raw(`CREATE TABLE IF NOT EXISTS ${backup(table)} AS SELECT * FROM ${table}`));
    }

    await tx.run(sql`DELETE FROM schedule_items`);
    await tx.run(sql`DELETE FROM progress`);
    await tx.run(sql`DELETE FROM courses`);
    await tx.run(sql`DELETE FROM stages`);
    await tx.run(sql`DELETE FROM sqlite_sequence WHERE name IN ('stages', 'courses')`);

    await seedCatalog(tx);
    const settingsRow = await ensureSettings(tx);
    await seedSchedule(tx, settingsRow);

    const countOf = async (table: typeof schema.stages | typeof schema.courses | typeof schema.progress | typeof schema.scheduleItems) => {
      const row = await tx
        .select({ count: sql<number>`count(*)`.mapWith(Number) })
        .from(table)
        .get();
      return row?.count ?? 0;
    };

    const leaves = await tx
      .select({ count: sql<number>`count(*)`.mapWith(Number) })
      .from(schema.courses)
      .where(sql`not exists (select 1 from courses child where child.parent_id = ${schema.courses.id})`)
      .get();

    return {
      backupSuffix: stamp,
      stages: await countOf(schema.stages),
      courses: await countOf(schema.courses),
      leaves: leaves?.count ?? 0,
      progress: await countOf(schema.progress),
      schedule: await countOf(schema.scheduleItems),
    };
  });

  if (!result) throw new CatalogResetBlockedError(blocked ?? { active: 0, percent: 0, hours: 0 });
  return result;
}

let ready: Promise<void> | null = null;

/** Гарантирует, что схема создана и данные засеяны, до первого запроса. */
export function ensureDb(): Promise<void> {
  ready ??= bootstrap().catch((error) => {
    ready = null;
    throw error;
  });
  return ready;
}
