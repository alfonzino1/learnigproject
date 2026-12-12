import type { Accent, CourseFormat, Language } from "../lib/course-meta";

export type SeedStage = {
  slug: string;
  title: string;
  months: string;
  description: string;
  accent: Accent;
  position: number;
};

export type SeedCourse = {
  /** Стабильный ключ для связывания родителя и подкурсов при сиде. */
  key: string;
  /** Ключ курса-контейнера, если это вложенный подкурс. */
  parentKey?: string;
  stageSlug: string;
  title: string;
  provider: string;
  url: string | null;
  language: Language;
  format: CourseFormat;
  isFree: boolean;
  estimatedHours: number;
  description: string;
  position: number;
};

export const seedStages: SeedStage[] = [
  {
    slug: "foundation",
    title: "Фундамент аналитика",
    months: "Недели 1–4",
    description:
      "Роль системного и бизнес-аналитика, знакомство с профессией и программа Хабра как карта всего пути. Внутри программы — вложенные подкурсы по UML, BPMN, SQL и интеграциям.",
    accent: "sky",
    position: 1,
  },
  {
    slug: "requirements",
    title: "Требования",
    months: "Недели 4–7",
    description:
      "FR и NFR, User Story, Use Case, приоритизация и верификация. Главный навык аналитика — превращать нечёткое «хотим удобно» в проверяемые требования.",
    accent: "violet",
    position: 2,
  },
  {
    slug: "sql",
    title: "SQL и PostgreSQL",
    months: "Недели 7–11",
    description:
      "От простых выборок до JOIN, группировок, CTE и оконных функций. Аналитику важно самому проверять данные, а не ждать выгрузку от разработчика.",
    accent: "emerald",
    position: 3,
  },
  {
    slug: "modeling",
    title: "BPMN, UML, draw.io",
    months: "Недели 11–15",
    description:
      "Схемы процессов и систем: BPMN для бизнеса, UML для поведения системы, PlantUML и draw.io для быстрых артефактов в документации.",
    accent: "amber",
    position: 4,
  },
  {
    slug: "api",
    title: "HTTP, REST, Postman",
    months: "Недели 15–18",
    description:
      "HTTP и JSON, методы REST, идемпотентность, Postman и OpenAPI. Без этого не описать интеграцию и не проверить контракт API.",
    accent: "rose",
    position: 5,
  },
  {
    slug: "tools",
    title: "Инструменты и интеграции",
    months: "Недели 18–22",
    description:
      "Scrum и Kanban, Jira и Confluence, Git, брокеры сообщений Kafka/RabbitMQ, ГОСТ 34 и специфика 1С. Рабочий контекст, в котором живут требования.",
    accent: "teal",
    position: 6,
  },
  {
    slug: "portfolio",
    title: "Портфолио и работа",
    months: "Недели 22–24",
    description:
      "Практикум с ручной проверкой, подготовка к собеседованиям и профессиональные сообщества. Цель — артефакты и оффер, а не сертификаты.",
    accent: "indigo",
    position: 7,
  },
];

// Видеоматериалы программы Хабра размечены поисковыми ссылками YouTube:
// точные URL в статье меняются, а поиск открывает актуальный ролик.
const YT = "https://www.youtube.com/results?search_query=";

export const seedCourses: SeedCourse[] = [
  // Этап 1 — Фундамент аналитика
  // Курс-контейнер: все пункты программы Хабра живут внутри как подкурсы.
  {
    key: "habr-program",
    stageSlug: "foundation",
    title: "Программа «Системный аналитик с нуля»",
    provider: "Хабр · Сергей Теплов",
    url: "https://habr.com/ru/articles/877002/",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 0,
    description:
      "Сквозная бесплатная программа на 5–7 месяцев, обновлена 8 февраля 2026. Внутри — 9 подкурсов: вводные ролики, два видеокурса, UML, BPMN, SQL, REST/SOAP/GraphQL, методологии и Jira/Confluence. Проходите подкурсы по порядку, а статью используйте как карту пути.",
    position: 1,
  },
  {
    key: "habr-intro",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "Вводные ролики о профессии",
    provider: "YouTube · программа Хабра",
    url: `${YT}кто+такой+системный+аналитик`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 2,
    description:
      "Этап 1 программы: «Кто такие системные аналитики», «Как выглядит рабочий день системного аналитика» и «Как стать классным системным аналитиком в IT». Ссылка открывает поиск YouTube — выберите ролики из списка.",
    position: 1,
  },
  {
    key: "habr-kod-mozgov",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "Курс «Системный аналитик»",
    provider: "YouTube · КОД МОЗГОВ",
    url: `${YT}КОД+МОЗГОВ+системный+аналитик`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 12,
    description:
      "Бесплатный видеокурс из программы Хабра: базовые обязанности аналитика, артефакты и разбор типовых задач. Ссылка ведёт на поиск YouTube по названию курса.",
    position: 2,
  },
  {
    key: "habr-home-it",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "Школа аналитики",
    provider: "YouTube · Home It University",
    url: `${YT}Home+It+University+школа+аналитики`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 15,
    description:
      "Второй базовый видеокурс программы: более подробный разбор профессии, требований и инструментов. Смотрите после курса «КОД МОЗГОВ».",
    position: 3,
  },
  {
    key: "habr-uml",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "UML за 1 час",
    provider: "YouTube · программа Хабра",
    url: `${YT}UML+за+1+час`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 2,
    description:
      "Унифицированный язык моделирования из этапа 3 программы: виды диаграмм и базовые обозначения. Закрепляйте на практике в draw.io или PlantUML.",
    position: 4,
  },
  {
    key: "habr-bpmn",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "BPMN: система условных обозначений",
    provider: "YouTube · программа Хабра",
    url: `${YT}BPMN+нотация`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 3,
    description:
      "Видео программы о нотации BPMN: события, задачи, шлюзы и дорожки. Смотрите перед мини-курсом, чтобы быстрее читать схемы.",
    position: 5,
  },
  {
    key: "habr-sql",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "Основы SQL",
    provider: "YouTube · программа Хабра",
    url: `${YT}основы+SQL`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 3,
    description:
      "Видео программы: базовые SELECT, фильтрация и представление о реляционных данных. Смотрите перед тренажёрами этапа SQL, если SQL для вас новый.",
    position: 6,
  },
  {
    key: "habr-rest",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "REST, SOAP, GraphQL, WebSockets и RPC",
    provider: "YouTube · программа Хабра",
    url: `${YT}REST+SOAP+GraphQL+WebSockets+RPC`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 4,
    description:
      "Клиент-серверное взаимодействие по программе Хабра: чем отличаются REST, SOAP, GraphQL, WebSockets и RPC. База для описания интеграций.",
    position: 7,
  },
  {
    key: "habr-methodologies",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "Scrum, Kanban, Agile, Waterfall, V-model",
    provider: "YouTube · программа Хабра",
    url: `${YT}Scrum+Kanban+Agile+Waterfall+V-model`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 3,
    description:
      "Методологии разработки из программы: как устроены Scrum и Kanban, чем отличаются Waterfall и V-model. Нужно, чтобы понимать контекст команды.",
    position: 8,
  },
  {
    key: "habr-jira",
    parentKey: "habr-program",
    stageSlug: "foundation",
    title: "Jira и Confluence: плейлисты",
    provider: "YouTube · программа Хабра",
    url: `${YT}Jira+Confluence`,
    language: "ru",
    format: "video",
    isFree: true,
    estimatedHours: 8,
    description:
      "Плейлисты программы: доски, бэклог, эпики и документация в Confluence. Основной рабочий инструмент аналитика в команде.",
    position: 9,
  },
  {
    key: "netology-first-steps",
    stageSlug: "foundation",
    title: "Системный аналитик: первые шаги",
    provider: "Нетология",
    url: "https://netology.ru/programs/SALFREE",
    language: "ru",
    format: "course",
    isFree: true,
    estimatedHours: 20,
    description:
      "Бесплатный курс-симулятор: видеолекции и практика, доступ сразу после регистрации. Хорошая точка входа, чтобы понять реальные задачи профессии.",
    position: 10,
  },
  {
    key: "stepik-68303",
    stageSlug: "foundation",
    title: "Системный аналитик с нуля",
    provider: "Stepik",
    url: "https://stepik.org/course/68303",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 12,
    description:
      "Стартовый курс из 5 модулей без дедлайнов: общее представление о профессии и основных артефактах. Статус бесплатного доступа мог измениться — проверьте цену на странице.",
    position: 11,
  },

  // Этап 2 — Требования
  {
    key: "ibs-requirements",
    stageSlug: "requirements",
    title: "Работа с требованиями и системный анализ",
    provider: "Stepik · IBS",
    url: "https://stepik.org/212628",
    language: "ru",
    format: "course",
    isFree: true,
    estimatedHours: 16,
    description:
      "Бесплатный курс IBS: Use Case и User Story, FR/NFR, верификация и валидация требований, жизненный цикл требований и MVP.",
    position: 1,
  },
  {
    key: "stepik-266399",
    stageSlug: "requirements",
    title: "Бизнес-аналитик в IT от А до Я",
    provider: "Stepik",
    url: "https://stepik.org/266399",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 25,
    description:
      "BPMN, UML, Use Case, User Story, SQL и API-контракты, а также портфолио на кейсе интернет-магазина. Статус бесплатного доступа стоит сверить на странице.",
    position: 2,
  },

  // Этап 3 — SQL и PostgreSQL
  {
    key: "yandex-sql-trainer",
    stageSlug: "sql",
    title: "SQL-тренажёр",
    provider: "Яндекс Практикум",
    url: "https://practicum.yandex.ru/promo/sql-trainer/",
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 20,
    description:
      "Бесплатные задачи от простых выборок до группировки и объединения таблиц, с подсказками к каждому шагу. Удобно для ежедневной практики по 30–40 минут.",
    position: 1,
  },
  {
    key: "stepik-282512",
    stageSlug: "sql",
    title: "Практический SQL (5 частей)",
    provider: "Stepik",
    url: "https://stepik.org/282512",
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 25,
    description:
      "Бесплатный тренажёр: в первой части 600 задач и 31 урок с проверкой в браузере, четвёртая часть посвящена оконным функциям. Самый объёмный практикум подборки.",
    position: 2,
  },
  {
    key: "stepik-300883",
    stageSlug: "sql",
    title: "SQL с нуля",
    provider: "Stepik",
    url: "https://stepik.org/300883",
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 15,
    description:
      "194 задачи на одном наборе данных, запросы выполняются в браузере. Хорошо идёт после первых 2–3 частей «Практического SQL».",
    position: 3,
  },
  {
    key: "stepik-63054",
    stageSlug: "sql",
    title: "Интерактивный тренажёр по SQL",
    provider: "Stepik",
    url: "https://stepik.org/course/63054",
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 12,
    description:
      "Бесплатный курс для тех, кто ещё не видел SQL: базовые запросы и постепенное усложнение без установки базы данных.",
    position: 4,
  },
  {
    key: "sql-academy",
    stageSlug: "sql",
    title: "SQL Academy",
    provider: "sql-academy.org",
    url: "https://sql-academy.org/ru/guide",
    language: "ru",
    format: "practice",
    isFree: false,
    estimatedHours: 20,
    description:
      "Популярный русскоязычный задачник: упражнения и разборы. Часть материалов, включая эталонные решения, платная — проверьте условия.",
    position: 5,
  },
  {
    key: "stepik-186522",
    stageSlug: "sql",
    title: "CTE и оконные функции на PostgreSQL",
    provider: "Stepik",
    url: "https://stepik.org/186522",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 10,
    description:
      "От SELECT до оконных функций, подзапросов и CTE, плюс нормальные формы и проектирование схемы. Продвинутый уровень после тренажёров.",
    position: 6,
  },

  // Этап 4 — BPMN, UML, draw.io
  {
    key: "stepik-252626",
    stageSlug: "modeling",
    title: "BPMN: мини-курс для начинающих",
    provider: "Stepik",
    url: "https://stepik.org/252626",
    language: "ru",
    format: "course",
    isFree: true,
    estimatedHours: 6,
    description:
      "Азы BPMN в редакторе bpmn.io: события, задачи, шлюзы и дорожки. Первая часть бесплатна, продолжение у автора платное.",
    position: 1,
  },
  {
    key: "stepik-240280",
    stageSlug: "modeling",
    title: "Введение в системный анализ: требования, User Story, UML, BPMN",
    provider: "Stepik",
    url: "https://stepik.org/240280",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 12,
    description:
      "Use Case, Activity и Sequence-диаграммы, PlantUML. Связывает требования и моделирование в один практический маршрут.",
    position: 2,
  },
  {
    key: "stepik-174347",
    stageSlug: "modeling",
    title: "Моделирование бизнес-процессов",
    provider: "Stepik",
    url: "https://stepik.org/174347",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 15,
    description:
      "UML, BPMN, PlantUML, Camunda и draw.io: от схемы «как есть» до автоматизации процесса. Статус доступа проверьте на странице.",
    position: 3,
  },

  // Этап 5 — HTTP, REST, Postman
  {
    key: "stepik-310135",
    stageSlug: "api",
    title: "API и интеграции для системного аналитика: первые 10 шагов",
    provider: "Stepik",
    url: "https://stepik.org/course/310135/promo",
    language: "ru",
    format: "course",
    isFree: true,
    estimatedHours: 8,
    description:
      "Бесплатный практикум из 10 уроков: HTTP и JSON, sequence-диаграммы в PlantUML, первый API в OpenAPI. Инструменты бесплатны и доступны в России.",
    position: 1,
  },
  {
    key: "stepik-254205",
    stageSlug: "api",
    title: "REST API для аналитиков",
    provider: "Stepik",
    url: "https://stepik.org/254205",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 10,
    description:
      "GET/POST/PUT/PATCH/DELETE, Postman, Swagger/OpenAPI и идемпотентность. Учит описывать контракт так, чтобы разработка не переделывала интеграцию.",
    position: 2,
  },
  {
    key: "stepik-293121",
    stageSlug: "api",
    title: "Postman с нуля",
    provider: "Stepik",
    url: "https://stepik.org/course/293121",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 6,
    description:
      "Практика ручных запросов, коллекций и окружений. Полезно, чтобы проверять API до передачи задачи в разработку.",
    position: 3,
  },

  // Этап 6 — Инструменты и интеграции
  {
    key: "hexlet-git",
    stageSlug: "tools",
    title: "Основы Git",
    provider: "Хекслет",
    url: "https://ru.hexlet.io/courses/intro_to_git",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 8,
    description:
      "Ветки, коммиты, слияния и разрешение конфликтов. Условия бесплатного доступа у школы могли измениться — сверьте на сайте.",
    position: 1,
  },
  {
    key: "stepik-247874",
    stageSlug: "tools",
    title: "Git для начинающих",
    provider: "Stepik",
    url: "https://stepik.org/247874",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 6,
    description:
      "Альтернативный бесплатный маршрут по Git, если курс Хекслета недоступен. Проверьте актуальную цену на странице.",
    position: 2,
  },
  {
    key: "stepik-258122",
    stageSlug: "tools",
    title: "Основы брокеров сообщений: Kafka и RabbitMQ",
    provider: "Stepik",
    url: "https://stepik.org/258122",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 5,
    description:
      "Базовые идеи брокеров и их реализация в Kafka и RabbitMQ, без кода. Достаточно, чтобы понимать асинхронные интеграции в требованиях.",
    position: 3,
  },
  {
    key: "habr-gost34",
    stageSlug: "tools",
    title: "ГОСТ 34.602-89: разбор ТЗ",
    provider: "Хабр",
    url: "https://habr.com/post/432852",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 3,
    description:
      "Бесплатная статья с разбором технического задания по ГОСТ 34.602-89 пункт за пунктом. Отдельного бесплатного курса по ГОСТ 34 нет.",
    position: 4,
  },
  {
    key: "infostart-1c",
    stageSlug: "tools",
    title: "1С-интеграции и корпоративный стандарт",
    provider: "Инфостарт",
    url: "https://infostart.ru/public/615888/",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 4,
    description:
      "Как на проектах внедрения 1С используют упрощённый ГОСТ 34 в качестве корпоративного стандарта. Курсы Инфостарта платные, статья — бесплатная.",
    position: 5,
  },

  // Этап 7 — Портфолио и работа
  {
    key: "stepik-253170",
    stageSlug: "portfolio",
    title: "Системный аналитик: практикум с ручной проверкой",
    provider: "Stepik",
    url: "https://stepik.org/253170",
    language: "ru",
    format: "course",
    isFree: false,
    estimatedHours: 20,
    description:
      "От требований и User Story Map до Use Case, BPMN, ER-модели и REST API. Автор проверяет задания вручную — сильный артефакт в портфолио.",
    position: 1,
  },
  {
    key: "habr-interview",
    stageSlug: "portfolio",
    title: "Подготовка к собеседованиям аналитика",
    provider: "Хабр",
    url: "https://habr.com/ru/articles/798953/",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 4,
    description:
      "Разбор типичных вопросов и структуры ответа: требования, интеграции, конфликты и работа с заказчиком.",
    position: 2,
  },
  {
    key: "telegram-channels",
    stageSlug: "portfolio",
    title: "Telegram-каналы для аналитиков",
    provider: "Telegram",
    url: null,
    language: "ru",
    format: "community",
    isFree: true,
    estimatedHours: 2,
    description:
      "#ЯЖАНАЛИТИК, «(Не)Системная аналитика» Андрея Царева и «Системный Аналитик»: разборы кейсов, вакансии и обсуждение инструментов. Подпишитесь и читайте по 10 минут в день.",
    position: 3,
  },
];
