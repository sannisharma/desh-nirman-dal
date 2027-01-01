import InformationPage, { informationMetadata } from "@/components/information-pages/info-page";

export const metadata = informationMetadata("vision-mission", "hi");

export default function HindiVisionMissionPage() {
  return <InformationPage pageId="vision-mission" language="hi" />;
}
