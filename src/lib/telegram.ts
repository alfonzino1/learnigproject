import { formatIsoDate } from "./dates";
import type { TodayAgenda } from "./queries";

/** Экранирует текст для parse_mode=HTML в Telegram. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatHours(value: number): string {
  return `${Math.round(value * 10) / 10} ч`;
}

/**
 * Сообщение «что учить сегодня» по данным графика.
 * Чистая функция: не обращается к БД и сети — её можно тестировать отдельно.
 */
export function formatDailyDigest(agenda: TodayAgenda): string {
  const lines: string[] = [];

  lines.push(`📚 <b>Analyst Path</b> · ${formatIsoDate(agenda.today, { weekday: true })}`);

  if (agenda.dueToday.length > 0) {
    lines.push("");
    lines.push("<b>На сегодня</b>");
    for (const entry of agenda.dueToday) {
      lines.push(
        `• ${escapeHtml(entry.course.title)} — ${formatHours(entry.plannedHours)}, до ${formatIsoDate(entry.endDate, { withYear: false })}`,
      );
    }
  } else {
    lines.push("");
    lines.push("На сегодня по графику материалов нет.");
  }

  if (agenda.overdue.length > 0) {
    lines.push("");
    lines.push("⚠️ <b>Просрочено</b>");
    for (const entry of agenda.overdue.slice(0, 5)) {
      lines.push(
        `• ${escapeHtml(entry.course.title)} — до ${formatIsoDate(entry.endDate, { withYear: false })}`,
      );
    }
    if (agenda.overdue.length > 5) {
      lines.push(`… и ещё ${agenda.overdue.length - 5}`);
    }
  }

  const week = agenda.currentWeek;
  if (week) {
    const percent = week.plannedHours === 0 ? 0 : Math.round((week.doneHours / week.plannedHours) * 100);
    lines.push("");
    lines.push(
      `План недели: ${formatHours(week.plannedHours)}, закрыто ${formatHours(week.doneHours)} (${percent}%)`,
    );
  }

  return lines.join("\n");
}

export type TelegramConfig = { token: string; chatId: string };

export function getTelegramConfig(): TelegramConfig | null {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return null;
  return { token, chatId };
}

export type SendResult = { ok: true } | { ok: false; error: string };

/** Отправляет HTML-сообщение в Telegram. Ошибку возвращает, а не бросает. */
export async function sendTelegramMessage(
  text: string,
  config: TelegramConfig | null = getTelegramConfig(),
): Promise<SendResult> {
  if (!config) {
    return { ok: false, error: "Не заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID" };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${config.token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: config.chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      return { ok: false, error: `Telegram API ${response.status}: ${body.slice(0, 300)}` };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Не удалось отправить сообщение",
    };
  }
}
