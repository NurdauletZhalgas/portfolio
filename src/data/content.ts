export type Locale = "ru" | "en" | "kz";

export type ProjectCategory = "all" | "ai" | "hackathon" | "university";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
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
    youtubeCta: string;
    cvCta: string;
    secondaryCta: string;
    youtubeSpotlight: {
      eyebrow: string;
      title: string;
      description: string;
      metric: string;
      cta: string;
    };
    stats: { label: string; value: string; sub: string }[];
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
  titleCheck: "https://title-check-mu.vercel.app",
} as const;

export const CONTENT: Record<Locale, SiteContent> = {
  ru: {
    meta: {
      title: "Жалгас Нурдаулет — Портфолио и резюме",
      description:
        "Портфолио Жалгаса Нурдаулета — AI-разработка, анализ данных, проекты и цели развития.",
    },
    nav: {
      about: "Обо мне",
      projects: "Проекты",
      aiWorkflow: "AI-подход",
      learning: "Цели",
      contact: "Контакт",
    },
    hero: {
      badge: "Открыт к стажировке и работе",
      greeting: "Астана, Казахстан · 17 лет",
      name: "Жалгас Нурдаулет",
      roleHighlight: "Junior / Intern AI Developer",
      roleSuffix: "· Big Data Analysis & AI Workflows",
      lead: "Быстро осваиваю новые технологии и превращаю идеи в работающие системы с помощью Claude Code, Codex и Antigravity — от хакатонов на Python/Docker до англоязычного YouTube-канала. Хочу выпускать живые продукты и вырасти в AI Product Engineer.",
      primaryCta: "Telegram (@Al1kaak)",
      youtubeCta: "YouTube-канал",
      cvCta: "Резюме (PDF)",
      secondaryCta: "Проекты",
      youtubeSpotlight: {
        eyebrow: "Главный кейс · Claude Code",
        title: "Border Economics — YouTube-канал",
        description:
          "Мой англоязычный канал о том, как старые границы до сих пор влияют на экономику. Ресёрч, факт-чек, сценарии, озвучка и визуал — пайплайн, который я выстроил с Claude Code.",
        metric: "4 видео + 2 Shorts",
        cta: "Смотреть канал на YouTube",
      },
      stats: [
        {
          label: "Лучшее видео",
          value: "14,7K",
          sub: "просмотров на YouTube",
        },
        {
          label: "Демо оплаты",
          value: "0,6 с",
          sub: "от оплаты до отчёта",
        },
        {
          label: "Хакатон",
          value: "5,06",
          sub: "оценка бота, было 1,27",
        },
      ],
    },
    about: {
      eyebrow: "01 · Профиль и стек",
      title: "Учусь через практику, код и реальные запуски",
      paragraphs: [
        "В учёбе мне ближе всего системная логика: реляционные базы данных, SQL, алгоритмы и чистая архитектура.",
        "Вне пар собираю проекты с AI-агентами: участвовал в Buildathon Ohio, веду англоязычный YouTube-канал и автоматизирую его продакшен, сделал с Claude Code демо платёжной цепочки на Stripe и Trigger.dev. Разбираюсь в чужом коде и довожу задачи до рабочего результата.",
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
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Языки и инженерия",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST API", "Excel"],
        },
        {
          label: "Веб и продакшен",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Firebase", "Stripe"],
        },
      ],
    },
    projects: {
      eyebrow: "02 · Проекты",
      title: "Что я уже собирал и запускал",
      subtitle:
        "Мой YouTube-канал и его продакшен-пайплайн, демо платёжной цепочки, два трека хакатона Buildathon Ohio и два учебных проекта по базам данных.",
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
          title: "Border Economics",
          subtitle: "YouTube-канал и продакшен-пайплайн на Claude Code",
          summary:
            "Англоязычный канал о том, как исчезнувшие границы и империи до сих пор видны в экономике.",
          details: [],
          tags: ["Claude Code", "Content Engineering", "Global Audience", "Long-form"],
          metric: "14,7K просмотров",
          link: {
            label: "Открыть YouTube",
            url: LINKS.youtube,
          },
        },
        {
          id: "title-check",
          category: "ai",
          title: "Title Check",
          subtitle: "Демо · Next.js, Firebase, Stripe, Trigger.dev",
          summary:
            "Вход через Google, тестовая оплата Stripe, подписанный вебхук и фоновая задача: отчёт появляется на странице сам.",
          details: [],
          tags: ["Next.js", "Firebase", "Stripe", "Trigger.dev"],
          metric: "Отчёт за 0,6 с после оплаты",
          link: {
            label: "Открыть демо",
            url: LINKS.titleCheck,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          title: "Blast Radius — CI Test Sharding",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "Решение хакатонной задачи: по git-диффу репозитория sqlglot выбрать, какие тесты запускать, и распределить их по параллельным воркерам (до 8).",
          details: [
            "Анализ патчей коммитов (`/data/commits/<id>.patch`) и исторических таймингов (`/data/tests.json`).",
            "Целевая функция: минимизировать время самого загруженного воркера (+2с за воркер, +300с штраф за пропущенный упавший тест).",
            "При сборке Docker-образа строится карта покрытия тестов; во время запуска патч разбирается через AST, выбранные тесты раскладываются по воркерам. Код написан вместе с AI-агентами.",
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
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Автономный соревновательный бот на Python с модульной навигацией по рельефу, экономикой апгрейдов и тактическим маневрированием.",
          details: [
            "Официальная оценка (16 − место, в среднем за 48 тренировочных матчей) выросла с 1,27 у первой версии до 5,06.",
            "Каждое изменение проверялось официальным прогоном: 0,98 → 3,98 → 4,44 → 5,06. Более поздние идеи дали меньше, поэтому оставил лучшую версию (`495ba6e`).",
            "Модули: `arena_map.py` (маршруты), `economy.py` (апгрейды и зоны снабжения), `mobility.py` (движение в бою). Запуск в Docker.",
          ],
          tags: ["Python", "Docker", "Game AI", "Pathfinding"],
          metric: "1,27 → 5,06",
          link: {
            label: "GitHub репо",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "spendwise",
          category: "university",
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
      eyebrow: "03 · Работа с AI",
      title: "AI как инженерный ускоритель, а не замена головы",
      subtitle:
        "Каждый день работаю в связке с Claude Code, Codex и Antigravity — от декомпозиции задачи до проверки диффов и релиза.",
      steps: [
        {
          number: "01",
          title: "Декомпозиция",
          description:
            "Сначала фиксирую цель, структуру данных и ограничения — чтобы AI решал точную задачу без лишнего шума.",
          toolTag: "Spec First",
        },
        {
          number: "02",
          title: "Быстрый прототип",
          description:
            "Поднимаю рабочую версию через Claude Code, Codex или Antigravity и сразу проверяю на реальных сценариях.",
          toolTag: "Claude Code",
        },
        {
          number: "03",
          title: "Ревью и отладка",
          description:
            "Проверяю сборку, типы, Docker и граничные случаи; непонятные места разбираю до коммита.",
          toolTag: "Git & Build",
        },
        {
          number: "04",
          title: "Агентные пайплайны",
          description:
            "Масштабирую подход за пределы кода — от аналитики данных до полного цикла YouTube-продакшена.",
          toolTag: "Automation",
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
            "Исследую, как новые AI-инструменты помогают небольшим продуктовым командам работать быстрее.",
        },
        {
          title: "Контент-мейкинг",
          description:
            "Увлекаюсь сторителлингом, динамикой монтажа и упаковкой сложных тем для глобальной аудитории.",
        },
        {
          title: "История и экономика",
          description:
            "Разбираю, как работают рынки, стимулы и исторические переломы — из этого и вырос мой канал.",
        },
      ],
    },
    learning: {
      eyebrow: "04 · Цели на стажировке",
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
            "Демо в тестовом режиме уже собрал. Дальше хочу боевой биллинг: подписки, возвраты и мониторинг фоновых задач.",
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
      eyebrow: "05 · Связь",
      title: "Открыт к стажировке, работе и реальным задачам",
      subtitle:
        "Быстро учусь, внимательно отношусь к деталям и готов брать ответственность за продуктовые функции с первого дня.",
      telegramCta: "Написать в Telegram (@Al1kaak)",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube-канал",
    },
    footer: {
      builtWith: "© 2026 Жалгас Нурдаулет",
      location: "Астана, Казахстан",
    },
  },

  en: {
    meta: {
      title: "Zhalgas Nurdaulet — Portfolio & Resume",
      description:
        "Portfolio of Zhalgas Nurdaulet — AI-assisted engineering, Big Data Analysis, projects, and career goals.",
    },
    nav: {
      about: "Profile",
      projects: "Projects",
      aiWorkflow: "AI Workflow",
      learning: "Goals",
      contact: "Contact",
    },
    hero: {
      badge: "Open to Internship & Work",
      greeting: "Astana, Kazakhstan · Age 17",
      name: "Zhalgas Nurdaulet",
      roleHighlight: "Junior / Intern AI Developer",
      roleSuffix: "· Big Data Analysis & AI Workflows",
      lead: "I pick up new stacks fast and turn ideas into working systems using Claude Code, Codex, and Antigravity — from Python/Docker hackathons to an English-language YouTube channel. Driven to ship live features and grow into an AI Product Engineer.",
      primaryCta: "Telegram (@Al1kaak)",
      youtubeCta: "YouTube Channel",
      cvCta: "Resume (PDF)",
      secondaryCta: "Projects",
      youtubeSpotlight: {
        eyebrow: "Featured Case · Claude Code",
        title: "Border Economics — YouTube channel",
        description:
          "My English-language channel about how old borders still shape economies. Research, fact-checking, scripts, voiceover and visuals run through a pipeline I built with Claude Code.",
        metric: "4 videos + 2 Shorts",
        cta: "Watch on YouTube",
      },
      stats: [
        {
          label: "Top video",
          value: "14.7K",
          sub: "views on YouTube",
        },
        {
          label: "Payment demo",
          value: "0.6 s",
          sub: "from payment to report",
        },
        {
          label: "Hackathon",
          value: "5.06",
          sub: "bot score, up from 1.27",
        },
      ],
    },
    about: {
      eyebrow: "01 · Profile & Stack",
      title: "Learning fast through code, experiments, and shipping",
      paragraphs: [
        "At university I enjoy structured problem solving most: relational schemas, SQL queries, algorithms, and clean architecture.",
        "Outside lectures I build with AI coding agents: I entered Buildathon Ohio, run an English-language YouTube channel and automate its production, and built a Stripe + Trigger.dev payment demo with Claude Code. I dig into unfamiliar code and push tasks to a working result.",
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
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Languages & Core",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST APIs", "Excel"],
        },
        {
          label: "Web & Production",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Firebase", "Stripe"],
        },
      ],
    },
    projects: {
      eyebrow: "02 · Projects",
      title: "What I've built and launched",
      subtitle:
        "My YouTube channel and its production pipeline, a payment pipeline demo, two Buildathon Ohio tracks, and two university database projects.",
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
          title: "Border Economics",
          subtitle: "YouTube channel with a Claude Code production pipeline",
          summary:
            "An English-language channel about how vanished borders and empires still show up in the economy.",
          details: [],
          tags: ["Claude Code", "Content Engineering", "Global Audience", "Long-form"],
          metric: "14.7K views",
          link: {
            label: "Open YouTube",
            url: LINKS.youtube,
          },
        },
        {
          id: "title-check",
          category: "ai",
          title: "Title Check",
          subtitle: "Demo · Next.js, Firebase, Stripe, Trigger.dev",
          summary:
            "Google sign-in, a Stripe test payment, a signed webhook and a background job: the report appears on the page by itself.",
          details: [],
          tags: ["Next.js", "Firebase", "Stripe", "Trigger.dev"],
          metric: "Report 0.6 s after payment",
          link: {
            label: "Open demo",
            url: LINKS.titleCheck,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          title: "Blast Radius — CI Test Sharding",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "A hackathon challenge: given a git diff against sqlglot, pick which tests to run and split them across up to 8 parallel workers.",
          details: [
            "Parses unified git diffs (`/data/commits/<id>.patch`) and historical test durations (`/data/tests.json`).",
            "Optimizes score under strict trade-offs: slowest worker runtime, +2s per worker, and +300s penalty per missed failure.",
            "The Docker build creates a test coverage map; at run time the patch is analysed through the AST and the selected tests are packed onto workers. Written together with AI agents.",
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
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Autonomous Python battle-royale bot built with modular terrain pathfinding, upgrade economy, and combat mobility.",
          details: [
            "The official score (16 − place, averaged over 48 practice matches) rose from 1.27 for the first version to 5.06.",
            "Each change was measured by an official run: 0.98 → 3.98 → 4.44 → 5.06. Later ideas scored lower, so I kept the best version (`495ba6e`).",
            "Modules: `arena_map.py` (routing), `economy.py` (upgrades and supply rings), `mobility.py` (movement in fights). Runs in Docker.",
          ],
          tags: ["Python", "Docker", "Game AI", "Pathfinding"],
          metric: "1.27 → 5.06",
          link: {
            label: "GitHub Repo",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "spendwise",
          category: "university",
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
      eyebrow: "03 · AI Workflow",
      title: "AI as an engineering multiplier, never a blind crutch",
      subtitle:
        "I work daily with Claude Code, Codex, and Antigravity — pairing fast generation with careful code reading and verification.",
      steps: [
        {
          number: "01",
          title: "Decompose",
          description:
            "Define goals, schemas, and constraints upfront so AI solves the exact problem cleanly.",
          toolTag: "Spec First",
        },
        {
          number: "02",
          title: "Prototype Fast",
          description:
            "Build a working slice with Claude Code, Codex, or Antigravity and test against real inputs.",
          toolTag: "Claude Code",
        },
        {
          number: "03",
          title: "Verify & Debug",
          description:
            "Run builds, type checks, Docker and edge cases; work through anything I don't understand before committing.",
          toolTag: "Git & Build",
        },
        {
          number: "04",
          title: "Agentic Pipelines",
          description:
            "Extend AI workflows beyond code into research, data synthesis, and global media production.",
          toolTag: "Automation",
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
            "Exploring how modern coding agents let small teams build and iterate much faster.",
        },
        {
          title: "Content Making",
          description:
            "Crafting narrative pacing, visual structure, and engaging long-form videos for international viewers.",
        },
        {
          title: "History & Economics",
          description:
            "Studying how markets, incentives, and historical turning points shape the modern world.",
        },
      ],
    },
    learning: {
      eyebrow: "04 · Internship Goals",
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
            "I have built a test-mode demo. Next: real billing with subscriptions, refunds, and monitoring of background jobs.",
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
      eyebrow: "05 · Contact",
      title: "Open to internships, roles, and real product work",
      subtitle:
        "Curious, self-directed, and ready to learn fast while shipping real product value.",
      telegramCta: "Message on Telegram (@Al1kaak)",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube Channel",
    },
    footer: {
      builtWith: "© 2026 Zhalgas Nurdaulet",
      location: "Astana, Kazakhstan",
    },
  },

  kz: {
    meta: {
      title: "Жалғас Нұрдәулет — Портфолио және түйіндеме",
      description:
        "Жалғас Нұрдәулеттің портфолиосы — AI-әзірлеу, деректерді талдау, жобалар және мақсаттар.",
    },
    nav: {
      about: "Профиль",
      projects: "Жобалар",
      aiWorkflow: "AI-тәсіл",
      learning: "Мақсаттар",
      contact: "Байланыс",
    },
    hero: {
      badge: "Тағылымдама мен жұмысқа ашықпын",
      greeting: "Астана, Қазақстан · 17 жас",
      name: "Жалғас Нұрдәулет",
      roleHighlight: "Junior / Intern AI Developer",
      roleSuffix: "· Big Data Analysis & AI Workflows",
      lead: "Жаңа технологияларды тез меңгеріп, Claude Code, Codex және Antigravity көмегімен идеяларды нақты жүйеге айналдырамын — Python/Docker хакатондарынан бастап шетелдік YouTube-арнаға дейін. Нақты өнім жасап, AI Product Engineer деңгейіне өскім келеді.",
      primaryCta: "Telegram (@Al1kaak)",
      youtubeCta: "YouTube-арна",
      cvCta: "Түйіндеме (PDF)",
      secondaryCta: "Жобалар",
      youtubeSpotlight: {
        eyebrow: "Негізгі кейс · Claude Code",
        title: "Border Economics — YouTube-арна",
        description:
          "Ескі шекаралар экономикаға әлі де қалай әсер ететіні туралы ағылшын тілді арнам. Зерттеу, фактілерді тексеру, сценарий, дыбыстау және визуал — Claude Code көмегімен құрған пайплайным.",
        metric: "4 видео + 2 Shorts",
        cta: "YouTube-тан көру",
      },
      stats: [
        {
          label: "Үздік видео",
          value: "14,7K",
          sub: "YouTube қаралымы",
        },
        {
          label: "Төлем демосы",
          value: "0,6 с",
          sub: "төлемнен есепке дейін",
        },
        {
          label: "Хакатон",
          value: "5,06",
          sub: "бот бағасы, бұрын 1,27",
        },
      ],
    },
    about: {
      eyebrow: "01 · Профиль және стек",
      title: "Код, тәжірибе және нақты жобалар арқылы тез үйренемін",
      paragraphs: [
        "Оқуда маған реляциялық дерекқорлар, SQL, алгоритмдер және жүйелі логика ең қызық.",
        "Сабақтан тыс уақытта AI-агенттермен жобалар жасаймын: Buildathon Ohio хакатонына қатыстым, ағылшын тілді YouTube-арна жүргізіп, оның өндірісін автоматтандырамын, Claude Code көмегімен Stripe және Trigger.dev негізінде төлем демосын жасадым. Бейтаныс кодты талдап, тапсырманы жұмыс істейтін нәтижеге жеткіземін.",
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
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Тілдер мен инженерия",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST API", "Excel"],
        },
        {
          label: "Веб және продакшен",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Firebase", "Stripe"],
        },
      ],
    },
    projects: {
      eyebrow: "02 · Жобалар",
      title: "Құрастырған және іске қосқан жұмыстарым",
      subtitle:
        "YouTube-арнам мен оның өндіріс пайплайны, төлем тізбегінің демосы, Buildathon Ohio хакатонының екі трегі және дерекқор бойынша екі оқу жобасы.",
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
          title: "Border Economics",
          subtitle: "YouTube-арна және Claude Code өндіріс пайплайны",
          summary:
            "Жойылып кеткен шекаралар мен империялардың ізі экономикада әлі көрінетіні туралы ағылшын тілді арна.",
          details: [],
          tags: ["Claude Code", "Content Engineering", "Global Audience", "Long-form"],
          metric: "14,7K қаралым",
          link: {
            label: "YouTube ашу",
            url: LINKS.youtube,
          },
        },
        {
          id: "title-check",
          category: "ai",
          title: "Title Check",
          subtitle: "Демо · Next.js, Firebase, Stripe, Trigger.dev",
          summary:
            "Google арқылы кіру, Stripe тестілік төлемі, қолтаңбалы вебхук және фондық тапсырма: есеп бетте өзі шығады.",
          details: [],
          tags: ["Next.js", "Firebase", "Stripe", "Trigger.dev"],
          metric: "Төлемнен кейін 0,6 с",
          link: {
            label: "Демоны ашу",
            url: LINKS.titleCheck,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          title: "Blast Radius — CI Test Sharding",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "Хакатон тапсырмасы: sqlglot репозиторийіндегі git-дифф бойынша қай тесттерді іске қосу керегін таңдап, оларды параллель воркерлерге (8-ге дейін) бөлу.",
          details: [
            "Коммит патчтары (`/data/commits/<id>.patch`) мен тест уақыттарын (`/data/tests.json`) талдау.",
            "Ең жүктелген воркер уақытын азайту (+2с әр воркерге, өткізіп алған қате тест үшін +300с айыппұл).",
            "Docker-образды жинау кезінде тесттердің қамту картасы құрылады; іске қосқанда патч AST арқылы талданып, таңдалған тесттер воркерлерге бөлінеді. Код AI-агенттермен бірге жазылды.",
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
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Картада бағдарлау, апгрейд экономикасы және ұрыс маневрлері модульдік түрде жасалған автономды Python-бот.",
          details: [
            "Ресми баға (16 − орын, 48 жаттығу матчының орташасы) алғашқы нұсқадағы 1,27-ден 5,06-ға өсті.",
            "Әр өзгеріс ресми сынақпен өлшенді: 0,98 → 3,98 → 4,44 → 5,06. Кейінгі идеялар төменірек нәтиже берді, сондықтан үздік нұсқаны қалдырдым (`495ba6e`).",
            "Модульдер: `arena_map.py` (маршруттар), `economy.py` (апгрейдтер мен жабдықтау аймақтары), `mobility.py` (шайқастағы қозғалыс). Docker-де іске қосылады.",
          ],
          tags: ["Python", "Docker", "Game AI", "Pathfinding"],
          metric: "1,27 → 5,06",
          link: {
            label: "GitHub репо",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "spendwise",
          category: "university",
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
      eyebrow: "03 · AI-мен жұмыс",
      title: "AI — ойлауды алмастырмайтын инженерлік үдеткіш",
      subtitle:
        "Күн сайын Claude Code, Codex және Antigravity құралдарымен жұмыс істеймін: декомпозициядан бастап кодты тексеруге дейін.",
      steps: [
        {
          number: "01",
          title: "Декомпозиция",
          description:
            "Алдымен мақсат пен дерек құрылымын нақтылап, AI-ға дәл бағыт беремін.",
          toolTag: "Spec First",
        },
        {
          number: "02",
          title: "Жылдам прототип",
          description:
            "Claude Code, Codex немесе Antigravity арқылы жұмыс нұсқасын тез құрастырып тексеремін.",
          toolTag: "Claude Code",
        },
        {
          number: "03",
          title: "Кодты тексеру",
          description:
            "Билдті, типтерді, Docker-ді және шекті жағдайларды тексеремін; түсініксіз тұстарын коммитке дейін талдаймын.",
          toolTag: "Git & Build",
        },
        {
          number: "04",
          title: "Агенттік пайплайн",
          description:
            "Тәсілді кодтан тыс дерек талдау мен YouTube медиа өндірісіне дейін кеңейтемін.",
          toolTag: "Automation",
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
        },
        {
          title: "Контент-мейкинг",
          description:
            "Күрделі тақырыптарды шетелдік аудиторияға қызықты сторителлинг арқылы жеткізу.",
        },
        {
          title: "Тарих және экономика",
          description:
            "Нарықтар мен тарихи өзгерістердің қалай жұмыс істейтінін талдау.",
        },
      ],
    },
    learning: {
      eyebrow: "04 · Тағылымдама мақсаттары",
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
            "Тест режиміндегі демоны жасадым. Енді нақты биллинг: жазылымдар, қайтарулар және фондық тапсырмаларды бақылау.",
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
      eyebrow: "05 · Байланыс",
      title: "Тағылымдамаға, жұмысқа және нақты міндеттерге ашықпын",
      subtitle:
        "Тез үйренемін, бөлшектерге мұқиятпын және алғашқы күннен нақты фичалар үшін жауапкершілік алуға дайынмын.",
      telegramCta: "Telegram-ға жазу (@Al1kaak)",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube-арна",
    },
    footer: {
      builtWith: "© 2026 Жалғас Нұрдәулет",
      location: "Астана, Қазақстан",
    },
  },
};
