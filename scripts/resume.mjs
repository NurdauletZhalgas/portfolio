// Builds the one-page PDF resumes in public/ with headless Chrome or Edge.
// Usage: npm run resume
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://nurdaulet-zhalgas.vercel.app";
const LINKS = {
  github: "https://github.com/NurdauletZhalgas",
  telegram: "https://t.me/Al1kaak",
  youtube: "https://www.youtube.com/channel/UC_FNaHzV493o0yFAP05hAKQ",
  blast: "https://github.com/NurdauletZhalgas/Blast-radius",
  mech: "https://github.com/NurdauletZhalgas/Mech-Royale-Bot",
};

const RESUMES = {
  EN: {
    lang: "en",
    name: "Zhalgas Nurdaulet",
    role: "Junior / Intern AI Developer · Big Data Analysis",
    place: "Astana, Kazakhstan (UTC+5) · Age 17",
    site: "/en",
    headings: ["Profile", "Education", "Technical skills", "Selected projects", "What I want to learn"],
    profile:
      "First-year Big Data Analysis student who builds software and automation with Claude Code, Codex and Antigravity: Python/Docker hackathons, relational database design and an English-language YouTube channel with its own production pipeline. Looking for an internship where I can ship product features and grow into an AI Product Engineer.",
    education: "B.Sc. in Big Data Analysis, Year 1",
    skills: [
      ["AI engineering", "Claude Code, Codex, Antigravity, automation pipelines, prototyping"],
      ["Languages and data", "Python, SQL (MySQL, ER modeling, 3NF, RBAC), C++, Excel (PivotTables)"],
      ["Web and tooling", "Git, Docker, REST APIs, Next.js, TypeScript, Tailwind CSS, Vercel"],
    ],
    projects: [
      ["Border Economics — YouTube channel", "Claude Code · Python · YouTube", LINKS.youtube,
        "4 long videos and 2 Shorts; top video about 14.7K views (Dec 2026). Built a pipeline for research, fact-checking, scripts, API voiceover and code-rendered maps."],
      ["Blast Radius — CI test selection", "Buildathon Ohio, Track 2 · Python, Docker · GitHub", LINKS.blast,
        "Picks which sqlglot tests to run for a git diff using a coverage map and AST analysis, then packs them onto up to 8 parallel workers. Written with AI agents."],
      ["Mech-Royale-Bot — autonomous arena bot", "Buildathon Ohio, Track 1 · Python, Docker · GitHub", LINKS.mech,
        "Raised the official practice score (48 matches) from 1.27 to 5.06 by measuring each change and keeping only the best version."],
      ["This portfolio site", "Next.js, TypeScript, Vercel", `${SITE}/en`,
        "Three languages with server rendering, accessibility and SEO; built with Antigravity, then audited and fixed with Claude Code."],
      ["QuickBite and SpendWise — relational databases", "University · SQL, OWASP / NIST, Excel", null,
        "Normalized schemas of 6 and 3 tables, multi-table JOIN queries, RBAC matrices, a security plan and PivotTable expense analytics."],
    ],
    growth: "Next.js, Vercel and Firebase in production; Stripe and Trigger.dev; team Git workflow and code review.",
  },
  RU: {
    lang: "ru",
    name: "Жалгас Нурдаулет",
    role: "Junior / Intern AI Developer · Big Data Analysis",
    place: "Астана, Казахстан (UTC+5) · 17 лет",
    site: "",
    headings: ["О себе", "Образование", "Навыки и инструменты", "Проекты", "Чему хочу научиться"],
    profile:
      "Студент 1 курса направления Big Data Analysis. Делаю программы и автоматизацию с Claude Code, Codex и Antigravity: хакатоны на Python/Docker, проектирование реляционных БД и англоязычный YouTube-канал с собственным продакшен-пайплайном. Ищу стажировку, чтобы выпускать фичи в продакшен и расти в AI Product Engineer.",
    education: "Бакалавриат, Big Data Analysis, 1 курс",
    skills: [
      ["AI-разработка", "Claude Code, Codex, Antigravity, пайплайны автоматизации, прототипы"],
      ["Языки и данные", "Python, SQL (MySQL, ER-моделирование, 3NF, RBAC), C++, Excel (PivotTable)"],
      ["Веб и инструменты", "Git, Docker, REST API, Next.js, TypeScript, Tailwind CSS, Vercel"],
    ],
    projects: [
      ["Border Economics — YouTube-канал", "Claude Code · Python · YouTube", LINKS.youtube,
        "4 длинных видео и 2 Shorts; лучшее — около 14,7 тыс. просмотров (декабрь 2026). Выстроил пайплайн: ресёрч, факт-чек, сценарии, озвучка через API и карты, отрисованные кодом."],
      ["Blast Radius — выбор тестов для CI", "Buildathon Ohio, Track 2 · Python, Docker · GitHub", LINKS.blast,
        "По git-диффу выбирает, какие тесты sqlglot запускать (карта покрытия и разбор AST), и раскладывает их на параллельные воркеры (до 8). Код написан с AI-агентами."],
      ["Mech-Royale-Bot — автономный бот", "Buildathon Ohio, Track 1 · Python, Docker · GitHub", LINKS.mech,
        "Поднял официальную тренировочную оценку (48 матчей) с 1,27 до 5,06: каждое изменение измерял и оставил лучшую версию."],
      ["Этот сайт-портфолио", "Next.js, TypeScript, Vercel", SITE,
        "Три языка с серверным рендерингом, доступность и SEO; собран в Antigravity, затем проверен и доработан в Claude Code."],
      ["QuickBite и SpendWise — реляционные БД", "Университет · SQL, OWASP / NIST, Excel", null,
        "Нормализованные схемы на 6 и 3 таблицы, JOIN-запросы, матрицы RBAC, план защиты и аналитика расходов в PivotTable."],
    ],
    growth: "Next.js, Vercel и Firebase в продакшене; Stripe и Trigger.dev; командный Git и code review.",
  },
};

const link = (href, text) => (href ? `<a href="${href}">${text}</a>` : text);

function html(r) {
  const [profile, education, skills, projects, growth] = r.headings;
  return `<!doctype html><html lang="${r.lang}"><head><meta charset="utf-8"><title>${r.name} — CV</title><style>
  @page { size: A4; margin: 14mm 15mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 10pt/1.45 "Segoe UI", Arial, sans-serif; color: #27272a; }
  a { color: inherit; text-decoration: none; }
  .bar { height: 3px; background: linear-gradient(90deg, #ea580c 55%, #0d9488); margin-bottom: 14px; }
  header { display: flex; justify-content: space-between; gap: 16px; padding-bottom: 12px; border-bottom: 1px solid #d4d4d8; }
  h1 { font-size: 23pt; line-height: 1.1; color: #09090b; }
  .role { color: #c2410c; font-weight: 600; margin-top: 4px; }
  .contacts { text-align: right; font-size: 9pt; line-height: 1.6; }
  .contacts b { color: #09090b; }
  h2 { font-size: 9pt; text-transform: uppercase; letter-spacing: .08em; color: #c2410c; border-bottom: 1px solid #f4f4f5; padding-bottom: 3px; margin: 15px 0 7px; }
  .row { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
  .skills { display: grid; grid-template-columns: 38mm 1fr; row-gap: 2px; }
  .skills b, h3 { color: #09090b; }
  h3 { font-size: 10pt; }
  .meta { font-size: 8.5pt; color: #71717a; text-align: right; white-space: nowrap; }
  .project { margin-bottom: 9px; }
  </style></head><body>
  <div class="bar"></div>
  <header>
    <div><h1>${r.name}</h1><p class="role">${r.role}</p></div>
    <div class="contacts">
      <p>${r.place}</p>
      <p>${link(`${SITE}${r.site}`, `<b>${SITE.replace("https://", "")}${r.site}</b>`)}</p>
      <p>Telegram: ${link(LINKS.telegram, "<b>@Al1kaak</b>")}</p>
      <p>GitHub: ${link(LINKS.github, "<b>github.com/NurdauletZhalgas</b>")}</p>
      <p>YouTube: ${link(LINKS.youtube, "<b>Border Economics</b>")}</p>
    </div>
  </header>
  <h2>${profile}</h2><p>${r.profile}</p>
  <h2>${education}</h2>
  <div class="row"><p><b>Astana IT University</b> — ${r.education}</p><p><b>GPA 3.57</b></p></div>
  <h2>${skills}</h2>
  <div class="skills">${r.skills.map(([k, v]) => `<b>${k}</b><span>${v}</span>`).join("")}</div>
  <h2>${projects}</h2>
  ${r.projects.map(([title, meta, href, text]) => `<div class="project"><div class="row"><h3>${title}</h3><span class="meta">${link(href, href ? `${meta} ↗` : meta)}</span></div><p>${text}</p></div>`).join("")}
  <h2>${growth}</h2><p>${r.growth}</p>
  </body></html>`;
}

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("Chrome or Edge not found; set CHROME_PATH");

const work = mkdtempSync(join(tmpdir(), "resume-"));
try {
  for (const [code, data] of Object.entries(RESUMES)) {
    const source = join(work, `${code}.html`);
    const target = resolve("public", `Zhalgas-Nurdaulet-CV-${code}.pdf`);
    writeFileSync(source, html(data), "utf8");
    execFileSync(browser, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--user-data-dir=${join(work, "profile")}`,
      `--print-to-pdf=${target}`,
      pathToFileURL(source).href,
    ], { stdio: "ignore" });
    console.log("wrote", target);
  }
} finally {
  try {
    rmSync(work, { recursive: true, force: true });
  } catch {
    // The browser may still hold its profile for a moment; the OS cleans temp files.
  }
}
