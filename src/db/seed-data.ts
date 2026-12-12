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
    months: "Недели 1–5",
    description:
      "Роль системного и бизнес-аналитика, карта профессии и базовая терминология. Программа Хабра даёт обзор всех тем сразу, дальше каждая тема углубляется на своём этапе.",
    accent: "sky",
    position: 1,
  },
  {
    slug: "requirements",
    title: "Требования",
    months: "Недели 5–7",
    description:
      "FR и NFR, User Story, Use Case, приоритизация, верификация и трассировка. Главный навык аналитика — превращать нечёткое «хотим удобно» в проверяемую спецификацию. 18 часов практики — полный документ с ревью.",
    accent: "violet",
    position: 2,
  },
  {
    slug: "sql",
    title: "SQL и PostgreSQL",
    months: "Недели 7–13",
    description:
      "От простых выборок до JOIN, группировок, CTE и оконных функций. Аналитику важно самому проверять данные, а не ждать выгрузку от разработчика. Финал этапа — 12 часов практики на реальной базе Pagila.",
    accent: "emerald",
    position: 3,
  },
  {
    slug: "modeling",
    title: "BPMN, UML, ERD",
    months: "Недели 13–16",
    description:
      "Процессы и структуры: BPMN от схемы «как есть» до «как надо», UML для поведения системы, ER-модель и нормализация для данных. 20 часов BPMN-практики и 12 часов ERD — без этого требования остаются текстом.",
    accent: "amber",
    position: 4,
  },
  {
    slug: "api",
    title: "HTTP, REST, OpenAPI",
    months: "Недели 16–18",
    description:
      "HTTP и JSON, методы REST, идемпотентность, Postman и OpenAPI. Аналитик должен сам описать контракт интеграции: 10 часов практики на спецификации из 8–10 эндпоинтов.",
    accent: "rose",
    position: 5,
  },
  {
    slug: "tools",
    title: "Инструменты и контекст",
    months: "Недели 18–20",
    description:
      "Git, Jira и Confluence, брокеры сообщений, ГОСТ 34, 1С, NFR и 152-ФЗ, софт-скиллы. Рабочий контекст, в котором живут требования. 7 часов мок-интервью — чтобы уметь это рассказать.",
    accent: "teal",
    position: 6,
  },
  {
    slug: "portfolio",
    title: "Портфолио и работа",
    months: "Недели 20–23",
    description:
      "Собственный кейс на 34 часа с полным набором артефактов, резюме, мок-интервью и профессиональные сообщества. Цель — оффер, а не сертификаты.",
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
      "Сквозная бесплатная программа. Внутри — 9 подкурсов: вводные ролики, два видеокурса, UML, BPMN, SQL, REST/SOAP/GraphQL, методологии и Jira/Confluence. Проходите подкурсы по порядку, а статью используйте как карту пути.",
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
      "Базовые обозначения UML. На этапе моделирования тема углубляется практикой Sequence и Activity на PlantUML.",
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
      "Обзор нотации BPMN: события, задачи, шлюзы и дорожки. Подготовка к практическому модулю на этапе моделирования.",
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
      "Видео программы: базовые SELECT, фильтрация и представление о реляционных данных. Смотрите перед тренажёрами этапа SQL.",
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
      "Клиент-серверное взаимодействие: чем отличаются REST, SOAP, GraphQL, WebSockets и RPC. База для описания интеграций.",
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
      "Методологии разработки: как устроены Scrum и Kanban, чем отличаются Waterfall и V-model. Нужно, чтобы понимать контекст команды.",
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
    key: "requirements-spec-practice",
    stageSlug: "requirements",
    title: "Практика: спецификация требований и трассировка",
    provider: "Своя практика",
    url: null,
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 18,
    description:
      "Полная спецификация на 8–12 страниц по учебному кейсу: бизнес-контекст и цели, FR и NFR, User Story с критериями приёмки, матрица трассировки «требование → артефакт», раздел ограничений и рисков. Второй проход — ревью: найдите противоречия, неполные NFR и требования без критериев проверки. Это заготовка для портфолио, а не формальность.",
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
    key: "pg-window-functions",
    stageSlug: "sql",
    title: "Оконные функции и CTE: документация PostgreSQL",
    provider: "PostgreSQL Documentation",
    url: "https://www.postgresql.org/docs/current/tutorial-window.html",
    language: "en",
    format: "article",
    isFree: true,
    estimatedHours: 8,
    description:
      "Первоисточник по оконным функциям: OVER, PARTITION BY, рамки окна, плюс раздел про WITH и рекурсивные CTE. Английский здесь простой, а точность формулировок выше, чем в пересказах.",
    position: 4,
  },
  {
    key: "sql-real-dataset",
    stageSlug: "sql",
    title: "SQL-практика на реальном датасете",
    provider: "Своя практика · Pagila",
    url: "https://github.com/devrimgunduz/pagila",
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 12,
    description:
      "Разверните учебную базу Pagila (DVD-rental) в PostgreSQL и ответьте на 30–40 бизнес-вопросов: выручка по категориям, топ клиентов, средний чек, удержание, оконные функции. Это не тренажёр с готовыми ответами, а работа с реальной схемой из 15+ таблиц — ближе всего к задачам на работе.",
    position: 5,
  },

  // Этап 4 — BPMN, UML, ERD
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
      "Азы BPMN в редакторе bpmn.io: события, задачи, шлюзы и дорожки. Первая часть бесплатна — дальше переходите к практике на Camunda.",
    position: 1,
  },
  {
    key: "camunda-bpmn",
    stageSlug: "modeling",
    title: "BPMN: практика AS-IS → TO-BE",
    provider: "Camunda",
    url: "https://camunda.com/bpmn/",
    language: "en",
    format: "course",
    isFree: true,
    estimatedHours: 20,
    description:
      "Бесплатные руководства Camunda по BPMN: пулы и дорожки, подпроцессы, сообщения и границы событий. Главная практика этапа — 5–7 процессов: смоделировать «как есть», перестроить в «как надо», обосновать изменения и разобрать ошибки (компенсации, граничные события, таймеры).",
    position: 2,
  },
  {
    key: "bpmn-io",
    stageSlug: "modeling",
    title: "bpmn.io: редактор схем",
    provider: "bpmn.io",
    url: "https://bpmn.io/",
    language: "en",
    format: "practice",
    isFree: true,
    estimatedHours: 4,
    description:
      "Бесплатный редактор BPMN и DMN в браузере без установки. Отработайте нотацию до автоматизма: 5–7 схем по 20–30 элементов, включая ошибки и компенсации.",
    position: 3,
  },
  {
    key: "plantuml-uml",
    stageSlug: "modeling",
    title: "UML: Sequence и Activity на PlantUML",
    provider: "PlantUML",
    url: "https://plantuml.com/ru/sequence-diagram",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 8,
    description:
      "Диаграммы последовательности и активности текстом: синтаксис, альтернативы, циклы, группировка. PlantUML удобен тем, что схема живёт в Git рядом с документацией и не требует рисования мышью.",
    position: 4,
  },
  {
    key: "erd-normalization",
    stageSlug: "modeling",
    title: "ER-модель и нормализация",
    provider: "Wikipedia + dbdiagram",
    url: "https://ru.wikipedia.org/wiki/Нормальная_форма",
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 12,
    description:
      "Теория нормальных форм плюс практика в dbdiagram.io: спроектируйте схему интернет-магазина на 12–15 сущностей, вынесите справочники, обоснуйте 3НФ, добавьте индексы и миграцию из «плоской» таблицы. Это то, что спрашивают на собеседовании.",
    position: 5,
  },

  // Этап 5 — HTTP, REST, OpenAPI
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
    key: "openapi-spec",
    stageSlug: "api",
    title: "OpenAPI: спецификация своими руками",
    provider: "OpenAPI Initiative",
    url: "https://spec.openapis.org/oas/latest.html",
    language: "en",
    format: "practice",
    isFree: true,
    estimatedHours: 10,
    description:
      "Официальная спецификация OpenAPI 3.1: paths, параметры, схемы, ответы, ошибки, безопасность. Практика — спецификация на 8–10 эндпоинтов учебного сервиса: коды ошибок, примеры, авторизация; проверка в Swagger Editor и линтером Spectral.",
    position: 2,
  },
  {
    key: "postman-learning",
    stageSlug: "api",
    title: "Postman: коллекции и окружения",
    provider: "Postman Learning Center",
    url: "https://learning.postman.com/docs/getting-started/introduction/",
    language: "en",
    format: "practice",
    isFree: true,
    estimatedHours: 6,
    description:
      "Бесплатная документация Postman: запросы, переменные окружения, коллекции, тесты. Отработайте сценарий «получить токен → создать заказ → проверить статус» на публичном тестовом API.",
    position: 3,
  },

  // Этап 6 — Инструменты и контекст
  {
    key: "progit",
    stageSlug: "tools",
    title: "Pro Git (русский перевод)",
    provider: "git-scm.com",
    url: "https://git-scm.com/book/ru/v2",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 8,
    description:
      "Бесплатная книга по Git: коммиты, ветки, слияния, конфликты, удалённые репозитории. Аналитику достаточно первых трёх глав плюс практика на своём репозитории с артефактами.",
    position: 1,
  },
  {
    key: "kafka-intro",
    stageSlug: "tools",
    title: "Apache Kafka: введение",
    provider: "Apache Kafka",
    url: "https://kafka.apache.org/intro",
    language: "en",
    format: "article",
    isFree: true,
    estimatedHours: 5,
    description:
      "Официальное введение: топики, партиции, продюсеры и консьюмеры, гарантии доставки. Достаточно, чтобы понимать асинхронные интеграции и не путать их с синхронным REST.",
    position: 2,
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
    position: 3,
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
    position: 4,
  },
  {
    key: "nfr-152fz",
    stageSlug: "tools",
    title: "NFR и 152-ФЗ: требования к системе",
    provider: "КонсультантПлюс",
    url: "https://www.consultant.ru/document/cons_doc_LAW_61801/",
    language: "ru",
    format: "article",
    isFree: true,
    estimatedHours: 6,
    description:
      "Первоисточник закона о персональных данных: категории данных, согласие, хранение, локализация. Читайте выборочно — статьи 3, 5, 6, 18.1, 19 — и превратите их в 5–7 NFR для учебной системы.",
    position: 5,
  },
  {
    key: "soft-skills-interview",
    stageSlug: "tools",
    title: "Софт-скиллы: мок-интервью и резюме",
    provider: "Своя практика",
    url: null,
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 7,
    description:
      "15 типовых вопросов аналитика вслух или с напарником, 3 записанных мок-интервью по 20–30 минут с разбором слабых мест. Отдельно соберите резюме на одну страницу: 3–4 артефакта из портфолио, без перечисления курсов.",
    position: 6,
  },

  // Этап 7 — Портфолио и работа
  {
    key: "portfolio-case",
    stageSlug: "portfolio",
    title: "Портфолио-кейс: интернет-магазин",
    provider: "Своя практика",
    url: null,
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 34,
    description:
      "Полный кейс для портфолио: бизнес-контекст и цели, BPMN «как есть» и «как надо», User Story Map, спецификация FR/NFR, ER-модель на 12–15 сущностей, OpenAPI на 8–10 эндпоинтов, sequence-диаграмма оформления заказа. Второй проход — ревью и презентация кейса на 10 минут. Храните артефакты в Git-репозитории — это и есть доказательство навыка.",
    position: 1,
  },
  {
    key: "resume-cover",
    stageSlug: "portfolio",
    title: "Резюме и сопроводительное письмо",
    provider: "Своя практика",
    url: null,
    language: "ru",
    format: "practice",
    isFree: true,
    estimatedHours: 3,
    description:
      "Резюме под конкретную вакансию: глаголы действия, измеримые результаты, ссылки на артефакты. Сопроводительное — 5–7 предложений о том, какую задачу компании вы решаете, а не о том, что любите учиться.",
    position: 2,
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
    position: 3,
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
    position: 4,
  },
];
