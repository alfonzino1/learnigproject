"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, ensureDb } from "@/db/client";
import { courses, progress, stages } from "@/db/schema";
import type { CourseStatus } from "@/lib/course-meta";
import { applyScheduleSettings } from "@/lib/schedule-store";

export type ActionResult = { ok: boolean; error?: string };

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

async function getStageSlug(courseId: number): Promise<string | null> {
  await ensureDb();
  const row = await db
    .select({ slug: stages.slug })
    .from(courses)
    .innerJoin(stages, eq(courses.stageId, stages.id))
    .where(eq(courses.id, courseId))
    .get();

  return row?.slug ?? null;
}

function revalidateCourse(courseId: number, stageSlug: string) {
  revalidatePath("/");
  revalidatePath("/courses");
  revalidatePath(`/courses/${courseId}`);
  revalidatePath("/roadmap");
  revalidatePath(`/stages/${stageSlug}`);
}

export async function saveCourseProgress(input: {
  courseId: number;
  percent: number;
  hoursSpent: number;
  notes: string;
}): Promise<ActionResult> {
  await ensureDb();

  const courseId = Math.trunc(Number(input.courseId));
  if (!Number.isInteger(courseId) || courseId <= 0) {
    return { ok: false, error: "Некорректный идентификатор курса" };
  }

  const stageSlug = await getStageSlug(courseId);
  if (!stageSlug) {
    return { ok: false, error: "Курс не найден" };
  }

  const existing = await db
    .select()
    .from(progress)
    .where(eq(progress.courseId, courseId))
    .get();

  const percent = Math.round(clamp(Number(input.percent), 0, 100));
  const hoursSpent = Math.round(clamp(Number(input.hoursSpent), 0, 100000) * 10) / 10;
  const notes = String(input.notes ?? "").slice(0, 5000);
  const timestamp = new Date().toISOString();

  const startedAt = existing?.startedAt ?? (percent > 0 ? timestamp : null);
  const completedAt = percent >= 100 ? (existing?.completedAt ?? timestamp) : null;

  await db
    .insert(progress)
    .values({
      courseId,
      percent,
      hoursSpent,
      notes,
      startedAt,
      completedAt,
      updatedAt: timestamp,
    })
    .onConflictDoUpdate({
      target: progress.courseId,
      set: {
        percent,
        hoursSpent,
        notes,
        startedAt,
        completedAt,
        updatedAt: timestamp,
      },
    })
    .run();

  revalidateCourse(courseId, stageSlug);
  return { ok: true };
}

export async function setCourseStatus(
  courseId: number,
  status: CourseStatus,
): Promise<ActionResult> {
  if (!["todo", "in_progress", "done"].includes(status)) {
    return { ok: false, error: "Некорректный статус" };
  }

  await ensureDb();

  const id = Math.trunc(Number(courseId));
  const existing = await db
    .select()
    .from(progress)
    .where(eq(progress.courseId, id))
    .get();

  let percent = 0;
  if (status === "done") {
    percent = 100;
  } else if (status === "in_progress") {
    const current = existing?.percent ?? 0;
    percent = current > 0 && current < 100 ? current : 10;
  }

  return saveCourseProgress({
    courseId: id,
    percent,
    hoursSpent: existing?.hoursSpent ?? 0,
    notes: existing?.notes ?? "",
  });
}

export async function setStatusForm(formData: FormData): Promise<void> {
  const courseId = Number(formData.get("courseId"));
  const status = String(formData.get("status")) as CourseStatus;

  if (!Number.isInteger(courseId) || courseId <= 0) return;
  if (!["todo", "in_progress", "done"].includes(status)) return;

  await setCourseStatus(courseId, status);
}

function calendarError(message: string): never {
  redirect(`/calendar?error=${encodeURIComponent(message)}`);
}

export async function saveScheduleSettings(formData: FormData): Promise<void> {
  const result = await applyScheduleSettings({
    startDate: String(formData.get("startDate") ?? ""),
    weeklyHours: Number(formData.get("weeklyHours")),
    studyDays: formData.getAll("studyDays").map((value) => Number(value)),
  });

  if (!result.ok) {
    calendarError(result.error);
  }

  revalidatePath("/");
  revalidatePath("/calendar");
  revalidatePath("/roadmap");

  redirect("/calendar?saved=1");
}
