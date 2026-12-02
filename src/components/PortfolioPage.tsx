"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Cpu,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  Menu,
  Play,
  Search,
  Send,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import CommandPalette from "@/components/CommandPalette";
import {
  CONTENT,
  LINKS,
  type Locale,
  type ProjectCategory,
} from "@/data/content";
import { BUILD_LINKS, EXTRA, VIDEOS } from "@/data/extra";
import { LOCALE_CODES, ROUTES } from "@/lib/site";

const CATEGORIES: ProjectCategory[] = ["all", "ai", "hackathon", "university"];

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.82em] text-zinc-200"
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMouseMove} className={`bento-card rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

export default function PortfolioPage({ locale }: { locale: Locale }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "youtube-claude": true,
    "mech-royale": true,
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // e.code keeps the shortcut working on Russian and Kazakh layouts.
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const t = CONTENT[locale];
  const x = EXTRA[locale];
  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#ai-workflow", label: t.nav.aiWorkflow },
    { href: "#learning", label: t.nav.learning },
    { href: "#contact", label: t.nav.contact },
  ];
  const cvHref =
    locale === "en"
      ? "/Zhalgas-Nurdaulet-CV-EN.pdf"
      : "/Zhalgas-Nurdaulet-CV-RU.pdf";
  const cvFilename =
    locale === "en"
      ? "Zhalgas-Nurdaulet-CV-EN.pdf"
      : "Zhalgas-Nurdaulet-CV-RU.pdf";

  const filteredProjects =
    activeCategory === "all"
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === activeCategory);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const interestIcons = [Cpu, Video, BookOpen];

  return (
    <div className="relative min-h-screen bg-[#090A0F] text-[#F4F4F5]">
      {/* Calm, Restrained Ambient Lighting (Warm Orange + Subtle Teal Whisper) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-studio-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_50%,transparent_100%)]" />
        <div className="absolute -top-36 left-1/4 h-[420px] w-[560px] rounded-full bg-orange-500/[0.08] blur-[150px]" />
        <div className="absolute top-[35%] right-10 h-[380px] w-[380px] rounded-full bg-teal-500/[0.05] blur-[150px]" />
      </div>

      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
      >
        {x.skip}
      </a>

      {/* Floating Glass Navbar */}
      <header className="sticky top-3 z-40 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0D0F16]/85 px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/12 font-mono text-xs font-bold text-orange-300">
              ZN
            </span>
            <span className="hidden sm:inline">{t.hero.name}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/[0.08] bg-[#090A0F] px-2.5 py-1.5 text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
              aria-label="Open command menu"
              aria-haspopup="dialog"
            >
              <Search className="h-3.5 w-3.5 text-orange-400" />
              <span className="hidden font-mono text-[11px] sm:inline">Ctrl K</span>
            </button>

            {/* Clean Monochromatic + Orange Active Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-xl border border-white/[0.08] bg-[#090A0F] p-1"
            >
              {LOCALE_CODES.map((code) => {
                const active = locale === code;
                return (
                  <Link
                    key={code}
                    href={ROUTES[code].path}
                    hrefLang={ROUTES[code].lang}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                      active ? "bg-orange-500 text-zinc-950" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {ROUTES[code].label}
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/[0.08] bg-[#090A0F] p-2 text-zinc-300 md:hidden"
              aria-label={x.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label={x.menu}
            className="mt-2 flex flex-col rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-2 shadow-[0_12px_32px_rgba(0,0,0,0.6)] md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 sm:pt-9">
        {/* HERO BENTO GRID */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Hero Card (7 cols) */}
          <SpotlightCard className="animate-fade-up relative flex flex-col justify-between overflow-hidden p-6 sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-zinc-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  {t.hero.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-zinc-400">
                  <MapPin className="h-3 w-3 text-orange-400" />
                  {t.hero.greeting}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.08]">
                {t.hero.name}
              </h1>

              <p className="mt-3 text-base font-medium sm:text-lg">
                <span className="text-orange-400 font-semibold">
                  {t.hero.roleHighlight}
                </span>{" "}
                <span className="text-zinc-400">{t.hero.roleSuffix}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[15.5px]">
                {t.hero.lead}
              </p>
            </div>

            {/* Hero Action Row — Telegram + YouTube + GitHub + Projects */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-400"
              >
                <Send className="h-4 w-4" />
                {t.hero.primaryCta}
              </a>

              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-500/35 bg-orange-500/10 px-4 py-2.5 text-sm font-medium text-orange-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400/60 hover:bg-orange-500/15"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {t.hero.youtubeCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={cvHref}
                download={cvFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-orange-400" />
                {t.hero.cvCta}
              </a>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1 px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {t.hero.secondaryCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>

          {/* Right Column (5 cols): Featured YouTube Card (Moved High!) + 3 Clean Metric Tiles */}
          <div className="animate-fade-up delay-100 flex flex-col gap-4 lg:col-span-5">
            {/* Featured YouTube Spotlight Card */}
            <a
              href={LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group block flex-1"
            >
              <SpotlightCard className="flex h-full flex-col justify-between border-orange-500/25 p-6 transition-all group-hover:-translate-y-0.5 group-hover:border-orange-500/45">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-orange-400">
                      <Play className="h-3 w-3 fill-current" />
                      {t.hero.youtubeSpotlight.eyebrow}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                      {t.hero.youtubeSpotlight.metric}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold tracking-tight text-white sm:text-xl">
                    {t.hero.youtubeSpotlight.title}
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {t.hero.youtubeSpotlight.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-300 transition-colors group-hover:text-orange-200">
                  {t.hero.youtubeSpotlight.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </SpotlightCard>
            </a>

            {/* 3 Clean Neutral Stat Tiles */}
            <div className="grid grid-cols-3 gap-3">
              {t.hero.stats.map((stat, idx) => (
                <SpotlightCard key={stat.label} className="p-3.5 sm:p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {stat.label}
                  </div>
                  <div
                    className={`mt-1 font-mono text-base font-bold sm:text-lg ${
                      idx === 1 ? "text-orange-400" : "text-white"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-zinc-400">
                    {stat.sub}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: PROFILE + STACK + INTERESTS */}
        <section id="about" className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Profile & Education Card (7 cols) */}
          <SpotlightCard className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="font-mono text-xs font-medium text-orange-400">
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

            {/* Clean Education Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-orange-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {t.about.educationTitle} · {t.about.locationLabel}
                  </div>
                  <div className="text-sm font-semibold text-white sm:text-base">
                    {t.about.university}
                  </div>
                  <div className="text-xs text-zinc-400">{t.about.program}</div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#090A0F] px-4 py-2 text-right">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {t.about.gpaLabel}
                </div>
                <div className="font-mono text-xl font-bold text-orange-400">
                  {t.about.gpaValue}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Tech Stack Matrix Card (5 cols) */}
          <SpotlightCard className="p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-zinc-400">
              <Layers className="h-3.5 w-3.5 text-orange-400" />
              {t.about.stackTitle}
            </div>

            <div className="mt-4 space-y-4">
              {t.about.stackGroups.map((group, idx) => (
                <div key={group.label}>
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        idx === 0 ? "bg-orange-400" : "bg-teal-400/80"
                      }`}
                    />
                    {group.label}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Compact 3-Card Interests Row */}
          {t.interests.items.map((item, idx) => {
            const Icon = interestIcons[idx] ?? Sparkles;
            return (
              <SpotlightCard key={item.title} className="p-5 lg:col-span-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-orange-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {t.interests.eyebrow}
                    </div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {item.description}
                </p>
              </SpotlightCard>
            );
          })}
        </section>

        {/* SECTION 02: PROJECTS SHOWCASE */}
        <section id="projects" className="mt-12">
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

            {/* Clean Monochromatic Filter Pills */}
            <div className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#0D0F16] p-1">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-white text-zinc-950"
                        : "text-zinc-400 hover:text-white"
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
              const isFeatured = project.id === "youtube-claude";
              const detailsId = `details-${project.id}`;

              return (
                <SpotlightCard
                  key={project.id}
                  className={`flex flex-col justify-between p-6 ${isFeatured ? "md:col-span-2" : ""}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        {t.projects.filters[project.category]}
                      </span>

                      {project.metric ? (
                        <span className="rounded-full border border-teal-400/25 bg-teal-400/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-300">
                          {project.metric}
                        </span>
                      ) : project.status ? (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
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

                    {isFeatured && (
                      <ul aria-label={x.videosLabel} className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                        {VIDEOS.map((video) => (
                          <li key={video.id}>
                            <a
                              href={`https://www.youtube.com/watch?v=${video.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group block"
                            >
                              <Image
                                src={`/yt/${video.id}.jpg`}
                                alt=""
                                width={1280}
                                height={720}
                                sizes="(min-width: 1024px) 260px, 50vw"
                                className="aspect-video w-full rounded-lg border border-white/10 object-cover transition-colors group-hover:border-orange-400/60"
                              />
                              <span className="mt-1.5 block text-xs leading-snug text-zinc-400 group-hover:text-white">
                                {video.title}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Smooth Accordion */}
                    <div
                      id={detailsId}
                      className={`grid transition-all duration-300 ease-out ${
                        isExpanded
                          ? "visible mt-4 grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="space-y-2 border-t border-white/[0.07] pt-3.5 text-xs leading-relaxed text-zinc-300 sm:text-[13.5px]">
                          {project.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-400" />
                              <span>{renderInlineCode(detail)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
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
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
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
        <section id="ai-workflow" className="mt-12">
          <SpotlightCard className="p-6 sm:p-8">
            <div className="font-mono text-xs font-medium text-orange-400">
              {t.aiWorkflow.eyebrow}
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.aiWorkflow.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
              {t.aiWorkflow.subtitle}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.aiWorkflow.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-white/[0.07] bg-[#090A0F]/80 p-4 transition-colors hover:border-white/15"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-orange-400">
                      {step.number}
                    </span>
                    <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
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
              ))}
            </div>
          </SpotlightCard>
        </section>

        {/* HOW THIS SITE WAS BUILT */}
        <section id="how-built" className="mt-4">
          <SpotlightCard className="p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{x.build.title}</h2>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{x.build.subtitle}</p>

            <ol className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {x.build.steps.map((step) => (
                <li key={step.title} className="rounded-xl border border-white/[0.07] bg-[#090A0F]/80 p-4">
                  <span className="font-mono text-[11px] text-orange-400">{step.tag}</span>
                  <h3 className="mt-2 text-sm font-semibold text-white sm:text-base">{step.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{step.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="mt-6 text-sm font-semibold text-white">{x.build.fixedTitle}</h3>
            <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-zinc-300">
              {x.build.fixed.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {[
                { href: BUILD_LINKS.repo, label: x.build.repoCta },
                { href: BUILD_LINKS.pull, label: x.build.pullCta },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-orange-400 hover:text-orange-300"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </SpotlightCard>
        </section>

        {/* SECTION 04: INTERNSHIP GROWTH ROADMAP */}
        <section id="learning" className="mt-12">
          <div className="font-mono text-xs font-medium text-orange-400">
            {t.learning.eyebrow}
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.learning.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {t.learning.subtitle}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {t.learning.items.map((item) => (
              <SpotlightCard
                key={item.title}
                className={`p-6 ${
                  item.priority
                    ? "border-orange-500/35 bg-gradient-to-b from-orange-500/[0.07] to-transparent"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>
                  {item.priority && (
                    <span className="shrink-0 rounded-full border border-orange-500/35 bg-orange-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-300">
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
                      className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* SECTION 05: CONTACT CTA BANNER (Clean, no Copy button) */}
        <section id="contact" className="mt-12">
          <SpotlightCard className="relative overflow-hidden p-7 sm:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-500/15 blur-[90px]" />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="font-mono text-xs font-medium text-orange-400">
                  {t.contact.eyebrow}
                </div>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t.contact.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-400"
                >
                  <Send className="h-4 w-4" />
                  {t.contact.telegramCta}
                </a>

                <a
                  href={cvHref}
                  download={cvFilename}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4 text-orange-400" />
                  {t.hero.cvCta}
                </a>

                <a
                  href={LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-orange-400" />
                  {t.contact.youtubeLabel}
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>

                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  {t.contact.githubLabel}
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 font-mono text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-6">
          <span>{t.footer.builtWith}</span>
          <span>{t.footer.location}</span>
        </div>
      </footer>

      <CommandPalette open={paletteOpen} onClose={closePalette} locale={locale} />
    </div>
  );
}
