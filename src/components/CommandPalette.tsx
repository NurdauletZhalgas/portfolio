"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Download,
  Globe,
  Play,
  Search,
  Send,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { LINKS, type Locale } from "@/data/content";
import { ROUTES } from "@/lib/site";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

const LABELS: Record<
  Locale,
  {
    placeholder: string;
    empty: string;
    groups: {
      cv: string;
      nav: string;
      links: string;
      lang: string;
    };
    cvRu: string;
    cvEn: string;
    navAbout: string;
    navProjects: string;
    navAi: string;
    navGoals: string;
    navContact: string;
    footerNav: string;
    footerSelect: string;
    footerClose: string;
  }
> = {
  ru: {
    placeholder: "Поиск по разделам, проектам, ссылкам и CV...",
    empty: "Ничего не найдено",
    groups: {
      cv: "Резюме (PDF)",
      nav: "Навигация",
      links: "Внешние ссылки",
      lang: "Язык интерфейса",
    },
    cvRu: "Скачать резюме на русском (PDF)",
    cvEn: "Скачать резюме на английском (PDF)",
    navAbout: "Перейти: Профиль и стек",
    navProjects: "Перейти: Проекты",
    navAi: "Перейти: Работа с AI",
    navGoals: "Перейти: Цели развития",
    navContact: "Перейти: Контакты",
    footerNav: "навигация",
    footerSelect: "выбрать",
    footerClose: "закрыть",
  },
  en: {
    placeholder: "Jump to sections, projects, links, or download CV...",
    empty: "No matching commands",
    groups: {
      cv: "Resume (PDF)",
      nav: "Navigation",
      links: "External Links",
      lang: "Interface Language",
    },
    cvRu: "Download Resume in Russian (PDF)",
    cvEn: "Download Resume in English (PDF)",
    navAbout: "Go to: Profile & Stack",
    navProjects: "Go to: Projects",
    navAi: "Go to: AI Workflow",
    navGoals: "Go to: Goals",
    navContact: "Go to: Contact",
    footerNav: "navigate",
    footerSelect: "select",
    footerClose: "close",
  },
  kz: {
    placeholder: "Бөлімдер, жобалар, сілтемелер және CV іздеу...",
    empty: "Ештеңе табылмады",
    groups: {
      cv: "Түйіндеме (PDF)",
      nav: "Навигация",
      links: "Сілтемелер",
      lang: "Тіл таңдау",
    },
    cvRu: "Түйіндемені жүктеу — RU (PDF)",
    cvEn: "Түйіндемені жүктеу — EN (PDF)",
    navAbout: "Өту: Профиль және стек",
    navProjects: "Өту: Жобалар",
    navAi: "Өту: AI-мен жұмыс",
    navGoals: "Өту: Мақсаттар",
    navContact: "Өту: Байланыс",
    footerNav: "таңдау",
    footerSelect: "ашу",
    footerClose: "жабу",
  },
};

function triggerDownload(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function CommandPalette({
  open,
  onClose,
  locale,
}: CommandPaletteProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const l = LABELS[locale];

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "cv-en",
        group: l.groups.cv,
        label: l.cvEn,
        hint: "1 page · A4",
        keywords: "cv resume pdf download english резюме скачать",
        icon: Download,
        action: () => {
          triggerDownload(
            "/Zhalgas-Nurdaulet-CV-EN.pdf",
            "Zhalgas-Nurdaulet-CV-EN.pdf"
          );
          onClose();
        },
      },
      {
        id: "cv-ru",
        group: l.groups.cv,
        label: l.cvRu,
        hint: "1 page · A4",
        keywords: "cv resume pdf download russian резюме скачать түйіндеме",
        icon: Download,
        action: () => {
          triggerDownload(
            "/Zhalgas-Nurdaulet-CV-RU.pdf",
            "Zhalgas-Nurdaulet-CV-RU.pdf"
          );
          onClose();
        },
      },
      {
        id: "nav-about",
        group: l.groups.nav,
        label: l.navAbout,
        hint: "#about",
        keywords: "about profile education stack aitu gpa профиль стек образование",
        icon: Compass,
        action: () => {
          onClose();
          scrollToHash("#about");
        },
      },
      {
        id: "nav-projects",
        group: l.groups.nav,
        label: l.navProjects,
        hint: "#projects",
        keywords: "projects youtube blast radius mech royale quickbite spendwise проекты",
        icon: Compass,
        action: () => {
          onClose();
          scrollToHash("#projects");
        },
      },
      {
        id: "nav-ai",
        group: l.groups.nav,
        label: l.navAi,
        hint: "#ai-workflow",
        keywords: "ai workflow claude code codex antigravity ии",
        icon: Compass,
        action: () => {
          onClose();
          scrollToHash("#ai-workflow");
        },
      },
      {
        id: "nav-goals",
        group: l.groups.nav,
        label: l.navGoals,
        hint: "#learning",
        keywords: "goals learning roadmap nextjs vercel stripe firebase цели",
        icon: Compass,
        action: () => {
          onClose();
          scrollToHash("#learning");
        },
      },
      {
        id: "nav-contact",
        group: l.groups.nav,
        label: l.navContact,
        hint: "#contact",
        keywords: "contact telegram hire связь контакт",
        icon: Compass,
        action: () => {
          onClose();
          scrollToHash("#contact");
        },
      },
      {
        id: "link-tg",
        group: l.groups.links,
        label: "Telegram (@Al1kaak)",
        hint: "t.me/Al1kaak",
        keywords: "telegram message chat телеграм написать",
        icon: Send,
        action: () => {
          window.open(LINKS.telegram, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-yt",
        group: l.groups.links,
        label: "YouTube — Border Economics",
        hint: "youtube.com",
        keywords: "youtube video channel border economics claude code ютуб канал",
        icon: Play,
        action: () => {
          window.open(LINKS.youtube, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-gh",
        group: l.groups.links,
        label: "GitHub — NurdauletZhalgas",
        hint: "github.com",
        keywords: "github code repos гитхаб",
        icon: ArrowUpRight,
        action: () => {
          window.open(LINKS.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-title-check",
        group: l.groups.links,
        label: "Title Check (demo)",
        hint: "Next.js · Firebase · Stripe · Trigger.dev",
        keywords: "title check demo stripe firebase trigger payment webhook",
        icon: ArrowUpRight,
        action: () => {
          window.open(LINKS.titleCheck, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-blast",
        group: l.groups.links,
        label: "Blast Radius (Buildathon Ohio)",
        hint: "GitHub Repo",
        keywords: "blast radius hackathon python docker sqlglot",
        icon: ArrowUpRight,
        action: () => {
          window.open(LINKS.blastRadius, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-mech",
        group: l.groups.links,
        label: "Mech-Royale-Bot (Buildathon Ohio)",
        hint: "GitHub Repo",
        keywords: "mech royale bot hackathon python docker",
        icon: ArrowUpRight,
        action: () => {
          window.open(LINKS.mechRoyale, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "lang-ru",
        group: l.groups.lang,
        label: "Русский (RU)",
        hint: locale === "ru" ? "Active" : "",
        keywords: "language russian русский язык ru",
        icon: Globe,
        action: () => {
          router.push(ROUTES.ru.path, { scroll: false });
          onClose();
        },
      },
      {
        id: "lang-en",
        group: l.groups.lang,
        label: "English (EN)",
        hint: locale === "en" ? "Active" : "",
        keywords: "language english английский язык en",
        icon: Globe,
        action: () => {
          router.push(ROUTES.en.path, { scroll: false });
          onClose();
        },
      },
      {
        id: "lang-kz",
        group: l.groups.lang,
        label: "Қазақша (KZ)",
        hint: locale === "kz" ? "Active" : "",
        keywords: "language kazakh казахский қазақша тіл kz",
        icon: Globe,
        action: () => {
          router.push(ROUTES.kz.path, { scroll: false });
          onClose();
        },
      },
    ],
    [l, locale, onClose, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep the highlighted command visible while moving with the arrow keys.
  useEffect(() => {
    dialogRef.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  // Lock page scroll while open and give focus back to the opener on close.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("input, button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && e.target === inputRef.current && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  // Group items preserving order
  const groups: { name: string; entries: { item: CommandItem; flatIndex: number }[] }[] = [];
  filtered.forEach((item, idx) => {
    const last = groups[groups.length - 1];
    if (last && last.name === item.group) {
      last.entries.push({ item, flatIndex: idx });
    } else {
      groups.push({ name: item.group, entries: [{ item, flatIndex: idx }] });
    }
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={l.placeholder}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/12 bg-[#0E1018] shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-orange-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={l.placeholder}
            aria-label={l.placeholder}
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md p-1 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-300"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto p-2">
          {groups.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-400">
              {l.empty}
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.name} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {group.name}
                </div>
                <div className="space-y-0.5">
                  {group.entries.map(({ item, flatIndex }) => {
                    const Icon = item.icon;
                    const active = flatIndex === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-active={active || undefined}
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onFocus={() => setActiveIndex(flatIndex)}
                        onClick={item.action}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? "bg-orange-500/15 text-white"
                            : "text-zinc-300 hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? "text-orange-400" : "text-zinc-400"
                            }`}
                          />
                          <span className="font-medium">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span className="font-mono text-[11px] text-zinc-400">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#0A0C12] px-4 py-2 font-mono text-[11px] text-zinc-400">
          <div className="flex items-center gap-3">
            <span>↑↓ {l.footerNav}</span>
            <span>↵ {l.footerSelect}</span>
          </div>
          <span>ESC {l.footerClose}</span>
        </div>
      </div>
    </div>
  );
}
