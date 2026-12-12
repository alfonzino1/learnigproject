import { NextResponse } from "next/server";
import { CatalogResetBlockedError, resetCatalog } from "@/db/client";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Одноразовый служебный эндпоинт для пересоздания каталога на проде.
 * Требует POST, `Authorization: Bearer <CRON_SECRET>` и `?confirm=reset-catalog`.
 * Если в базе есть прогресс, возвращает 409; для перезаписи нужен `&force=1`.
 * Перед удалением таблицы копируются в `backup_<дата>_*`.
 */
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  if (url.searchParams.get("confirm") !== "reset-catalog") {
    return NextResponse.json(
      { ok: false, error: "confirm=reset-catalog required" },
      { status: 400 },
    );
  }

  try {
    const result = await resetCatalog({ force: url.searchParams.get("force") === "1" });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof CatalogResetBlockedError) {
      return NextResponse.json(
        { ok: false, error: "progress_exists", stats: error.stats },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    );
  }
}
