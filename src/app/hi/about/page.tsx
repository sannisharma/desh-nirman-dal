import InformationPage, { informationMetadata } from "@/components/information-pages/info-page";

export const metadata = informationMetadata("about", "hi");

export default function HindiAboutPage() {
  return <InformationPage pageId="about" language="hi" />;
}
