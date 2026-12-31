import type { ReactNode } from "react";
import type { HomeCopy, IssueIconName, Principle } from "./content";
import { Arrow, Brand, Emblem, Eyebrow } from "./primitives";

const issueIconPaths: Record<IssueIconName, ReactNode> = {
  opportunity: <><path d="m5 16.5 5-4.5 3.2 2.5L19 8" /><path d="M14.5 8H19v4.5M4 20h16" /></>,
  services: <><path d="M4 20h16M6 20V9l6-4 6 4v11" /><path d="M9 20v-6h6v6M9 10h.01M15 10h.01" /></>,
  trust: <><path d="m12 3 7 3v5c0 4.5-2.8 7.6-7 10-4.2-2.4-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  future: <><path d="M12 21c-4.5-3-7-6.7-7-11a7 7 0 0 1 14 0c0 4.3-2.5 8-7 11Z" /><path d="M12 20V9m0 5c-2.2 0-3.6-1.1-4.4-3M12 12c2 0 3.3-1 4.2-2.7" /></>,
};

function PrincipleList({ items }: { items: Principle[] }) {
  return (
    <div className="principles-list">
      {items.map((item, index) => (
        <article className="principle" key={item.title}>
          <span className="principle-number">0{index + 1}</span>
          <div><h3>{item.title}</h3><p>{item.body}</p></div>
          <span className="principle-arrow"><Arrow diagonal /></span>
        </article>
      ))}
    </div>
  );
}

export function Hero({ copy }: { copy: HomeCopy }) {
  return (
    <section className="hero page-shell" id="top" tabIndex={-1}>
      <div className="hero-copy">
        <Eyebrow>{copy.heroEyebrow}</Eyebrow>
        <h1>{copy.heroTitle}</h1>
        <p className="hero-description">{copy.heroText}</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#priorities">{copy.heroAgendaCta}<Arrow /></a>
          <a className="text-link" href="#join">{copy.heroJoinCta}<Arrow /></a>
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
          <span><strong>{copy.visual}</strong><small>INDIA · 2027</small></span>
        </div>
        <div className="art-index">01 <span /> 07</div>
      </div>
      <div className="hero-bottom-line"><span>01 / 07</span><span className="bottom-line" /><span>India, in progress</span></div>
    </section>
  );
}

export function WhySection({ copy }: { copy: HomeCopy }) {
  return (
    <section className="why-section" id="why" tabIndex={-1}>
      <div className="page-shell why-layout">
        <div className="why-index"><span>01</span><span className="why-index-rule" /><span>PEOPLE · PUBLIC SERVICE</span></div>
        <div className="why-copy">
          <Eyebrow>{copy.whyEyebrow}</Eyebrow>
          <h2>{copy.whyTitle}</h2>
          <p className="section-intro">{copy.whyText}</p>
        </div>
        <div className="why-note"><span className="why-note-mark">✳</span><p>PROFESSIONAL EXPERIENCE<br />+ CITIZEN PARTICIPATION</p></div>
      </div>
    </section>
  );
}

export function VisionMissionSection({ copy }: { copy: HomeCopy }) {
  return (
    <section className="vision-section" id="vision" tabIndex={-1}>
      <div className="page-shell vision-grid">
        <article className="vision-copy-card">
          <Eyebrow>{copy.visionEyebrow}</Eyebrow>
          <h2>{copy.visionTitle}</h2>
          <p className="section-intro">{copy.visionText}</p>
        </article>
        <article className="mission-card">
          <div className="mission-card-top"><span>IRP <span className="mission-star">✳</span></span><span>03 — 07</span></div>
          <div className="mission-card-content">
            <Eyebrow light>{copy.missionEyebrow}</Eyebrow>
            <h3>{copy.missionTitle}</h3>
            <p>{copy.missionText}</p>
          </div>
          <div className="mission-card-bottom"><span className="tricolor-rule"><i /><i /><i /></span><span>PEOPLE · PURPOSE · PROGRESS</span></div>
        </article>
      </div>
    </section>
  );
}

export function GovernanceSection({ copy }: { copy: HomeCopy }) {
  return (
    <section className="governance-section" id="governance" tabIndex={-1}>
      <div className="page-shell">
        <div className="section-heading section-heading--wide">
          <Eyebrow>{copy.governanceEyebrow}</Eyebrow>
          <div className="issues-heading-row"><h2>{copy.governanceTitle}</h2><p className="section-intro">{copy.governanceText}</p></div>
        </div>
        <div className="governance-grid">
          {copy.governancePrinciples.map((principle, index) => (
            <article className="governance-card" key={principle.title}>
              <span className="governance-number">0{index + 1}</span>
              <span className="governance-accent" />
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PrioritiesSection({ copy }: { copy: HomeCopy }) {
  return (
    <section className="issues-section" id="priorities" tabIndex={-1}>
      <div className="page-shell">
        <div className="section-heading section-heading--wide">
          <Eyebrow>{copy.prioritiesEyebrow}</Eyebrow>
          <div className="issues-heading-row"><h2>{copy.prioritiesTitle}</h2><p className="section-intro">{copy.prioritiesText}</p></div>
        </div>
        <div className="policy-status" aria-label={copy.policyDisclaimer}>
          <span className="status-label">{copy.statuses.proposedPriority}</span>
          <span className="status-label status-label--muted">{copy.statuses.underDevelopment}</span>
          <p>{copy.policyDisclaimer}</p>
        </div>
        <div className="issues-grid">
          {copy.priorities.map((priority, index) => (
            <article className="issue-card" key={priority.icon}>
              <div className="issue-card-top">
                <span className="issue-number">0{index + 1}</span>
                <svg className="issue-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{issueIconPaths[priority.icon]}</svg>
              </div>
              <h3>{priority.title}</h3>
              <p>{priority.body}</p>
              <div className="issue-card-bottom"><span className="issue-accent" />{copy.statuses.proposedPriority}</div>
            </article>
          ))}
        </div>
        <p className="publication-note"><span className="publication-dot" />
          <span className="status-label status-label--quiet">{copy.statuses.comingSoon}</span>{copy.comingSoonText}
        </p>
      </div>
    </section>
  );
}

export function LeadershipTransparencySection({ copy }: { copy: HomeCopy }) {
  return (
    <section className="leadership-section" id="leadership-transparency" tabIndex={-1}>
      <div className="page-shell leadership-transparency-layout">
        <article className="leadership-panel">
          <div className="leadership-panel-icon" aria-hidden="true"><Emblem /></div>
          <Eyebrow>{copy.leadershipEyebrow}</Eyebrow>
          <h2>{copy.leadershipTitle}</h2>
          <p className="section-intro">{copy.leadershipText}</p>
          <PrincipleList items={copy.leadershipPrinciples} />
          <p className="publication-note publication-note--panel">
            <span className="status-label status-label--light">{copy.statuses.awaitingPublication}</span>{copy.profilesNote}
          </p>
        </article>
        <aside className="transparency-panel">
          <span className="transparency-symbol" aria-hidden="true">✳</span>
          <Eyebrow light>{copy.transparencyEyebrow}</Eyebrow>
          <h2>{copy.transparencyTitle}</h2>
          <p>{copy.transparencyText}</p>
          <div className="transparency-status">
            <span className="status-label status-label--light">{copy.statuses.awaitingPublication}</span>
            <span>{copy.disclosuresNote}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function JoinSection({ copy }: { copy: HomeCopy }) {
  return (
    <section className="join-section" id="join" tabIndex={-1}>
      <div className="page-shell">
        <div className="join-panel">
          <div className="join-orbit join-orbit--one" /><div className="join-orbit join-orbit--two" />
          <div className="join-content">
            <Eyebrow light>{copy.joinEyebrow}</Eyebrow>
            <h2>{copy.joinTitle}</h2>
            <p>{copy.joinText}</p>
            <a className="button button--light" href="#governance">{copy.joinCta}<Arrow /></a>
            <p className="join-notice">{copy.joinNotice}</p>
          </div>
          <div className="join-mark"><Emblem /><span>BHARAT<br />TOGETHER</span></div>
        </div>
      </div>
    </section>
  );
}

export function HomepageFooter({ copy }: { copy: HomeCopy }) {
  return (
    <footer className="site-footer" id="contact-info" tabIndex={-1}>
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand-group"><Brand footer /><p>{copy.footerLine}</p></div>
          <div className="footer-links">
            <p className="footer-label">{copy.nav.why}</p>
            <a href="#why">{copy.nav.why}<Arrow diagonal /></a>
            <a href="#vision">{copy.nav.vision}<Arrow diagonal /></a>
            <a href="#governance">{copy.nav.governance}<Arrow diagonal /></a>
          </div>
          <div className="footer-links">
            <p className="footer-label">{copy.nav.priorities}</p>
            <a href="#priorities">{copy.nav.priorities}<Arrow diagonal /></a>
            <a href="#leadership-transparency">{copy.footerTransparency}<Arrow diagonal /></a>
            <a href="#join">{copy.nav.join}<Arrow diagonal /></a>
          </div>
        </div>
        <div className="footer-contact-note">
          <span className="status-label status-label--quiet">{copy.statuses.awaitingPublication}</span>
          <p><strong>{copy.footerContact}:</strong> {copy.footerContactNote}</p>
        </div>
        <div className="footer-bottom"><span>{copy.copyright}</span><a href="#top">{copy.footerTop}<Arrow diagonal /></a></div>
      </div>
    </footer>
  );
}
