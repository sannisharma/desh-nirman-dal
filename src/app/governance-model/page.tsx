import InformationPage, { informationMetadata } from "@/components/information-pages/info-page";

export const metadata = informationMetadata("governance-model", "en");

export default function GovernanceModelPage() {
  return <InformationPage pageId="governance-model" language="en" />;
}
