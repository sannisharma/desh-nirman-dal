import type { ReactNode } from "react";

export function Emblem() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 30.5c5.3-1.4 9.1-5.1 11.4-11.1 2 4.1 4.9 6.8 8.6 8.2" stroke="#dc9256" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M14 34c6.9-1 13.6-1 20 0" stroke="#668c70" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="25.4" cy="14.6" r="2.2" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Brand({ footer = false, href = "#top" }: { footer?: boolean; href?: string }) {
  return (
    <a className={`brand${footer ? " brand--footer" : ""}`} href={href} aria-label="India Reform Party — home">
      <Emblem />
      <span className="brand-copy">
        <span className="brand-name">India Reform Party</span>
        <span className="brand-hindi" lang="hi">भारत सुधार पार्टी</span>
      </span>
    </a>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  const path = diagonal ? "M5 15 15 5M6 5h9v9" : "M3.5 10h12m-5-5 5 5-5 5";
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <path d={path} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>
      <span className="eyebrow-rule" />{children}
    </p>
  );
}
