import type { Metadata } from "next";
import { content as homepageContent } from "@/components/homepage/content";
import { Arrow, Brand, Eyebrow } from "@/components/homepage/primitives";
import SiteShell from "@/components/homepage/site-shell";
import type { InformationPageId } from "./content";
import { informationPages, informationSiteCopy, localizedPaths } from "./content";

export function informationMetadata(pageId: InformationPageId, language: "en" | "hi"): Metadata {
  const page = informationPages[language][pageId];
  return {
    title: `${page.title} | ${language === "en" ? "India Reform Party" : "भारत सुधार पार्टी"}`,
    description: page.introduction,
  };
}

export default function InformationPage({ pageId, language }: { pageId: InformationPageId; language: "en" | "hi" }) {
  const page = informationPages[language][pageId];
  const siteCopy = informationSiteCopy[language];
  const paths = localizedPaths[pageId];
  const navigationItems = siteCopy.navigation.map((item) => ({
    ...item,
    current: item.id === pageId,
  }));

  const footer = (
    <footer className="site-footer info-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand-group">
            <Brand footer href={language === "en" ? "/" : "/hi"} />
            <p>{siteCopy.footerDescription}</p>
          </div>
          <div className="footer-links">
            <p className="footer-label">{language === "en" ? "Explore" : "और जानें"}</p>
            {siteCopy.navigation.slice(0, 4).map((item) => (
              <a href={item.href} key={item.id}>{item.label}<Arrow diagonal /></a>
            ))}
          </div>
          <a className="info-footer-top" href="#page-top">{siteCopy.footerTop}<Arrow diagonal /></a>
        </div>
        <div className="footer-contact-note">
          <span className="status-label status-label--quiet">{homepageContent[language].statuses.awaitingPublication}</span>
          <p><strong>{siteCopy.contactLabel}:</strong> {siteCopy.contactNotice}</p>
        </div>
        <div className="footer-bottom"><span>{homepageContent[language].copyright}</span><span>भारत · INDIA</span></div>
      </div>
    </footer>
  );

  return (
    <SiteShell
      language={language}
      copy={homepageContent[language]}
      navigationItems={navigationItems}
      languagePaths={paths}
      joinHref={language === "en" ? "/#join" : "/hi#join"}
      main={(
        <article className="information-page page-shell" id="page-top">
          <nav className="breadcrumbs" aria-label={language === "en" ? "Breadcrumb" : "पृष्ठ क्रम"}>
            <ol>
              {page.breadcrumbs.map((crumb, index) => {
                const isCurrent = index === page.breadcrumbs.length - 1;
                return (
                  <li key={crumb.href}>
                    {isCurrent ? <span aria-current="page">{crumb.label}</span> : <a href={crumb.href}>{crumb.label}</a>}
                    {!isCurrent && <span className="breadcrumb-separator" aria-hidden="true">/</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
          <header className="information-page-heading">
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1>{page.title}</h1>
            <p className="information-page-intro">{page.introduction}</p>
          </header>
          <div className="information-page-sections">
            {page.sections.map((section, index) => (
              <section className="information-section" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
                <div className="information-section-index">0{index + 1}</div>
                <div className="information-section-body">
                  <h2 id={`${section.id}-heading`}>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.points && (
                    <div className="information-points">
                      {section.points.map((point, pointIndex) => (
                        <article className="information-point" key={point.heading}>
                          <span className="information-point-index">{String(pointIndex + 1).padStart(2, "0")}</span>
                          <div><h3>{point.heading}</h3><p>{point.body}</p></div>
                        </article>
                      ))}
                    </div>
                  )}
                  {section.emphasis && <p className="information-emphasis">{section.emphasis}</p>}
                </div>
              </section>
            ))}
          </div>
        </article>
      )}
      footer={footer}
    />
  );
}
