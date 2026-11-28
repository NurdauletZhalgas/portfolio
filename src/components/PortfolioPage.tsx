"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  GraduationCap,
  Layers,
  Send,
  Sparkles,
  Terminal,
  Video,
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
          className="rounded bg-[#F3F2EE] px-1.5 py-0.5 font-mono text-[0.82em] text-[#141413]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function PortfolioPage() {
  const [locale, setLocale] = useState<Locale>("ru");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "youtube-claude": true,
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

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#141413]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-[#E7E5E4] bg-[#FAFAF9]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#141413]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#D6D3D1] bg-white font-mono text-xs font-medium text-[#141413]">
              ZN
            </span>
            <span className="hidden sm:inline">{t.hero.name}</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-[#57534E] md:flex">
            <a href="#about" className="transition-colors hover:text-[#141413]">
              {t.nav.about}
            </a>
            <a href="#projects" className="transition-colors hover:text-[#141413]">
              {t.nav.projects}
            </a>
            <a href="#ai-workflow" className="transition-colors hover:text-[#141413]">
              {t.nav.aiWorkflow}
            </a>
            <a href="#learning" className="transition-colors hover:text-[#141413]">
              {t.nav.learning}
            </a>
            <a href="#contact" className="transition-colors hover:text-[#141413]">
              {t.nav.contact}
            </a>
          </nav>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-[#E7E5E4] bg-white p-0.5"
          >
            {LOCALES.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#141413] text-[#FAFAF9]"
                      : "text-[#57534E] hover:text-[#141413]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Hero Section */}
        <section className="border-b border-[#E7E5E4] py-16 sm:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#44403C]">
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
            <span className="font-mono">{t.hero.badge}</span>
          </div>

          <p className="text-base font-medium text-[#57534E] sm:text-lg">
            {t.hero.greeting}
          </p>
          <h1 className="mt-1.5 text-4xl font-semibold tracking-[-0.03em] text-[#141413] sm:text-6xl">
            {t.hero.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-[#292524] sm:text-xl">
            {t.hero.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-[17px]">
            {t.hero.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#FAFAF9] transition-colors hover:bg-[#292524]"
            >
              <Send className="h-4 w-4" />
              {t.hero.primaryCta}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3D1] bg-white px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#A8A29E] hover:bg-[#F5F5F4]"
            >
              {t.hero.secondaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#57534E] transition-colors hover:text-[#141413]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Editorial Facts Strip */}
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#E7E5E4] sm:grid-cols-2 lg:grid-cols-4">
            {t.hero.facts.map((fact) => (
              <div key={fact.label} className="bg-white px-5 py-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                  {fact.label}
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#141413]">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 01 · About & Education */}
        <section id="about" className="border-b border-[#E7E5E4] py-16 sm:py-20">
          <div className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
            {t.about.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-3xl">
            {t.about.title}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Bio + Education */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-4 text-[15.5px] leading-relaxed text-[#44403C]">
                {t.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="rounded-xl border border-[#E7E5E4] bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAFAF9] text-[#141413]">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                        {t.about.educationTitle}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[#141413]">
                        {t.about.university}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#57534E]">
                        {t.about.program}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#78716C]">
                        {t.about.groupLabel}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 rounded-lg border border-[#E7E5E4] bg-[#FAFAF9] px-3 py-2 text-right">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">
                      {t.about.gpaLabel}
                    </div>
                    <div className="mt-0.5 font-mono text-xl font-semibold text-[#141413]">
                      {t.about.gpaValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stack Matrix */}
            <div className="lg:col-span-5">
              <div className="h-full rounded-xl border border-[#E7E5E4] bg-white p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#78716C]">
                  <Layers className="h-3.5 w-3.5" />
                  {t.about.stackTitle}
                </div>

                <div className="mt-5 space-y-5">
                  {t.about.stackGroups.map((group) => (
                    <div key={group.label}>
                      <div className="text-xs font-medium text-[#57534E]">
                        {group.label}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E7E5E4] bg-[#FAFAF9] px-2.5 py-1 font-mono text-xs text-[#141413]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Projects */}
        <section id="projects" className="border-b border-[#E7E5E4] py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
                {t.projects.eyebrow}
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-3xl">
                {t.projects.title}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                {t.projects.subtitle}
              </p>
            </div>
          </div>

          {/* Interactive Category Filter */}
          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-[#141413] bg-[#141413] text-[#FAFAF9]"
                      : "border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#D6D3D1] hover:text-[#141413]"
                  }`}
                >
                  {t.projects.filters[category]}
                </button>
              );
            })}
          </div>

          {/* Project Grid */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const isExpanded = !!expandedIds[project.id];
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E7E5E4] bg-white p-6 transition-colors hover:border-[#D6D3D1]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                        {t.projects.filters[project.category]}
                      </span>
                      {project.metric ? (
                        <span className="rounded-md border border-[#E7E5E4] bg-[#FAFAF9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#141413]">
                          {project.metric}
                        </span>
                      ) : project.status ? (
                        <span className="rounded-md border border-[#E7E5E4] bg-[#FAFAF9] px-2 py-0.5 font-mono text-[11px] text-[#57534E]">
                          {project.status}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#141413]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#78716C]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                      {project.summary}
                    </p>

                    {isExpanded && (
                      <ul className="mt-4 space-y-2 border-t border-[#F0EFEA] pt-4 text-sm leading-relaxed text-[#44403C]">
                        {project.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4F46E5]" />
                            <span>{renderInlineCode(detail)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F0EFEA]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-[#F5F5F4] px-2 py-0.5 font-mono text-[11px] text-[#44403C]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#57534E] transition-colors hover:text-[#141413]"
                      >
                        {isExpanded
                          ? t.projects.collapseLabel
                          : t.projects.expandLabel}
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>

                      {project.link && (
                        <a
                          href={project.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4F46E5] transition-colors hover:text-[#3730A3]"
                        >
                          {project.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 03 · How I Work with AI */}
        <section id="ai-workflow" className="border-b border-[#E7E5E4] py-16 sm:py-20">
          <div className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
            {t.aiWorkflow.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-3xl">
            {t.aiWorkflow.title}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            {t.aiWorkflow.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.aiWorkflow.steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-xl border border-[#E7E5E4] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                      {step.number}
                    </span>
                    <span className="rounded bg-[#F5F5F4] px-2 py-0.5 font-mono text-[11px] text-[#57534E]">
                      {step.toolTag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#141413]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E7E5E4] bg-white px-5 py-4">
            <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
            <p className="text-sm leading-relaxed text-[#44403C]">
              {t.aiWorkflow.note}
            </p>
          </div>
        </section>

        {/* 04 · Interests */}
        <section className="border-b border-[#E7E5E4] py-16 sm:py-20">
          <div className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
            {t.interests.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-3xl">
            {t.interests.title}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.interests.items.map((item, idx) => {
              const Icon = interestIcons[idx] ?? Sparkles;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E7E5E4] bg-white p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAFAF9] text-[#141413]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#141413]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 05 · Learning Roadmap */}
        <section id="learning" className="border-b border-[#E7E5E4] py-16 sm:py-20">
          <div className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
            {t.learning.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-3xl">
            {t.learning.title}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            {t.learning.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.learning.items.map((item) => (
              <div
                key={item.title}
                className={`rounded-xl border bg-white p-6 ${
                  item.priority
                    ? "border-[#141413] border-l-4 border-l-[#4F46E5]"
                    : "border-[#E7E5E4]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#141413]">
                    {item.title}
                  </h3>
                  {item.priority && (
                    <span className="shrink-0 rounded-md bg-[#EEF2FF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#3730A3]">
                      {t.learning.priorityBadge}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-[#E7E5E4] bg-[#FAFAF9] px-2 py-0.5 font-mono text-[11px] text-[#44403C]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 · Contact */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-8 sm:p-10">
            <div className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
              {t.contact.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-3xl">
              {t.contact.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
              {t.contact.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#FAFAF9] transition-colors hover:bg-[#292524]"
              >
                <Send className="h-4 w-4" />
                {t.contact.telegramCta}
              </a>

              <button
                type="button"
                onClick={handleCopyTelegram}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D6D3D1] bg-[#FAFAF9] px-4 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#A8A29E]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#15803D]" />
                    {t.contact.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#57534E]" />
                    {t.contact.copyTelegram}
                  </>
                )}
              </button>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#44403C] transition-colors hover:border-[#D6D3D1] hover:text-[#141413]"
              >
                {t.contact.githubLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#44403C] transition-colors hover:border-[#D6D3D1] hover:text-[#141413]"
              >
                {t.contact.youtubeLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E5E4] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-5 font-mono text-xs text-[#78716C] sm:flex-row sm:items-center sm:px-8">
          <span>{t.footer.builtWith}</span>
          <span>{t.footer.location}</span>
        </div>
      </footer>
    </div>
  );
}
