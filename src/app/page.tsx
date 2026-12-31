import { content } from "@/components/homepage/content";
import { Footer, Hero, Issues, Join, Leadership, Vision } from "@/components/homepage/sections";
import SiteShell from "@/components/homepage/site-shell";

export default function Home() {
  const english = content.en;
  const hindi = content.hi;

  return (
    <SiteShell
      englishCopy={english}
      hindiCopy={hindi}
      englishMain={
        <>
          <Hero copy={english} />
          <Vision copy={english} />
          <Issues copy={english} />
          <Leadership copy={english} />
          <Join copy={english} />
        </>
      }
      hindiMain={
        <>
          <Hero copy={hindi} />
          <Vision copy={hindi} />
          <Issues copy={hindi} />
          <Leadership copy={hindi} />
          <Join copy={hindi} />
        </>
      }
      englishFooter={<Footer copy={english} />}
      hindiFooter={<Footer copy={hindi} />}
    />
  );
}
