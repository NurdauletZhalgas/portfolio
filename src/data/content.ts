export type Locale = "ru" | "en" | "kz";

export type ProjectCategory = "all" | "ai" | "hackathon" | "university";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  accent: "violet" | "teal" | "orange";
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  tags: string[];
  status?: string;
  link?: {
    label: string;
    url: string;
  };
  metric?: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  toolTag: string;
  accent: "orange" | "violet" | "teal";
}

export interface RoadmapItem {
  title: string;
  description: string;
  stack: string[];
  priority?: boolean;
}

export interface InterestItem {
  title: string;
  description: string;
  accent: "violet" | "orange" | "teal";
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    projects: string;
    aiWorkflow: string;
    learning: string;
    contact: string;
  };
  hero: {
    badge: string;
    greeting: string;
    name: string;
    roleHighlight: string;
    roleSuffix: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    terminalTitle: string;
    terminalLines: { prompt: string; output: string; color: "teal" | "orange" | "violet" }[];
    stats: { label: string; value: string; sub: string; accent: "orange" | "teal" | "violet" }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    educationTitle: string;
    university: string;
    program: string;
    gpaLabel: string;
    gpaValue: string;
    locationLabel: string;
    stackTitle: string;
    stackGroups: {
      label: string;
      accent: "teal" | "violet" | "orange";
      items: string[];
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<ProjectCategory, string>;
    expandLabel: string;
    collapseLabel: string;
    items: ProjectItem[];
  };
  aiWorkflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    steps: WorkflowStep[];
  };
  interests: {
    eyebrow: string;
    title: string;
    items: InterestItem[];
  };
  learning: {
    eyebrow: string;
    title: string;
    subtitle: string;
    priorityBadge: string;
    items: RoadmapItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    telegramCta: string;
    copyTelegram: string;
    copied: string;
    githubLabel: string;
    youtubeLabel: string;
  };
  footer: {
    builtWith: string;
    location: string;
  };
}

export const LINKS = {
  github: "https://github.com/NurdauletZhalgas",
  telegram: "https://t.me/Al1kaak",
  telegramHandle: "@Al1kaak",
  youtube: "https://www.youtube.com/channel/UC_FNaHzV493o0yFAP05hAKQ",
  blastRadius: "https://github.com/NurdauletZhalgas/Blast-radius",
  mechRoyale: "https://github.com/NurdauletZhalgas/Mech-Royale-Bot",
} as const;

export const CONTENT: Record<Locale, SiteContent> = {
  ru: {
    meta: {
      title: "Жалгас Нурдаулет — AI-разработчик (Стажёр)",
      description:
        "Персональная страница Жалгаса Нурдаулета для отклика на позицию стажёра AI-разработчика в SkyWhisper & MonoLotus.",
    },
    nav: {
      about: "Обо мне",
      projects: "Проекты",
      aiWorkflow: "AI-подход",
      learning: "Цели",
      contact: "Контакт",
    },
    hero: {
      badge: "SkyWhisper & MonoLotus · Mini-task",
      greeting: "Астана, Казахстан · 17 лет",
      name: "Жалгас Нурдаулет",
      roleHighlight: "AI-разработчик (Стажёр)",
      roleSuffix: "· Big Data Analysis & AI Workflows",
      lead: "Быстро осваиваю новые технологии и превращаю идеи в работающие системы с помощью Claude Code, Codex и Antigravity — от хакатонов на Python/Docker до англоязычного YouTube-канала. Хочу выпускать живые продукты и вырасти в AI Product Engineer.",
      primaryCta: "Написать в Telegram",
      secondaryCta: "Смотреть проекты",
      terminalTitle: "claude-code — session",
      terminalLines: [
        {
          prompt: "whoami",
          output: "Zhalgas Nurdaulet · Astana IT University (Big Data)",
          color: "teal",
        },
        {
          prompt: "stack --ai",
          output: "Claude Code · Codex · Antigravity · Next.js · Python · SQL",
          color: "violet",
        },
        {
          prompt: "goal --next",
          output: "Ship production features → Grow into AI Product Engineer",
          color: "orange",
        },
      ],
      stats: [
        {
          label: "Университет",
          value: "AITU",
          sub: "Big Data Analysis · 1 курс",
          accent: "teal",
        },
        {
          label: "Успеваемость",
          value: "GPA 3.57",
          sub: "Сильная база в SQL и данных",
          accent: "orange",
        },
        {
          label: "Портфолио",
          value: "6 проектов",
          sub: "AI, хакатон и архитектура БД",
          accent: "violet",
        },
      ],
    },
    about: {
      eyebrow: "01 // Профиль и стек",
      title: "Учусь через практику, код и реальные запуски",
      paragraphs: [
        "Учусь на 1 курсе Astana IT University по направлению «Анализ больших данных» (GPA 3.57). Люблю системную логику: реляционные базы данных, SQL, алгоритмы и чистую архитектуру.",
        "Вне пар постоянно собираю проекты с AI-агентами: участвую в хакатонах, прототипирую веб-сервисы и автоматизирую продакшен контента на международную аудиторию. Быстро читаю чужой код и довожу задачи до рабочего результата.",
      ],
      educationTitle: "Образование",
      university: "Astana IT University",
      program: "Big Data Analysis · 1 курс",
      gpaLabel: "GPA",
      gpaValue: "3.57",
      locationLabel: "Астана · UTC+5",
      stackTitle: "Технологии и инструменты",
      stackGroups: [
        {
          label: "AI-разработка",
          accent: "violet",
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Языки и инженерия",
          accent: "teal",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST API", "Excel"],
        },
        {
          label: "Веб и продакшен",
          accent: "orange",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "02 // Проекты",
      title: "Что я уже собирал и запускал",
      subtitle:
        "Реальные работы: медиа-пайплайн на Claude Code, два трека на хакатоне Buildathon Ohio, AI-прототип и проектирование защищённых БД.",
      filters: {
        all: "Все · 6",
        ai: "AI и контент",
        hackathon: "Хакатоны",
        university: "Базы данных",
      },
      expandLabel: "Технические детали",
      collapseLabel: "Свернуть",
      items: [
        {
          id: "youtube-claude",
          category: "ai",
          accent: "violet",
          title: "YouTube-канал: History & Economics",
          subtitle: "Полный продакшен-пайплайн на Claude Code для зарубежной аудитории",
          summary:
            "Запустил англоязычный канал с длинными аналитическими видео об истории и экономике. Весь цикл — от глубокого ресёрча и сценариев до автоматизации сборки материалов — выстроен через Claude Code.",
          details: [
            "Выпущено 3 полноценных long-form ролика на английском языке для глобальной аудитории.",
            "Claude Code задействован на всех этапах: сбор фактуры, структура нарратива, проверка данных и автоматизация рутины.",
            "Доказывает умение превращать AI-инструменты в законченный продукт, ориентированный на международный рынок.",
          ],
          tags: ["Claude Code", "Content Engineering", "Global Audience", "Long-form"],
          metric: "3 long-form видео",
          link: {
            label: "YouTube-канал",
            url: LINKS.youtube,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          accent: "teal",
          title: "Blast Radius — CI Test Sharding",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "Оптимизация прогона тестов по git-диффам для sqlglot: выбор минимального подмножества тестов и балансировка нагрузки по 8 параллельным воркерам без пропуска падений.",
          details: [
            "Анализ патчей коммитов (`/data/commits/<id>.patch`) и исторических таймингов (`/data/tests.json`).",
            "Целевая функция: минимизировать время самого загруженного воркера (+2с за воркер, +300с штраф за пропущенный упавший тест).",
            "Упаковано в воспроизводимый Docker-образ на Python со строгим JSON-выводом.",
          ],
          tags: ["Python", "Docker", "Git Diff", "CI Optimization"],
          metric: "До 8 воркеров",
          link: {
            label: "GitHub репо",
            url: LINKS.blastRadius,
          },
        },
        {
          id: "mech-royale",
          category: "hackathon",
          accent: "teal",
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Автономный соревновательный бот на Python с модульной навигацией по рельефу, экономикой апгрейдов и тактическим маневрированием.",
          details: [
            "Чистое разделение модулей: `arena_map.py` (маршруты), `economy.py` (апгрейды и зоны снабжения), `mobility.py` (движение в бою).",
            "На официальной проверке набрал 5.06 балла в среднем за 48 матчей (коммит `495ba6e`).",
            "Контейнеризация в Linux Docker и верификация через официальный проверочный стенд.",
          ],
          tags: ["Python", "Docker", "Game AI", "Pathfinding"],
          metric: "5.06 / 48 матчей",
          link: {
            label: "GitHub репо",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "study-os",
          category: "ai",
          accent: "violet",
          title: "StudyOS",
          subtitle: "AI-прототип единого пространства для студентов",
          summary:
            "Экспериментальное веб-приложение, собранное в связке с AI-агентами: расписание, предметы, автогенерация квизов и встроенный локальный AI-тьютор.",
          details: [
            "Быстрый full-stack прототип для проверки скорости разработки сложных интерфейсов с ИИ.",
            "Связка календаря, карточек дисциплин, генератора проверочных тестов и локальной LLM.",
            "Честный статус — на паузе: проект дал практический опыт компоновки фич и работы с локальными моделями.",
          ],
          tags: ["AI Prototyping", "Local LLM", "Quiz Engine", "Web UI"],
          status: "Прототип · на паузе",
        },
        {
          id: "spendwise",
          category: "university",
          accent: "orange",
          title: "SpendWise — Expense Analytics DB",
          subtitle: "AITU · Реляционная БД, RBAC и аналитика",
          summary:
            "Система учёта и анализа расходов (60 транзакций на 790 910 ₸): нормализованная схема БД, SQL-запросы, модель угроз CIA и аналитический отчёт с PivotTable.",
          details: [
            "3 связанные таблицы (`users`, `categories`, `expenses`) с PK/FK/UK, типами `DECIMAL(12,2)` и контролем ссылочной целостности.",
            "Реализованы фильтрация и `JOIN`-запросы, классификация чувствительности полей и ролевая матрица доступа RBAC.",
            "Сводная аналитика в Excel (`COUNTA`, `COUNTIF`, `AVERAGE`, `MAX`, `MIN`, `IF`, `SUM`) и диаграмма структуры трат.",
          ],
          tags: ["SQL", "ER Modeling", "RBAC", "Data Analysis"],
          metric: "60 записей · 3NF",
        },
        {
          id: "quickbite",
          category: "university",
          accent: "orange",
          title: "QuickBite — Secure Delivery DB",
          subtitle: "AITU · Архитектура БД и OWASP / NIST Security",
          summary:
            "Проектирование защищённой БД из 6 таблиц для платформы доставки еды с матрицей прав на 4 роли и планом защиты по стандартам OWASP и NIST CSF 2.0.",
          details: [
            "6 сущностей: `Customers`, `Restaurants`, `MenuItems`, `Orders`, связующая `OrderItems` и `Deliveries`.",
            "Проработаны операции `INSERT`, `SELECT`, `WHERE`, многотабличный `JOIN` и `UPDATE`.",
            "Оценка рисков (SQLi, утечка PII, ransomware) и меры защиты: параметризованные запросы, bcrypt, TLS/AES-256, MFA и оффлайн-бэкапы.",
          ],
          tags: ["MySQL", "Schema Design", "OWASP / NIST", "Cybersecurity"],
          metric: "6 таблиц · 4 роли",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "03 // Работа с AI",
      title: "AI как инженерный ускоритель, а не замена головы",
      subtitle:
        "Каждый день работаю в связке с Claude Code, Codex и Antigravity — от декомпозиции задачи до проверки диффов и релиза.",
      note: "Этот сайт собран специально для мини-задания на стеке команды (Next.js + TypeScript + Tailwind CSS) с мгновенным переключением RU / EN / KZ — в духе мультиязычных продуктов SkyWhisper и MonoLotus.",
      steps: [
        {
          number: "01",
          title: "Декомпозиция",
          description:
            "Сначала фиксирую цель, структуру данных и ограничения — чтобы AI решал точную задачу без лишнего шума.",
          toolTag: "Spec First",
          accent: "orange",
        },
        {
          number: "02",
          title: "Быстрый прототип",
          description:
            "Поднимаю рабочую версию через Claude Code, Codex или Antigravity и сразу проверяю на реальных сценариях.",
          toolTag: "Claude Code",
          accent: "violet",
        },
        {
          number: "03",
          title: "Ревью и отладка",
          description:
            "Читаю сгенерированный код, проверяю типы, сборку, Docker и граничные кейсы перед коммитом.",
          toolTag: "Git & Build",
          accent: "teal",
        },
        {
          number: "04",
          title: "Агентные пайплайны",
          description:
            "Масштабирую подход за пределы кода — от аналитики данных до полного цикла YouTube-продакшена.",
          toolTag: "Automation",
          accent: "orange",
        },
      ],
    },
    interests: {
      eyebrow: "Интересы",
      title: "Что драйвит вне кода",
      items: [
        {
          title: "AI и агентные системы",
          description:
            "Исследую, как новые AI-инструменты дают небольшим продуктовым командам скорость целого отдела.",
          accent: "violet",
        },
        {
          title: "Контент-мейкинг",
          description:
            "Увлекаюсь сторителлингом, динамикой монтажа и упаковкой сложных тем для глобальной аудитории.",
          accent: "orange",
        },
        {
          title: "История и экономика",
          description:
            "Разбираю, как работают рынки, стимулы и исторические переломы — из этого и вырос мой канал.",
          accent: "teal",
        },
      ],
    },
    learning: {
      eyebrow: "04 // Цели на стажировке",
      title: "Чему хочу научиться в команде",
      subtitle:
        "Ищу реальные продуктовые задачи и сильного наставника, чтобы выпускать фичи в живой продакшен для пользователей по всему миру.",
      priorityBadge: "Фокус №1",
      items: [
        {
          title: "Вырасти в AI Product Engineer",
          description:
            "Строить надёжные AI-workflow для реальных продуктов: быстро проверять продуктовые гипотезы, собирать прототипы и доводить фичи до продакшена.",
          stack: ["Claude Code", "AI Product Engineering", "Rapid Prototyping"],
          priority: true,
        },
        {
          title: "Продакшен на Next.js, Vercel и Firebase",
          description:
            "Прокачать разработку клиентских и серверных фич, деплой и работу с БД/авторизацией в живом мультиязычном продукте.",
          stack: ["Next.js", "Vercel", "Firebase"],
        },
        {
          title: "Платежи и фоновые джобы",
          description:
            "На практике освоить биллинг, вебхуки и надёжные фоновые задачи с помощью Stripe и Trigger.dev.",
          stack: ["Stripe", "Trigger.dev", "Webhooks"],
        },
        {
          title: "Командный Git и Code Review",
          description:
            "Отточить культуру веток, чистых Pull Request, ревью кода и поиска багов в боевой кодовой базе.",
          stack: ["Git", "Pull Requests", "Code Review"],
        },
      ],
    },
    contact: {
      eyebrow: "05 // Связь",
      title: "Готов включиться в задачи SkyWhisper & MonoLotus",
      subtitle:
        "Быстро учусь, внимательно отношусь к деталям и готов брать ответственность за реальные функции с первого дня.",
      telegramCta: "Написать в Telegram (@Al1kaak)",
      copyTelegram: "Скопировать @Al1kaak",
      copied: "Скопировано!",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube",
    },
    footer: {
      builtWith: "Жалгас Нурдаулет · Next.js + TypeScript + Tailwind CSS",
      location: "Астана · 2026",
    },
  },

  en: {
    meta: {
      title: "Zhalgas Nurdaulet — AI Developer Intern",
      description:
        "Personal portfolio of Zhalgas Nurdaulet for the AI Developer Intern (Claude Code) role at SkyWhisper & MonoLotus.",
    },
    nav: {
      about: "Profile",
      projects: "Projects",
      aiWorkflow: "AI Workflow",
      learning: "Goals",
      contact: "Contact",
    },
    hero: {
      badge: "SkyWhisper & MonoLotus · Mini-task",
      greeting: "Astana, Kazakhstan · Age 17",
      name: "Zhalgas Nurdaulet",
      roleHighlight: "AI Developer Intern",
      roleSuffix: "· Big Data Analysis & AI Workflows",
      lead: "I pick up new stacks fast and turn ideas into working systems using Claude Code, Codex, and Antigravity — from Python/Docker hackathons to an English-language YouTube channel. Driven to ship live features and grow into an AI Product Engineer.",
      primaryCta: "Message on Telegram",
      secondaryCta: "View Projects",
      terminalTitle: "claude-code — session",
      terminalLines: [
        {
          prompt: "whoami",
          output: "Zhalgas Nurdaulet · Astana IT University (Big Data)",
          color: "teal",
        },
        {
          prompt: "stack --ai",
          output: "Claude Code · Codex · Antigravity · Next.js · Python · SQL",
          color: "violet",
        },
        {
          prompt: "goal --next",
          output: "Ship production features → Grow into AI Product Engineer",
          color: "orange",
        },
      ],
      stats: [
        {
          label: "University",
          value: "AITU",
          sub: "Big Data Analysis · Year 1",
          accent: "teal",
        },
        {
          label: "Academic",
          value: "GPA 3.57",
          sub: "Strong SQL & data foundation",
          accent: "orange",
        },
        {
          label: "Shipped",
          value: "6 Projects",
          sub: "AI pipelines, hackathons & DBs",
          accent: "violet",
        },
      ],
    },
    about: {
      eyebrow: "01 // Profile & Stack",
      title: "Learning fast through code, experiments, and shipping",
      paragraphs: [
        "I study Big Data Analysis at Astana IT University (Year 1, GPA 3.57). I enjoy structured problem solving — relational schemas, SQL queries, algorithms, and clean architecture.",
        "Outside lectures, I build constantly with AI coding agents: competing in hackathons, prototyping web apps, and running an automated media pipeline for a global audience. Even in an unfamiliar stack, I read code carefully and push tasks to completion.",
      ],
      educationTitle: "Education",
      university: "Astana IT University",
      program: "Big Data Analysis · Year 1",
      gpaLabel: "GPA",
      gpaValue: "3.57",
      locationLabel: "Astana · UTC+5",
      stackTitle: "Technologies & Tools",
      stackGroups: [
        {
          label: "AI-Assisted Engineering",
          accent: "violet",
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Languages & Core",
          accent: "teal",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST APIs", "Excel"],
        },
        {
          label: "Web & Production",
          accent: "orange",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "02 // Projects",
      title: "What I've built and launched",
      subtitle:
        "Hands-on work spanning an end-to-end Claude Code media channel, two Buildathon Ohio tracks, an AI student prototype, and secure database systems.",
      filters: {
        all: "All · 6",
        ai: "AI & Content",
        hackathon: "Hackathons",
        university: "Data & DB",
      },
      expandLabel: "Technical breakdown",
      collapseLabel: "Collapse",
      items: [
        {
          id: "youtube-claude",
          category: "ai",
          accent: "violet",
          title: "History & Economics YouTube Channel",
          subtitle: "End-to-end Claude Code production pipeline for a global audience",
          summary:
            "Created an English-language YouTube channel featuring long-form essays on history and economics. Powered every stage — deep research, script structuring, fact synthesis, and workflow automation — with Claude Code.",
          details: [
            "Published 3 long-form videos aimed at international viewers.",
            "Used Claude Code across topic research, narrative outlining, data organization, and production scripting.",
            "Shows practical leverage with AI tools to deliver a finished, audience-facing product.",
          ],
          tags: ["Claude Code", "Content Engineering", "Global Audience", "Long-form"],
          metric: "3 long-form videos",
          link: {
            label: "YouTube Channel",
            url: LINKS.youtube,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          accent: "teal",
          title: "Blast Radius — CI Test Sharding",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "Diff-driven CI optimization for sqlglot: select the minimal subset of tests per git patch and balance execution across up to 8 parallel workers without missing failures.",
          details: [
            "Parses unified git diffs (`/data/commits/<id>.patch`) and historical test durations (`/data/tests.json`).",
            "Optimizes score under strict trade-offs: slowest worker runtime, +2s per worker, and +300s penalty per missed failure.",
            "Containerized in Python + Docker with deterministic JSON-lines output.",
          ],
          tags: ["Python", "Docker", "Git Diff", "CI Optimization"],
          metric: "Up to 8 workers",
          link: {
            label: "GitHub Repo",
            url: LINKS.blastRadius,
          },
        },
        {
          id: "mech-royale",
          category: "hackathon",
          accent: "teal",
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Autonomous Python battle-royale bot built with modular terrain pathfinding, upgrade economy, and combat mobility.",
          details: [
            "Clean module split: `arena_map.py` (routing), `economy.py` (upgrades & supply rings), and `mobility.py` (encounter movement).",
            "Scored 5.06 average points across 48 official practice matches (commit `495ba6e`).",
            "Packaged with a reproducible Linux Dockerfile and verified against the official match runner.",
          ],
          tags: ["Python", "Docker", "Game AI", "Pathfinding"],
          metric: "5.06 / 48 matches",
          link: {
            label: "GitHub Repo",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "study-os",
          category: "ai",
          accent: "violet",
          title: "StudyOS",
          subtitle: "AI-built all-in-one student workspace prototype",
          summary:
            "Exploratory web platform built with AI agents: schedule calendar, course hub, automated quiz generation, and an integrated local AI tutor.",
          details: [
            "Built to explore rapid full-stack UI prototyping with AI coding assistants.",
            "Combined study planning, practice quiz generation, and local LLM tutoring in one interface.",
            "Currently paused — served as a practical sandbox for web architecture and local model trade-offs.",
          ],
          tags: ["AI Prototyping", "Local LLM", "Quiz Engine", "Web UI"],
          status: "Prototype · paused",
        },
        {
          id: "spendwise",
          category: "university",
          accent: "orange",
          title: "SpendWise — Expense Analytics DB",
          subtitle: "AITU · Relational Schema, RBAC & Analytics",
          summary:
            "Expense tracking database and analytical study (60 transactions totaling 790,910 KZT): normalized ER schema, SQL queries, CIA threat model, and PivotTable reporting.",
          details: [
            "3-table relational schema (`users`, `categories`, `expenses`) enforcing PK/FK/UK rules and `DECIMAL(12,2)` precision.",
            "Authored filtered and `JOIN` queries, field sensitivity classification, and an RBAC role matrix.",
            "Built Excel aggregations (`COUNTA`, `COUNTIF`, `AVERAGE`, `MAX`, `MIN`, `IF`, `SUM`) and category visualizations.",
          ],
          tags: ["SQL", "ER Modeling", "RBAC", "Data Analysis"],
          metric: "60 records · 3NF",
        },
        {
          id: "quickbite",
          category: "university",
          accent: "orange",
          title: "QuickBite — Secure Delivery DB",
          subtitle: "AITU · Database Architecture & OWASP / NIST Security",
          summary:
            "6-entity relational database for a food delivery platform featuring a 4-role access matrix and a cybersecurity plan aligned with OWASP and NIST CSF 2.0.",
          details: [
            "6 normalized tables: `Customers`, `Restaurants`, `MenuItems`, `Orders`, `OrderItems`, and `Deliveries`.",
            "Documented `INSERT`, `SELECT`, `WHERE`, multi-table `JOIN`, and `UPDATE` queries with verified outputs.",
            "Assessed threats (SQLi, PII exposure, ransomware) and defined controls (parameterized queries, bcrypt, TLS/AES-256, MFA, offline backups).",
          ],
          tags: ["MySQL", "Schema Design", "OWASP / NIST", "Cybersecurity"],
          metric: "6 tables · 4 roles",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "03 // AI Workflow",
      title: "AI as an engineering multiplier, never a blind crutch",
      subtitle:
        "I work daily with Claude Code, Codex, and Antigravity — pairing fast generation with careful code reading and verification.",
      note: "This portfolio was built on the team's stack (Next.js + TypeScript + Tailwind CSS) with instant RU / EN / KZ switching — reflecting SkyWhisper & MonoLotus serving users across 20+ languages.",
      steps: [
        {
          number: "01",
          title: "Decompose",
          description:
            "Define goals, schemas, and constraints upfront so AI solves the exact problem cleanly.",
          toolTag: "Spec First",
          accent: "orange",
        },
        {
          number: "02",
          title: "Prototype Fast",
          description:
            "Build a working slice with Claude Code, Codex, or Antigravity and test against real inputs.",
          toolTag: "Claude Code",
          accent: "violet",
        },
        {
          number: "03",
          title: "Verify & Debug",
          description:
            "Read diffs line by line, run type/build/Docker checks, and handle edge cases before committing.",
          toolTag: "Git & Build",
          accent: "teal",
        },
        {
          number: "04",
          title: "Agentic Pipelines",
          description:
            "Extend AI workflows beyond code into research, data synthesis, and global media production.",
          toolTag: "Automation",
          accent: "orange",
        },
      ],
    },
    interests: {
      eyebrow: "Interests",
      title: "What fuels my curiosity",
      items: [
        {
          title: "AI & Agentic Systems",
          description:
            "Exploring how modern coding agents let small teams build and iterate at 10x speed.",
          accent: "violet",
        },
        {
          title: "Content Making",
          description:
            "Crafting narrative pacing, visual structure, and engaging long-form videos for international viewers.",
          accent: "orange",
        },
        {
          title: "History & Economics",
          description:
            "Studying how markets, incentives, and historical turning points shape the modern world.",
          accent: "teal",
        },
      ],
    },
    learning: {
      eyebrow: "04 // Internship Goals",
      title: "What I want to master with the team",
      subtitle:
        "Looking for real ownership and mentorship — shipping production features used by people around the world.",
      priorityBadge: "#1 Priority",
      items: [
        {
          title: "Grow into an AI Product Engineer",
          description:
            "Build high-leverage AI workflows to test product ideas rapidly, prototype cleanly, and ship dependable features to production.",
          stack: ["Claude Code", "AI Product Engineering", "Rapid Prototyping"],
          priority: true,
        },
        {
          title: "Next.js, Vercel & Firebase in Production",
          description:
            "Gain hands-on experience shipping frontend/backend features, deployments, and data flows in a live multilingual app.",
          stack: ["Next.js", "Vercel", "Firebase"],
        },
        {
          title: "Payments & Async Workflows",
          description:
            "Work directly with real-world billing, webhooks, and background job orchestration on Stripe and Trigger.dev.",
          stack: ["Stripe", "Trigger.dev", "Webhooks"],
        },
        {
          title: "Team Git & Code Review Culture",
          description:
            "Sharpen branching discipline, clean Pull Requests, code reviews, and bug hunting in a shared codebase.",
          stack: ["Git", "Pull Requests", "Code Review"],
        },
      ],
    },
    contact: {
      eyebrow: "05 // Contact",
      title: "Ready to build with SkyWhisper & MonoLotus",
      subtitle:
        "Curious, self-directed, and ready to learn fast from a mentor while shipping real product value.",
      telegramCta: "Message on Telegram (@Al1kaak)",
      copyTelegram: "Copy @Al1kaak",
      copied: "Copied!",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube",
    },
    footer: {
      builtWith: "Zhalgas Nurdaulet · Next.js + TypeScript + Tailwind CSS",
      location: "Astana · 2026",
    },
  },

  kz: {
    meta: {
      title: "Жалғас Нұрдәулет — AI-әзірлеуші (Тағылымдама)",
      description:
        "SkyWhisper & MonoLotus командасындағы AI-әзірлеуші тағылымдамасына арналған Жалғас Нұрдәулеттің жеке парақшасы.",
    },
    nav: {
      about: "Профиль",
      projects: "Жобалар",
      aiWorkflow: "AI-тәсіл",
      learning: "Мақсаттар",
      contact: "Байланыс",
    },
    hero: {
      badge: "SkyWhisper & MonoLotus · Mini-task",
      greeting: "Астана, Қазақстан · 17 жас",
      name: "Жалғас Нұрдәулет",
      roleHighlight: "AI-әзірлеуші (Тағылымдама)",
      roleSuffix: "· Big Data Analysis & AI Workflows",
      lead: "Жаңа технологияларды тез меңгеріп, Claude Code, Codex және Antigravity көмегімен идеяларды нақты жүйеге айналдырамын — Python/Docker хакатондарынан бастап шетелдік YouTube-арнаға дейін. Нақты өнім жасап, AI Product Engineer деңгейіне өскім келеді.",
      primaryCta: "Telegram-ға жазу",
      secondaryCta: "Жобаларды көру",
      terminalTitle: "claude-code — session",
      terminalLines: [
        {
          prompt: "whoami",
          output: "Zhalgas Nurdaulet · Astana IT University (Big Data)",
          color: "teal",
        },
        {
          prompt: "stack --ai",
          output: "Claude Code · Codex · Antigravity · Next.js · Python · SQL",
          color: "violet",
        },
        {
          prompt: "goal --next",
          output: "Ship production features → Grow into AI Product Engineer",
          color: "orange",
        },
      ],
      stats: [
        {
          label: "Университет",
          value: "AITU",
          sub: "Big Data Analysis · 1-курс",
          accent: "teal",
        },
        {
          label: "Үлгерім",
          value: "GPA 3.57",
          sub: "SQL және деректер негізі",
          accent: "orange",
        },
        {
          label: "Тәжірибе",
          value: "6 жоба",
          sub: "AI, хакатон және ДҚ жүйелері",
          accent: "violet",
        },
      ],
    },
    about: {
      eyebrow: "01 // Профиль және стек",
      title: "Код, тәжірибе және нақты жобалар арқылы тез үйренемін",
      paragraphs: [
        "Astana IT University-де «Big Data Analysis» мамандығының 1-курсында оқимын (GPA 3.57). Реляциялық дерекқорлар, SQL, алгоритмдер және жүйелі логика маған қызық.",
        "Сабақтан тыс уақытта AI-агенттермен үздіксіз жобалар жасаймын: хакатондарға қатысамын, веб-прототиптер жинаймын және халықаралық аудиторияға арналған медиа өндірісін автоматтандырамын.",
      ],
      educationTitle: "Білім",
      university: "Astana IT University",
      program: "Big Data Analysis · 1-курс",
      gpaLabel: "GPA",
      gpaValue: "3.57",
      locationLabel: "Астана · UTC+5",
      stackTitle: "Технологиялар мен құралдар",
      stackGroups: [
        {
          label: "AI-әзірлеу",
          accent: "violet",
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Тілдер мен инженерия",
          accent: "teal",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST API", "Excel"],
        },
        {
          label: "Веб және продакшен",
          accent: "orange",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "02 // Жобалар",
      title: "Құрастырған және іске қосқан жұмыстарым",
      subtitle:
        "Claude Code медиа-пайплайны, Buildathon Ohio хакатонының екі трегі, AI-прототип және қорғалған дерекқор жүйелері.",
      filters: {
        all: "Барлығы · 6",
        ai: "AI және контент",
        hackathon: "Хакатондар",
        university: "Дерекқорлар",
      },
      expandLabel: "Техникалық мәлімет",
      collapseLabel: "Жасыру",
      items: [
        {
          id: "youtube-claude",
          category: "ai",
          accent: "violet",
          title: "YouTube-арна: History & Economics",
          subtitle: "Шетелдік аудиторияға арналған толық Claude Code пайплайны",
          summary:
            "Тарих пен экономика туралы ұзақ сараптамалық видеолар шығаратын ағылшын тілді арна. Зерттеу мен сценарийден бастап материалдарды автоматтандыруға дейін Claude Code арқылы жасалды.",
          details: [
            "Халықаралық аудиторияға арналған 3 ұзақ (long-form) видео жарияланды.",
            "Claude Code тақырыпты зерттеу, құрылымдау, дерек жинау және өндіріс қадамдарын автоматтандыруда қолданылды.",
            "AI құралдарын дайын медиа-өнім жасауға тиімді қолдана алатынымды көрсетеді.",
          ],
          tags: ["Claude Code", "Content Engineering", "Global Audience", "Long-form"],
          metric: "3 long-form видео",
          link: {
            label: "YouTube-арна",
            url: LINKS.youtube,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          accent: "teal",
          title: "Blast Radius — CI Test Sharding",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "sqlglot үшін git-дифф бойынша тесттерді іріктеу және қате тестті өткізіп алмай 8 параллель воркерге оңтайлы бөлу.",
          details: [
            "Коммит патчтары (`/data/commits/<id>.patch`) мен тест уақыттарын (`/data/tests.json`) талдау.",
            "Ең жүктелген воркер уақытын азайту (+2с әр воркерге, өткізіп алған қате тест үшін +300с айыппұл).",
            "Python және Docker арқылы нақты JSON форматында жиналды.",
          ],
          tags: ["Python", "Docker", "Git Diff", "CI Optimization"],
          metric: "8 воркерге дейін",
          link: {
            label: "GitHub репо",
            url: LINKS.blastRadius,
          },
        },
        {
          id: "mech-royale",
          category: "hackathon",
          accent: "teal",
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Картада бағдарлау, апгрейд экономикасы және ұрыс маневрлері модульдік түрде жасалған автономды Python-бот.",
          details: [
            "Модульдер: `arena_map.py` (маршруттау), `economy.py` (ресурстар мен аймақтар), `mobility.py` (шайқаста қозғалу).",
            "48 ресми сынақ матчында орташа 5.06 ұпай жинады (`495ba6e` коммиті).",
            "Linux Docker контейнерінде жиналып, ресми тексеру жүйесінен өтті.",
          ],
          tags: ["Python", "Docker", "Game AI", "Pathfinding"],
          metric: "5.06 / 48 матч",
          link: {
            label: "GitHub репо",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "study-os",
          category: "ai",
          accent: "violet",
          title: "StudyOS",
          subtitle: "Студенттерге арналған AI-прототип платформа",
          summary:
            "AI-агенттермен жасалған оқу кеңістігінің прототипі: кесте, пәндер, квиз генераторы және локалды AI-тьютор.",
          details: [
            "AI көмегімен күрделі full-stack интерфейсті жылдам жинау тәжірибесі.",
            "Күнтізбе, тест құрастыру және локалды LLM көмекшісі біріктірілді.",
            "Қазір кідіртілген — веб-архитектура мен локалды модельдерді іс жүзінде түсінуге мүмкіндік берді.",
          ],
          tags: ["AI Prototyping", "Local LLM", "Quiz Engine", "Web UI"],
          status: "Прототип · кідіртілген",
        },
        {
          id: "spendwise",
          category: "university",
          accent: "orange",
          title: "SpendWise — Expense Analytics DB",
          subtitle: "AITU · Реляциялық ДҚ, RBAC және аналитика",
          summary:
            "Шығындарды есепке алу дерекқоры және талдау жүйесі (60 транзакция, 790 910 ₸): ER-схема, SQL, CIA қауіп моделі және PivotTable есебі.",
          details: [
            "PK/FK/UK ережелері мен `DECIMAL(12,2)` дәлдігі бар 3 кестелі схема (`users`, `categories`, `expenses`).",
            "Сүзгілеу, `JOIN` сұраныстары, деректерді жіктеу және RBAC рөлдік матрицасы.",
            "Excel аналитикасы (`COUNTA`, `COUNTIF`, `AVERAGE`, `MAX`, `MIN`, `IF`, `SUM`) және диаграммалар.",
          ],
          tags: ["SQL", "ER Modeling", "RBAC", "Data Analysis"],
          metric: "60 жазба · 3NF",
        },
        {
          id: "quickbite",
          category: "university",
          accent: "orange",
          title: "QuickBite — Secure Delivery DB",
          subtitle: "AITU · ДҚ архитектурасы және OWASP / NIST Security",
          summary:
            "Тағам жеткізу платформасына арналған 6 кестелі қорғалған ДҚ, 4 рөлдік матрица және OWASP пен NIST CSF 2.0 негізіндегі қорғау жоспары.",
          details: [
            "6 кесте: `Customers`, `Restaurants`, `MenuItems`, `Orders`, `OrderItems` және `Deliveries`.",
            "`INSERT`, `SELECT`, `WHERE`, көпкестелі `JOIN` және `UPDATE` сұраныстары дайындалды.",
            "Тәуекелдер (SQLi, PII, ransomware) мен қорғау шаралары: параметрленген сұраныстар, bcrypt, TLS/AES-256, MFA және бэкаптар.",
          ],
          tags: ["MySQL", "Schema Design", "OWASP / NIST", "Cybersecurity"],
          metric: "6 кесте · 4 рөл",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "03 // AI-мен жұмыс",
      title: "AI — ойлауды алмастырмайтын инженерлік үдеткіш",
      subtitle:
        "Күн сайын Claude Code, Codex және Antigravity құралдарымен жұмыс істеймін: декомпозициядан бастап кодты тексеруге дейін.",
      note: "Бұл сайт команда стегінде (Next.js + TypeScript + Tailwind CSS) RU / EN / KZ тілдерімен жасалды — SkyWhisper мен MonoLotus-тың 20+ тілдегі өнімдеріне үндес.",
      steps: [
        {
          number: "01",
          title: "Декомпозиция",
          description:
            "Алдымен мақсат пен дерек құрылымын нақтылап, AI-ға дәл бағыт беремін.",
          toolTag: "Spec First",
          accent: "orange",
        },
        {
          number: "02",
          title: "Жылдам прототип",
          description:
            "Claude Code, Codex немесе Antigravity арқылы жұмыс нұсқасын тез құрастырып тексеремін.",
          toolTag: "Claude Code",
          accent: "violet",
        },
        {
          number: "03",
          title: "Кодты тексеру",
          description:
            "Генерацияланған кодты оқып, типтерді, билд пен Docker-ді коммит алдында тексеремін.",
          toolTag: "Git & Build",
          accent: "teal",
        },
        {
          number: "04",
          title: "Агенттік пайплайн",
          description:
            "Тәсілді кодтан тыс дерек талдау мен YouTube медиа өндірісіне дейін кеңейтемін.",
          toolTag: "Automation",
          accent: "orange",
        },
      ],
    },
    interests: {
      eyebrow: "Қызығушылықтар",
      title: "Мені шабыттандыратын бағыттар",
      items: [
        {
          title: "AI және агенттік жүйелер",
          description:
            "Шағын командаларға үлкен жылдамдық беретін жаңа AI құралдарын зерттеу.",
          accent: "violet",
        },
        {
          title: "Контент-мейкинг",
          description:
            "Күрделі тақырыптарды шетелдік аудиторияға қызықты сторителлинг арқылы жеткізу.",
          accent: "orange",
        },
        {
          title: "Тарих және экономика",
          description:
            "Нарықтар мен тарихи өзгерістердің қалай жұмыс істейтінін талдау.",
          accent: "teal",
        },
      ],
    },
    learning: {
      eyebrow: "04 // Тағылымдама мақсаттары",
      title: "Командада не үйренгім келеді",
      subtitle:
        "Тәлімгермен бірге нақты өнім міндеттерін орындап, әлем қолданушыларына арналған фичаларды продакшенге шығарғым келеді.",
      priorityBadge: "Басты фокус",
      items: [
        {
          title: "AI Product Engineer болып өсу",
          description:
            "Нақты өнімдерге арналған сенімді AI-workflow құрып, идеяларды тез тексеру және продакшенге жеткізу.",
          stack: ["Claude Code", "AI Product Engineering", "Rapid Prototyping"],
          priority: true,
        },
        {
          title: "Next.js, Vercel және Firebase продакшенде",
          description:
            "Көптілді тірі өнімде клиенттік/серверлік фичалар жасау, деплой және деректермен жұмыс істеу.",
          stack: ["Next.js", "Vercel", "Firebase"],
        },
        {
          title: "Төлемдер мен фондық процестер",
          description:
            "Stripe пен Trigger.dev арқылы биллинг, вебхуктар және асинхронды тапсырмаларды меңгеру.",
          stack: ["Stripe", "Trigger.dev", "Webhooks"],
        },
        {
          title: "Командалық Git және Code Review",
          description:
            "Git тармақтары, таза Pull Request, код ревью және ортақ базада багтарды түзету мәдениетін шыңдау.",
          stack: ["Git", "Pull Requests", "Code Review"],
        },
      ],
    },
    contact: {
      eyebrow: "05 // Байланыс",
      title: "SkyWhisper & MonoLotus міндеттеріне қосылуға дайынмын",
      subtitle:
        "Тез үйренемін, бөлшектерге мұқиятпын және алғашқы күннен нақты фичалар үшін жауапкершілік алуға дайынмын.",
      telegramCta: "Telegram-ға жазу (@Al1kaak)",
      copyTelegram: "@Al1kaak көшіру",
      copied: "Көшірілді!",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube",
    },
    footer: {
      builtWith: "Жалғас Нұрдәулет · Next.js + TypeScript + Tailwind CSS",
      location: "Астана · 2026",
    },
  },
};
