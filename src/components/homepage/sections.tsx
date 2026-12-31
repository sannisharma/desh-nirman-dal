import type { ReactNode } from "react";
import type { HomeCopy, IssueIconName } from "./content";
import { Arrow, Brand, Emblem, Eyebrow } from "./primitives";

export function Hero({ copy }: { copy: HomeCopy }) {
  return (
    <section className="hero page-shell" id="top" tabIndex={-1}>
      <div className="hero-copy">
        <Eyebrow>{copy.heroEyebrow}</Eyebrow>
        <h1>{copy.heroTitle}</h1>
        <p className="hero-description">{copy.heroText}</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#vision">{copy.explore}<Arrow /></a>
          <a className="text-link" href="#join">{copy.joinLink}<Arrow /></a>
        </div>
        <div className="hero-footnote"><span className="tricolor-rule"><i /><i /><i /></span>{copy.visualSub}</div>
      </div>
      <div className="hero-art" role="img" aria-label={copy.visual}>
        <div className="art-grid" /><div className="art-sun" />
        <div className="art-orbit art-orbit--one" /><div className="art-orbit art-orbit--two" />
        <div className="art-horizon art-horizon--back" /><div className="art-horizon art-horizon--front" />
        <div className="art-path" /><div className="art-marker"><span /><span /><span /></div>
        <div className="art-caption">
          <span className="art-caption-mark"><Emblem /></span>
          <span><strong>{copy.visual}</strong><small>INDIA · 2026</small></span>
        </div>
        <div className="art-index">01 <span /> 04</div>
      </div>
      <div className="hero-bottom-line"><span>01 / 04</span><span className="bottom-line" /><span>India, in progress</span></div>
    </section>
  );
}

export function Vision({ copy }: { copy: HomeCopy }) {
  return (
    <section className="vision-section" id="vision" tabIndex={-1}>
      <div className="page-shell vision-grid">
        <div className="section-heading">
          <Eyebrow>{copy.visionLabel}</Eyebrow>
          <h2>{copy.visionTitle}</h2>
          <p className="section-intro">{copy.visionText}</p>
        </div>
        <article className="mission-card">
          <div className="mission-card-top"><span>IRP <span className="mission-star">✳</span></span><span>02 — 04</span></div>
          <div className="mission-card-content">
            <Eyebrow light>{copy.missionLabel}</Eyebrow>
            <h3>{copy.missionTitle}</h3>
            <p>{copy.missionText}</p>
          </div>
          <div className="mission-card-bottom"><span className="tricolor-rule"><i /><i /><i /></span><span>PEOPLE · PURPOSE · PROGRESS</span></div>
        </article>
      </div>
    </section>
  );
}

const issueIconPaths: Record<IssueIconName, ReactNode> = {
  opportunity: <><path d="m5 16.5 5-4.5 3.2 2.5L19 8" /><path d="M14.5 8H19v4.5M4 20h16" /></>,
  services: <><path d="M4 20h16M6 20V9l6-4 6 4v11" /><path d="M9 20v-6h6v6M9 10h.01M15 10h.01" /></>,
  trust: <><path d="m12 3 7 3v5c0 4.5-2.8 7.6-7 10-4.2-2.4-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  future: <><path d="M12 21c-4.5-3-7-6.7-7-11a7 7 0 0 1 14 0c0 4.3-2.5 8-7 11Z" /><path d="M12 20V9m0 5c-2.2 0-3.6-1.1-4.4-3M12 12c2 0 3.3-1 4.2-2.7" /></>,
};

export function Issues({ copy }: { copy: HomeCopy }) {
  return (
    <section className="issues-section" id="issues" tabIndex={-1}>
      <div className="page-shell">
        <div className="section-heading section-heading--wide">
          <Eyebrow>{copy.issuesLabel}</Eyebrow>
          <div className="issues-heading-row"><h2>{copy.issuesTitle}</h2><p className="section-intro">{copy.issuesIntro}</p></div>
        </div>
        <div className="issues-grid">
          {copy.issues.map((issue, index) => (
            <article className="issue-card" key={issue.icon}>
              <div className="issue-card-top">
                <span className="issue-number">0{index + 1}</span>
                <svg className="issue-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{issueIconPaths[issue.icon]}</svg>
              </div>
              <h3>{issue.title}</h3><p>{issue.body}</p>
              <div className="issue-card-bottom"><span className="issue-accent" />{issue.tag}</div>
            </article>
          ))}
        </div>
        <p className="policy-note"><span>i</span>{copy.policyNote}</p>
      </div>
    </section>
  );
}

export function Leadership({ copy }: { copy: HomeCopy }) {
  return (
    <section className="leadership-section" id="leadership" tabIndex={-1}>
      <div className="page-shell leadership-layout">
        <div className="leadership-main">
          <Eyebrow>{copy.principlesLabel}</Eyebrow>
          <h2>{copy.principlesTitle}</h2>
          <p className="section-intro">{copy.principlesIntro}</p>
          <div className="principles-list">
            {copy.principles.map((principle, index) => (
              <article className="principle" key={principle.title}>
                <span className="principle-number">0{index + 1}</span>
                <div><h3>{principle.title}</h3><p>{principle.body}</p></div>
                <span className="principle-arrow"><Arrow diagonal /></span>
              </article>
            ))}
          </div>
        </div>
        <aside className="eligibility-card">
          <div className="eligibility-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none"><path d="M24 5 42 15v18L24 43 6 33V15L24 5Z" stroke="currentColor" strokeWidth="1.4" /><path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
          </div>
          <Eyebrow light>{copy.principlesLabel}</Eyebrow>
          <h3>{copy.eligibilityTitle}</h3>
          <p className="eligibility-body">{copy.eligibilityText}</p>
          <div className="eligibility-note"><span>✳</span>{copy.eligibilityNote}</div>
        </aside>
      </div>
    </section>
  );
}

export function Join({ copy }: { copy: HomeCopy }) {
  return (
    <section className="join-section" id="join" tabIndex={-1}>
      <div className="page-shell">
        <div className="join-panel">
          <div className="join-orbit join-orbit--one" /><div className="join-orbit join-orbit--two" />
          <div className="join-content">
            <Eyebrow light>{copy.joinLabel}</Eyebrow>
            <h2>{copy.joinTitle}</h2><p>{copy.joinText}</p>
            <a className="button button--light" href="#leadership">{copy.joinCta}<Arrow /></a>
          </div>
          <div className="join-mark"><Emblem /><span>BHARAT<br />TOGETHER</span></div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ copy }: { copy: HomeCopy }) {
  return (
    <footer className="site-footer" id="transparency" tabIndex={-1}>
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand-group"><Brand footer /><p>{copy.footerLine}</p></div>
          <div className="footer-links">
            <p className="footer-label">{copy.transparencyLabel}</p>
            <a href="#join">{copy.contact}<Arrow diagonal /></a>
            <a href="#transparency">{copy.transparency}<Arrow diagonal /></a>
          </div>
          <a className="back-to-top" href="#top">{copy.top}<span><Arrow diagonal /></span></a>
        </div>
        <div className="transparency-note"><span className="transparency-dot" /><p>{copy.transparencyText}</p></div>
        <div className="footer-bottom"><span>{copy.copyright}</span><span>भारत · INDIA</span></div>
      </div>
    </footer>
  );
}
