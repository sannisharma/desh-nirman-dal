export type Language = "en" | "hi";
export type SectionId = "vision" | "issues" | "leadership" | "join";
export type IssueIconName = "opportunity" | "services" | "trust" | "future";

export interface Issue {
  title: string;
  body: string;
  tag: string;
  icon: IssueIconName;
}

export interface Principle {
  title: string;
  body: string;
}

export interface HomeCopy {
  announcement: string;
  nav: Record<SectionId, string>;
  switch: string;
  menu: string;
  close: string;
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  explore: string;
  joinLink: string;
  visual: string;
  visualSub: string;
  visionLabel: string;
  visionTitle: string;
  visionText: string;
  missionLabel: string;
  missionTitle: string;
  missionText: string;
  issuesLabel: string;
  issuesTitle: string;
  issuesIntro: string;
  policyNote: string;
  issues: Issue[];
  principlesLabel: string;
  principlesTitle: string;
  principlesIntro: string;
  principles: Principle[];
  eligibilityTitle: string;
  eligibilityText: string;
  eligibilityNote: string;
  joinLabel: string;
  joinTitle: string;
  joinText: string;
  joinCta: string;
  transparencyLabel: string;
  transparencyText: string;
  footerLine: string;
  contact: string;
  transparency: string;
  top: string;
  copyright: string;
}

export const content: Record<Language, HomeCopy> = {
  en: {
    announcement: "A proposed national initiative for a better India",
    nav: { vision: "Our vision", issues: "The issues", leadership: "Leadership", join: "Join us" },
    switch: "हिन्दी", menu: "Open navigation", close: "Close navigation",
    heroEyebrow: "A new chapter in public life", heroTitle: "A better India is built, together.",
    heroText: "India Reform Party is a proposed national initiative rooted in the belief that progress begins when every voice counts and public service works for everyone.",
    explore: "Explore our vision", joinLink: "Be part of the conversation", visual: "Progress, by participation", visualSub: "Many voices. A shared future.",
    visionLabel: "Why we’re here", visionTitle: "Good governance should be felt in everyday life.",
    visionText: "We imagine an India where opportunity is within reach, public institutions earn trust, and decisions are shaped with the people they affect.",
    missionLabel: "Our mission", missionTitle: "Turn shared aspirations into practical, people-first action.",
    missionText: "Listen widely. Set clear priorities. Measure what matters. Keep public life open, accountable and focused on outcomes that improve lives.",
    issuesLabel: "The work ahead", issuesTitle: "Start with the things that shape daily life.",
    issuesIntro: "These are proposed priorities for public discussion—not final policy. Lasting solutions begin by listening, testing what works and being honest about results.",
    policyNote: "Proposed priorities for discussion; detailed policies will follow public consultation.",
    issues: [
      { title: "Opportunity & livelihoods", body: "Connect learning to real opportunities, back local enterprise and make it easier for people to build secure livelihoods.", tag: "Dignity through work", icon: "opportunity" },
      { title: "Public services that deliver", body: "Make essential services easier to access, set clear service standards and track delivery where people can see it.", tag: "Reliable, accessible services", icon: "services" },
      { title: "Trust & accountability", body: "Support open decision-making, responsible use of public resources and meaningful ways for communities to be heard.", tag: "Institutions people trust", icon: "trust" },
      { title: "A future-ready India", body: "Pair sustainable growth with resilient communities, cleaner surroundings and thoughtful use of technology.", tag: "Progress that lasts", icon: "future" },
    ],
    principlesLabel: "The standard we set", principlesTitle: "Leadership is a responsibility, not a privilege.",
    principlesIntro: "We believe public leadership should be earned through service and guided by values that hold up to scrutiny.",
    principles: [
      { title: "Constitution first", body: "Respect democratic institutions, equal dignity and the rule of law." },
      { title: "Integrity in action", body: "Be truthful, disclose interests and use public resources responsibly." },
      { title: "Listen before leading", body: "Make space for disagreement and include the people most affected." },
      { title: "Service over status", body: "Put public outcomes ahead of personal recognition or advantage." },
    ],
    eligibilityTitle: "Who can take part?", eligibilityText: "People who share democratic, constitutional values and are ready to contribute with integrity, respect and a spirit of service are welcome in this conversation. Any formal membership or leadership criteria will be published clearly once established.", eligibilityNote: "A proposed starting point — not a formal membership policy.",
    joinLabel: "Your voice belongs here", joinTitle: "Change is stronger when more people shape it.", joinText: "India’s future is a shared responsibility. Bring your questions, experience and ideas as this initiative takes shape.", joinCta: "Read our principles",
    transparencyLabel: "Built in the open", transparencyText: "This is a proposed initiative. Its formal structure, participation process and policies are being developed and will be shared transparently as they are confirmed. A public contact channel will be published once established.",
    footerLine: "Ideas for a more capable, accountable and inclusive India.", contact: "Contact & participation", transparency: "Transparency", top: "Back to top", copyright: "© 2026 India Reform Party initiative. All rights reserved.",
  },
  hi: {
    announcement: "बेहतर भारत के लिए एक प्रस्तावित राष्ट्रीय पहल",
    nav: { vision: "हमारी दृष्टि", issues: "प्रमुख मुद्दे", leadership: "नेतृत्व", join: "हमसे जुड़ें" },
    switch: "English", menu: "नेविगेशन खोलें", close: "नेविगेशन बंद करें",
    heroEyebrow: "जनजीवन में एक नया अध्याय", heroTitle: "बेहतर भारत, मिलकर बनाएँ।",
    heroText: "भारत सुधार पार्टी एक प्रस्तावित राष्ट्रीय पहल है। हमारा विश्वास है कि प्रगति तब शुरू होती है जब हर आवाज़ को महत्व मिले और जनसेवा सभी के लिए काम करे।",
    explore: "हमारी दृष्टि जानें", joinLink: "इस संवाद का हिस्सा बनें", visual: "भागीदारी से प्रगति", visualSub: "अनेक आवाज़ें। साझा भविष्य।",
    visionLabel: "हमारा उद्देश्य", visionTitle: "सुशासन का असर रोज़मर्रा की ज़िंदगी में दिखना चाहिए।",
    visionText: "हम ऐसे भारत की कल्पना करते हैं जहाँ अवसर सबकी पहुँच में हों, सार्वजनिक संस्थानों पर भरोसा हो और निर्णय उन लोगों के साथ मिलकर लिए जाएँ जिन पर उनका असर पड़ता है।",
    missionLabel: "हमारा ध्येय", missionTitle: "साझी आकांक्षाओं को जनहित के व्यावहारिक कदमों में बदलना।",
    missionText: "सबकी सुनें। स्पष्ट प्राथमिकताएँ तय करें। ज़रूरी परिणामों को मापें। जनजीवन को खुला, जवाबदेह और जीवन बेहतर बनाने वाले कामों पर केंद्रित रखें।",
    issuesLabel: "आगे का काम", issuesTitle: "रोज़मर्रा की ज़िंदगी से जुड़े मुद्दों से शुरुआत।",
    issuesIntro: "ये सार्वजनिक चर्चा के लिए प्रस्तावित प्राथमिकताएँ हैं, अंतिम नीतियाँ नहीं। टिकाऊ समाधान सुनने, कारगर तरीकों को परखने और परिणामों के प्रति ईमानदार रहने से शुरू होते हैं।",
    policyNote: "प्रस्तावित प्राथमिकताएँ; विस्तृत नीतियाँ सार्वजनिक परामर्श के बाद तय होंगी।",
    issues: [
      { title: "अवसर और आजीविका", body: "शिक्षा को वास्तविक अवसरों से जोड़ें, स्थानीय उद्यमों को सहारा दें और सुरक्षित आजीविका बनाने के रास्ते आसान करें।", tag: "काम से सम्मान", icon: "opportunity" },
      { title: "जनसेवाएँ जो काम करें", body: "ज़रूरी सेवाओं तक पहुँच आसान करें, सेवा के स्पष्ट मानक तय करें और प्रगति को सार्वजनिक रूप से मापें।", tag: "भरोसेमंद, सुलभ सेवाएँ", icon: "services" },
      { title: "विश्वास और जवाबदेही", body: "खुले निर्णय, सार्वजनिक संसाधनों का ज़िम्मेदार उपयोग और समुदायों की बात सुनने के सार्थक अवसर बढ़ाएँ।", tag: "विश्वसनीय संस्थाएँ", icon: "trust" },
      { title: "भविष्य के लिए तैयार भारत", body: "टिकाऊ विकास को सशक्त समुदायों, स्वच्छ परिवेश और तकनीक के समझदारीपूर्ण उपयोग के साथ आगे बढ़ाएँ।", tag: "टिकाऊ प्रगति", icon: "future" },
    ],
    principlesLabel: "हमारे नेतृत्व के मानक", principlesTitle: "नेतृत्व विशेषाधिकार नहीं, ज़िम्मेदारी है।",
    principlesIntro: "हम मानते हैं कि जननेतृत्व सेवा से अर्जित होना चाहिए और ऐसे मूल्यों से निर्देशित होना चाहिए जिनकी खुलकर जाँच हो सके।",
    principles: [
      { title: "संविधान सर्वोपरि", body: "लोकतांत्रिक संस्थाओं, समान गरिमा और कानून के शासन का सम्मान।" },
      { title: "आचरण में ईमानदारी", body: "सच बोलें, हितों का खुलासा करें और सार्वजनिक संसाधनों का ज़िम्मेदारी से उपयोग करें।" },
      { title: "नेतृत्व से पहले सुनना", body: "असहमति के लिए जगह बनाएँ और प्रभावित लोगों को शामिल करें।" },
      { title: "पद से ऊपर सेवा", body: "व्यक्तिगत पहचान या लाभ से पहले जनहित के परिणाम रखें।" },
    ],
    eligibilityTitle: "कौन भाग ले सकता है?", eligibilityText: "लोकतांत्रिक और संवैधानिक मूल्यों में विश्वास रखने वाले तथा ईमानदारी, सम्मान और सेवाभाव से योगदान देने के इच्छुक सभी लोग इस संवाद में स्वागत योग्य हैं। औपचारिक सदस्यता या नेतृत्व के मानदंड तय होने पर स्पष्ट रूप से प्रकाशित किए जाएँगे।", eligibilityNote: "एक प्रस्तावित शुरुआत — औपचारिक सदस्यता नीति नहीं।",
    joinLabel: "आपकी आवाज़ यहाँ मायने रखती है", joinTitle: "बदलाव को आकार देने में सबकी भागीदारी उसे मज़बूत बनाती है।", joinText: "भारत का भविष्य हम सबकी साझा ज़िम्मेदारी है। इस पहल के आकार लेने के साथ अपने सवाल, अनुभव और विचार साझा करें।", joinCta: "हमारे सिद्धांत पढ़ें",
    transparencyLabel: "खुलेपन के साथ निर्माण", transparencyText: "यह एक प्रस्तावित पहल है। इसकी औपचारिक संरचना, भागीदारी प्रक्रिया और नीतियाँ विकसित की जा रही हैं और तय होने पर पारदर्शी रूप से साझा की जाएँगी। सार्वजनिक संपर्क माध्यम तय होने पर प्रकाशित किया जाएगा।",
    footerLine: "अधिक सक्षम, जवाबदेह और समावेशी भारत के लिए विचार।", contact: "संपर्क और भागीदारी", transparency: "पारदर्शिता", top: "ऊपर जाएँ", copyright: "© 2026 भारत सुधार पार्टी पहल। सर्वाधिकार सुरक्षित।",
  },
};
