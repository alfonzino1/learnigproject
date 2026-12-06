import { sql } from "drizzle-orm";
import { index, integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";
import type { Accent, CourseFormat, Language } from "../lib/course-meta";

export const stages = sqliteTable("stages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  months: text("months").notNull(),
  description: text("description").notNull(),
  accent: text("accent").$type<Accent>().notNull(),
  position: integer("position").notNull(),
});

export const courses = sqliteTable(
  "courses",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    stageId: integer("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    provider: text("provider").notNull(),
    url: text("url"),
    language: text("language").$type<Language>().notNull().default("ru"),
    format: text("format").$type<CourseFormat>().notNull(),
    isFree: integer("is_free", { mode: "boolean" }).notNull().default(true),
    estimatedHours: integer("estimated_hours").notNull().default(10),
    description: text("description").notNull(),
    position: integer("position").notNull(),
  },
  (table) => [index("courses_stage_idx").on(table.stageId)],
);

export const progress = sqliteTable(
  "progress",
  {
    courseId: integer("course_id")
      .primaryKey()
      .references(() => courses.id, { onDelete: "cascade" }),
    percent: integer("percent").notNull().default(0),
    hoursSpent: real("hours_spent").notNull().default(0),
    notes: text("notes").notNull().default(""),
    startedAt: text("started_at"),
    completedAt: text("completed_at"),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  },
  (table) => [index("progress_updated_idx").on(table.updatedAt)],
);

export type Stage = typeof stages.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Progress = typeof progress.$inferSelect;
