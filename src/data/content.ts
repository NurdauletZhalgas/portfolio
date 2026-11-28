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
    role: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    facts: { label: string; value: string }[];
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
    groupLabel: string;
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
      aiWorkflow: "Работа с AI",
      learning: "Цели",
      contact: "Контакты",
    },
    hero: {
      badge: "Мини-задание · SkyWhisper & MonoLotus",
      greeting: "Привет, я",
      name: "Жалгас Нурдаулет",
      role: "Студент 1 курса Big Data Analysis · Строю проекты с AI",
      lead: "Мне 17 лет, я из Астаны. Быстро осваиваю новые технологии, использую Claude Code, Codex и Antigravity для реальных задач — от хакатонов и прототипов до зарубежного YouTube-канала. Хочу выпускать живые продукты и вырасти в AI Product Engineer.",
      primaryCta: "Написать в Telegram",
      secondaryCta: "Смотреть проекты",
      facts: [
        { label: "Университет", value: "Astana IT University · 1 курс" },
        { label: "Направление", value: "Big Data Analysis · GPA 3.57" },
        { label: "Локация", value: "Астана, Казахстан (UTC+5)" },
        { label: "AI-инструменты", value: "Claude Code · Codex · Antigravity" },
      ],
    },
    about: {
      eyebrow: "01 · Обо мне и обучении",
      title: "Быстро учусь через практику и реальные задачи",
      paragraphs: [
        "Я учусь на 1 курсе Astana IT University по направлению «Анализ больших данных» (группа BDA-2602). Первый триместр закрыл с GPA 3.57 — мне нравится разбираться в структуре данных, SQL, алгоритмах и системной логике.",
        "Параллельно с учёбой я активно работаю с AI-инструментами: собираю прототипы, участвую в хакатонах и автоматизирую продакшен контента. Даже если технология мне пока не знакома досконально, я умею быстро читать код, разбираться в документации и доводить задачу до работающего результата.",
      ],
      educationTitle: "Образование",
      university: "Astana IT University (AITU)",
      program: "Анализ больших данных (Big Data Analysis), 1 курс",
      gpaLabel: "GPA за 1-й триместр",
      gpaValue: "3.57",
      groupLabel: "Группа BDA-2602 · 2026",
      stackTitle: "Стек и инструменты",
      stackGroups: [
        {
          label: "База и разработка",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST API", "Excel"],
        },
        {
          label: "AI-разработка",
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Веб-стек (эта страница и практика)",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "02 · Проекты",
      title: "Что я уже собирал и запускал",
      subtitle:
        "Микс из AI-пайплайнов, первого хакатона на два трека, прототипов и учебных систем. Нажмите на карточку, чтобы раскрыть технические детали.",
      filters: {
        all: "Все (6)",
        ai: "AI и контент",
        hackathon: "Хакатоны",
        university: "Учёба и данные",
      },
      expandLabel: "Подробнее",
      collapseLabel: "Свернуть",
      items: [
        {
          id: "youtube-claude",
          category: "ai",
          title: "YouTube-канал: история и экономика",
          subtitle: "Контент-пайплайн на Claude Code для зарубежной аудитории",
          summary:
            "Запустил англоязычный YouTube-канал с длинными видео об истории и экономике. Весь цикл производства — от ресёрча и сценариев до автоматизации подготовки материалов — построен с помощью Claude Code.",
          details: [
            "Опубликовано 3 длинных видео (long-form) для международной аудитории.",
            "Claude Code использовался на каждом этапе: исследование темы, структурирование сценариев, сбор фактуры и автоматизация рутинных шагов.",
            "Показывает умение применять AI-инструменты не только для написания кода, но и для создания законченного медиапродукта.",
          ],
          tags: ["Claude Code", "Content Pipeline", "English", "Long-form"],
          metric: "3 long-form видео",
          link: {
            label: "Открыть YouTube-канал",
            url: LINKS.youtube,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          title: "Blast Radius — отбор тестов по git-диффу",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "Инженерная задача по оптимизации CI: по унифицированному git-диффу для репозитория sqlglot нужно выбрать минимальный набор тестов и распределить их по 8 воркерам без пропуска падений.",
          details: [
            "Входные данные: патчи коммитов (`/data/commits/<id>.patch`) и время выполнения каждого теста (`/data/tests.json`).",
            "Ограничения скоринга: штраф за время самого загруженного воркера, +2с за каждый дополнительный воркер и +300с за пропущенный падающий тест.",
            "Упаковано в Docker-контейнер на Python с воспроизводимым форматом вывода JSON.",
          ],
          tags: ["Python", "Docker", "Git Diff", "Optimization"],
          metric: "До 8 воркеров",
          link: {
            label: "Репозиторий на GitHub",
            url: LINKS.blastRadius,
          },
        },
        {
          id: "mech-royale",
          category: "hackathon",
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (команда anti-67)",
          summary:
            "Автономный игровой бот на Python для соревновательной арены. Реализована модульная архитектура для навигации по карте, экономики апгрейдов и манёвров в бою.",
          details: [
            "Разделение логики на модули: `arena_map.py` (маршрутизация по рельефу), `economy.py` (сбор улучшений и удержание колец снабжения), `mobility.py` (перемещение в столкновениях).",
            "Результат официальной проверки: 5.06 балла в среднем за 48 тестовых матчей (коммит `495ba6e`).",
            "Воспроизводимая сборка и запуск через Dockerfile и официальный check-скрипт.",
          ],
          tags: ["Python", "Docker", "Game AI", "Algorithms"],
          metric: "5.06 / 48 матчей",
          link: {
            label: "Репозиторий на GitHub",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "study-os",
          category: "ai",
          title: "StudyOS",
          subtitle: "Личный AI-прототип рабочего пространства для студентов",
          summary:
            "Экспериментальная платформа для учёбы, собранная с помощью AI-агентов: календарь, трекер предметов, AI-тьютор, генератор квизов и эксперимент с локальной моделью ИИ.",
          details: [
            "Собрал прототип, чтобы проверить скорость разработки full-stack интерфейса в связке с AI-инструментами.",
            "Объединил учебный календарь, генерацию тестов по конспектам и чат-тьютора на базе локального ИИ.",
            "Проект сейчас на паузе: стал отличной песочницей для понимания архитектуры веб-приложений и ограничений локальных моделей.",
          ],
          tags: ["AI Prototyping", "Local LLM", "Quizzes", "Web App"],
          status: "Прототип · на паузе",
        },
        {
          id: "spendwise",
          category: "university",
          title: "SpendWise — учёт личных расходов",
          subtitle: "Учебный проект AITU · SQL, безопасность и аналитика",
          summary:
            "Реляционная база данных и аналитический отчёт по личным расходам (60 транзакций на 790 910 ₸): ER-диаграмма, ограничения целостности, SQL-запросы, модель угроз и сводный анализ в Excel.",
          details: [
            "Спроектированы 3 связанные таблицы (`users`, `categories`, `expenses`) с PK/FK/UK, валидацией сумм `DECIMAL(12,2)` и защитой от удаления связанных записей.",
            "Написаны запросы фильтрации и `JOIN`, классификация данных (Internal/Confidential/Public), матрица ролей RBAC и разбор угроз по CIA.",
            "В Excel выполнены расчёты (`COUNTA`, `COUNTIF`, `AVERAGE`, `MAX`, `MIN`, `IF`, `SUM`), PivotTable и визуализация структуры трат.",
          ],
          tags: ["SQL", "ER Diagram", "RBAC", "Excel PivotTable"],
          metric: "60 транзакций · 3NF",
        },
        {
          id: "quickbite",
          category: "university",
          title: "QuickBite — защищённая БД доставки еды",
          subtitle: "Учебный проект AITU · Архитектура БД и кибербезопасность",
          summary:
            "Проектирование защищённой реляционной базы данных из 6 сущностей для сервиса доставки еды с разграничением прав для 4 ролей и планом защиты по рекомендациям OWASP и NIST.",
          details: [
            "6 сущностей: `Customers`, `Restaurants`, `MenuItems`, `Orders`, `OrderItems` (связующая таблица) и `Deliveries`.",
            "Подготовлены и разобраны SQL-запросы (`INSERT`, `SELECT`, `WHERE`, тройной `JOIN`, `UPDATE`) с ожидаемыми результатами.",
            "Проведена оценка рисков (SQL Injection, утечка PII, слабые пароли, ransomware) и составлен Security Plan (параметризованные запросы, bcrypt, TLS/AES-256, MFA, бэкапы).",
          ],
          tags: ["MySQL", "Database Design", "OWASP / NIST", "Security"],
          metric: "6 таблиц · 4 роли",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "03 · Как я работаю с AI",
      title: "AI как ускоритель инженерии, а не чёрный ящик",
      subtitle:
        "Использую Claude Code, Codex и Antigravity каждый день. Мой фокус — превращать идею в проверенный результат, понимая, что происходит под капотом.",
      note: "Эта страница тоже собрана на стеке вакансии (Next.js + TypeScript + Tailwind CSS) с поддержкой 3 языков — как отсылка к мультиязычным продуктам SkyWhisper и MonoLotus.",
      steps: [
        {
          number: "01",
          title: "Разбор задачи",
          description:
            "Сначала формулирую цель, ограничения и структуру данных — чтобы AI помогал решать правильную проблему, а не генерировал лишний код.",
          toolTag: "Спецификация",
        },
        {
          number: "02",
          title: "Быстрый прототип",
          description:
            "Собираю первую рабочую версию с помощью Claude Code, Codex или Antigravity и проверяю гипотезу на реальных данных.",
          toolTag: "Claude Code / Codex",
        },
        {
          number: "03",
          title: "Чтение и проверка кода",
          description:
            "Просматриваю диффы, прогоняю сборки, Docker-проверки и граничные случаи, чтобы код был чистым и понятным команде.",
          toolTag: "Git / Debug",
        },
        {
          number: "04",
          title: "Автоматизация за пределами кода",
          description:
            "Применяю агентный подход шире: от анализа данных до полного пайплайна англоязычного YouTube-канала.",
          toolTag: "AI Workflows",
        },
      ],
    },
    interests: {
      eyebrow: "04 · Интересы",
      title: "Что меня драйвит вне учёбы",
      items: [
        {
          title: "Искусственный интеллект",
          description:
            "Слежу за тем, как AI-агенты меняют разработку продуктов и позволяют маленьким командам делать вещи, на которые раньше уходили месяцы.",
        },
        {
          title: "Контент-мейкинг",
          description:
            "Нравится придумывать подачу, структуру и визуальный ритм для длинных видео — особенно для зарубежной аудитории.",
        },
        {
          title: "История и экономика",
          description:
            "Интересуюсь тем, как устроены рынки, государства и исторические циклы — из этого интереса и вырос мой YouTube-канал.",
        },
      ],
    },
    learning: {
      eyebrow: "05 · Чему хочу научиться",
      title: "Мой план роста на стажировке",
      subtitle:
        "Мне важен реальный продуктовый опыт и наставник. Хочу не просто писать учебные скрипты, а выпускать фичи, которыми пользуются люди по всему миру.",
      priorityBadge: "Главный фокус",
      items: [
        {
          title: "Вырасти в AI Product Engineer",
          description:
            "Научиться строить устойчивые AI-workflow для реальных продуктов: быстро проверять идеи, собирать прототипы и доводить их до продакшена.",
          stack: ["Claude Code", "AI Workflows", "Product Thinking"],
          priority: true,
        },
        {
          title: "Продуктовый веб-стек в продакшене",
          description:
            "Закрепить на реальных задачах разработку на Next.js, деплой на Vercel и работу с данными и авторизацией в Firebase.",
          stack: ["Next.js", "Vercel", "Firebase"],
        },
        {
          title: "Платежи и фоновые процессы",
          description:
            "Разобраться с тем, как в живых сервисах устроены подписки, вебхуки и асинхронные задачи на Stripe и Trigger.dev.",
          stack: ["Stripe", "Trigger.dev", "Webhooks"],
        },
        {
          title: "Командная культура разработки",
          description:
            "Прокачать ежедневную работу с ветками Git, чистые Pull Request, code review и аккуратное исправление багов в существующей кодовой базе.",
          stack: ["Git", "Pull Requests", "Code Review"],
        },
      ],
    },
    contact: {
      eyebrow: "06 · Контакты",
      title: "Открыт к стажировке и тестовым задачам",
      subtitle:
        "Готов быстро включиться в задачи команды SkyWhisper и MonoLotus, учиться у наставника и брать ответственность за свои фичи.",
      telegramCta: "Написать в Telegram (@Al1kaak)",
      copyTelegram: "Скопировать @Al1kaak",
      copied: "Скопировано!",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube",
    },
    footer: {
      builtWith: "Сделано с помощью AI на Next.js + Tailwind CSS",
      location: "Астана · 2026",
    },
  },

  en: {
    meta: {
      title: "Zhalgas Nurdaulet — AI Developer Intern",
      description:
        "Personal page of Zhalgas Nurdaulet for the AI Developer Intern (Claude Code) role at SkyWhisper & MonoLotus.",
    },
    nav: {
      about: "About",
      projects: "Projects",
      aiWorkflow: "AI Workflow",
      learning: "Goals",
      contact: "Contact",
    },
    hero: {
      badge: "Mini-task · SkyWhisper & MonoLotus",
      greeting: "Hi, I'm",
      name: "Zhalgas Nurdaulet",
      role: "1st-Year Big Data Analysis Student · Building with AI",
      lead: "I'm 17, based in Astana. I pick up new tools fast and use Claude Code, Codex, and Antigravity on real work — from hackathon challenges and web prototypes to an English-language YouTube channel. I want to ship production features and grow into an AI Product Engineer.",
      primaryCta: "Message on Telegram",
      secondaryCta: "Explore Projects",
      facts: [
        { label: "University", value: "Astana IT University · Year 1" },
        { label: "Major", value: "Big Data Analysis · GPA 3.57" },
        { label: "Location", value: "Astana, Kazakhstan (UTC+5)" },
        { label: "AI Tools", value: "Claude Code · Codex · Antigravity" },
      ],
    },
    about: {
      eyebrow: "01 · About & Education",
      title: "Fast learner driven by hands-on building",
      paragraphs: [
        "I'm a first-year Big Data Analysis student at Astana IT University (group BDA-2602), finishing my first trimester with a 3.57 GPA. I enjoy structured thinking around databases, SQL, algorithms, and clean systems.",
        "Outside classes, I build with AI coding agents — shipping hackathon entries, prototyping web ideas, and automating media production. Even when a stack is new to me, I read code carefully, learn on the fly, and push tasks to a working outcome.",
      ],
      educationTitle: "Education",
      university: "Astana IT University (AITU)",
      program: "Big Data Analysis, 1st Year",
      gpaLabel: "1st Trimester GPA",
      gpaValue: "3.57",
      groupLabel: "Group BDA-2602 · 2026",
      stackTitle: "Tech Stack & Tools",
      stackGroups: [
        {
          label: "Core & Engineering",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST APIs", "Excel"],
        },
        {
          label: "AI-Assisted Development",
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Web Stack (This Page & Practice)",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "02 · Projects",
      title: "Things I've built and shipped",
      subtitle:
        "A mix of AI-powered pipelines, a two-track hackathon debut, prototypes, and university database systems. Click any card to inspect the details.",
      filters: {
        all: "All (6)",
        ai: "AI & Content",
        hackathon: "Hackathons",
        university: "University & Data",
      },
      expandLabel: "Details",
      collapseLabel: "Hide",
      items: [
        {
          id: "youtube-claude",
          category: "ai",
          title: "History & Economics YouTube Channel",
          subtitle: "End-to-end Claude Code pipeline for a global audience",
          summary:
            "Launched an English-language YouTube channel publishing long-form videos on history and economics. Built the entire workflow — research, scripting, data gathering, and production automation — using Claude Code.",
          details: [
            "Published 3 long-form videos tailored for an international audience.",
            "Used Claude Code across every stage: topic research, narrative structuring, fact organization, and repetitive production tasks.",
            "Demonstrates applying AI coding agents beyond software to ship a complete, audience-facing product.",
          ],
          tags: ["Claude Code", "Content Pipeline", "Global Audience", "Long-form"],
          metric: "3 long-form videos",
          link: {
            label: "Open YouTube Channel",
            url: LINKS.youtube,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          title: "Blast Radius — Diff-Based Test Selection",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "CI optimization challenge: given unified git diffs against sqlglot, select the minimal subset of tests to run and shard them across up to 8 parallel workers without missing failures.",
          details: [
            "Processes per-commit patches (`/data/commits/<id>.patch`) alongside historical test runtimes (`/data/tests.json`).",
            "Scoring balances the slowest worker's runtime, +2s overhead per worker, and a +300s penalty for any missed failing test.",
            "Packaged in Python + Docker with deterministic JSON-lines output.",
          ],
          tags: ["Python", "Docker", "Git Diff", "Optimization"],
          metric: "Up to 8 workers",
          link: {
            label: "View on GitHub",
            url: LINKS.blastRadius,
          },
        },
        {
          id: "mech-royale",
          category: "hackathon",
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (Team anti-67)",
          summary:
            "Autonomous Python battle-royale bot with modular map routing, upgrade economy, and encounter mobility. Competed in Buildathon Ohio.",
          details: [
            "Modular architecture: `arena_map.py` (terrain routing), `economy.py` (upgrades & supply rings), and `mobility.py` (combat movement).",
            "Selected competition entry (`495ba6e`) scored an average of 5.06 across 48 official practice matches.",
            "Reproducible Linux Docker build verified via the official competition check harness.",
          ],
          tags: ["Python", "Docker", "Game AI", "Algorithms"],
          metric: "5.06 / 48 matches",
          link: {
            label: "View on GitHub",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "study-os",
          category: "ai",
          title: "StudyOS",
          subtitle: "Personal AI-built student workspace prototype",
          summary:
            "Exploratory student platform built with AI tools: academic calendar, subject tracker, AI tutor, quiz generator, and an integrated local AI experiment.",
          details: [
            "Built to test how quickly an AI-assisted workflow can take a multi-feature student app from concept to working UI.",
            "Combined course organization, auto-generated practice quizzes, and a local AI study assistant.",
            "Currently paused — served as a hands-on sandbox for learning full-stack patterns and local model trade-offs.",
          ],
          tags: ["AI Prototyping", "Local LLM", "Quizzes", "Web App"],
          status: "Prototype · paused",
        },
        {
          id: "spendwise",
          category: "university",
          title: "SpendWise — Personal Expense Tracking",
          subtitle: "AITU Coursework · Relational DB, Security & Excel Analytics",
          summary:
            "Relational database and Excel analysis for personal expense tracking (60 transactions totaling 790,910 KZT): ER diagram, constraints, SQL queries, threat model, and PivotTable reporting.",
          details: [
            "3-table schema (`users`, `categories`, `expenses`) with PK/FK/UK constraints, `DECIMAL(12,2)` monetary precision, and referential protection.",
            "Implemented filtered and `JOIN` queries, data classification, RBAC role matrix, and CIA security threat mitigation.",
            "Built Excel summary formulas (`COUNTA`, `COUNTIF`, `AVERAGE`, `MAX`, `MIN`, `IF`, `SUM`), PivotTable, and category breakdown chart.",
          ],
          tags: ["SQL", "ER Diagram", "RBAC", "Excel PivotTable"],
          metric: "60 records · 3NF",
        },
        {
          id: "quickbite",
          category: "university",
          title: "QuickBite — Secure Food Delivery DB",
          subtitle: "AITU Coursework · Database Architecture & Cybersecurity",
          summary:
            "Designed a 6-entity relational database for a food delivery platform with a 4-role access matrix and a cybersecurity plan referencing OWASP and NIST CSF 2.0.",
          details: [
            "6 entities: `Customers`, `Restaurants`, `MenuItems`, `Orders`, `OrderItems` junction table, and `Deliveries`.",
            "Documented core SQL operations (`INSERT`, `SELECT`, `WHERE`, multi-table `JOIN`, `UPDATE`) with expected result sets.",
            "Completed risk assessment (SQLi, PII leakage, weak passwords, ransomware) and mitigation plan (parameterized queries, bcrypt, TLS/AES-256, MFA, offline backups).",
          ],
          tags: ["MySQL", "Database Design", "OWASP / NIST", "Security"],
          metric: "6 tables · 4 roles",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "03 · How I Work with AI",
      title: "AI as an engineering multiplier, not a black box",
      subtitle:
        "I use Claude Code, Codex, and Antigravity daily to move from raw ideas to verified outcomes while understanding the underlying code.",
      note: "This page is built with the team's own stack (Next.js + TypeScript + Tailwind CSS) and supports 3 languages — a nod to SkyWhisper & MonoLotus shipping products in 20+ languages.",
      steps: [
        {
          number: "01",
          title: "Frame the problem",
          description:
            "Clarify requirements, data structures, and edge cases first so AI accelerates the right solution instead of generating noise.",
          toolTag: "Spec First",
        },
        {
          number: "02",
          title: "Prototype rapidly",
          description:
            "Spin up a working version with Claude Code, Codex, or Antigravity and test ideas against real inputs.",
          toolTag: "Claude Code / Codex",
        },
        {
          number: "03",
          title: "Read & verify",
          description:
            "Inspect diffs, run builds, Docker checks, and edge-case tests so every change stays clean and reviewable.",
          toolTag: "Git / Debug",
        },
        {
          number: "04",
          title: "Automate beyond code",
          description:
            "Apply agentic workflows to broader creative and analytical tasks — like running an international YouTube channel.",
          toolTag: "AI Workflows",
        },
      ],
    },
    interests: {
      eyebrow: "04 · Interests",
      title: "What keeps me curious outside class",
      items: [
        {
          title: "Artificial Intelligence",
          description:
            "Fascinated by how coding agents reshape software development and give small product teams extraordinary leverage.",
        },
        {
          title: "Content Making",
          description:
            "Enjoy crafting structure, pacing, and visual storytelling for long-form videos aimed at a global audience.",
        },
        {
          title: "History & Economics",
          description:
            "Love exploring how markets, incentives, and historical systems evolve — the exact spark behind my YouTube channel.",
        },
      ],
    },
    learning: {
      eyebrow: "05 · What I Want to Learn",
      title: "My growth roadmap for this internship",
      subtitle:
        "I want real product experience with a mentor — shipping features used by people worldwide rather than stopping at classroom exercises.",
      priorityBadge: "Top Priority",
      items: [
        {
          title: "Grow into an AI Product Engineer",
          description:
            "Build repeatable AI-assisted workflows to explore ideas, prototype quickly, and ship reliable user-facing features.",
          stack: ["Claude Code", "AI Workflows", "Product Thinking"],
          priority: true,
        },
        {
          title: "Production Web Stack",
          description:
            "Deepen real-world experience with Next.js, Vercel deployments, and Firebase in a live multilingual product.",
          stack: ["Next.js", "Vercel", "Firebase"],
        },
        {
          title: "Payments & Background Jobs",
          description:
            "Learn how real SaaS products handle subscriptions, webhooks, and scheduled/async tasks with Stripe and Trigger.dev.",
          stack: ["Stripe", "Trigger.dev", "Webhooks"],
        },
        {
          title: "Team Engineering Workflow",
          description:
            "Sharpen daily Git branching, crisp Pull Requests, code review habits, and debugging inside a production codebase.",
          stack: ["Git", "Pull Requests", "Code Review"],
        },
      ],
    },
    contact: {
      eyebrow: "06 · Contact",
      title: "Ready for the internship & hands-on tasks",
      subtitle:
        "Excited to contribute to SkyWhisper & MonoLotus, learn fast from a mentor, and take ownership of real features.",
      telegramCta: "Message on Telegram (@Al1kaak)",
      copyTelegram: "Copy @Al1kaak",
      copied: "Copied!",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube",
    },
    footer: {
      builtWith: "Built with AI using Next.js + Tailwind CSS",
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
      about: "Мен туралы",
      projects: "Жобалар",
      aiWorkflow: "AI-жұмыс",
      learning: "Мақсаттар",
      contact: "Байланыс",
    },
    hero: {
      badge: "Шағын тапсырма · SkyWhisper & MonoLotus",
      greeting: "Сәлем, мен",
      name: "Жалғас Нұрдәулет",
      role: "Big Data Analysis 1-курс студенті · AI арқылы өнім жасаймын",
      lead: "Жасым 17-де, Астанаданмын. Жаңа технологияларды тез меңгеремін, Claude Code, Codex және Antigravity құралдарын нақты жобаларда қолданамын — хакатондар мен прототиптерден бастап шетелдік YouTube-арнаға дейін. Нақты өнімдер жасап, AI Product Engineer деңгейіне өскім келеді.",
      primaryCta: "Telegram-ға жазу",
      secondaryCta: "Жобаларды көру",
      facts: [
        { label: "Университет", value: "Astana IT University · 1-курс" },
        { label: "Мамандық", value: "Big Data Analysis · GPA 3.57" },
        { label: "Қала", value: "Астана, Қазақстан (UTC+5)" },
        { label: "AI-құралдар", value: "Claude Code · Codex · Antigravity" },
      ],
    },
    about: {
      eyebrow: "01 · Мен туралы және білім",
      title: "Тәжірибе мен нақты міндеттер арқылы тез үйренемін",
      paragraphs: [
        "Мен Astana IT University-де «Үлкен деректерді талдау» (Big Data Analysis, BDA-2602 тобы) мамандығының 1-курсында оқимын. Алғашқы триместрді 3.57 GPA-мен аяқтадым — дерекқор құрылымы, SQL және жүйелі логика маған қызық.",
        "Оқумен қатар AI-құралдарды белсенді қолданамын: прототиптер құрастырамын, хакатондарға қатысамын және контент өндірісін автоматтандырамын. Жаңа стек болса да, кодты тез оқып, нәтижеге жеткізе аламын.",
      ],
      educationTitle: "Білім",
      university: "Astana IT University (AITU)",
      program: "Big Data Analysis, 1-курс",
      gpaLabel: "1-триместр GPA",
      gpaValue: "3.57",
      groupLabel: "BDA-2602 тобы · 2026",
      stackTitle: "Стек және құралдар",
      stackGroups: [
        {
          label: "Негізгі технологиялар",
          items: ["Python", "SQL", "C++", "Git", "Docker", "REST API", "Excel"],
        },
        {
          label: "AI-әзірлеу",
          items: ["Claude Code", "Codex", "Antigravity"],
        },
        {
          label: "Веб-стек (осы парақша және тәжірибе)",
          items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        },
      ],
    },
    projects: {
      eyebrow: "02 · Жобалар",
      title: "Құрастырған және іске қосқан жобаларым",
      subtitle:
        "AI-пайплайндар, алғашқы хакатонның екі трегі, прототиптер және оқу жобалары. Толық ақпарат көру үшін карточканы басыңыз.",
      filters: {
        all: "Барлығы (6)",
        ai: "AI және контент",
        hackathon: "Хакатондар",
        university: "Оқу және деректер",
      },
      expandLabel: "Толығырақ",
      collapseLabel: "Жасыру",
      items: [
        {
          id: "youtube-claude",
          category: "ai",
          title: "YouTube-арна: тарих және экономика",
          subtitle: "Шетелдік аудиторияға арналған Claude Code пайплайны",
          summary:
            "Тарих пен экономика туралы ұзақ видеолар жариялайтын ағылшын тілді YouTube-арна аштым. Зерттеуден бастап сценарий мен өндірісті автоматтандыруға дейін Claude Code арқылы құрылды.",
          details: [
            "Халықаралық аудиторияға арналған 3 ұзақ видео (long-form) жарияланды.",
            "Claude Code әр кезеңде қолданылды: тақырыпты зерттеу, сценарий құрылымы, дерек жинау және қайталанатын процестерді автоматтандыру.",
            "AI-құралдарды тек код жазуға емес, дайын медиа-өнім жасауға қолдана алатынымды көрсетеді.",
          ],
          tags: ["Claude Code", "Content Pipeline", "English", "Long-form"],
          metric: "3 long-form видео",
          link: {
            label: "YouTube-арнаны ашу",
            url: LINKS.youtube,
          },
        },
        {
          id: "blast-radius",
          category: "hackathon",
          title: "Blast Radius — git-дифф бойынша тест іріктеу",
          subtitle: "Buildathon Ohio · Track 2",
          summary:
            "CI уақытын қысқарту есебі: sqlglot репозиторийінің git-диффі бойынша қажетті тесттерді таңдап, қате жібермей 8 воркерге тиімді бөлу.",
          details: [
            "Коммит патчтары (`/data/commits/<id>.patch`) мен тест уақыттары (`/data/tests.json`) өңделеді.",
            "Бағалау ережесі: ең ұзақ воркер уақыты + әр воркерге 2с + өткізіп алған қате тестке 300с айыппұл.",
            "Python және Docker контейнерінде нақты JSON форматымен іске асырылды.",
          ],
          tags: ["Python", "Docker", "Git Diff", "Optimization"],
          metric: "8 воркерге дейін",
          link: {
            label: "GitHub-та көру",
            url: LINKS.blastRadius,
          },
        },
        {
          id: "mech-royale",
          category: "hackathon",
          title: "Mech-Royale-Bot",
          subtitle: "Buildathon Ohio · Track 1 (anti-67 командасы)",
          summary:
            "Жарыс аренасына арналған автономды Python-бот. Картада бағдарлау, экономика және ұрыс қимылдары модульдік түрде жасалған.",
          details: [
            "Модульдер: `arena_map.py` (бағыттау), `economy.py` (жақсартулар мен аймақтарды ұстау), `mobility.py` (маневр жасау).",
            "Ресми тексерісте 48 сынақ матчында орташа 5.06 ұпай жинады (`495ba6e` коммиті).",
            "Dockerfile арқылы жиналып, ресми check-скриптпен тексерілді.",
          ],
          tags: ["Python", "Docker", "Game AI", "Algorithms"],
          metric: "5.06 / 48 матч",
          link: {
            label: "GitHub-та көру",
            url: LINKS.mechRoyale,
          },
        },
        {
          id: "study-os",
          category: "ai",
          title: "StudyOS",
          subtitle: "Студенттерге арналған AI-прототип платформа",
          summary:
            "AI-агенттермен жасалған оқу платформасының прототипі: күнтізбе, пәндер, AI-тьютор, квиз генераторы және локалды AI интеграциясы.",
          details: [
            "AI-құралдармен full-stack прототипті жылдам құрастыру тәжірибесі үшін жасалды.",
            "Оқу күнтізбесі, тест құрастыру және локалды AI-көмекші біріктірілді.",
            "Қазір кідіртілген — веб-архитектура мен локалды модельдердің мүмкіндіктерін түсінуге көмектесті.",
          ],
          tags: ["AI Prototyping", "Local LLM", "Quizzes", "Web App"],
          status: "Прототип · кідіртілген",
        },
        {
          id: "spendwise",
          category: "university",
          title: "SpendWise — жеке шығындарды есепке алу",
          subtitle: "AITU оқу жобасы · SQL, қауіпсіздік және Excel талдауы",
          summary:
            "Жеке шығындарды бақылауға арналған реляциялық дерекқор және Excel есебі (60 транзакция, 790 910 ₸): ER-диаграмма, SQL-сұраныстар, қауіп талдауы және PivotTable.",
          details: [
            "PK/FK/UK шектеулері мен `DECIMAL(12,2)` дәлдігі бар 3 кестелі схема (`users`, `categories`, `expenses`).",
            "Сүзгілеу және `JOIN` сұраныстары, деректерді жіктеу, RBAC рөлдері және CIA қауіптері сипатталды.",
            "Excel формулалары (`COUNTA`, `COUNTIF`, `AVERAGE`, `MAX`, `MIN`, `IF`, `SUM`) мен PivotTable диаграммасы жасалды.",
          ],
          tags: ["SQL", "ER Diagram", "RBAC", "Excel PivotTable"],
          metric: "60 жазба · 3NF",
        },
        {
          id: "quickbite",
          category: "university",
          title: "QuickBite — тағам жеткізудің қорғалған ДҚ",
          subtitle: "AITU оқу жобасы · ДҚ архитектурасы және киберқауіпсіздік",
          summary:
            "Тағам жеткізу сервисіне арналған 6 кестелі реляциялық дерекқор, 4 рөлге арналған қолжетімділік матрицасы және OWASP/NIST негізіндегі қауіпсіздік жоспары.",
          details: [
            "6 кесте: `Customers`, `Restaurants`, `MenuItems`, `Orders`, `OrderItems` және `Deliveries`.",
            "Негізгі SQL-сұраныстар (`INSERT`, `SELECT`, `WHERE`, `JOIN`, `UPDATE`) және күтілетін нәтижелер дайындалды.",
            "Тәуекелдерді бағалау (SQL Injection, PII, әлсіз құпиясөздер, ransomware) және қорғау шаралары (bcrypt, TLS/AES-256, MFA, бэкап) жасалды.",
          ],
          tags: ["MySQL", "Database Design", "OWASP / NIST", "Security"],
          metric: "6 кесте · 4 рөл",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "03 · AI-мен жұмыс тәсілім",
      title: "AI — кодты жылдамдататын құрал, қара жәшік емес",
      subtitle:
        "Claude Code, Codex және Antigravity құралдарын күн сайын қолданамын. Басты мақсат — идеяны тексерілген, сапалы нәтижеге жеткізу.",
      note: "Бұл парақша да вакансия стегінде (Next.js + TypeScript + Tailwind CSS) 3 тілде жасалды — SkyWhisper мен MonoLotus-тың көптілді өнімдеріне сәйкес.",
      steps: [
        {
          number: "01",
          title: "Міндетті нақтылау",
          description:
            "Алдымен мақсатты, деректер құрылымын және шектеулерді анықтаймын — AI артық код емес, нақты шешім берсін.",
          toolTag: "Спецификация",
        },
        {
          number: "02",
          title: "Жылдам прототип",
          description:
            "Claude Code, Codex немесе Antigravity арқылы алғашқы жұмыс нұсқасын тез жинап, нақты дерекпен тексеремін.",
          toolTag: "Claude Code / Codex",
        },
        {
          number: "03",
          title: "Кодты оқу және тексеру",
          description:
            "Диффтерді қарап, билд, Docker және шеткі жағдайларды тексеремін, код командаға түсінікті болуы үшін.",
          toolTag: "Git / Debug",
        },
        {
          number: "04",
          title: "Кодтан тыс автоматтандыру",
          description:
            "Агенттік тәсілді кеңірек қолданамын: дерек талдаудан бастап халықаралық YouTube-арна пайплайнына дейін.",
          toolTag: "AI Workflows",
        },
      ],
    },
    interests: {
      eyebrow: "04 · Қызығушылықтар",
      title: "Оқудан тыс не қызықтырады",
      items: [
        {
          title: "Жасанды интеллект",
          description:
            "AI-агенттердің өнім жасауды қалай өзгертіп жатқанын бақылап, тәжірибеде қолданғанды ұнатамын.",
        },
        {
          title: "Контент-мейкинг",
          description:
            "Ұзақ видеолардың құрылымын, ырғағын және шетелдік аудиторияға қызықты жеткізу жолдарын зерттеймін.",
        },
        {
          title: "Тарих және экономика",
          description:
            "Нарықтар мен тарихи жүйелердің қалай жұмыс істейтіні қызық — YouTube-арнам дәл осыдан басталды.",
        },
      ],
    },
    learning: {
      eyebrow: "05 · Не үйренгім келеді",
      title: "Тағылымдамадағы даму жоспарым",
      subtitle:
        "Маған тәлімгермен бірге нақты өнім жасау тәжірибесі маңызды — әлемдегі қолданушылар пайдаланатын фичалар шығарғым келеді.",
      priorityBadge: "Басты басымдық",
      items: [
        {
          title: "AI Product Engineer болып өсу",
          description:
            "Нақты өнімдер үшін тұрақты AI-workflow құрып, идеяларды тез тексеріп, продакшенге жеткізуді меңгеру.",
          stack: ["Claude Code", "AI Workflows", "Product Thinking"],
          priority: true,
        },
        {
          title: "Продакшендегі веб-стек",
          description:
            "Көптілді өнімде Next.js, Vercel деплойы және Firebase-пен нақты міндеттерде жұмыс істеу.",
          stack: ["Next.js", "Vercel", "Firebase"],
        },
        {
          title: "Төлемдер және фондық процестер",
          description:
            "Нақты сервистерде Stripe төлемдері, вебхуктар және Trigger.dev фондық тапсырмалары қалай жұмыс істейтінін үйрену.",
          stack: ["Stripe", "Trigger.dev", "Webhooks"],
        },
        {
          title: "Командалық әзірлеу мәдениеті",
          description:
            "Күнделікті Git тармақтары, таза Pull Request, code review және бар кодтағы қателерді ұқыпты түзетуді шыңдау.",
          stack: ["Git", "Pull Requests", "Code Review"],
        },
      ],
    },
    contact: {
      eyebrow: "06 · Байланыс",
      title: "Тағылымдамаға және нақты міндеттерге дайынмын",
      subtitle:
        "SkyWhisper & MonoLotus командасына тез қосылып, тәлімгерден үйренуге және өз фичаларыма жауапкершілік алуға дайынмын.",
      telegramCta: "Telegram-ға жазу (@Al1kaak)",
      copyTelegram: "@Al1kaak көшіру",
      copied: "Көшірілді!",
      githubLabel: "GitHub",
      youtubeLabel: "YouTube",
    },
    footer: {
      builtWith: "Next.js + Tailwind CSS арқылы AI көмегімен жасалды",
      location: "Астана · 2026",
    },
  },
};
