export type Language = "ru" | "en";

export type CourseFormat =
  | "course"
  | "video"
  | "book"
  | "docs"
  | "practice"
  | "community"
  | "article"
  | "tool";

export type Accent = "sky" | "violet" | "emerald" | "amber" | "rose" | "teal" | "indigo";

export type CourseStatus = "todo" | "in_progress" | "done";

export const FORMAT_LABELS: Record<CourseFormat, string> = {
  course: "Курс",
  video: "Видео",
  book: "Книга",
  docs: "Документация",
  practice: "Практика",
  community: "Сообщество",
  article: "Статья",
  tool: "Инструмент",
};

export const LANGUAGE_LABELS: Record<Language, string> = {
  ru: "Русский",
  en: "English",
};

export const STATUS_LABELS: Record<CourseStatus, string> = {
  todo: "Не начато",
  in_progress: "В процессе",
  done: "Пройдено",
};

export function statusOf(percent: number): CourseStatus {
  if (percent >= 100) return "done";
  if (percent > 0) return "in_progress";
  return "todo";
}

export const ACCENT: Record<
  Accent,
  {
    text: string;
    bg: string;
    border: string;
    bar: string;
    dot: string;
    glow: string;
  }
> = {
  sky: {
    text: "text-sky-300",
    bg: "bg-sky-400/10",
    border: "border-sky-400/25",
    bar: "from-sky-400 to-cyan-300",
    dot: "bg-sky-400",
    glow: "bg-sky-500/20",
  },
  violet: {
    text: "text-violet-300",
    bg: "bg-violet-400/10",
    border: "border-violet-400/25",
    bar: "from-violet-400 to-fuchsia-300",
    dot: "bg-violet-400",
    glow: "bg-violet-500/20",
  },
  emerald: {
    text: "text-emerald-300",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/25",
    bar: "from-emerald-400 to-teal-300",
    dot: "bg-emerald-400",
    glow: "bg-emerald-500/20",
  },
  amber: {
    text: "text-amber-300",
    bg: "bg-amber-400/10",
    border: "border-amber-400/25",
    bar: "from-amber-400 to-orange-300",
    dot: "bg-amber-400",
    glow: "bg-amber-500/20",
  },
  rose: {
    text: "text-rose-300",
    bg: "bg-rose-400/10",
    border: "border-rose-400/25",
    bar: "from-rose-400 to-pink-300",
    dot: "bg-rose-400",
    glow: "bg-rose-500/20",
  },
  teal: {
    text: "text-teal-300",
    bg: "bg-teal-400/10",
    border: "border-teal-400/25",
    bar: "from-teal-400 to-emerald-300",
    dot: "bg-teal-400",
    glow: "bg-teal-500/20",
  },
  indigo: {
    text: "text-indigo-300",
    bg: "bg-indigo-400/10",
    border: "border-indigo-400/25",
    bar: "from-indigo-400 to-sky-300",
    dot: "bg-indigo-400",
    glow: "bg-indigo-500/20",
  },
};

export const NAV_STAGES: { slug: string; title: string; short: string; accent: Accent }[] = [
  { slug: "foundation", title: "Фундамент аналитика", short: "Роль · требования", accent: "sky" },
  { slug: "requirements", title: "Требования", short: "FR/NFR · User Story", accent: "violet" },
  { slug: "sql", title: "SQL и PostgreSQL", short: "SELECT · JOIN · CTE", accent: "emerald" },
  { slug: "modeling", title: "BPMN, UML", short: "Схемы процессов", accent: "amber" },
  { slug: "api", title: "HTTP и REST", short: "Postman · OpenAPI", accent: "rose" },
  { slug: "tools", title: "Инструменты", short: "Jira · Git · Kafka", accent: "teal" },
  { slug: "portfolio", title: "Портфолио", short: "Практика · работа", accent: "indigo" },
];

export const TOTAL_WEEKS = 24;
export const WEEKLY_HOURS = "10–15 ч/нед";
