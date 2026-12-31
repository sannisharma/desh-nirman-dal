"use client";

import { useEffect, useState } from "react";

type Language = "en" | "hi";
type IssueIconName = "opportunity" | "services" | "trust" | "future";

const content = {
  en: {
    announcement: "A proposed national initiative for a better India",
    nav: ["Our vision", "The issues", "Leadership", "Join us"], switch: "हिन्दी", menu: "Open navigation", close: "Close navigation",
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
    nav: ["हमारी दृष्टि", "प्रमुख मुद्दे", "नेतृत्व", "हमसे जुड़ें"], switch: "English", menu: "नेविगेशन खोलें", close: "नेविगेशन बंद करें",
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
} as const;

type Copy = (typeof content)[Language];

function Emblem() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.5"/><path d="M14 30.5c5.3-1.4 9.1-5.1 11.4-11.1 2 4.1 4.9 6.8 8.6 8.2" stroke="#dc9256" strokeWidth="2.6" strokeLinecap="round"/><path d="M14 34c6.9-1 13.6-1 20 0" stroke="#668c70" strokeWidth="2.6" strokeLinecap="round"/><circle cx="25.4" cy="14.6" r="2.2" fill="currentColor"/></svg></span>;
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={`brand${footer ? " brand--footer" : ""}`} href="#top" aria-label="India Reform Party — home">
    <Emblem />
    <span className="brand-copy"><span className="brand-name">India Reform Party</span><span className="brand-hindi" lang="hi">भारत सुधार पार्टी</span></span>
  </a>;
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true" fill="none"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3.5 10h12m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Header({ copy, language, toggle }: { copy: Copy; language: Language; toggle: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ids = ["vision", "issues", "leadership", "join"];
  return <><div className="announcement"><span className="announcement-dot"/>{copy.announcement}</div><header className="site-header"><div className="header-inner page-shell">
    <Brand/><nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label={language === "en" ? "Main navigation" : "मुख्य नेविगेशन"}>{copy.nav.map((label, i) => <a key={ids[i]} href={`#${ids[i]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
    <div className="header-actions"><button className="language-toggle" type="button" onClick={toggle} aria-label={language === "en" ? "हिन्दी में बदलें" : "Switch to English"}><span aria-hidden="true">文</span>{copy.switch}</button><a className="header-join" href="#join">{copy.nav[3]}<Arrow diagonal/></a>
    <button className="menu-toggle" type="button" aria-label={menuOpen ? copy.close : copy.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button></div>
  </div></header></>;
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow--light" : ""}`}><span className="eyebrow-rule"/>{children}</p>;
}

function Hero({ copy }: { copy: Copy }) {
  return <section className="hero page-shell" id="top"><div className="hero-copy"><Eyebrow>{copy.heroEyebrow}</Eyebrow><h1>{copy.heroTitle}</h1><p className="hero-description">{copy.heroText}</p>
    <div className="hero-actions"><a className="button button--primary" href="#vision">{copy.explore}<Arrow/></a><a className="text-link" href="#join">{copy.joinLink}<Arrow/></a></div>
    <div className="hero-footnote"><span className="tricolor-rule"><i/><i/><i/></span>{copy.visualSub}</div>
  </div><div className="hero-art" role="img" aria-label={copy.visual}><div className="art-grid"/><div className="art-sun"/><div className="art-orbit art-orbit--one"/><div className="art-orbit art-orbit--two"/><div className="art-horizon art-horizon--back"/><div className="art-horizon art-horizon--front"/><div className="art-path"/><div className="art-marker"><span/><span/><span/></div>
    <div className="art-caption"><span className="art-caption-mark"><Emblem/></span><span><strong>{copy.visual}</strong><small>INDIA · 2026</small></span></div><div className="art-index">01 <span/> 04</div>
  </div><div className="hero-bottom-line"><span>01 / 04</span><span className="bottom-line"/><span>India, in progress</span></div></section>;
}

function Vision({ copy }: { copy: Copy }) {
  return <section className="vision-section" id="vision"><div className="page-shell vision-grid"><div className="section-heading"><Eyebrow>{copy.visionLabel}</Eyebrow><h2>{copy.visionTitle}</h2><p className="section-intro">{copy.visionText}</p></div>
    <article className="mission-card"><div className="mission-card-top"><span>IRP <span className="mission-star">✳</span></span><span>02 — 04</span></div><div className="mission-card-content"><Eyebrow light>{copy.missionLabel}</Eyebrow><h3>{copy.missionTitle}</h3><p>{copy.missionText}</p></div><div className="mission-card-bottom"><span className="tricolor-rule"><i/><i/><i/></span><span>PEOPLE · PURPOSE · PROGRESS</span></div></article>
  </div></section>;
}

const issueIconPaths: Record<IssueIconName, React.ReactNode> = {
  opportunity: <><path d="m5 16.5 5-4.5 3.2 2.5L19 8"/><path d="M14.5 8H19v4.5M4 20h16"/></>,
  services: <><path d="M4 20h16M6 20V9l6-4 6 4v11"/><path d="M9 20v-6h6v6M9 10h.01M15 10h.01"/></>,
  trust: <><path d="m12 3 7 3v5c0 4.5-2.8 7.6-7 10-4.2-2.4-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></>,
  future: <><path d="M12 21c-4.5-3-7-6.7-7-11a7 7 0 0 1 14 0c0 4.3-2.5 8-7 11Z"/><path d="M12 20V9m0 5c-2.2 0-3.6-1.1-4.4-3M12 12c2 0 3.3-1 4.2-2.7"/></>,
};

function Issues({ copy }: { copy: Copy }) {
  return <section className="issues-section" id="issues"><div className="page-shell"><div className="section-heading section-heading--wide"><Eyebrow>{copy.issuesLabel}</Eyebrow><div className="issues-heading-row"><h2>{copy.issuesTitle}</h2><p className="section-intro">{copy.issuesIntro}</p></div></div>
    <div className="issues-grid">{copy.issues.map((issue, i) => <article className="issue-card" key={issue.title}><div className="issue-card-top"><span className="issue-number">0{i + 1}</span><svg className="issue-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{issueIconPaths[issue.icon as IssueIconName]}</svg></div><h3>{issue.title}</h3><p>{issue.body}</p><div className="issue-card-bottom"><span className="issue-accent"/>{issue.tag}</div></article>)}</div>
    <p className="policy-note"><span>i</span>{copy.policyNote}</p>
  </div></section>;
}

function Leadership({ copy }: { copy: Copy }) {
  return <section className="leadership-section" id="leadership"><div className="page-shell leadership-layout"><div className="leadership-main"><Eyebrow>{copy.principlesLabel}</Eyebrow><h2>{copy.principlesTitle}</h2><p className="section-intro">{copy.principlesIntro}</p>
    <div className="principles-list">{copy.principles.map((item, i) => <article className="principle" key={item.title}><span className="principle-number">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div><span className="principle-arrow"><Arrow diagonal/></span></article>)}</div>
  </div><aside className="eligibility-card"><div className="eligibility-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M24 5 42 15v18L24 43 6 33V15L24 5Z" stroke="currentColor" strokeWidth="1.4"/><path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg></div><Eyebrow light>{copy.principlesLabel}</Eyebrow><h3>{copy.eligibilityTitle}</h3><p className="eligibility-body">{copy.eligibilityText}</p><div className="eligibility-note"><span>✳</span>{copy.eligibilityNote}</div></aside></div></section>;
}

function Join({ copy }: { copy: Copy }) {
  return <section className="join-section" id="join"><div className="page-shell"><div className="join-panel"><div className="join-orbit join-orbit--one"/><div className="join-orbit join-orbit--two"/><div className="join-content"><Eyebrow light>{copy.joinLabel}</Eyebrow><h2>{copy.joinTitle}</h2><p>{copy.joinText}</p><a className="button button--light" href="#leadership">{copy.joinCta}<Arrow/></a></div><div className="join-mark"><Emblem/><span>BHARAT<br/>TOGETHER</span></div></div></div></section>;
}

function Footer({ copy }: { copy: Copy }) {
  return <footer className="site-footer" id="transparency"><div className="page-shell"><div className="footer-main"><div className="footer-brand-group"><Brand footer/><p>{copy.footerLine}</p></div><div className="footer-links"><p className="footer-label">{copy.transparencyLabel}</p><a href="#join">{copy.contact}<Arrow diagonal/></a><a href="#transparency">{copy.transparency}<Arrow diagonal/></a></div><a className="back-to-top" href="#top">{copy.top}<span><Arrow diagonal/></span></a></div>
    <div className="transparency-note"><span className="transparency-dot"/><p>{copy.transparencyText}</p></div><div className="footer-bottom"><span>{copy.copyright}</span><span>भारत · INDIA</span></div>
  </div></footer>;
}

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return <div className={`homepage${language === "hi" ? " homepage--hindi" : ""}`}>
    <Header copy={copy} language={language} toggle={() => setLanguage(language === "en" ? "hi" : "en")}/>
    <main><Hero copy={copy}/><Vision copy={copy}/><Issues copy={copy}/><Leadership copy={copy}/><Join copy={copy}/></main>
    <Footer copy={copy}/>
  </div>;
}
