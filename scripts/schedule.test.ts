import assert from "node:assert/strict";
import test from "node:test";
import { buildSchedule, normalizeStudyDays, parseStudyDays } from "../src/lib/schedule";

const weekdaySettings = {
  startDate: "2026-01-05", // понедельник
  weeklyHours: 15,
  studyDays: [1, 2, 3, 4, 5],
};

test("курс короче дневной нормы занимает один день", () => {
  const [entry] = buildSchedule([{ id: 1, estimatedHours: 2 }], weekdaySettings);
  assert.equal(entry.startDate, "2026-01-05");
  assert.equal(entry.endDate, "2026-01-05");
  assert.equal(entry.plannedHours, 2);
});

test("курс длиннее дневной нормы переносится на следующий учебный день", () => {
  const [entry] = buildSchedule([{ id: 1, estimatedHours: 5 }], weekdaySettings);
  assert.equal(entry.startDate, "2026-01-05");
  assert.equal(entry.endDate, "2026-01-06");
});

test("следующий курс начинается после заполнения дневной нормы", () => {
  const entries = buildSchedule(
    [
      { id: 1, estimatedHours: 3 },
      { id: 2, estimatedHours: 3 },
    ],
    weekdaySettings,
  );
  assert.equal(entries[0].startDate, "2026-01-05");
  assert.equal(entries[1].startDate, "2026-01-06");
});

test("выходные пропускаются", () => {
  const [entry] = buildSchedule([{ id: 1, estimatedHours: 6 }], {
    ...weekdaySettings,
    startDate: "2026-01-09", // пятница
  });
  assert.equal(entry.startDate, "2026-01-09");
  assert.equal(entry.endDate, "2026-01-12"); // понедельник
});

test("старт в выходной переносится на понедельник", () => {
  const [entry] = buildSchedule([{ id: 1, estimatedHours: 3 }], {
    ...weekdaySettings,
    startDate: "2026-01-10", // суббота
  });
  assert.equal(entry.startDate, "2026-01-12");
});

test("суммарная оценка часов сохраняется", () => {
  const courses = [
    { id: 1, estimatedHours: 40 },
    { id: 2, estimatedHours: 15 },
    { id: 3, estimatedHours: 7 },
  ];
  const entries = buildSchedule(courses, { ...weekdaySettings, weeklyHours: 10 });

  assert.equal(entries.length, 3);
  assert.equal(
    entries.reduce((sum, entry) => sum + entry.plannedHours, 0),
    62,
  );
  assert.ok(entries[2].endDate > entries[0].startDate);
});

test("без учебных дней выбрасывается ошибка", () => {
  assert.throws(() => buildSchedule([{ id: 1, estimatedHours: 5 }], { ...weekdaySettings, studyDays: [] }));
});

test("нормализация и разбор учебных дней", () => {
  assert.deepEqual(normalizeStudyDays([5, 1, 5, 9, 0, 3]), [1, 3, 5]);
  assert.deepEqual(parseStudyDays("1, 2,2,8,7"), [1, 2, 7]);
});
