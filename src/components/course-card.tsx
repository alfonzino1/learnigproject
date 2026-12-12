import { Clock, Layers } from "lucide-react";
import Link from "next/link";
import { ACCENT } from "@/lib/course-meta";
import type { CourseView } from "@/lib/queries";
import { FormatBadge, FreeBadge, LanguageBadge } from "./course-bits";
import { Badge, ProgressBar, StatusPill } from "./ui";

export function CourseCard({ course, showStage = false }: { course: CourseView; showStage?: boolean }) {
  const palette = ACCENT[course.accent];

  return (
    <Link
      href={`/courses/${course.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/70 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-panel-2/80 hover:shadow-xl hover:shadow-black/20"
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl ${palette.glow}`}
      />

      <div className="relative flex flex-wrap items-center gap-1.5">
        <FormatBadge format={course.format} />
        <LanguageBadge language={course.language} />
        <FreeBadge free={course.isFree} />
        {course.childCount > 0 && (
          <Badge className="border-sky-400/20 bg-sky-400/[0.07] text-sky-300">
            <Layers className="h-3.5 w-3.5" />
            {course.childCount} подкурсов
          </Badge>
        )}
        {showStage && (
          <span className={`text-[11px] font-medium ${palette.text}`}>{course.stageTitle}</span>
        )}
      </div>

      <h3 className="relative mt-3 text-base font-semibold leading-snug text-white transition group-hover:text-sky-200">
        {course.title}
      </h3>
      <p className="relative mt-1 text-sm text-muted">{course.provider}</p>
      <p className="relative mt-3 line-clamp-2 text-sm leading-relaxed text-slate-400">
        {course.description}
      </p>

      <div className="relative mt-4 flex items-center gap-1.5 text-xs text-muted">
        <Clock className="h-3.5 w-3.5" />
        {course.hoursSpent > 0
          ? `${course.hoursSpent} из ~${course.estimatedHours} ч`
          : `~${course.estimatedHours} ч`}
      </div>

      <div className="relative mt-auto pt-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <StatusPill percent={course.percent} />
          <span className="text-xs font-medium text-slate-300">{course.percent}%</span>
        </div>
        <ProgressBar value={course.percent} accent={course.accent} size="sm" />
      </div>
    </Link>
  );
}
