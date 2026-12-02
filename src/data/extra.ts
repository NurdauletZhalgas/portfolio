import type { Locale } from "@/data/content";
import { REPO_URL } from "@/lib/site";

export const VIDEOS = [
  { id: "hUIlXfvNPOI", title: "This Country Is Still Split by a Dynasty That Died in 1918" },
  { id: "cwnu9k_hwYs", title: "The Plague That Left an Invisible Line Across Europe" },
  { id: "2-e5ijvFuFI", title: "How Russia Accidentally Built Jewish New York" },
  { id: "CKVUUj-o1HE", title: "The Medieval Frontier That Still Splits Spain in Two" },
];

export const BUILD_LINKS = {
  repo: REPO_URL,
  pull: `${REPO_URL}/pull/1`,
};

interface ExtraContent {
  skip: string;
  menu: string;
  videosLabel: string;
  build: {
    title: string;
    subtitle: string;
    steps: { tag: string; title: string; text: string }[];
    repoCta: string;
    pullCta: string;
  };
}

export const EXTRA: Record<Locale, ExtraContent> = {
  ru: {
    skip: "Перейти к содержимому",
    menu: "Меню разделов",
    videosLabel: "Опубликованные видео",
    build: {
      title: "Как сделан этот сайт",
      subtitle:
        "Он сам — пример того, как я работаю с AI: код писали агенты, цели и решения мои, а результат проверяется.",
      steps: [
        {
          tag: "28.11 · Antigravity",
          title: "Первая версия",
          text: "Дизайн, три языка, резюме в PDF и меню Ctrl+K. Деплой на Vercel.",
        },
        {
          tag: "02.12 · Claude Code",
          title: "Аудит",
          text: "Сверка утверждений с источниками, проверка телефона, доступности, SEO и зависимостей.",
        },
        {
          tag: "Pull request",
          title: "Исправления",
          text: "Изменения в отдельной ветке: проверка типов, сборка, просмотр в браузере, затем слияние.",
        },
      ],
      repoCta: "Код сайта",
      pullCta: "Pull request с исправлениями",
    },
  },
  en: {
    skip: "Skip to content",
    menu: "Section menu",
    videosLabel: "Published videos",
    build: {
      title: "How this site was built",
      subtitle:
        "The page itself shows how I work with AI: agents wrote the code, the goals and decisions are mine, and the result gets verified.",
      steps: [
        {
          tag: "Nov 28 · Antigravity",
          title: "First version",
          text: "Design, three languages, PDF resumes and a Ctrl+K menu. Deployed to Vercel.",
        },
        {
          tag: "Dec 2 · Claude Code",
          title: "Audit",
          text: "Claims checked against their sources, plus mobile, accessibility, SEO and dependencies.",
        },
        {
          tag: "Pull request",
          title: "Fixes",
          text: "Changes on a separate branch: type check, build, browser check, then merge.",
        },
      ],
      repoCta: "Source code",
      pullCta: "Pull request with the fixes",
    },
  },
  kz: {
    skip: "Мазмұнға өту",
    menu: "Бөлімдер мәзірі",
    videosLabel: "Жарияланған видеолар",
    build: {
      title: "Бұл сайт қалай жасалды",
      subtitle:
        "Сайттың өзі — AI-мен қалай жұмыс істейтінімнің мысалы: кодты агенттер жазды, мақсат пен шешім менікі, нәтиже тексеріледі.",
      steps: [
        {
          tag: "28.11 · Antigravity",
          title: "Алғашқы нұсқа",
          text: "Дизайн, үш тіл, PDF түйіндеме және Ctrl+K мәзірі. Vercel-ге деплой.",
        },
        {
          tag: "02.12 · Claude Code",
          title: "Аудит",
          text: "Тұжырымдарды дереккөзімен салыстыру, телефон, қолжетімділік, SEO және тәуелділіктерді тексеру.",
        },
        {
          tag: "Pull request",
          title: "Түзетулер",
          text: "Өзгерістер бөлек тармақта: типтерді тексеру, билд, браузерден қарау, содан кейін біріктіру.",
        },
      ],
      repoCta: "Сайт коды",
      pullCta: "Түзетулер бар pull request",
    },
  },
};
