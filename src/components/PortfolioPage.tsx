"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Cpu,
  Flame,
  GraduationCap,
  Layers,
  MapPin,
  Send,
  Sparkles,
  Terminal,
  Video,
  Zap,
} from "lucide-react";
import {
  CONTENT,
  LINKS,
  type Locale,
  type ProjectCategory,
} from "@/data/content";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
  { code: "kz", label: "KZ" },
];

const CATEGORIES: ProjectCategory[] = ["all", "ai", "hackathon", "university"];

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-teal-400/20 bg-teal-400/10 px-1.5 py-0.5 font-mono text-[0.82em] text-teal-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function SpotlightCard({
  children,
  className = "",
  accent = "orange",
}: {
  children: React.ReactNode;
  className?: string;
  accent?: "orange" | "teal" | "violet";
}) {
  const spotlightMap = {
    orange: "rgba(249, 115, 22, 0.13)",
    teal: "rgba(20, 184, 166, 0.13)",
    violet: "rgba(139, 92, 246, 0.15)",
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={
        {
          "--spotlight-color": spotlightMap[accent],
        } as React.CSSProperties
      }
      className={`bento-card rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
}

export default function PortfolioPage() {
  const [locale, setLocale] = useState<Locale>("ru");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "youtube-claude": true,
    "blast-radius": true,
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("preferred-locale") as Locale | null;
    if (saved && (saved === "ru" || saved === "en" || saved === "kz")) {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "kz" ? "kk" : locale;
    document.title = CONTENT[locale].meta.title;
    window.localStorage.setItem("preferred-locale", locale);
  }, [locale]);

  const t = CONTENT[locale];

  const filteredProjects =
    activeCategory === "all"
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === activeCategory);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyTelegram = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.telegramHandle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const interestIcons = [Cpu, Video, BookOpen];

  const accentStyles = {
    orange: {
      topBar: "from-orange-500 via-amber-400 to-transparent",
      pill: "border-orange-500/30 bg-orange-500/12 text-orange-300",
      dot: "bg-orange-400",
      link: "text-orange-300 hover:text-orange-200",
      iconBox: "border-orange-500/25 bg-orange-500/10 text-orange-300",
    },
    teal: {
      topBar: "from-teal-400 via-cyan-400 to-transparent",
      pill: "border-teal-400/30 bg-teal-400/12 text-teal-200",
      dot: "bg-teal-400",
      link: "text-teal-300 hover:text-teal-200",
      iconBox: "border-teal-400/25 bg-teal-400/10 text-teal-300",
    },
    violet: {
      topBar: "from-violet-500 via-fuchsia-400 to-transparent",
      pill: "border-violet-400/30 bg-violet-500/15 text-violet-200",
      dot: "bg-violet-400",
      link: "text-violet-300 hover:text-violet-200",
      iconBox: "border-violet-400/25 bg-violet-500/12 text-violet-300",
    },
  };

  return (
    <div className="relative min-h-screen bg-[#07080D] text-[#F4F4F6] selection:bg-orange-500/30">
      {/* Multi-tone Ambient Studio Background (Orange + Teal + Violet) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-studio-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]" />
        {/* Warm Orange Glow */}
        <div className="animate-float-slow absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full bg-orange-500/16 blur-[130px]" />
        {/* Deep Violet Glow */}
        <div className="animate-float-reverse absolute top-10 -right-24 h-[480px] w-[480px] rounded-full bg-violet-600/18 blur-[140px]" />
        {/* Turquoise / Teal Glow */}
        <div className="animate-float-slow absolute top-[42%] left-[22%] h-[420px] w-[420px] rounded-full bg-teal-500/12 blur-[145px]" />
        {/* Bottom Orange-Violet Anchor */}
        <div className="animate-float-reverse absolute -bottom-32 right-[15%] h-[380px] w-[480px] rounded-full bg-orange-500/12 blur-[140px]" />
      </div>

      {/* Floating Glass Navbar */}
      <header className="sticky top-3 z-40 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0C0E16]/80 px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 via-violet-600 to-teal-400 p-[1px]">
              <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0B0D14] font-mono text-xs font-bold text-white">
                ZN
              </span>
            </span>
            <span className="hidden sm:inline">{t.hero.name}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {[
              { href: "#about", label: t.nav.about },
              { href: "#projects", label: t.nav.projects },
              { href: "#ai-workflow", label: t.nav.aiWorkflow },
              { href: "#learning", label: t.nav.learning },
              { href: "#contact", label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-xl border border-white/10 bg-[#07080D]/80 p-1"
          >
            {LOCALES.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "bg-gradient-to-r from-orange-500 to-violet-600 text-white shadow-[0_2px_12px_rgba(249,115,22,0.35)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 sm:pt-10">
        {/* DENSE HERO BENTO GRID */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Main Hero Card (7 cols) */}
          <SpotlightCard
            accent="orange"
            className="animate-fade-up relative overflow-hidden p-6 sm:p-9 lg:col-span-7 flex flex-col justify-between"
          >
            {/* Top gradient hairline */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-orange-500 via-violet-500 to-teal-400" />

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/12 px-3 py-1 font-mono text-[11px] font-medium text-violet-200">
                  <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]" />
                  {t.hero.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-400">
                  <MapPin className="h-3 w-3 text-orange-400" />
                  {t.hero.greeting}
                </span>
              </div>

              <h1 className="mt-5 font-sans text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.08]">
                {t.hero.name}
              </h1>

              <p className="mt-3 text-base font-medium sm:text-lg">
                <span className="bg-gradient-to-r from-orange-400 via-violet-300 to-teal-300 bg-clip-text font-semibold text-transparent">
                  {t.hero.roleHighlight}
                </span>{" "}
                <span className="text-zinc-400">{t.hero.roleSuffix}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[15.5px]">
                {t.hero.lead}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-orange-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(249,115,22,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-4px_rgba(249,115,22,0.7)]"
              >
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                {t.hero.primaryCta}
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-teal-400/30 bg-teal-400/10 px-4 py-2.5 text-sm font-medium text-teal-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/50 hover:bg-teal-400/15"
              >
                {t.hero.secondaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </SpotlightCard>

          {/* Right Column (5 cols): Terminal + 3 Compact Metric Tiles */}
          <div className="animate-fade-up delay-100 flex flex-col gap-4 lg:col-span-5">
            {/* Interactive Terminal Card */}
            <SpotlightCard accent="teal" className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.03] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  {t.hero.terminalTitle}
                </span>
                <Terminal className="h-3.5 w-3.5 text-teal-400" />
              </div>

              <div className="space-y-3 p-4 font-mono text-xs sm:p-5">
                {t.hero.terminalLines.map((line, i) => {
                  const textColors = {
                    teal: "text-teal-300",
                    violet: "text-violet-300",
                    orange: "text-orange-300",
                  };
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <span className="text-orange-400">❯</span>
                        <span className="text-zinc-200">{line.prompt}</span>
                      </div>
                      <div className={`pl-4 leading-relaxed ${textColors[line.color]}`}>
                        {line.output}
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>

            {/* 3 Stat Mini Bento Tiles */}
            <div className="grid grid-cols-3 gap-3">
              {t.hero.stats.map((stat) => {
                const valueGrad = {
                  teal: "from-teal-300 to-cyan-200",
                  orange: "from-orange-400 to-amber-200",
                  violet: "from-violet-300 to-fuchsia-200",
                }[stat.accent];

                return (
                  <SpotlightCard
                    key={stat.label}
                    accent={stat.accent}
                    className="p-3.5 sm:p-4"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {stat.label}
                    </div>
                    <div
                      className={`mt-1 bg-gradient-to-r ${valueGrad} bg-clip-text font-mono text-base font-bold text-transparent sm:text-lg`}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-zinc-400">
                      {stat.sub}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 01: TIGHT BENTO PROFILE + STACK + INTERESTS */}
        <section id="about" className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Profile & Education Card (7 cols) */}
          <SpotlightCard accent="violet" className="p-6 sm:p-7 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-violet-300">
                <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                {t.about.eyebrow}
              </div>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {t.about.title}
              </h2>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                {t.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Integrated Education Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-gradient-to-r from-orange-500/10 via-violet-500/10 to-teal-500/10 p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/15 text-orange-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {t.about.educationTitle} · {t.about.locationLabel}
                  </div>
                  <div className="text-sm font-semibold text-white sm:text-base">
                    {t.about.university}
                  </div>
                  <div className="text-xs text-zinc-300">{t.about.program}</div>
                </div>
              </div>

              <div className="rounded-xl border border-teal-400/30 bg-[#080A10]/80 px-4 py-2 text-right">
                <div className="font-mono text-[10px] uppercase tracking-wider text-teal-300">
                  {t.about.gpaLabel}
                </div>
                <div className="font-mono text-xl font-bold text-white">
                  {t.about.gpaValue}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Tech Stack Matrix Card (5 cols) */}
          <SpotlightCard accent="teal" className="p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-teal-300">
              <Layers className="h-3.5 w-3.5" />
              {t.about.stackTitle}
            </div>

            <div className="mt-4 space-y-4">
              {t.about.stackGroups.map((group) => {
                const chipClass = {
                  violet:
                    "border-violet-400/25 bg-violet-500/10 text-violet-100 hover:border-violet-400/50",
                  teal: "border-teal-400/25 bg-teal-400/10 text-teal-100 hover:border-teal-400/50",
                  orange:
                    "border-orange-500/25 bg-orange-500/10 text-orange-100 hover:border-orange-400/50",
                }[group.accent];

                const dotClass = accentStyles[group.accent].dot;

                return (
                  <div key={group.label}>
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                      {group.label}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${chipClass}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          {/* Compact 3-Card Interests Row right inside the Profile Bento */}
          {t.interests.items.map((item, idx) => {
            const Icon = interestIcons[idx] ?? Sparkles;
            const st = accentStyles[item.accent];
            return (
              <SpotlightCard
                key={item.title}
                accent={item.accent}
                className="p-5 lg:col-span-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${st.iconBox}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {t.interests.eyebrow}
                    </div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {item.description}
                </p>
              </SpotlightCard>
            );
          })}
        </section>

        {/* SECTION 02: PROJECTS SHOWCASE */}
        <section id="projects" className="mt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-medium text-orange-400">
                {t.projects.eyebrow}
              </div>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.projects.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
                {t.projects.subtitle}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0C0E16]/90 p-1">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-orange-500 via-violet-600 to-teal-500 text-white shadow-sm"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {t.projects.filters[category]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const isExpanded = !!expandedIds[project.id];
              const st = accentStyles[project.accent];

              return (
                <SpotlightCard
                  key={project.id}
                  accent={project.accent}
                  className="group relative flex flex-col justify-between overflow-hidden p-6 hover:-translate-y-0.5"
                >
                  {/* Category Gradient Hairline */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${st.topBar}`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {t.projects.filters[project.category]}
                      </span>

                      {project.metric ? (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${st.pill}`}
                        >
                          {project.metric}
                        </span>
                      ) : project.status ? (
                        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                          {project.status}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-zinc-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {project.summary}
                    </p>

                    {/* Smooth CSS Grid Accordion */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isExpanded
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="space-y-2 border-t border-white/8 pt-3.5 text-xs leading-relaxed text-zinc-300 sm:text-[13.5px]">
                          {project.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${st.dot}`}
                              />
                              <span>{renderInlineCode(detail)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/8 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                      >
                        {isExpanded
                          ? t.projects.collapseLabel
                          : t.projects.expandLabel}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            isExpanded ? "rotate-180 text-orange-400" : ""
                          }`}
                        />
                      </button>

                      {project.link && (
                        <a
                          href={project.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors ${st.link}`}
                        >
                          {project.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* SECTION 03: AI WORKFLOW PIPELINE */}
        <section id="ai-workflow" className="mt-10">
          <SpotlightCard accent="violet" className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-xs font-medium text-teal-300">
                  {t.aiWorkflow.eyebrow}
                </div>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t.aiWorkflow.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-zinc-300">
                  {t.aiWorkflow.subtitle}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.aiWorkflow.steps.map((step) => {
                const st = accentStyles[step.accent];
                return (
                  <div
                    key={step.number}
                    className="relative rounded-xl border border-white/8 bg-[#090B11]/80 p-4 transition-colors hover:border-white/18"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-white">
                        {step.number}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${st.pill}`}
                      >
                        {step.toolTag}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-white sm:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-teal-400/20 bg-gradient-to-r from-teal-500/10 via-violet-500/10 to-orange-500/10 px-4 py-3">
              <Zap className="h-4 w-4 shrink-0 text-teal-300" />
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                {t.aiWorkflow.note}
              </p>
            </div>
          </SpotlightCard>
        </section>

        {/* SECTION 04: INTERNSHIP GROWTH ROADMAP */}
        <section id="learning" className="mt-10">
          <div className="font-mono text-xs font-medium text-violet-300">
            {t.learning.eyebrow}
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.learning.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {t.learning.subtitle}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {t.learning.items.map((item, idx) => {
              const cardAccent = item.priority
                ? "orange"
                : idx % 2 === 1
                  ? "teal"
                  : "violet";
              return (
                <SpotlightCard
                  key={item.title}
                  accent={cardAccent}
                  className={`relative overflow-hidden p-6 ${
                    item.priority
                      ? "border-orange-500/40 bg-gradient-to-br from-orange-500/12 via-[#121420] to-violet-600/12"
                      : ""
                  }`}
                >
                  {item.priority && (
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-orange-500 via-amber-400 to-violet-500" />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {item.title}
                    </h3>
                    {item.priority && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-orange-400/40 bg-orange-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-200">
                        <Flame className="h-3 w-3 text-orange-400" />
                        {t.learning.priorityBadge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-[#080A10]/70 px-2.5 py-0.5 font-mono text-[11px] text-teal-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* SECTION 05: CONTACT CTA BANNER */}
        <section id="contact" className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0D101A] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:p-10">
            {/* Rich multi-color atmospheric mesh inside banner */}
            <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-orange-500/25 blur-[95px]" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-teal-500/20 blur-[95px]" />
            <div className="pointer-events-none absolute top-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[90px]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-orange-500 via-violet-500 to-teal-400" />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="font-mono text-xs font-semibold text-orange-300">
                  {t.contact.eyebrow}
                </div>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t.contact.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(249,115,22,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-4px_rgba(249,115,22,0.75)]"
                >
                  <Send className="h-4 w-4" />
                  {t.contact.telegramCta}
                </a>

                <button
                  type="button"
                  onClick={handleCopyTelegram}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-teal-400/30 bg-teal-400/10 px-4 py-3 text-sm font-medium text-teal-100 transition-colors hover:border-teal-400/50 hover:bg-teal-400/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-teal-300" />
                      {t.contact.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-teal-300" />
                      {t.contact.copyTelegram}
                    </>
                  )}
                </button>

                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  {t.contact.githubLabel}
                  <ArrowUpRight className="h-4 w-4 text-orange-300" />
                </a>

                <a
                  href={LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  {t.contact.youtubeLabel}
                  <ArrowUpRight className="h-4 w-4 text-violet-300" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Compact Footer */}
      <footer className="relative z-10 border-t border-white/8 bg-[#06070B]/80 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6">
          <span>{t.footer.builtWith}</span>
          <span className="text-teal-400/80">{t.footer.location}</span>
        </div>
      </footer>
    </div>
  );
}
