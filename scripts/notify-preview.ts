import { getTodayAgenda } from "../src/lib/queries";
import { formatDailyDigest, getTelegramConfig, sendTelegramMessage } from "../src/lib/telegram";

/**
 * Локальная проверка утреннего дайджеста.
 *   npm run telegram:preview  — только напечатать сообщение
 *   npm run telegram:send     — отправить в Telegram (нужны TELEGRAM_* в .env)
 */
async function main() {
  const agenda = await getTodayAgenda();
  const text = formatDailyDigest(agenda);

  console.log(text);
  console.log("\n--- служебное ---");
  console.log(`дата: ${agenda.today}, на сегодня: ${agenda.dueToday.length}, просрочено: ${agenda.overdue.length}`);

  if (!process.argv.includes("--send")) return;

  if (!getTelegramConfig()) {
    console.error("Нет TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID — отправка пропущена.");
    process.exitCode = 1;
    return;
  }

  const result = await sendTelegramMessage(text);
  if (!result.ok) {
    console.error(`Ошибка отправки: ${result.error}`);
    process.exitCode = 1;
    return;
  }

  console.log("Отправлено.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
