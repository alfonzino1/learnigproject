import { sql } from "drizzle-orm";
import { db, resetCatalog } from "../src/db/client";
import * as schema from "../src/db/schema";

async function main() {
  const result = await resetCatalog();
  const settings = await db.select().from(schema.settings).get();
  const backups = await db.all<{ name: string }>(
    sql`select name from sqlite_master where type = 'table' and name like 'backup_%' order by name`,
  );

  console.log("Каталог пересоздан:", result);
  console.log("Настройки графика:", settings);
  console.log(
    "Бэкап-таблицы:",
    backups.map((row) => row.name),
  );
}

main().catch((error) => {
  console.error("Ошибка пересоздания каталога:", error);
  process.exit(1);
});
