export type Language = "en" | "hi";
export type SectionId = "why" | "vision" | "governance" | "priorities" | "leadership-transparency" | "join";
export type IssueIconName = "opportunity" | "services" | "trust" | "future";

export interface StatusLabels {
  proposedPriority: string;
  underDevelopment: string;
  awaitingPublication: string;
  comingSoon: string;
}

export interface AgendaItem {
  title: string;
  body: string;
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
  heroAgendaCta: string;
  heroJoinCta: string;
  visual: string;
  visualSub: string;
  whyEyebrow: string;
  whyTitle: string;
  whyText: string;
  visionEyebrow: string;
  visionTitle: string;
  visionText: string;
  missionEyebrow: string;
  missionTitle: string;
  missionText: string;
  governanceEyebrow: string;
  governanceTitle: string;
  governanceText: string;
  governancePrinciples: Principle[];
  prioritiesEyebrow: string;
  prioritiesTitle: string;
  prioritiesText: string;
  policyDisclaimer: string;
  comingSoonText: string;
  statuses: StatusLabels;
  priorities: AgendaItem[];
  leadershipEyebrow: string;
  leadershipTitle: string;
  leadershipText: string;
  leadershipPrinciples: Principle[];
  profilesNote: string;
  transparencyEyebrow: string;
  transparencyTitle: string;
  transparencyText: string;
  disclosuresNote: string;
  joinEyebrow: string;
  joinTitle: string;
  joinText: string;
  joinNotice: string;
  joinCta: string;
  footerLine: string;
  footerContact: string;
  footerContactNote: string;
  footerTransparency: string;
  footerTop: string;
  copyright: string;
}

export const content: Record<Language, HomeCopy> = {
  en: {
    announcement: "A proposed national initiative · Policies under development",
    nav: { why: "About", vision: "Vision", governance: "Governance", priorities: "Agenda", "leadership-transparency": "Leadership", join: "Join" },
    switch: "हिन्दी", menu: "Open navigation", close: "Close navigation",
    heroEyebrow: "India Reform Party · A proposed national initiative",
    heroTitle: "Bring professional thinking into public service.",
    heroText: "India Reform Party welcomes the contribution of experience across technology, engineering, management, education, healthcare and other fields—alongside citizens’ knowledge, constitutional values and democratic accountability.",
    heroAgendaCta: "Explore proposed priorities", heroJoinCta: "Learn about participation",
    visual: "Progress, by participation", visualSub: "Expertise in service of the public.",
    whyEyebrow: "Why this initiative",
    whyTitle: "Professional experience in service of the public.",
    whyText: "India’s public challenges benefit from careful problem-solving and accountable administration. Professionals can contribute valuable knowledge, while decisions remain inclusive, shaped by citizens and accountable through democratic institutions.",
    visionEyebrow: "Our vision",
    visionTitle: "A capable, accountable and inclusive India.",
    visionText: "We aspire to an India where public institutions earn trust, opportunity is within reach, and decisions are shaped with the people they affect.",
    missionEyebrow: "Our mission",
    missionTitle: "Turn shared priorities into accountable public action.",
    missionText: "Listen to citizens and practitioners, develop evidence-informed proposals, make objectives understandable, and report progress and limitations openly.",
    governanceEyebrow: "Governance model",
    governanceTitle: "Expertise that strengthens democratic accountability.",
    governanceText: "Professional knowledge should inform public decisions—not replace citizens, elected responsibility or constitutional safeguards. This is a proposed approach, not an established governance structure.",
    governancePrinciples: [
      { title: "Citizen voice", body: "Make room for public experience, consultation and informed disagreement." },
      { title: "Professional contribution", body: "Bring relevant expertise to complex public challenges and explain it in accessible language." },
      { title: "Democratic accountability", body: "Respect constitutional institutions and the responsibilities of elected leadership." },
      { title: "Evidence and openness", body: "Explain reasoning, identify uncertainty and make outcomes easier to scrutinize." },
    ],
    prioritiesEyebrow: "Policy and development agenda",
    prioritiesTitle: "Proposed priorities, developed in the open.",
    prioritiesText: "These themes are proposed priorities for public discussion. Detailed policy material is under development.",
    policyDisclaimer: "These are proposed priorities. They are not officially adopted or implemented policies.",
    comingSoonText: "Detailed policy publications are forthcoming as proposals are developed; no publication date is being promised.",
    statuses: {
      proposedPriority: "Proposed Priority",
      underDevelopment: "Under Development",
      awaitingPublication: "Awaiting Publication",
      comingSoon: "Coming Soon",
    },
    priorities: [
      { title: "Education and Employment", body: "Explore quality learning, skills, pathways to work and dignified livelihood opportunities.", icon: "opportunity" },
      { title: "Technology and Digital India", body: "Explore accessible, reliable public services, with attention to privacy and people who need assisted access.", icon: "services" },
      { title: "Economic Development", body: "Explore enterprise, infrastructure, regional opportunity and durable public value.", icon: "future" },
      { title: "Transparency and Accountability", body: "Explore open decision-making, responsible use of public resources and clear accountability.", icon: "trust" },
    ],
    leadershipEyebrow: "Leadership and accountability",
    leadershipTitle: "Leadership grounded in service and accountability.",
    leadershipText: "Professional capability matters, but public leadership must remain open, democratic, constitutional and accountable to citizens.",
    leadershipPrinciples: [
      { title: "Constitution first", body: "Respect democratic institutions, equal dignity and the rule of law." },
      { title: "Integrity in action", body: "Be truthful, disclose interests and use public resources responsibly." },
      { title: "Listen before leading", body: "Include public experience and make room for disagreement." },
      { title: "Service over status", body: "Put public outcomes ahead of personal recognition or advantage." },
    ],
    profilesNote: "No leadership profiles or designations are published until verified information is available.",
    transparencyEyebrow: "Transparency commitment",
    transparencyTitle: "Public accountability, clearly explained.",
    transparencyText: "The initiative is committed to public accountability and to future financial disclosures, subject to applicable legal requirements. No financial disclosures are being represented as currently available.",
    disclosuresNote: "Future financial disclosures · subject to applicable legal requirements",
    joinEyebrow: "Join the Movement",
    joinTitle: "Learn how people may contribute as the initiative develops.",
    joinText: "Professional experience, community knowledge and thoughtful questions can all contribute to public life. The formal participation process has not yet been approved.",
    joinNotice: "This page is informational only. There is no membership registration and no personal information is collected.",
    joinCta: "Read the governance approach",
    footerLine: "Ideas for a more capable, accountable and inclusive India.",
    footerContact: "Contact Us",
    footerContactNote: "Verified contact details will be published here.",
    footerTransparency: "Transparency commitment",
    footerTop: "Back to top",
    copyright: "© 2027 India Reform Party initiative.",
  },
  hi: {
    announcement: "एक प्रस्तावित राष्ट्रीय पहल · नीतियाँ विकासाधीन",
    nav: { why: "परिचय", vision: "दृष्टि", governance: "शासन", priorities: "एजेंडा", "leadership-transparency": "नेतृत्व", join: "जुड़ें" },
    switch: "English", menu: "नेविगेशन खोलें", close: "नेविगेशन बंद करें",
    heroEyebrow: "भारत सुधार पार्टी · एक प्रस्तावित राष्ट्रीय पहल",
    heroTitle: "जनसेवा में पेशेवर सोच और नागरिक भागीदारी।",
    heroText: "भारत सुधार पार्टी तकनीक, इंजीनियरिंग, प्रबंधन, शिक्षा, स्वास्थ्य सेवा और अन्य क्षेत्रों के अनुभव का योगदान आमंत्रित करती है—नागरिकों के ज्ञान, संवैधानिक मूल्यों और लोकतांत्रिक जवाबदेही के साथ।",
    heroAgendaCta: "प्रस्तावित प्राथमिकताएँ देखें", heroJoinCta: "भागीदारी के बारे में जानें",
    visual: "भागीदारी से प्रगति", visualSub: "जनहित में विशेषज्ञता का योगदान।",
    whyEyebrow: "यह पहल क्यों",
    whyTitle: "जनहित में पेशेवर अनुभव का योगदान।",
    whyText: "भारत की सार्वजनिक चुनौतियों के लिए सोच-समझकर समस्या-समाधान और जवाबदेह प्रशासन ज़रूरी हैं। पेशेवर लोग उपयोगी ज्ञान दे सकते हैं, जबकि निर्णय समावेशी रहें, नागरिकों के अनुभव से आकार लें और लोकतांत्रिक संस्थाओं के प्रति जवाबदेह हों।",
    visionEyebrow: "हमारी दृष्टि",
    visionTitle: "सक्षम, जवाबदेह और समावेशी भारत।",
    visionText: "हम ऐसे भारत की आकांक्षा करते हैं जहाँ सार्वजनिक संस्थाएँ विश्वास अर्जित करें, अवसर सबकी पहुँच में हों और निर्णय उन लोगों के साथ मिलकर लिए जाएँ जिन पर उनका असर पड़ता है।",
    missionEyebrow: "हमारा ध्येय",
    missionTitle: "साझी प्राथमिकताओं को जवाबदेह जनसेवा में बदलना।",
    missionText: "नागरिकों और विशेषज्ञों की सुनें, प्रमाण-आधारित प्रस्ताव विकसित करें, उद्देश्यों को स्पष्ट रखें और प्रगति तथा सीमाओं की खुलकर जानकारी दें।",
    governanceEyebrow: "शासन व्यवस्था का दृष्टिकोण",
    governanceTitle: "लोकतांत्रिक जवाबदेही को सशक्त करती विशेषज्ञता।",
    governanceText: "पेशेवर ज्ञान सार्वजनिक निर्णयों को दिशा दे—न कि नागरिकों, निर्वाचित नेतृत्व की जवाबदेही या संवैधानिक सुरक्षा का स्थान ले। यह एक प्रस्तावित दृष्टिकोण है, स्थापित शासन संरचना नहीं।",
    governancePrinciples: [
      { title: "नागरिकों की आवाज़", body: "जन-अनुभव, परामर्श और सूचित असहमति के लिए जगह बनाएँ।" },
      { title: "पेशेवर योगदान", body: "जटिल सार्वजनिक चुनौतियों में संबंधित विशेषज्ञता जोड़ें और उसे सरल भाषा में समझाएँ।" },
      { title: "लोकतांत्रिक जवाबदेही", body: "संवैधानिक संस्थाओं और निर्वाचित नेतृत्व की ज़िम्मेदारियों का सम्मान करें।" },
      { title: "प्रमाण और खुलापन", body: "तर्क स्पष्ट करें, अनिश्चितता स्वीकारें और परिणामों की जाँच आसान बनाएँ।" },
    ],
    prioritiesEyebrow: "नीति एवं विकास एजेंडा",
    prioritiesTitle: "खुलेपन के साथ विकसित होती प्रस्तावित प्राथमिकताएँ।",
    prioritiesText: "ये विषय सार्वजनिक चर्चा के लिए प्रस्तावित प्राथमिकताएँ हैं। विस्तृत नीति सामग्री विकासाधीन है।",
    policyDisclaimer: "ये प्राथमिकताएँ प्रस्तावित हैं; इन्हें आधिकारिक रूप से स्वीकृत या लागू नीतियों के रूप में प्रस्तुत नहीं किया जा रहा है।",
    comingSoonText: "प्रस्ताव विकसित होने के साथ विस्तृत नीति प्रकाशन उपलब्ध होंगे; प्रकाशन की कोई तारीख़ घोषित नहीं की जा रही है।",
    statuses: {
      proposedPriority: "प्रस्तावित प्राथमिकता",
      underDevelopment: "विकासाधीन",
      awaitingPublication: "प्रकाशन की प्रतीक्षा में",
      comingSoon: "जल्द उपलब्ध होगा",
    },
    priorities: [
      { title: "शिक्षा और रोज़गार", body: "गुणवत्तापूर्ण शिक्षा, कौशल, काम तक पहुँच और सम्मानजनक आजीविका के अवसरों पर विचार।", icon: "opportunity" },
      { title: "तकनीक और डिजिटल भारत", body: "सुलभ और भरोसेमंद जनसेवाओं पर विचार, निजता और सहायता-आधारित पहुँच का ध्यान रखते हुए।", icon: "services" },
      { title: "आर्थिक विकास", body: "उद्यम, बुनियादी ढाँचे, क्षेत्रीय अवसरों और टिकाऊ जनहित पर विचार।", icon: "future" },
      { title: "पारदर्शिता और जवाबदेही", body: "खुले निर्णय, सार्वजनिक संसाधनों के ज़िम्मेदार उपयोग और स्पष्ट जवाबदेही पर विचार।", icon: "trust" },
    ],
    leadershipEyebrow: "नेतृत्व और जवाबदेही",
    leadershipTitle: "सेवा और जवाबदेही पर आधारित नेतृत्व।",
    leadershipText: "पेशेवर क्षमता महत्वपूर्ण है, पर जननेतृत्व खुला, लोकतांत्रिक, संवैधानिक और नागरिकों के प्रति जवाबदेह रहना चाहिए।",
    leadershipPrinciples: [
      { title: "संविधान सर्वोपरि", body: "लोकतांत्रिक संस्थाओं, समान गरिमा और कानून के शासन का सम्मान।" },
      { title: "आचरण में ईमानदारी", body: "सच बोलें, हितों का खुलासा करें और सार्वजनिक संसाधनों का ज़िम्मेदारी से उपयोग करें।" },
      { title: "नेतृत्व से पहले सुनना", body: "जन-अनुभव को शामिल करें और असहमति के लिए जगह बनाएँ।" },
      { title: "पद से ऊपर सेवा", body: "व्यक्तिगत पहचान या लाभ से पहले जनहित के परिणाम रखें।" },
    ],
    profilesNote: "सत्यापित जानकारी उपलब्ध होने तक नेतृत्व के प्रोफ़ाइल या पदनाम प्रकाशित नहीं किए जाएँगे।",
    transparencyEyebrow: "पारदर्शिता की प्रतिबद्धता",
    transparencyTitle: "सार्वजनिक जवाबदेही, स्पष्ट रूप से।",
    transparencyText: "यह पहल सार्वजनिक जवाबदेही और भविष्य में वित्तीय विवरण प्रकाशित करने के लिए प्रतिबद्ध है, जो लागू कानूनी आवश्यकताओं के अधीन होंगे। वर्तमान में कोई वित्तीय विवरण उपलब्ध होने का दावा नहीं किया जा रहा है।",
    disclosuresNote: "भविष्य के वित्तीय विवरण · लागू कानूनी आवश्यकताओं के अधीन",
    joinEyebrow: "आंदोलन से जुड़ें",
    joinTitle: "पहल के विकसित होने के साथ संभावित योगदान के बारे में जानें।",
    joinText: "पेशेवर अनुभव, समुदाय का ज्ञान और विचारपूर्ण सवाल—सभी जनजीवन में योगदान दे सकते हैं। औपचारिक भागीदारी प्रक्रिया अभी स्वीकृत नहीं हुई है।",
    joinNotice: "यह पृष्ठ केवल जानकारी के लिए है। सदस्यता पंजीकरण उपलब्ध नहीं है और कोई व्यक्तिगत जानकारी एकत्र नहीं की जाती।",
    joinCta: "शासन व्यवस्था का दृष्टिकोण पढ़ें",
    footerLine: "अधिक सक्षम, जवाबदेह और समावेशी भारत के लिए विचार।",
    footerContact: "संपर्क करें",
    footerContactNote: "सत्यापित संपर्क विवरण यहाँ प्रकाशित किए जाएँगे।",
    footerTransparency: "पारदर्शिता की प्रतिबद्धता",
    footerTop: "ऊपर जाएँ",
    copyright: "© 2027 भारत सुधार पार्टी पहल।",
  },
};
