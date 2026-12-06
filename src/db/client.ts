import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import { seedCourses, seedStages } from "./seed-data";

const DDL = `
CREATE TABLE IF NOT EXISTS stages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  months TEXT NOT NULL,
  description TEXT NOT NULL,
  accent TEXT NOT NULL,
  position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  stage_id INTEGER NOT NULL REFERENCES stages(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  provider TEXT NOT NULL,
  url TEXT,
  language TEXT NOT NULL DEFAULT 'ru',
  format TEXT NOT NULL,
  is_free INTEGER NOT NULL DEFAULT 1,
  estimated_hours INTEGER NOT NULL DEFAULT 10,
  description TEXT NOT NULL,
  position INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS courses_stage_idx ON courses(stage_id);

CREATE TABLE IF NOT EXISTS progress (
  course_id INTEGER PRIMARY KEY REFERENCES courses(id) ON DELETE CASCADE,
  percent INTEGER NOT NULL DEFAULT 0,
  hours_spent REAL NOT NULL DEFAULT 0,
  notes TEXT NOT NULL DEFAULT '',
  started_at TEXT,
  completed_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS progress_updated_idx ON progress(updated_at);
`;

function resolveDbPath(): string {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) return path.resolve(configured);
  return path.join(process.cwd(), "data", "tracker.db");
}

function createDatabase() {
  const file = resolveDbPath();
  fs.mkdirSync(path.dirname(file), { recursive: true });

  const sqlite = new Database(file);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");

  const db = drizzle(sqlite, { schema });
  bootstrap(db, sqlite);
  return db;
}

type AppDatabase = ReturnType<typeof createDatabase>;

function bootstrap(db: AppDatabase, sqlite: Database.Database) {
  sqlite.exec(DDL);

  // Проверка и сид выполняются в одной транзакции, чтобы параллельные
  // запросы при первом запуске не создали дубликаты.
  db.transaction((tx) => {
    const existing = tx
      .select({ count: sql<number>`count(*)`.mapWith(Number) })
      .from(schema.courses)
      .get();

    if ((existing?.count ?? 0) > 0) return;

    const stageRows = tx.insert(schema.stages).values(seedStages).returning().all();
    const stageIdBySlug = new Map(stageRows.map((row) => [row.slug, row.id]));

    const courseRows = seedCourses.map((course) => {
      const stageId = stageIdBySlug.get(course.stageSlug);
      if (!stageId) {
        throw new Error(`Неизвестный этап в сиде: ${course.stageSlug}`);
      }
      return {
        stageId,
        title: course.title,
        provider: course.provider,
        url: course.url,
        language: course.language,
        format: course.format,
        isFree: true,
        estimatedHours: course.estimatedHours,
        description: course.description,
        position: course.position,
      };
    });

    const inserted = tx
      .insert(schema.courses)
      .values(courseRows)
      .returning({ id: schema.courses.id })
      .all();

    if (inserted.length > 0) {
      tx.insert(schema.progress)
        .values(inserted.map(({ id }) => ({ courseId: id })))
        .run();
    }
  });
}

const globalForDb = globalThis as unknown as { __mlopsPathDb?: AppDatabase };

export const db = globalForDb.__mlopsPathDb ?? createDatabase();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__mlopsPathDb = db;
}
