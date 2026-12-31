"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { HomeCopy, Language, SectionId } from "./content";
import { homePathForLanguage } from "./language.mjs";
import { Arrow, Brand } from "./primitives";

type HeaderCopy = Pick<HomeCopy, "announcement" | "nav" | "switch" | "menu" | "close">;

interface SiteShellProps {
  language: Language;
  copy: HomeCopy;
  main: ReactNode;
  footer: ReactNode;
}

const navigation: ReadonlyArray<{ id: SectionId; label: keyof HeaderCopy["nav"] }> = [
  { id: "why", label: "why" },
  { id: "vision", label: "vision" },
  { id: "governance", label: "governance" },
  { id: "priorities", label: "priorities" },
  { id: "leadership-transparency", label: "leadership-transparency" },
  { id: "join", label: "join" },
];

function Header({ copy, language }: { copy: HeaderCopy; language: Language }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!menuOpen || !window.matchMedia("(max-width: 980px)").matches) return;
    navigationRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [menuOpen]);

  function closeMenu(destination?: SectionId) {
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
    router.push(homePathForLanguage(nextLanguage), { scroll: false });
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
          <Brand />
          <nav
            ref={navigationRef}
            id="primary-navigation"
            className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
            aria-label={language === "en" ? "Main navigation" : "मुख्य नेविगेशन"}
          >
            {navigation.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => closeMenu(id)}>{copy.nav[label]}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="language-toggle" type="button" onClick={toggleLanguage} aria-label={language === "en" ? "Switch language to Hindi" : "भाषा अंग्रेज़ी में बदलें"}>
              <span aria-hidden="true">文</span>{copy.switch}
            </button>
            <a className="header-join" href="#join">{copy.nav.join}<Arrow diagonal /></a>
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

export default function SiteShell({ language, copy, main, footer }: SiteShellProps) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className={`homepage${language === "hi" ? " homepage--hindi" : ""}`}>
      <Header copy={copy} language={language} />
      <main lang={language}>{main}</main>
      <div lang={language}>{footer}</div>
    </div>
  );
}
