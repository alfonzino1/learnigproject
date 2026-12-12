import {
  BookOpen,
  FileText,
  GraduationCap,
  Newspaper,
  Terminal,
  Users,
  Video,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { LANGUAGE_LABELS, FORMAT_LABELS, type CourseFormat, type Language } from "@/lib/course-meta";
import { Badge } from "./ui";

const FORMAT_ICONS: Record<CourseFormat, LucideIcon> = {
  course: GraduationCap,
  video: Video,
  book: BookOpen,
  docs: FileText,
  practice: Wrench,
  community: Users,
  article: Newspaper,
  tool: Terminal,
};

export function FormatBadge({ format }: { format: CourseFormat }) {
  const Icon = FORMAT_ICONS[format];

  return (
    <Badge>
      <Icon className="h-3.5 w-3.5 text-slate-400" />
      {FORMAT_LABELS[format]}
    </Badge>
  );
}

export function LanguageBadge({ language }: { language: Language }) {
  return (
    <Badge
      className={
        language === "ru"
          ? "border-sky-400/20 bg-sky-400/[0.07] text-sky-300"
          : "border-violet-400/20 bg-violet-400/[0.07] text-violet-300"
      }
    >
      <span title={LANGUAGE_LABELS[language]}>{language.toUpperCase()}</span>
    </Badge>
  );
}

export function FreeBadge({ free = true }: { free?: boolean }) {
  if (!free) {
    return (
      <Badge className="border-amber-400/20 bg-amber-400/[0.07] text-amber-300">
        Проверь цену
      </Badge>
    );
  }

  return (
    <Badge className="border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300">
      Бесплатно
    </Badge>
  );
}
