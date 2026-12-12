import assert from "node:assert/strict";
import test from "node:test";
import type { TodayAgenda, ScheduleEntryView } from "../src/lib/queries";
import { escapeHtml, formatDailyDigest } from "../src/lib/telegram";

function entry(overrides: {
  id: number;
  title: string;
  plannedHours: number;
  startDate?: string;
  endDate?: string;
  percent?: number;
}): ScheduleEntryView {
  return {
    course: {
      id: overrides.id,
      title: overrides.title,
      percent: overrides.percent ?? 0,
      estimatedHours: overrides.plannedHours,
    },
    startDate: overrides.startDate ?? "2026-12-12",
    endDate: overrides.endDate ?? "2026-12-12",
    plannedHours: overrides.plannedHours,
    position: overrides.id,
  } as unknown as ScheduleEntryView;
}

function agenda(overrides: Partial<TodayAgenda> = {}): TodayAgenda {
  return {
    today: "2026-12-12",
    overdue: [],
    dueToday: [],
    upcoming: [],
    currentWeek: null,
    ...overrides,
  };
}

test("дайджест содержит дату и материалы на сегодня", () => {
  const text = formatDailyDigest(
    agenda({
      dueToday: [entry({ id: 1, title: "Оконные функции", plannedHours: 2, endDate: "2026-12-14" })],
    }),
  );

  assert.match(text, /Analyst Path/);
  assert.match(text, /12 декабря/);
  assert.match(text, /На сегодня/);
  assert.match(text, /Оконные функции — 2 ч, до 14 декабря/);
  assert.doesNotMatch(text, /Просрочено/);
});

test("пустой день сообщает об отсутствии материалов", () => {
  const text = formatDailyDigest(agenda());
  assert.match(text, /материалов нет/);
});

test("заголовки экранируются для parse_mode=HTML", () => {
  const text = formatDailyDigest(
    agenda({ dueToday: [entry({ id: 1, title: "<SQL> & CTE", plannedHours: 1.5 })] }),
  );

  assert.match(text, /&lt;SQL&gt; &amp; CTE/);
  assert.doesNotMatch(text, /<SQL>/);
  assert.equal(escapeHtml('<a href="x">&'), '&lt;a href="x"&gt;&amp;');
});

test("просроченные показываются с ограничением в пять строк", () => {
  const overdue = Array.from({ length: 7 }, (_, index) =>
    entry({ id: index + 1, title: `Просроченный ${index + 1}`, plannedHours: 1 }),
  );

  const text = formatDailyDigest(agenda({ overdue }));

  assert.match(text, /Просрочено/);
  assert.match(text, /Просроченный 5/);
  assert.doesNotMatch(text, /Просроченный 6/);
  assert.match(text, /и ещё 2/);
});

test("добавляет сводку по текущей неделе", () => {
  const text = formatDailyDigest(
    agenda({
      dueToday: [entry({ id: 1, title: "Материал", plannedHours: 3 })],
      currentWeek: {
        index: 1,
        weekStart: "2026-12-07",
        weekEnd: "2026-12-13",
        isCurrent: true,
        items: [],
        plannedHours: 10,
        doneHours: 2.5,
        percent: 25,
      },
    }),
  );

  assert.match(text, /План недели: 10 ч, закрыто 2.5 ч \(25%\)/);
});
