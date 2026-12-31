"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { HomeCopy, Language, SectionId } from "./content";
import { Arrow, Brand } from "./primitives";

type HeaderCopy = Pick<HomeCopy, "announcement" | "nav" | "switch" | "menu" | "close">;

interface SiteShellProps {
  englishCopy: HeaderCopy;
  hindiCopy: HeaderCopy;
  englishMain: ReactNode;
  hindiMain: ReactNode;
  englishFooter: ReactNode;
  hindiFooter: ReactNode;
}

const navigation: ReadonlyArray<{ id: SectionId; label: keyof HeaderCopy["nav"] }> = [
  { id: "vision", label: "vision" },
  { id: "issues", label: "issues" },
  { id: "leadership", label: "leadership" },
  { id: "join", label: "join" },
];

function Header({ copy, language, onLanguageChange }: {
  copy: HeaderCopy;
  language: Language;
  onLanguageChange: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement"><span className="announcement-dot" />{copy.announcement}</div>
      <header className="site-header">
        <div className="header-inner page-shell">
          <Brand />
          <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label={language === "en" ? "Main navigation" : "मुख्य नेविगेशन"}>
            {navigation.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{copy.nav[label]}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="language-toggle" type="button" onClick={onLanguageChange} aria-label={language === "en" ? "हिन्दी में बदलें" : "Switch to English"}>
              <span aria-hidden="true">文</span>{copy.switch}
            </button>
            <a className="header-join" href="#join">{copy.nav.join}<Arrow diagonal /></a>
            <button className="menu-toggle" type="button" aria-label={menuOpen ? copy.close : copy.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default function SiteShell({
  englishCopy,
  hindiCopy,
  englishMain,
  hindiMain,
  englishFooter,
  hindiFooter,
}: SiteShellProps) {
  const [language, setLanguage] = useState<Language>("en");
  const copy = language === "en" ? englishCopy : hindiCopy;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className={`homepage${language === "hi" ? " homepage--hindi" : ""}`}>
      <Header copy={copy} language={language} onLanguageChange={() => setLanguage(language === "en" ? "hi" : "en")} />
      <main>{language === "en" ? englishMain : hindiMain}</main>
      {language === "en" ? englishFooter : hindiFooter}
    </div>
  );
}
