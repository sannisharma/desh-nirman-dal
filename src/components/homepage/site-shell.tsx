"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { HomeCopy, Language, SectionId } from "./content";
import { homePathForLanguage } from "./language.mjs";
import { Arrow, Brand } from "./primitives";

type HeaderCopy = Pick<HomeCopy, "announcement" | "nav" | "switch" | "menu" | "close">;
export interface SiteNavigationItem {
  id: string;
  href: string;
  label: string;
  current?: boolean;
}

interface SiteShellProps {
  language: Language;
  copy: HomeCopy;
  main: ReactNode;
  footer: ReactNode;
  navigationItems?: SiteNavigationItem[];
  languagePaths?: Record<Language, string>;
  joinHref?: string;
}

const homeNavigation: ReadonlyArray<{ id: SectionId; label: keyof HeaderCopy["nav"] }> = [
  { id: "why", label: "why" },
  { id: "vision", label: "vision" },
  { id: "governance", label: "governance" },
  { id: "priorities", label: "priorities" },
  { id: "leadership-transparency", label: "leadership-transparency" },
  { id: "join", label: "join" },
];

function Header({
  copy,
  language,
  navigationItems,
  languagePaths,
  joinHref,
}: {
  copy: HeaderCopy;
  language: Language;
  navigationItems?: SiteNavigationItem[];
  languagePaths?: Record<Language, string>;
  joinHref?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!menuOpen || !window.matchMedia("(max-width: 980px)").matches) return;
    navigationRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [menuOpen]);

  function closeMenu(destination?: string) {
    setMenuOpen(false);

    if (destination) {
      requestAnimationFrame(() => document.getElementById(destination)?.focus());
      return;
    }

    menuButtonRef.current?.focus();
  }

  function toggleLanguage() {
    const nextLanguage: Language = language === "en" ? "hi" : "en";
    setMenuOpen(false);
    router.push(languagePaths?.[nextLanguage] ?? homePathForLanguage(nextLanguage), { scroll: false });
  }

  function handleHeaderKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (!menuOpen || event.key !== "Escape") return;
    event.preventDefault();
    closeMenu();
  }

  return (
    <>
      <div className="announcement" lang={language}>
        <span className="announcement-dot" />{copy.announcement}
      </div>
      <header className="site-header" lang={language} onKeyDown={handleHeaderKeyDown}>
        <div className="header-inner page-shell">
          <Brand href={language === "en" ? "/" : "/hi"} />
          <nav
            ref={navigationRef}
            id="primary-navigation"
            className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
            aria-label={language === "en" ? "Main navigation" : "मुख्य नेविगेशन"}
          >
            {navigationItems
              ? navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  onClick={() => closeMenu(item.href.startsWith("#") ? item.href.slice(1) : undefined)}
                >
                  {item.label}
                </a>
              ))
              : homeNavigation.map(({ id, label }) => (
                <a key={id} href={`#${id}`} onClick={() => closeMenu(id)}>{copy.nav[label]}</a>
              ))}
          </nav>
          <div className="header-actions">
            <button className="language-toggle" type="button" onClick={toggleLanguage} aria-label={language === "en" ? "Switch language to Hindi" : "भाषा अंग्रेज़ी में बदलें"}>
              <span aria-hidden="true">文</span>{copy.switch}
            </button>
            <a className="header-join" href={joinHref ?? "#join"}>{copy.nav.join}<Arrow diagonal /></a>
            <button
              ref={menuButtonRef}
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? copy.close : copy.menu}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)}
            >
              <span aria-hidden="true" /><span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default function SiteShell({ language, copy, main, footer, navigationItems, languagePaths, joinHref }: SiteShellProps) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className={`homepage${language === "hi" ? " homepage--hindi" : ""}`}>
      <Header copy={copy} language={language} navigationItems={navigationItems} languagePaths={languagePaths} joinHref={joinHref} />
      <main lang={language}>{main}</main>
      <div lang={language}>{footer}</div>
    </div>
  );
}
