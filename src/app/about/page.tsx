import InformationPage, { informationMetadata } from "@/components/information-pages/info-page";

export const metadata = informationMetadata("about", "en");

export default function AboutPage() {
  return <InformationPage pageId="about" language="en" />;
}
