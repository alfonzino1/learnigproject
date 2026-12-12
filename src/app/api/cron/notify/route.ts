import { NextResponse } from "next/server";
import { getTodayAgenda } from "@/lib/queries";
import { formatDailyDigest, sendTelegramMessage } from "@/lib/telegram";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/**
 * Проверяет секрет. Vercel Cron присылает `Authorization: Bearer <CRON_SECRET>`,
 * для ручной проверки поддерживается `?secret=`.
 * Если CRON_SECRET не задан, эндпоинт закрыт (fail closed).
 */
function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;

  if (request.headers.get("authorization") === `Bearer ${secret}`) return true;

  const url = new URL(request.url);
  return url.searchParams.get("secret") === secret;
}

async function handle(request: Request): Promise<Response> {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const agenda = await getTodayAgenda();
  const text = formatDailyDigest(agenda);
  const result = await sendTelegramMessage(text);

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    date: agenda.today,
    dueToday: agenda.dueToday.length,
    overdue: agenda.overdue.length,
  });
}

export const GET = handle;
export const POST = handle;
