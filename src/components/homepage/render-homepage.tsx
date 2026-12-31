import type { Language } from "./content";
import { content } from "./content";
import { Footer, Hero, Issues, Join, Leadership, Vision } from "./sections";
import SiteShell from "./site-shell";

export default function RenderHomepage({ language }: { language: Language }) {
  const copy = content[language];

  return (
    <SiteShell
      language={language}
      copy={copy}
      main={
        <>
          <Hero copy={copy} />
          <Vision copy={copy} />
          <Issues copy={copy} />
          <Leadership copy={copy} />
          <Join copy={copy} />
        </>
      }
      footer={<Footer copy={copy} />}
    />
  );
}
