const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

const WEEKDAYS = [
  "понедельник",
  "вторник",
  "среда",
  "четверг",
  "пятница",
  "суббота",
  "воскресенье",
];

export const WEEKDAY_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayIso(): string {
  return toIsoDate(new Date());
}

export function parseIsoDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return toIsoDate(date) === value ? date : null;
}

export function addDays(iso: string, days: number): string {
  const date = parseIsoDate(iso);
  if (!date) throw new Error(`Некорректная дата: ${iso}`);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

export function isoWeekday(iso: string): number {
  const date = parseIsoDate(iso);
  if (!date) return 0;
  const weekday = date.getDay();
  return weekday === 0 ? 7 : weekday;
}

export function startOfWeek(iso: string): string {
  return addDays(iso, -(isoWeekday(iso) - 1));
}

export function diffDays(from: string, to: string): number {
  const a = parseIsoDate(from);
  const b = parseIsoDate(to);
  if (!a || !b) return 0;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

export function formatIsoDate(
  iso: string,
  options: { withYear?: boolean; weekday?: boolean } = {},
): string {
  const date = parseIsoDate(iso);
  if (!date) return iso;

  const parts: string[] = [];
  if (options.weekday) parts.push(WEEKDAYS[isoWeekday(iso) - 1]);
  parts.push(`${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}`);
  if (options.withYear !== false) parts.push(String(date.getFullYear()));

  return parts.join(" ");
}

export function formatIsoRange(start: string, end: string): string {
  if (start === end) return formatIsoDate(start);
  return `${formatIsoDate(start, { withYear: false })} — ${formatIsoDate(end)}`;
}
