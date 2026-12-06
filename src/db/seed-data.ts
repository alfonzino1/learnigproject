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
  stageSlug: string;
  title: string;
  provider: string;
  url: string | null;
  language: Language;
  format: CourseFormat;
  estimatedHours: number;
  description: string;
  position: number;
};

export const seedStages: SeedStage[] = [
  {
    slug: "foundation",
    title: "Фундамент",
    months: "Месяцы 1–2",
    description:
      "Python, Linux, Git и Bash. Здесь закладывается база, без которой не запустить ни один пайплайн.",
    accent: "sky",
    position: 1,
  },
  {
    slug: "ml-basics",
    title: "Основы ML",
    months: "Месяцы 2–4",
    description:
      "Классический ML, нейросети и практика. Цель — не стать исследователем, а понимать, что именно вы деплоите.",
    accent: "violet",
    position: 2,
  },
  {
    slug: "devops",
    title: "DevOps-база",
    months: "Месяцы 4–6",
    description:
      "Docker, Kubernetes, CI/CD и мониторинг. Инфраструктурный фундамент, на который ложится MLOps.",
    accent: "emerald",
    position: 3,
  },
  {
    slug: "mlops",
    title: "MLOps",
    months: "Месяцы 6–9",
    description:
      "MLflow, DVC, пайплайны, сервинг моделей и контроль дрейфа. Ядро профессии — практика на реальных инструментах.",
    accent: "amber",
    position: 4,
  },
  {
    slug: "portfolio",
    title: "Портфолио и работа",
    months: "Месяцы 8–10",
    description:
      "Один сквозной проект от данных до мониторинга, портфолио на GitHub и выход на рынок через сообщества и стажировки.",
    accent: "rose",
    position: 5,
  },
];

export const seedCourses: SeedCourse[] = [
  // Этап 1 — Фундамент
  {
    stageSlug: "foundation",
    title: "Поколение Python",
    provider: "Stepik · Тимур Гуев",
    url: "https://stepik.org/course/58852",
    language: "ru",
    format: "course",
    estimatedHours: 40,
    description:
      "Дружелюбный курс для старта с нуля: синтаксис, коллекции, функции и первые задачи. Хорошо сочетается с хендбуком.",
    position: 1,
  },
  {
    stageSlug: "foundation",
    title: "Программирование на Python",
    provider: "Stepik · Институт биоинформатики",
    url: "https://stepik.org/course/67",
    language: "ru",
    format: "course",
    estimatedHours: 40,
    description:
      "Более академичный курс: ООП, алгоритмы и работа с данными. Берите после основ или параллельно.",
    position: 2,
  },
  {
    stageSlug: "foundation",
    title: "Яндекс Хендбук: Python",
    provider: "Яндекс Образование",
    url: "https://education.yandex.ru/handbook/python",
    language: "ru",
    format: "docs",
    estimatedHours: 15,
    description:
      "Справочник и задачи в одном месте. Удобно закрывать пробелы по конкретным темам.",
    position: 3,
  },
  {
    stageSlug: "foundation",
    title: "Введение в Linux",
    provider: "Stepik",
    url: "https://stepik.org/course/73",
    language: "ru",
    format: "course",
    estimatedHours: 15,
    description:
      "Терминал, файловая система, процессы и права доступа. Минимум, без которого не обойтись в DevOps.",
    position: 4,
  },
  {
    stageSlug: "foundation",
    title: "Learn Git Branching",
    provider: "learngitbranching.js.org",
    url: "https://learngitbranching.js.org/?locale=ru_RU",
    language: "ru",
    format: "practice",
    estimatedHours: 5,
    description:
      "Интерактивный тренажёр по веткам, merge и rebase. Визуально и без боли.",
    position: 5,
  },
  {
    stageSlug: "foundation",
    title: "Pro Git",
    provider: "git-scm.com",
    url: "https://git-scm.com/book/ru/v2",
    language: "ru",
    format: "book",
    estimatedHours: 12,
    description:
      "Настольная книга: от основ до внутреннего устройства Git. Читайте выборочно по мере необходимости.",
    position: 6,
  },
  {
    stageSlug: "foundation",
    title: "Яндекс Хендбук: Git",
    provider: "Яндекс Образование",
    url: "https://education.yandex.ru/handbook/git",
    language: "ru",
    format: "docs",
    estimatedHours: 5,
    description:
      "Короткий структурированный справочник по ежедневным командам и сценариям.",
    position: 7,
  },
  {
    stageSlug: "foundation",
    title: "Bash-скрипты на практике",
    provider: "Практика · GNU Bash Manual",
    url: "https://www.gnu.org/software/bash/manual/bash.html",
    language: "en",
    format: "practice",
    estimatedHours: 10,
    description:
      "Автоматизируйте свою рутину: бэкапы, переименования, отчёты. Цель — уверенно писать скрипты с циклами и условиями.",
    position: 8,
  },

  // Этап 2 — Основы ML
  {
    stageSlug: "ml-basics",
    title: "mlcourse.ai",
    provider: "ODS · Юрий Кашницкий",
    url: "https://mlcourse.ai/",
    language: "ru",
    format: "course",
    estimatedHours: 50,
    description:
      "Открытый курс ODS: EDA, деревья, ансамбли и валидация. Много практики на реальных данных.",
    position: 1,
  },
  {
    stageSlug: "ml-basics",
    title: "Машинное обучение (Евгений Соколов)",
    provider: "ФКН ВШЭ · YouTube",
    url: "https://www.youtube.com/results?search_query=Евгений+Соколов+машинное+обучение+ФКН+ВШЭ",
    language: "ru",
    format: "video",
    estimatedHours: 30,
    description:
      "Лекции ФКН ВШЭ: математика ML и интуиция за алгоритмами. Смотрите выборочно под свои пробелы.",
    position: 2,
  },
  {
    stageSlug: "ml-basics",
    title: "Deep Learning School",
    provider: "ФПМИ МФТИ",
    url: "https://dls.samcs.ru/",
    language: "ru",
    format: "course",
    estimatedHours: 40,
    description:
      "Бесплатные лекции и семинары МФТИ по нейросетям: CV, NLP и обучение моделей.",
    position: 3,
  },
  {
    stageSlug: "ml-basics",
    title: "Яндекс Хендбук: ML",
    provider: "Яндекс Образование",
    url: "https://education.yandex.ru/handbook/ml",
    language: "ru",
    format: "docs",
    estimatedHours: 20,
    description:
      "Структурированный учебник с задачами. Хорош как второй источник после курса.",
    position: 4,
  },
  {
    stageSlug: "ml-basics",
    title: "Kaggle Learn",
    provider: "Kaggle",
    url: "https://www.kaggle.com/learn",
    language: "en",
    format: "practice",
    estimatedHours: 20,
    description:
      "Короткие практические треки: pandas, feature engineering, intro to ML. Идеально для тренировки.",
    position: 5,
  },
  {
    stageSlug: "ml-basics",
    title: "Google Colab",
    provider: "Google",
    url: "https://colab.research.google.com/",
    language: "en",
    format: "tool",
    estimatedHours: 3,
    description:
      "Бесплатные GPU и готовая среда. Освойте блокноты, чтобы обучать модели без локального железа.",
    position: 6,
  },
  {
    stageSlug: "ml-basics",
    title: "Практика: 2–3 модели",
    provider: "Свой мини-проект",
    url: null,
    language: "ru",
    format: "practice",
    estimatedHours: 25,
    description:
      "Обучите классификатор, регрессию и простую нейросеть. Сохраните ноутбуки: это первые кирпичи портфолио.",
    position: 7,
  },

  // Этап 3 — DevOps-база
  {
    stageSlug: "devops",
    title: "Слёрм: Docker",
    provider: "Слёрм · YouTube",
    url: "https://www.youtube.com/results?search_query=Слёрм+Docker",
    language: "ru",
    format: "video",
    estimatedHours: 10,
    description:
      "Бесплатные вводные видео по контейнерам: образы, слои, тома и сети. Сразу закрепите практикой.",
    position: 1,
  },
  {
    stageSlug: "devops",
    title: "Rebrain: Linux и CI/CD",
    provider: "Rebrain · YouTube",
    url: "https://www.youtube.com/results?search_query=Rebrain+DevOps+вебинар",
    language: "ru",
    format: "video",
    estimatedHours: 8,
    description:
      "Вебинары по Linux, GitLab CI и инфраструктуре. Хороший русскоязычный источник практики.",
    position: 2,
  },
  {
    stageSlug: "devops",
    title: "Документация Kubernetes (RU)",
    provider: "kubernetes.io",
    url: "https://kubernetes.io/ru/docs/home/",
    language: "ru",
    format: "docs",
    estimatedHours: 15,
    description:
      "Основные объекты: Pod, Deployment, Service, ConfigMap. Читайте по мере усложнения стенда.",
    position: 3,
  },
  {
    stageSlug: "devops",
    title: "kind",
    provider: "Kubernetes SIGs",
    url: "https://kind.sigs.k8s.io/",
    language: "en",
    format: "tool",
    estimatedHours: 4,
    description:
      "Локальный Kubernetes в Docker. Быстрый способ поднять кластер на ноутбуке.",
    position: 4,
  },
  {
    stageSlug: "devops",
    title: "minikube",
    provider: "Kubernetes SIGs",
    url: "https://minikube.sigs.k8s.io/docs/",
    language: "en",
    format: "tool",
    estimatedHours: 4,
    description:
      "Альтернатива kind с аддонами и удобным dashboard. Достаточно одного из двух.",
    position: 5,
  },
  {
    stageSlug: "devops",
    title: "GitHub Actions",
    provider: "GitHub Docs",
    url: "https://docs.github.com/ru/actions",
    language: "ru",
    format: "docs",
    estimatedHours: 10,
    description:
      "Синтаксис workflow, jobs, secrets и матрицы сборок. Сделайте CI для своего репозитория.",
    position: 6,
  },
  {
    stageSlug: "devops",
    title: "GitLab CI",
    provider: "GitLab Docs",
    url: "https://docs.gitlab.com/ci/",
    language: "en",
    format: "docs",
    estimatedHours: 8,
    description:
      "Pipelines, stages и runners. Полезно, если в компании используется GitLab.",
    position: 7,
  },
  {
    stageSlug: "devops",
    title: "Prometheus",
    provider: "prometheus.io",
    url: "https://prometheus.io/docs/introduction/overview/",
    language: "en",
    format: "docs",
    estimatedHours: 8,
    description:
      "Метрики, PromQL, экспортёры и алерты. Основа мониторинга в Kubernetes.",
    position: 8,
  },
  {
    stageSlug: "devops",
    title: "Grafana",
    provider: "grafana.com",
    url: "https://grafana.com/docs/grafana/latest/",
    language: "en",
    format: "docs",
    estimatedHours: 8,
    description:
      "Дашборды и визуализация метрик. Соберите первый дашборд для своего сервиса.",
    position: 9,
  },

  // Этап 4 — MLOps
  {
    stageSlug: "mlops",
    title: "ODS Data Fest",
    provider: "ODS · YouTube",
    url: "https://www.youtube.com/results?search_query=ODS+Data+Fest+MLOps",
    language: "ru",
    format: "video",
    estimatedHours: 10,
    description:
      "Записи докладов про production ML и MLOps от российских команд. Ищите треки про инфраструктуру.",
    position: 1,
  },
  {
    stageSlug: "mlops",
    title: "Сообщество ODS",
    provider: "ods.ai",
    url: "https://ods.ai/",
    language: "ru",
    format: "community",
    estimatedHours: 3,
    description:
      "Русскоязычный Slack: материалы, вопросы и вакансии. Подпишитесь на канал по MLOps.",
    position: 2,
  },
  {
    stageSlug: "mlops",
    title: "Habr: статьи про MLOps",
    provider: "Habr",
    url: "https://habr.com/ru/search/?q=MLOps&target_type=posts&order=relevance",
    language: "ru",
    format: "article",
    estimatedHours: 10,
    description:
      "Разборы MLflow, DVC, Airflow и мониторинга от Яндекса, Сбера, Авито и Ozon.",
    position: 3,
  },
  {
    stageSlug: "mlops",
    title: "Yandex Cloud: MLOps",
    provider: "Yandex Cloud Docs",
    url: "https://yandex.cloud/ru/docs/ml",
    language: "ru",
    format: "docs",
    estimatedHours: 10,
    description:
      "Примеры архитектур и managed-сервисы. Полезно как референс даже без облака.",
    position: 4,
  },
  {
    stageSlug: "mlops",
    title: "MLOps Zoomcamp",
    provider: "DataTalksClub",
    url: "https://github.com/DataTalksClub/mlops-zoomcamp",
    language: "en",
    format: "course",
    estimatedHours: 40,
    description:
      "Самый практичный бесплатный курс: эксперименты, пайплайны, деплой и мониторинг. Английский простой.",
    position: 5,
  },
  {
    stageSlug: "mlops",
    title: "Made With ML",
    provider: "madewithml.com",
    url: "https://madewithml.com/",
    language: "en",
    format: "course",
    estimatedHours: 25,
    description:
      "Сквозной взгляд на ML-системы: данные, обучение, сервинг и продукт.",
    position: 6,
  },
  {
    stageSlug: "mlops",
    title: "Stanford CS329S",
    provider: "Stanford · ML Systems Design",
    url: "https://stanford-cs329s.github.io/",
    language: "en",
    format: "course",
    estimatedHours: 20,
    description:
      "ML Systems Design: как проектировать системы, а не только модели. Лекции и слайды открыты.",
    position: 7,
  },
  {
    stageSlug: "mlops",
    title: "MLflow",
    provider: "mlflow.org",
    url: "https://mlflow.org/docs/latest/",
    language: "en",
    format: "tool",
    estimatedHours: 10,
    description:
      "Трекинг экспериментов, модели и registry. Начните логировать свои запуски.",
    position: 8,
  },
  {
    stageSlug: "mlops",
    title: "DVC",
    provider: "dvc.org",
    url: "https://dvc.org/doc",
    language: "en",
    format: "tool",
    estimatedHours: 6,
    description:
      "Версионирование данных и моделей вместе с Git. Обязательный инструмент для воспроизводимости.",
    position: 9,
  },
  {
    stageSlug: "mlops",
    title: "Airflow",
    provider: "apache.org",
    url: "https://airflow.apache.org/docs/",
    language: "en",
    format: "tool",
    estimatedHours: 12,
    description:
      "DAG, операторы и расписания. Соберите пайплайн обучения из нескольких шагов.",
    position: 10,
  },
  {
    stageSlug: "mlops",
    title: "Prefect",
    provider: "prefect.io",
    url: "https://docs.prefect.io/",
    language: "en",
    format: "tool",
    estimatedHours: 6,
    description:
      "Более лёгкая альтернатива Airflow на Python. Достаточно одного оркестратора.",
    position: 11,
  },
  {
    stageSlug: "mlops",
    title: "FastAPI",
    provider: "fastapi.tiangolo.com",
    url: "https://fastapi.tiangolo.com/",
    language: "en",
    format: "tool",
    estimatedHours: 10,
    description:
      "Быстрый сервинг модели: схемы, валидация, асинхронность и автодокументация.",
    position: 12,
  },
  {
    stageSlug: "mlops",
    title: "Evidently",
    provider: "evidentlyai.com",
    url: "https://docs.evidentlyai.com/",
    language: "en",
    format: "tool",
    estimatedHours: 5,
    description:
      "Отчёты о дрейфе данных и качестве модели. Добавьте мониторинг в проект.",
    position: 13,
  },
  {
    stageSlug: "mlops",
    title: "KServe",
    provider: "kserve.github.io",
    url: "https://kserve.github.io/website/",
    language: "en",
    format: "tool",
    estimatedHours: 5,
    description:
      "Сервинг моделей в Kubernetes. Следующий шаг после FastAPI.",
    position: 14,
  },
  {
    stageSlug: "mlops",
    title: "BentoML",
    provider: "bentoml.com",
    url: "https://docs.bentoml.com/",
    language: "en",
    format: "tool",
    estimatedHours: 5,
    description:
      "Упаковка и деплой моделей как сервисов. Изучайте после базового FastAPI.",
    position: 15,
  },

  // Этап 5 — Портфолио и работа
  {
    stageSlug: "portfolio",
    title: "Сквозной MLOps-проект",
    provider: "Свой проект на GitHub",
    url: null,
    language: "ru",
    format: "practice",
    estimatedHours: 60,
    description:
      "Один проект от начала до конца: DVC → MLflow → Airflow/Prefect → Docker + FastAPI → CI/CD → kind + Prometheus/Grafana → README со схемой. Это ваш главный артефакт.",
    position: 1,
  },
  {
    stageSlug: "portfolio",
    title: "GitHub-портфолио",
    provider: "github.com",
    url: "https://github.com/",
    language: "ru",
    format: "practice",
    estimatedHours: 3,
    description:
      "Оформите репозитории: README, схема архитектуры, инструкция запуска и осмысленные коммиты.",
    position: 2,
  },
  {
    stageSlug: "portfolio",
    title: "DataTalks.Club Slack",
    provider: "datatalks.club",
    url: "https://datatalks.club/slack.html",
    language: "en",
    format: "community",
    estimatedHours: 2,
    description:
      "Живое сообщество по данным и MLOps. Задавайте вопросы и следите за вакансиями.",
    position: 3,
  },
  {
    stageSlug: "portfolio",
    title: "Технический английский",
    provider: "Практика · YouTube",
    url: "https://www.youtube.com/results?search_query=technical+english+for+IT",
    language: "en",
    format: "practice",
    estimatedHours: 15,
    description:
      "Читайте документацию в оригинале: начните с переводчика, затем убирайте костыли. 20–30 минут в день.",
    position: 4,
  },
  {
    stageSlug: "portfolio",
    title: "Поиск стажировок DevOps / ML",
    provider: "hh.ru · сообщества",
    url: "https://hh.ru/search/vacancy?text=MLOps",
    language: "ru",
    format: "practice",
    estimatedHours: 5,
    description:
      "Параллельно откликайтесь на стажировки и junior-позиции. В MLOps чаще приходят через смежную роль.",
    position: 5,
  },
];
