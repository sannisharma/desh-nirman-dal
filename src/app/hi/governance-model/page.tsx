import InformationPage, { informationMetadata } from "@/components/information-pages/info-page";

export const metadata = informationMetadata("governance-model", "hi");

export default function HindiGovernanceModelPage() {
  return <InformationPage pageId="governance-model" language="hi" />;
}
