/**
 * Показывает chat_id из последних сообщений боту.
 * Перед запуском: вписать TELEGRAM_BOT_TOKEN в .env и отправить боту /start.
 * Токен не печатается.
 */
async function main() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) {
    console.error("Нет TELEGRAM_BOT_TOKEN в .env");
    process.exitCode = 1;
    return;
  }

  const meResponse = await fetch(`https://api.telegram.org/bot${token}/getMe`);
  const me = (await meResponse.json()) as {
    ok: boolean;
    result?: { username?: string };
    description?: string;
  };

  if (!me.ok) {
    console.error(`Токен не принят: ${me.description ?? "неизвестная ошибка"}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Бот: @${me.result?.username ?? "?"}`);

  const updatesResponse = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
  const updates = (await updatesResponse.json()) as {
    ok: boolean;
    result?: Array<{
      message?: { chat?: { id?: number; type?: string; title?: string; first_name?: string; username?: string } };
    }>;
    description?: string;
  };

  if (!updates.ok) {
    console.error(`getUpdates: ${updates.description ?? "ошибка"}`);
    process.exitCode = 1;
    return;
  }

  const chats = new Map<number, string>();
  for (const update of updates.result ?? []) {
    const chat = update.message?.chat;
    if (!chat?.id) continue;
    const label = chat.title ?? chat.username ?? chat.first_name ?? chat.type ?? "chat";
    chats.set(chat.id, label);
  }

  if (chats.size === 0) {
    console.log("Сообщений боту пока нет. Откройте бота в Telegram и отправьте /start, затем повторите.");
    return;
  }

  console.log("Найденные чаты (chat_id — название):");
  for (const [id, label] of chats) {
    console.log(`  ${id} — ${label}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
