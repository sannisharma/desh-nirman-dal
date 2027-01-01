import InformationPage, { informationMetadata } from "@/components/information-pages/info-page";

export const metadata = informationMetadata("vision-mission", "en");

export default function VisionMissionPage() {
  return <InformationPage pageId="vision-mission" language="en" />;
}
