import type { Language } from "@/components/homepage/content";
import type { SiteNavigationItem } from "@/components/homepage/site-shell";

export type InformationPageId = "about" | "vision-mission" | "governance-model";

export interface InformationSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  points?: { heading: string; body: string }[];
  emphasis?: string;
}

export interface InformationPageContent {
  eyebrow: string;
  title: string;
  introduction: string;
  breadcrumbs: { label: string; href: string }[];
  sections: InformationSection[];
}

export interface InformationSiteCopy {
  navigation: SiteNavigationItem[];
  footerTitle: string;
  footerDescription: string;
  contactLabel: string;
  contactNotice: string;
  footerTop: string;
}

export const informationPages: Record<Language, Record<InformationPageId, InformationPageContent>> = {
  en: {
    about: {
      eyebrow: "About India Reform Party",
      title: "Professional experience in service of the public.",
      introduction: "India Reform Party (भारत सुधार पार्टी) is a proposed national initiative to bring capable, committed citizens into public life and contribute to better governance—through democratic participation and respect for the Constitution.",
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }],
      sections: [
        {
          id: "why-broader-participation",
          heading: "Why broader participation matters",
          paragraphs: [
            "India's public challenges are complex and closely connected to people's everyday lives. Addressing them benefits from a wider range of experience in public discussion and political decision-making.",
            "People with experience in technology, engineering, healthcare, education, finance, agriculture, law, management and other fields can contribute practical knowledge. Their participation should complement—not displace—the experience and voice of citizens and communities.",
          ],
        },
        {
          id: "experience-and-public-decisions",
          heading: "Connecting professional capability with public decisions",
          paragraphs: [
            "Society has considerable professional capability, while those perspectives may not always be represented in public decision-making. We want to encourage more people to contribute their skills, time and understanding of public challenges.",
            "Technical or professional qualifications alone do not make someone a good leader. Integrity, service, sound judgement, democratic representation, public accountability and an understanding of citizens' needs matter just as much.",
          ],
          emphasis: "Expertise should strengthen democratic leadership and public administration—not become a substitute for either.",
        },
        {
          id: "our-commitments",
          heading: "The principles that guide us",
          points: [
            { heading: "Public service", body: "Place public interest, dignity and the quality of everyday services at the centre of political work." },
            { heading: "Democracy and the Constitution", body: "Respect India's constitutional framework, democratic institutions, equal rights and the authority of elected representatives." },
            { heading: "Accountability and transparency", body: "Support open explanations of decisions, responsible stewardship of public resources and clear accountability for outcomes." },
            { heading: "Evidence and national development", body: "Encourage careful use of evidence, learning and technology in support of inclusive and sustainable national development." },
          ],
        },
      ],
    },
    "vision-mission": {
      eyebrow: "Vision & Mission",
      title: "A shared direction. A practical commitment.",
      introduction: "Our vision describes the India we hope to help build. Our mission sets out the principles and areas of work that can guide contributions toward it.",
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Vision & Mission", href: "/vision-mission" }],
      sections: [
        {
          id: "vision",
          heading: "Our Vision",
          paragraphs: [
            "To contribute towards building a developed, inclusive, prosperous and globally respected India through competent leadership, accountable governance and citizen participation.",
          ],
          emphasis: "This is an aspiration and direction for our work, not a guarantee of outcomes.",
        },
        {
          id: "mission",
          heading: "Our Mission",
          paragraphs: ["We aim to advance this vision by encouraging practical, accountable and inclusive contributions to public life."],
          points: [
            { heading: "Encourage professional participation in politics", body: "Create space for educated and professionally experienced citizens to contribute their knowledge and judgement to democratic public life." },
            { heading: "Promote evidence-based, technology-enabled governance", body: "Encourage decisions informed by relevant evidence and the careful use of technology, with attention to accessibility, privacy and public needs." },
            { heading: "Strengthen transparency and accountability", body: "Support clear explanations of public decisions, responsible use of public resources and ways to assess performance." },
            { heading: "Focus on education, employment and economic development", body: "Give sustained attention to quality education, opportunities for dignified work and broad-based economic development." },
            { heading: "Encourage innovation and effective public services", body: "Support thoughtful innovation, entrepreneurship and public services designed around the people who rely on them." },
            { heading: "Advance equal opportunity and inclusive development", body: "Ensure that development considers different communities and regions and works toward fair access to opportunity." },
          ],
        },
        {
          id: "how-we-work",
          heading: "How we intend to work",
          paragraphs: [
            "Listen to citizens and practitioners, explain proposals in accessible language, consider evidence and trade-offs, and remain open to scrutiny and feedback.",
            "The ideas described here are guiding commitments. Specific policies and implementation plans require further development and public consideration.",
          ],
        },
      ],
    },
    "governance-model": {
      eyebrow: "Governance Model",
      title: "Expertise that strengthens democracy.",
      introduction: "Professional capability can help address complex public challenges when it works within India's democratic system and remains accountable to citizens and constitutional institutions.",
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Governance Model", href: "/governance-model" }],
      sections: [
        {
          id: "democratic-foundation",
          heading: "Democracy remains central",
          paragraphs: [
            "India must not be governed by an unelected group of technocrats. Elected representatives, democratic institutions, public participation and constitutional safeguards must remain central to decision-making.",
            "Professional expertise should strengthen democratic decisions and public administration—not replace elected representation, public debate or the rights and responsibilities established by the Constitution.",
          ],
          emphasis: "Expertise informs decisions; democratic institutions and elected representatives remain accountable for them.",
        },
        {
          id: "professional-participation",
          heading: "Professional participation in politics",
          paragraphs: [
            "We want to encourage people with relevant experience to take part in political and public life, contribute ideas and help examine complex questions. Participation should be guided by service, integrity and respect for democratic processes.",
            "Professional credentials alone do not qualify someone to lead. Understanding people's needs, listening to communities, acting ethically and accepting public accountability are essential.",
          ],
        },
        {
          id: "expert-contribution",
          heading: "Expertise from across society",
          paragraphs: ["Public discussion can benefit from insights across many disciplines, including:"],
          points: [
            { heading: "Technology and engineering", body: "Systems, infrastructure, safety, digital access and practical delivery." },
            { heading: "Healthcare and education", body: "Service quality, access, workforce needs and the experiences of learners, patients and practitioners." },
            { heading: "Finance, agriculture and law", body: "Public resource stewardship, rural livelihoods, legal safeguards and institutional responsibilities." },
            { heading: "Management and other fields", body: "Organisation, implementation, measurement and learning from outcomes across different sectors." },
          ],
        },
        {
          id: "evidence-policy",
          heading: "Evidence-informed policy development",
          paragraphs: [
            "Proposals should draw on relevant data, research, professional knowledge and lived experience. Their reasoning, assumptions, trade-offs and uncertainties should be explained in language people can assess.",
            "Evidence can inform public choices, but it does not remove the need for democratic deliberation, values-based judgement or constitutional review.",
          ],
        },
        {
          id: "digital-services",
          heading: "Technology-enabled public services",
          paragraphs: [
            "Technology may help make public services more accessible, reliable and easier to evaluate. Digital approaches should be designed around people, protect privacy and leave appropriate ways to access services for those who cannot use digital tools.",
          ],
        },
        {
          id: "performance-accountability",
          heading: "Performance and public accountability",
          paragraphs: [
            "Where suitable, public goals and service standards should be understandable and measurable. Reporting should help citizens see progress, limitations and lessons—not reduce complex public responsibilities to a single number.",
          ],
        },
        {
          id: "citizen-feedback",
          heading: "Citizen participation and public feedback",
          paragraphs: [
            "People affected by a decision should have meaningful opportunities to share experience and feedback. Consultation should be inclusive, accessible and connected to how proposals are considered and reviewed.",
          ],
        },
        {
          id: "constitutional-safeguards",
          heading: "Constitutional safeguards and democratic decisions",
          paragraphs: [
            "All governance approaches must respect the Constitution, fundamental rights, the rule of law, institutional checks and balances, and the role of elected representatives. Professional contributions belong within this framework.",
          ],
        },
      ],
    },
  },
  hi: {
    about: {
      eyebrow: "भारत सुधार पार्टी के बारे में",
      title: "जनहित में पेशेवर अनुभव का योगदान।",
      introduction: "भारत सुधार पार्टी (India Reform Party) एक प्रस्तावित राष्ट्रीय पहल है। इसका उद्देश्य सक्षम और प्रतिबद्ध नागरिकों को जनजीवन में भागीदारी के लिए प्रोत्साहित करना और लोकतांत्रिक प्रक्रिया तथा संविधान के सम्मान के साथ बेहतर शासन में योगदान देना है।",
      breadcrumbs: [{ label: "मुख्य पृष्ठ", href: "/hi" }, { label: "परिचय", href: "/hi/about" }],
      sections: [
        {
          id: "why-broader-participation",
          heading: "व्यापक भागीदारी क्यों ज़रूरी है",
          paragraphs: [
            "भारत की सार्वजनिक चुनौतियाँ जटिल हैं और लोगों के रोज़मर्रा के जीवन से गहराई से जुड़ी हैं। इनसे निपटने के लिए सार्वजनिक चर्चा और राजनीतिक निर्णयों में विविध अनुभवों की भागीदारी उपयोगी हो सकती है।",
            "तकनीक, इंजीनियरिंग, स्वास्थ्य सेवा, शिक्षा, वित्त, कृषि, कानून, प्रबंधन और अन्य क्षेत्रों का अनुभव रखने वाले लोग व्यावहारिक ज्ञान साझा कर सकते हैं। यह योगदान नागरिकों और समुदायों के अनुभव तथा आवाज़ का पूरक होना चाहिए—उनका विकल्प नहीं।",
          ],
        },
        {
          id: "experience-and-public-decisions",
          heading: "पेशेवर क्षमता और सार्वजनिक निर्णयों के बीच सेतु",
          paragraphs: [
            "समाज में व्यापक पेशेवर क्षमता उपलब्ध है, फिर भी सार्वजनिक निर्णयों में ऐसे अनुभवों की भागीदारी हमेशा पर्याप्त नहीं होती। हम अधिक लोगों को अपने कौशल, समय और सार्वजनिक चुनौतियों की समझ से योगदान देने के लिए प्रोत्साहित करना चाहते हैं।",
            "केवल तकनीकी या पेशेवर योग्यता किसी को अच्छा नेता नहीं बनाती। ईमानदारी, सेवाभाव, विवेकपूर्ण निर्णय, लोकतांत्रिक प्रतिनिधित्व, जनता के प्रति जवाबदेही और नागरिकों की ज़रूरतों की समझ भी उतनी ही आवश्यक हैं।",
          ],
          emphasis: "विशेषज्ञता को लोकतांत्रिक नेतृत्व और जन-प्रशासन को सशक्त करना चाहिए—उनका स्थान नहीं लेना चाहिए।",
        },
        {
          id: "our-commitments",
          heading: "वे सिद्धांत जो हमारा मार्गदर्शन करते हैं",
          points: [
            { heading: "जनसेवा", body: "जनहित, गरिमा और रोज़मर्रा की सेवाओं की गुणवत्ता को सार्वजनिक जीवन के केंद्र में रखें।" },
            { heading: "लोकतंत्र और संविधान", body: "भारत के संवैधानिक ढाँचे, लोकतांत्रिक संस्थाओं, समान अधिकारों और निर्वाचित प्रतिनिधियों के अधिकार का सम्मान करें।" },
            { heading: "जवाबदेही और पारदर्शिता", body: "निर्णयों के खुले स्पष्टीकरण, सार्वजनिक संसाधनों के ज़िम्मेदार उपयोग और परिणामों की स्पष्ट जवाबदेही को बढ़ावा दें।" },
            { heading: "प्रमाण और राष्ट्रीय विकास", body: "समावेशी और टिकाऊ राष्ट्रीय विकास के लिए प्रमाण, सीख और तकनीक के सोच-समझकर उपयोग को प्रोत्साहित करें।" },
          ],
        },
      ],
    },
    "vision-mission": {
      eyebrow: "दृष्टि और ध्येय",
      title: "साझी दिशा। व्यावहारिक प्रतिबद्धता।",
      introduction: "हमारी दृष्टि उस भारत का वर्णन करती है जिसके निर्माण में हम योगदान देना चाहते हैं। हमारा ध्येय उन सिद्धांतों और कार्यक्षेत्रों को बताता है जो इस दिशा में योगदान का मार्गदर्शन कर सकते हैं।",
      breadcrumbs: [{ label: "मुख्य पृष्ठ", href: "/hi" }, { label: "दृष्टि और ध्येय", href: "/hi/vision-mission" }],
      sections: [
        {
          id: "vision",
          heading: "हमारी दृष्टि",
          paragraphs: [
            "सक्षम नेतृत्व, जवाबदेह शासन और नागरिकों की भागीदारी के माध्यम से विकसित, समावेशी, समृद्ध और विश्व में सम्मानित भारत के निर्माण में योगदान देना।",
          ],
          emphasis: "यह हमारे काम की आकांक्षा और दिशा है, परिणामों की गारंटी नहीं।",
        },
        {
          id: "mission",
          heading: "हमारा ध्येय",
          paragraphs: ["हम जनजीवन में व्यावहारिक, जवाबदेह और समावेशी योगदान को प्रोत्साहित करके इस दृष्टि को आगे बढ़ाना चाहते हैं।"],
          points: [
            { heading: "राजनीति में पेशेवर भागीदारी को प्रोत्साहित करना", body: "शिक्षित और पेशेवर अनुभव रखने वाले नागरिकों को लोकतांत्रिक जनजीवन में अपना ज्ञान और विवेक साझा करने के अवसरों के लिए प्रोत्साहित करें।" },
            { heading: "प्रमाण-आधारित और तकनीक-सक्षम शासन को बढ़ावा देना", body: "प्रासंगिक प्रमाण और तकनीक के सावधानीपूर्वक उपयोग से निर्णय लेने को प्रोत्साहित करें; पहुँच, निजता और जन-आवश्यकताओं का ध्यान रखते हुए।" },
            { heading: "सार्वजनिक संस्थाओं में पारदर्शिता और जवाबदेही को मज़बूत करना", body: "सार्वजनिक निर्णयों के स्पष्ट स्पष्टीकरण, संसाधनों के ज़िम्मेदार उपयोग और कार्य-प्रदर्शन के आकलन के तरीकों को बढ़ावा दें।" },
            { heading: "गुणवत्तापूर्ण शिक्षा, रोज़गार और आर्थिक विकास पर ध्यान देना", body: "गुणवत्तापूर्ण शिक्षा, सम्मानजनक काम के अवसरों और व्यापक आर्थिक विकास को निरंतर प्राथमिकता दें।" },
            { heading: "नवाचार और प्रभावी जनसेवाओं को प्रोत्साहित करना", body: "सोच-समझकर किए गए नवाचार, उद्यमिता और उन लोगों की ज़रूरतों के अनुसार जनसेवाओं को बढ़ावा दें जो उनका उपयोग करते हैं।" },
            { heading: "समान अवसर और समावेशी राष्ट्रीय विकास का समर्थन करना", body: "विकास में विभिन्न समुदायों और क्षेत्रों की ज़रूरतों को ध्यान में रखें और अवसरों तक न्यायसंगत पहुँच की दिशा में काम करें।" },
          ],
        },
        {
          id: "how-we-work",
          heading: "हम किस तरह काम करना चाहते हैं",
          paragraphs: [
            "नागरिकों और क्षेत्र के जानकार लोगों की सुनें, प्रस्तावों को सरल भाषा में समझाएँ, प्रमाण और विकल्पों पर विचार करें तथा समीक्षा और प्रतिक्रिया के लिए खुले रहें।",
            "यहाँ बताए गए विचार मार्गदर्शक प्रतिबद्धताएँ हैं। विशिष्ट नीतियों और उन्हें लागू करने की योजनाओं के लिए आगे विकास और सार्वजनिक विचार-विमर्श आवश्यक है।",
          ],
        },
      ],
    },
    "governance-model": {
      eyebrow: "शासन व्यवस्था का दृष्टिकोण",
      title: "लोकतंत्र को सशक्त करती विशेषज्ञता।",
      introduction: "पेशेवर क्षमता जटिल सार्वजनिक चुनौतियों से निपटने में मदद कर सकती है—जब वह भारत की लोकतांत्रिक व्यवस्था के भीतर काम करे और नागरिकों तथा संवैधानिक संस्थाओं के प्रति जवाबदेह रहे।",
      breadcrumbs: [{ label: "मुख्य पृष्ठ", href: "/hi" }, { label: "शासन व्यवस्था", href: "/hi/governance-model" }],
      sections: [
        {
          id: "democratic-foundation",
          heading: "लोकतंत्र सर्वोपरि है",
          paragraphs: [
            "भारत का शासन किसी अनिर्वाचित तकनीकी विशेषज्ञ समूह के हाथ में नहीं होना चाहिए। निर्वाचित प्रतिनिधि, लोकतांत्रिक संस्थाएँ, जनभागीदारी और संवैधानिक सुरक्षा निर्णय-प्रक्रिया के केंद्र में रहें।",
            "पेशेवर विशेषज्ञता को लोकतांत्रिक निर्णयों और जन-प्रशासन को मज़बूत करना चाहिए—निर्वाचित प्रतिनिधित्व, सार्वजनिक विमर्श या संविधान द्वारा स्थापित अधिकारों और ज़िम्मेदारियों का स्थान नहीं लेना चाहिए।",
          ],
          emphasis: "विशेषज्ञता निर्णयों को जानकारी देती है; उनके लिए लोकतांत्रिक संस्थाएँ और निर्वाचित प्रतिनिधि जवाबदेह रहते हैं।",
        },
        {
          id: "professional-participation",
          heading: "राजनीति में पेशेवर भागीदारी",
          paragraphs: [
            "हम प्रासंगिक अनुभव रखने वाले लोगों को राजनीतिक और सार्वजनिक जीवन में भाग लेने, विचार साझा करने और जटिल प्रश्नों पर काम करने के लिए प्रोत्साहित करना चाहते हैं। यह भागीदारी सेवाभाव, ईमानदारी और लोकतांत्रिक प्रक्रियाओं के सम्मान से निर्देशित होनी चाहिए।",
            "केवल पेशेवर प्रमाण-पत्र नेतृत्व की योग्यता नहीं हैं। लोगों की ज़रूरतों को समझना, समुदायों की बात सुनना, नैतिक आचरण करना और जनता के प्रति जवाबदेह रहना भी आवश्यक है।",
          ],
        },
        {
          id: "expert-contribution",
          heading: "समाज के विविध क्षेत्रों की विशेषज्ञता",
          paragraphs: ["सार्वजनिक चर्चा में अनेक क्षेत्रों के अनुभव उपयोगी हो सकते हैं, जिनमें शामिल हैं:"],
          points: [
            { heading: "तकनीक और इंजीनियरिंग", body: "प्रणालियाँ, बुनियादी ढाँचा, सुरक्षा, डिजिटल पहुँच और व्यावहारिक सेवा-प्रदान।" },
            { heading: "स्वास्थ्य सेवा और शिक्षा", body: "सेवाओं की गुणवत्ता, पहुँच, कार्यबल की ज़रूरतें तथा विद्यार्थियों, मरीज़ों और सेवा-प्रदाताओं के अनुभव।" },
            { heading: "वित्त, कृषि और कानून", body: "सार्वजनिक संसाधनों का प्रबंधन, ग्रामीण आजीविका, कानूनी सुरक्षा और संस्थागत ज़िम्मेदारियाँ।" },
            { heading: "प्रबंधन और अन्य क्षेत्र", body: "संगठन, कार्यान्वयन, आकलन और विभिन्न क्षेत्रों में परिणामों से सीखना।" },
          ],
        },
        {
          id: "evidence-policy",
          heading: "प्रमाण-आधारित नीति विकास",
          paragraphs: [
            "प्रस्तावों में प्रासंगिक आँकड़ों, शोध, पेशेवर ज्ञान और लोगों के प्रत्यक्ष अनुभव पर विचार किया जाना चाहिए। तर्क, मान्यताओं, विकल्पों और अनिश्चितताओं को ऐसी भाषा में समझाएँ जिसे लोग परख सकें।",
            "प्रमाण सार्वजनिक विकल्पों को समझने में मदद करते हैं, लेकिन वे लोकतांत्रिक विमर्श, मूल्यों पर आधारित विवेक या संवैधानिक समीक्षा की आवश्यकता समाप्त नहीं करते।",
          ],
        },
        {
          id: "digital-services",
          heading: "तकनीक-सक्षम जनसेवाएँ",
          paragraphs: [
            "तकनीक जनसेवाओं को अधिक सुलभ, भरोसेमंद और आकलन योग्य बनाने में मदद कर सकती है। डिजिटल सेवाएँ लोगों को ध्यान में रखकर बनाई जाएँ, निजता सुरक्षित रखें और डिजिटल साधनों का उपयोग न कर पाने वालों के लिए उपयुक्त पहुँच के विकल्प भी रखें।",
          ],
        },
        {
          id: "performance-accountability",
          heading: "कार्य-प्रदर्शन और सार्वजनिक जवाबदेही",
          paragraphs: [
            "जहाँ उपयुक्त हो, सार्वजनिक उद्देश्यों और सेवा-मानकों को स्पष्ट और मापने योग्य बनाया जाना चाहिए। रिपोर्टिंग से नागरिकों को प्रगति, सीमाओं और सीख की जानकारी मिले—जटिल सार्वजनिक ज़िम्मेदारियों को केवल एक आँकड़े तक सीमित न किया जाए।",
          ],
        },
        {
          id: "citizen-feedback",
          heading: "नागरिक भागीदारी और जन-प्रतिक्रिया",
          paragraphs: [
            "किसी निर्णय से प्रभावित लोगों को अपने अनुभव और प्रतिक्रिया साझा करने के सार्थक अवसर मिलने चाहिए। परामर्श समावेशी और सुलभ हो तथा यह स्पष्ट हो कि प्रस्तावों पर विचार और समीक्षा में प्रतिक्रिया की क्या भूमिका है।",
          ],
        },
        {
          id: "constitutional-safeguards",
          heading: "संवैधानिक सुरक्षा और लोकतांत्रिक निर्णय",
          paragraphs: [
            "शासन के सभी तरीकों में संविधान, मौलिक अधिकारों, कानून के शासन, संस्थागत संतुलन और निर्वाचित प्रतिनिधियों की भूमिका का सम्मान होना चाहिए। पेशेवर योगदान इसी ढाँचे के भीतर होना चाहिए।",
          ],
        },
      ],
    },
  },
};

export const informationSiteCopy: Record<Language, InformationSiteCopy> = {
  en: {
    navigation: [
      { id: "home", href: "/", label: "Home" },
      { id: "about", href: "/about", label: "About", current: false },
      { id: "vision-mission", href: "/vision-mission", label: "Vision & Mission" },
      { id: "governance-model", href: "/governance-model", label: "Governance Model" },
      { id: "agenda", href: "/#priorities", label: "Policy Agenda" },
      { id: "join", href: "/#join", label: "Join" },
    ],
    footerTitle: "India Reform Party",
    footerDescription: "Professional experience in service of the public.",
    contactLabel: "Contact Us",
    contactNotice: "Verified contact details will be published here.",
    footerTop: "Back to top",
  },
  hi: {
    navigation: [
      { id: "home", href: "/hi", label: "मुख्य पृष्ठ" },
      { id: "about", href: "/hi/about", label: "परिचय" },
      { id: "vision-mission", href: "/hi/vision-mission", label: "दृष्टि और ध्येय" },
      { id: "governance-model", href: "/hi/governance-model", label: "शासन व्यवस्था" },
      { id: "agenda", href: "/hi#priorities", label: "नीति एजेंडा" },
      { id: "join", href: "/hi#join", label: "आंदोलन से जुड़ें" },
    ],
    footerTitle: "भारत सुधार पार्टी",
    footerDescription: "जनहित में पेशेवर अनुभव का योगदान।",
    contactLabel: "संपर्क करें",
    contactNotice: "सत्यापित संपर्क विवरण यहाँ प्रकाशित किए जाएँगे।",
    footerTop: "ऊपर जाएँ",
  },
};

export const localizedPaths: Record<InformationPageId, Record<Language, string>> = {
  about: { en: "/about", hi: "/hi/about" },
  "vision-mission": { en: "/vision-mission", hi: "/hi/vision-mission" },
  "governance-model": { en: "/governance-model", hi: "/hi/governance-model" },
};
