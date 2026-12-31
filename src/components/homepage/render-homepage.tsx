import type { Language } from "./content";
import { content } from "./content";
import {
  GovernanceSection,
  Hero,
  HomepageFooter,
  JoinSection,
  LeadershipTransparencySection,
  PrioritiesSection,
  VisionMissionSection,
  WhySection,
} from "./sections";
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
          <WhySection copy={copy} />
          <VisionMissionSection copy={copy} />
          <GovernanceSection copy={copy} />
          <PrioritiesSection copy={copy} />
          <LeadershipTransparencySection copy={copy} />
          <JoinSection copy={copy} />
        </>
      }
      footer={<HomepageFooter copy={copy} />}
    />
  );
}
