export type LangCode = 'en' | 'hi' | 'ta' | 'te' | 'fr' | 'de' | 'es' | 'pt' | 'ja' | 'ko' | 'zh' | 'ar';

export const LANGUAGES: { code: LangCode; label: string; native: string; short: string }[] = [
  { code: 'en', label: 'English', native: 'English', short: 'EN' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', short: 'हि' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', short: 'த' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', short: 'తె' },
  { code: 'fr', label: 'French', native: 'Français', short: 'FR' },
  { code: 'de', label: 'German', native: 'Deutsch', short: 'DE' },
  { code: 'es', label: 'Spanish', native: 'Español', short: 'ES' },
  { code: 'pt', label: 'Portuguese', native: 'Português', short: 'PT' },
  { code: 'ja', label: 'Japanese', native: '日本語', short: 'JA' },
  { code: 'ko', label: 'Korean', native: '한국어', short: 'KO' },
  { code: 'zh', label: 'Chinese', native: '中文', short: 'ZH' },
  { code: 'ar', label: 'Arabic', native: 'العربية', short: 'AR' },
];

export const translations: Record<LangCode, any> = {
  en: {
    nav: { work: 'Work', skills: 'Skills', about: 'About', certs: 'Certs', contact: 'Contact', available: 'Available', coding: 'probably coding rn' },
    name: { first: 'BIJU', last: 'DAMIAN' },
    hero: {
      tags: 'Full-Stack Engineer × AI/ML Builder × SaaS Founder',
      types: ["Building production AI systems.", "Training LLMs.", "Shipping RAG pipelines.", "Fine-tuning models.", "Freelance."],
      workBtn: 'See My Work',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ Open to opportunities', building: '→ Freelance AI/ML Engineer', projCnt: '→ 8 shipped, 3 RAG Pipelines' }
    },
    section: {
      work: 'Selected Work',
      skills: 'Tech DNA',
      about: 'The Mind Behind The Code',
      timeline: 'The Journey',
      certsLabel: 'VERIFIED CREDENTIALS',
      certsTitle: 'Licenses & Certifications',
      certsSub: 'Industry-verified credentials from IBM & Cognitive Class'
    },
    timeline: [
      { year: "2021", text: "Wrote my first line of code. Didn't stop." },
      { year: "2022", text: "Fell into TypeScript and Next.js. Started building real apps." },
      { year: "2023", text: "Joined Sathyabama CSE. Shipped KidsBank + SkillStacks. 500+ users." },
      { year: "2024", text: "Deep-dived into AI — RAG, LangChain, agentic systems, multi-model chatbots." },
      { year: "2025", text: "Freelancing. Building production AI workflows, LLM systems & SaaS products." },
      { year: "Now", text: "Writing the next chapter.", isNow: true }
    ],
    about: {
      loc: 'Chennai, India',
      stats: ['Projects Shipped', 'SkillStacks Users', 'RAG Pipelines'],
      p1: "I'm a Full-Stack Engineer and AI/ML Builder currently **Freelancing**, building production LLM systems and AI applications. I'm pursuing my B.E. in Computer Science at Sathyabama Institute of Science & Technology, Chennai (2023–2027).",
      p2: "I work across the full stack — from Next.js frontends and Node.js APIs to Python ML pipelines, RAG systems, and fine-tuning models. I care deeply about shipping code that **works flawlessly**, **looks beautiful**, and **solves real problems**.",
      tags: ['Open to internships', 'Open to full-time', 'Available for freelance']
    },
    certs: {
      btn: 'View Credential',
      footer: 'All credentials verified on LinkedIn'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'Currently based in Chennai, India',
      labels: { name: '$ name', email: '$ email', subject: '$ subject --select', msg: '$ message --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['Job Opportunity', 'Collaboration', 'Freelance', 'Just saying hi'],
      placeholders: { name: 'Guest', email: 'guest@network.local', msg: 'Initialize communication...' },
      btn: 'Submit',
      status: { success: '-> delivered ✓', error: '-> failed. retry.', sending: '$ sending...' }
    },
    footer: 'Designed & Built by Biju Damian. All rights reserved.'
  },
  hi: {
    nav: { work: 'कार्य', skills: 'कौशल', about: 'परिचय', certs: 'प्रमाणपत्र', contact: 'संपर्क', available: 'उपलब्ध', coding: 'शायद कोडिंग कर रहा हूँ' },
    name: { first: 'बीजू', last: 'डेमियन' },
    hero: {
      tags: 'फुल-स्टैक इंजीनियर × AI बिल्डर × SaaS फाउंडर',
      types: ["AI सिस्टम बना रहा हूँ।", "SaaS उत्पाद लॉन्च कर रहा हूँ।", "भविष्य की इंजीनियरिंग।", "Freelance."],
      workBtn: 'मेरा काम देखें',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ अवसरों के लिए खुला', building: '→ Freelance AI/ML Engineer', projCnt: '→ 8 शिप किए, 3 AI सिस्टम' }
    },
    section: {
      work: 'चयनित कार्य',
      skills: 'टेक डीएनए',
      about: 'कोड के पीछे का दिमाग',
      timeline: 'सफ़र',
      certsLabel: 'सत्यापित साख',
      certsTitle: 'लाइसेंस एवं प्रमाणपत्र',
      certsSub: 'IBM और कॉग्निटिव क्लास से उद्योग-सत्यापित क्रेडेंशियल्स'
    },
    timeline: [
      { year: "2021", text: "अपना पहला कोड लिखा। फिर कभी नहीं रुका।" },
      { year: "2022", text: "TypeScript और Next.js सीखना शुरू किया। असली ऐप बनाना शुरू किए।" },
      { year: "2023", text: "सत्यभामा CSE में शामिल हुए। KidsBank + SkillStacks शिप किए। 500+ उपयोगकर्ता।" },
      { year: "2024", text: "एआई में गहरे उतारे — RAG, LangChain, एजेंटिक सिस्टम, मल्टी-मॉडल चैटबॉट।" },
      { year: "2025", text: "Freelance AI/ML Engineer। उत्पादन एआई वर्कफ़्लो और सीआरएम सिस्टम का निर्माण कर रहे हैं।" },
      { year: "अब", text: "अगला अध्याय लिख रहे हैं।", isNow: true }
    ],
    about: {
      loc: 'चेन्नई, भारत',
      stats: ['प्रोजेक्ट शिप किए', 'स्किल्स-स्टैक्स उपयोगकर्ता', 'AI सिस्टम'],
      p1: "मैं एक फुल-स्टैक इंजीनियर और AI बिल्डर हूँ, जो वर्तमान में **Freelancing** में AI सिस्टम और SaaS उत्पाद बना रहा हूँ। मैं बी.ई. कंप्यूटर विज्ञान कर रहा हूँ (2023-2027)।",
      p2: "मैं फुल स्टैक पर काम करता हूँ - Next.js फ्रंटएंड से लेकर Python ML और LangChain तक। मैं ऐसे उत्पाद बनाने में विश्वास रखता हूँ जो **बेहतरीन काम करें**, **सुंदर दिखें** और **वास्तविक समस्याएं हल करें**।",
      tags: ['इंटर्नशिप के लिए खुला', 'पूर्णकालिक के लिए खुला', 'फ्रीलांस के लिए उपलब्ध']
    },
    certs: {
      btn: 'प्रमाणपत्र देखें',
      footer: 'लिंक्डइन पर सभी साख सत्यापित हैं'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'वर्तमान में चेन्नई, भारत में हूँ',
      labels: { name: '$ नाम', email: '$ ईमेल', subject: '$ विषय --select', msg: '$ संदेश --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['नौकरी का अवसर', 'सहयोग', 'फ्रीलांस', 'बस यूं ही'],
      placeholders: { name: 'अतिथि', email: 'guest@network.local', msg: 'संचार प्रारंभ करें...' },
      btn: 'Submit',
      status: { success: '-> वितरित ✓', error: '-> विफल। पुनः प्रयास करें।', sending: '$ भेजा जा रहा है...' }
    },
    footer: 'बीजू डेमियन द्वारा डिज़ाइन और निर्मित। सर्वाधिकार सुरक्षित।'
  },
  ta: {
    nav: { work: 'பணிகள்', skills: 'திறன்கள்', about: 'சுயவிவரம்', certs: 'சான்றிதழ்கள்', contact: 'தொடர்புக்கு', available: 'கிடைக்கப் பெறுகிறார்', coding: 'கோடிங் செய்கிறார்' },
    name: { first: 'பிஜு', last: 'டேமியன்' },
    hero: {
      tags: 'முழு-ஸ்டாக் பொறியாளர் × AI உருவாக்குனர் × SaaS நிறுவனர்',
      types: ["AI அமைப்புகளை உருவாக்குகிறேன்.", "SaaS தயாரிப்புகளை வெளியிடுகிறேன்.", "எதிர்காலத்தை வடிவமைக்கிறேன்.", "Freelance."],
      workBtn: 'என் பணிகளை காண',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ வாய்ப்புகளுக்கு திறந்திருக்கிறேன்', building: '→ Freelance AI/ML Engineer', projCnt: '→ 8 வெளியிட்டவை, 3 AI அமைப்புகள்' }
    },
    section: {
      work: 'தேர்ந்தெடுக்கப்பட்ட பணிகள்',
      skills: 'தொழில்நுட்ப DNA',
      about: 'குறியீட்டிற்கு பின்னான மனிதர்',
      timeline: 'பயணம்',
      certsLabel: 'சரிபார்க்கப்பட்ட சான்றுகள்',
      certsTitle: 'உரிமங்கள் & சான்றிதழ்கள்',
      certsSub: 'IBM மற்றும் Cognitive Class இலிருந்து சரிபார்க்கப்பட்ட சான்றுகள்'
    },
    timeline: [
      { year: "2021", text: "எடுத்துக்காட்டாக எனது முதல் குறியீட்டை எழுதினேன். நிறுத்தவில்லை." },
      { year: "2022", text: "TypeScript மற்றும் Next.js ஆகியவற்றில் இறங்கினேன். உண்மையான பயன்பாடுகளை உருவாக்க தொடங்கினேன்." },
      { year: "2023", text: "சத்யபாமா சிஎஸ்இ இல் சேர்ந்தேன். கிட்ஸ் பேங்க் + ஸ்கில்ஸ்டாக்ஸ் ஆகியவற்றை வெளியிட்டேன். 500+ பயனர்கள்." },
      { year: "2024", text: "தொடர்ந்து AI-க்குள் ஆழமாக நுழைந்தேன் - RAG, LangChain, agentic systems, பல மாடல் சாட்போட்கள்." },
      { year: "2025", text: "Freelancing. Building production AI workflows, LLM systems & SaaS products." },
      { year: "தற்போது", text: "அடுத்த அத்தியாயத்தை எழுதுகிறேன்.", isNow: true }
    ],
    about: {
      loc: 'சென்னை, இந்தியா',
      stats: ['வெளியிட்ட தயாரிப்புகள்', 'SkillStacks பயனர்கள்', 'AI அமைப்புகள்'],
      p1: "நான் ஒரு முழு-ஸ்டாக் பொறியாளர் மற்றும் AI உருவாக்குனர் தற்பொழுது **Freelancing** க்காக AI மற்றும் SaaS தயாரிப்புகளை உருவாக்கி வருகிறேன். நான் கணினி அறிவியல் பொறியியல் படிக்கிறேன் (2023-2027).",
      p2: "Next.js முதல் Python ML மற்றும் LangChain RAG சிஸ்டம்கள் வரை நான் முழு ஸ்டாக்கிலும் வேலை செய்கிறேன். சிறப்பாக செயல்படும், அழகாக இருக்கும் மற்றும் உண்மையான சிக்கல்களைத் தீர்க்கும் தயாரிப்புகளை வெளியிடுவதில் அதிக அக்கறை காட்டுகிறேன்.",
      tags: ['பயிற்சிக்கு திறந்திருக்கிறேன்', 'முழுநேர வேலைக்கு திறந்திருக்கிறேன்', 'ப்ரீலான்ஸிற்கு கிடைக்கப்பெறுகிறார்']
    },
    certs: {
      btn: 'சான்றைக் காண்க',
      footer: 'LinkedIn இல் சரிபார்க்கப்பட்ட அனைத்து சான்றுகளும்'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'தற்பொழுது சென்னை, இந்தியாவில் வசிக்கிறேன்',
      labels: { name: '$ பெய‌ர்', email: '$ மின்னஞ்சல்', subject: '$ பொருள் --select', msg: '$ செய்தி --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['வேலை வாய்ப்பு', 'கூட்டாண்மை', 'ப்ரீலான்ஸ்', 'சும்மா பேச'],
      placeholders: { name: 'விருந்தினர்', email: 'guest@network.local', msg: 'தொடர்பை துவங்குக...' },
      btn: 'சமர்ப்பி',
      status: { success: '-> டெலிவரி செய்யப்பட்டது ✓', error: '-> தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.', sending: '$ அனுப்புகிறது...' }
    },
    footer: 'பிஜு டேமியனால் வடிவமைக்கப்பட்டு உருவாக்கப்பட்டது. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
  },
  te: {
    nav: { work: 'పనులు', skills: 'నైపుణ్యాలు', about: 'గురించి', certs: 'సర్టిఫికెట్లు', contact: 'సంప్రదించండి', available: 'అందుబాటులో', coding: 'బహుశా కోడింగ్ చేస్తున్నారు' },
    name: { first: 'బిజు', last: 'డామియన్' },
    hero: {
      tags: 'ఫుల్-స్టాక్ ఇంజనీర్ × AI బిల్డర్ × SaaS ఫౌండర్',
      types: ["AI సిస్టమ్స్ నిర్మిస్తున్నాను.", "SaaS ప్రోడక్ట్స్ లాంచ్ చేస్తున్నాను.", "భవిష్యత్తు రూపకల్పన.", "@ రేర్-ఆటమ్."],
      workBtn: 'నా పనిని చూడండి',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ అవకాశాలకు సిద్ధంగా ఉన్నాను', building: '→ Freelancing లో నిర్మిస్తున్నాను', projCnt: '→ 8 ప్రాజెక్ట్స్, 3 AI సిస్టమ్స్' }
    },
    section: {
      work: 'ఎంచుకున్న పని',
      skills: 'టెక్ DNA',
      about: 'కోడ్ వెనుక మనస్సు',
      timeline: 'ప్రయాణం',
      certsLabel: 'ధృవీకరించబడిన ఆధారాలు',
      certsTitle: 'లైసెన్స్‌లు & సర్టిఫికేషన్‌లు',
      certsSub: 'IBM & కాగ్నిటివ్ క్లాస్ నుండి ఆధారాలు'
    },
    timeline: [
      { year: "2021", text: "నా ఆరంభపు కోడ్ రాశాను. ఇక ఆగలేదు." },
      { year: "2022", text: "TypeScript మరియు Next.js లోకి దిగాను. నిజమైన యాప్‌లు నిర్మించడం ప్రారంభించాను." },
      { year: "2023", text: "సత్యభామ సీఎస్‌ఈ లో చేరాను. KidsBank + SkillStacks షిప్ చేశాం. 500+ యూజర్లు." },
      { year: "2024", text: "AI లోతుల్లోకి దూకాను — RAG, LangChain, ఏజెంటిక్ సిస్టమ్స్, పల విధాల చాట్‌బాట్‌లు." },
      { year: "2025", text: "Freelancing లో చేరాను. ప్రొడక్షన్ AI వర్క్‌ఫ్లోలు మరియు CRM సిస్టమ్‌లను అభివృద్ధి చేస్తున్నాను." },
      { year: "ఇపుడు", text: "తదుపరి అధ్యాయాన్ని రచిస్తున్నాను.", isNow: true }
    ],
    about: {
      loc: 'చెన్నై, ఇండియా',
      stats: ['పూర్తిచేసిన ప్రాజెక్టులు', 'స్కిల్ స్టాక్స్ యూజర్లు', 'AI సిస్టమ్స్'],
      p1: "నేను ఫుల్-స్టాక్ ఇంజనీర్ మరియు AI బిల్డర్‌ను, ప్రస్తుతం **Freelancing** వద్ద పనిచేస్తున్నాను. సత్యభామ ఇన్స్టిట్యూట్ ఆఫ్ సైన్స్ & టెక్నాలజీ (2023-2027) లో B.E చదువుతున్నాను.",
      p2: "నేను Next.js ఫ్రంటెండ్ల నుండి Python ML పైప్‌లైన్‌ల వరకు అన్నీ అభివృద్ధి చేస్తాను. అద్భుతంగా పనిచేసే, అందంగా కనిపించే మరియు నిజమైన సమస్యలను పరిష్కరించే ప్రాజెక్టులను నిర్మించడం నాకిష్టం.",
      tags: ['ఇంటర్న్‌షిప్‌లకు సిద్ధం', 'ఫుల్-టైమ్ కోసం చూస్తున్నాను', 'ఫ్రీలాన్స్‌కు అందుబాటులో']
    },
    certs: {
      btn: 'ఆధారాన్ని చూడండి',
      footer: 'అన్ని ఆధారాలు లింక్డ్‌ఇన్‌లో ధృవీకరించబడ్డాయి'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'ప్రస్తుతం చెన్నై (ఇండియా) లో ఉన్నాను',
      labels: { name: '$ పేరు', email: '$ ఈమెయిల్', subject: '$ అంశం --select', msg: '$ సందేశం --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['ఉద్యోగ అవకాశం', 'సహకారం', 'ఫ్రీలాన్స్', 'పలకరింపు'],
      placeholders: { name: 'అతిథి', email: 'guest@network.local', msg: 'కమ్యూనికేషన్ ప్రారంభించండి...' },
      btn: 'సమర్పించండి',
      status: { success: '-> పంపబడింది ✓', error: '-> విఫలమైంది. మళ్ళీ ప్రయత్నించండి.', sending: '$ పంపుతున్నాము...' }
    },
    footer: 'బిజు డామియన్ నిర్మించారు. సర్వ అధికారాలు భద్రం.'
  },
  fr: {
    nav: { work: 'Projets', skills: 'Compétences', about: 'À propos', certs: 'Certs', contact: 'Contact', available: 'Disponible', coding: 'probablement en train de coder' },
    name: { first: 'BIJU', last: 'DAMIAN' },
    hero: {
      tags: 'Ingénieur Full-Stack × Créateur d\'IA × Fondateur SaaS',
      types: ["Création de systèmes d'IA.", "Expédition de produits SaaS.", "Ingénierie du futur.", "Freelance."],
      workBtn: 'Voir mon travail',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ Ouvert aux opportunités', building: '→ Construction Freelance', projCnt: '→ 8 expédiés, 3 systèmes d\'IA' }
    },
    section: {
      work: 'Travaux Sélectionnés',
      skills: 'ADN Technologique',
      about: 'L\'esprit derrière le code',
      timeline: 'Le Parcours',
      certsLabel: 'CRÉDENTIELS VÉRIFIÉS',
      certsTitle: 'Licences & Certifications',
      certsSub: 'Certifications de l\'industrie par IBM & Cognitive Class'
    },
    timeline: [
      { year: "2021", text: "J'ai écrit ma première ligne de code. Je ne me suis jamais arrêté." },
      { year: "2022", text: "Découverte de TypeScript et Next.js. J'ai commencé à construire de vraies applications." },
      { year: "2023", text: "Rejoint Sathyabama CSE. J'ai livré KidsBank + SkillStacks. 500+ utilisateurs." },
      { year: "2024", text: "Plongeon dans l'IA — RAG, LangChain, systèmes agentiques, chatbots multi-modèles." },
      { year: "2025", text: "Rejoint Freelancing. Construction de flux de travail d'IA de production et de systèmes CRM." },
      { year: "Maint.", text: "Écriture du prochain chapitre.", isNow: true }
    ],
    about: {
      loc: 'Chennai, Inde',
      stats: ['Projets Livrés', 'Utilisateurs SkillStacks', 'Systèmes d\'IA'],
      p1: "Je suis un ingénieur Full-Stack et créateur d'IA actuellement chez **Freelancing**, construisant des systèmes d'IA agentiques et des produits SaaS. Je poursuis une licence en informatique (2023-2027).",
      p2: "Je travaille sur l'ensemble de la pile - des frontends Next.js à Python ML et aux systèmes LangChain. J'ai à cœur de livrer des produits qui **fonctionnent parfaitement**, sont **magnifiques**, et **résolvent de vrais problèmes**.",
      tags: ['Ouvert aux stages', 'Ouvert aux temps pleins', 'Disponible en freelance']
    },
    certs: {
      btn: 'Voir le certificat',
      footer: 'Tous les diplômes sont vérifiés sur LinkedIn'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'Actuellement basé à Chennai, Inde',
      labels: { name: '$ nom', email: '$ email', subject: '$ sujet --select', msg: '$ message --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['Opportunité d\'emploi', 'Collaboration', 'Freelance', 'Juste pour dire bonjour'],
      placeholders: { name: 'Invité', email: 'guest@network.local', msg: 'Initialiser la communication...' },
      btn: 'Envoyer',
      status: { success: '-> délivré ✓', error: '-> échec. réessayer.', sending: '$ envoi en cours...' }
    },
    footer: 'Conçu et réalisé par Biju Damian. Tous droits réservés.'
  },
  de: {
    nav: { work: 'Projekte', skills: 'Fähigkeiten', about: 'Über Mich', certs: 'Zertifikate', contact: 'Kontakt', available: 'Verfügbar', coding: 'programmiert wahrscheinlich' },
    name: { first: 'BIJU', last: 'DAMIAN' },
    hero: {
      tags: 'Full-Stack Ingenieur × KI-Entwickler × SaaS-Gründer',
      types: ["Aufbau von KI-Systemen.", "Versand von SaaS-Produkten.", "Entwicklung der Zukunft.", "Freelance."],
      workBtn: 'Meine Arbeit',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ Offen für Angebote', building: '→ Entwicklung Freelance', projCnt: '→ 8 ausgeliefert, 3 KI-Systeme' }
    },
    section: {
      work: 'Ausgewählte Projekte',
      skills: 'Tech-DNA',
      about: 'Der Kopf hinter dem Code',
      timeline: 'Die Reise',
      certsLabel: 'VERIFIZIERTE NACHWEISE',
      certsTitle: 'Lizenzen & Zertifizierungen',
      certsSub: 'Zertifikate der Industrie von IBM & Cognitive Class'
    },
    timeline: [
      { year: "2021", text: "Meine erste Zeile Code geschrieben. Seitdem nicht mehr aufgehört." },
      { year: "2022", text: "In TypeScript und Next.js vertieft. Angefangen, echte Apps zu bauen." },
      { year: "2023", text: "Sathyabama CSE beigetreten. KidsBank + SkillStacks veröffentlicht. 500+ Nutzer." },
      { year: "2024", text: "Tief in KI eingetaucht — RAG, LangChain, agentische Systeme, Multimodale Chatbots." },
      { year: "2025", text: "Freelancing beigetreten. Erstellung von Produktions-KI-Workflows und CRM-Systemen." },
      { year: "Jetzt", text: "Schreibe das nächste Kapitel.", isNow: true }
    ],
    about: {
      loc: 'Chennai, Indien',
      stats: ['Abgeschlossene Projekte', 'SkillStacks Nutzer', 'KI-Systeme'],
      p1: "Ich bin Full-Stack-Ingenieur und KI-Entwickler bei **Freelancing** und entwickle agentenbasierte KI-Systeme und SaaS-Produkte. Ich studiere Informatik am Sathyabama Institute (2023–2027).",
      p2: "Ich arbeite im gesamten Stack – von Next.js über Python-ML-Pipelines bis zu LangChain-RAG-Systemen. Es ist mir wichtig, Produkte zu liefern, die **reibungslos funktionieren**, **gut aussehen** und **echte Probleme lösen**.",
      tags: ['Offen für Praktika', 'Offen für Vollzeit', 'Verfügbar als Freelancer']
    },
    certs: {
      btn: 'Zertifikat ansehen',
      footer: 'Alle Nachweise auf LinkedIn verifiziert'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'Derzeit in Chennai, Indien',
      labels: { name: '$ name', email: '$ email', subject: '$ betreff --select', msg: '$ nachricht --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['Stellenangebot', 'Kollaboration', 'Freelance', 'Nur mal hallo sagen'],
      placeholders: { name: 'Gast', email: 'guest@network.local', msg: 'Kommunikation initiieren...' },
      btn: 'Absenden',
      status: { success: '-> zugestellt ✓', error: '-> fehlgeschlagen. erneut versuchen.', sending: '$ sende...' }
    },
    footer: 'Entworfen & Entwickelt von Biju Damian. Alle Rechte vorbehalten.'
  },
  es: {
    nav: { work: 'Proyectos', skills: 'Habilidades', about: 'Sobre Mí', certs: 'Certificados', contact: 'Contacto', available: 'Disponible', coding: 'probablemente codificando' },
    name: { first: 'BIJU', last: 'DAMIAN' },
    hero: {
      tags: 'Ingeniero Full-Stack × Creador de IA × Fundador SaaS',
      types: ["Construyendo sistemas de IA.", "Lanzando productos SaaS.", "Ingeniería del futuro.", "Freelance."],
      workBtn: 'Ver mi trabajo',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ Abierto a oportunidades', building: '→ Construyendo Freelance', projCnt: '→ 8 enviados, 3 sistemas de IA' }
    },
    section: {
      work: 'Trabajos Destacados',
      skills: 'ADN Tecnológico',
      about: 'La mente detrás del código',
      timeline: 'El Viaje',
      certsLabel: 'CREDENCIALES VERIFICADAS',
      certsTitle: 'Licencias y Certificaciones',
      certsSub: 'Credenciales de la industria verificadas por IBM y Cognitive Class'
    },
    timeline: [
      { year: "2021", text: "Escribí mi primera línea de código. No me detuve." },
      { year: "2022", text: "Descubrí TypeScript y Next.js. Empecé a crear aplicaciones reales." },
      { year: "2023", text: "Ingresé a Sathyabama CSE. Lancé KidsBank + SkillStacks. 500+ usuarios." },
      { year: "2024", text: "Inmersión profunda en IA — RAG, LangChain, sistemas agénticos, chatbots multimodales." },
      { year: "2025", text: "Me uní a Freelancing. Construyendo flujos de trabajo de IA de producción y sistemas CRM." },
      { year: "Ahora", text: "Escribiendo el próximo capítulo.", isNow: true }
    ],
    about: {
      loc: 'Chennai, India',
      stats: ['Proyectos Entregados', 'Usuarios SkillStacks', 'Sistemas de IA'],
      p1: "Soy un ingeniero Full-Stack y creador de IA actualmente en **Freelancing**, desarrollando sistemas de IA agénticos y productos SaaS. Estudio Ingeniería Informática (2023-2027).",
      p2: "Trabajo en todo el stack: frontends Next.js, APIs de Node, pipelines de ML en Python y sistemas RAG LangChain. Me apasiona crear cosas que **funcionen impecablemente**, **se vean hermosas** y **resuelvan problemas reales**.",
      tags: ['Abierto a pasantías', 'Abierto a tiempo completo', 'Disponible para freelance']
    },
    certs: {
      btn: 'Ver Credencial',
      footer: 'Todas las credenciales verificadas en LinkedIn'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'Actualmente basado en Chennai, India',
      labels: { name: '$ nombre', email: '$ email', subject: '$ asunto --select', msg: '$ mensaje --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['Oportunidad laboral', 'Colaboración', 'Freelance', 'Solo para saludar'],
      placeholders: { name: 'Invitado', email: 'guest@network.local', msg: 'Inicializar comunicación...' },
      btn: 'Enviar',
      status: { success: '-> entregado ✓', error: '-> falló. reintentar.', sending: '$ enviando...' }
    },
    footer: 'Diseñado y construido por Biju Damian. Todos los derechos reservados.'
  },
  pt: {
    nav: { work: 'Projetos', skills: 'Habilidades', about: 'Sobre Mim', certs: 'Certs', contact: 'Contato', available: 'Disponível', coding: 'provavelmente codificando' },
    name: { first: 'BIJU', last: 'DAMIAN' },
    hero: {
      tags: 'Engenheiro Full-Stack × Criador de IA × Fundador SaaS',
      types: ["Construindo sistemas de IA.", "Lançando produtos SaaS.", "Engenharia do futuro.", "Freelance."],
      workBtn: 'Ver meu trabalho',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ Aberto a oportunidades', building: '→ Construindo Freelance', projCnt: '→ 8 entregues, 3 sistemas de IA' }
    },
    section: {
      work: 'Trabalhos Selecionados',
      skills: 'DNA Tecnológico',
      about: 'A mente por trás do código',
      timeline: 'A Jornada',
      certsLabel: 'CREDENCIAS VERIFICADAS',
      certsTitle: 'Licenças e Certificações',
      certsSub: 'Credenciais verificadas da IBM & Cognitive Class'
    },
    timeline: [
      { year: "2021", text: "Escrevi minha primeira linha de código. Nunca mais parei." },
      { year: "2022", text: "Descobri o TypeScript e o Next.js. Comecei a construir aplicativos reais." },
      { year: "2023", text: "Entrei na Sathyabama CSE. Entreguei KidsBank + SkillStacks. 500+ usuários." },
      { year: "2024", text: "Aprofunde-me em IA — RAG, LangChain, sistemas agênticos, chatbots multimodais." },
      { year: "2025", text: "Entrei para a Freelancing. Construindo fluxos de trabalho de IA de produção e sistemas CRM." },
      { year: "Agora", text: "Escrevendo o próximo capítulo.", isNow: true }
    ],
    about: {
      loc: 'Chennai, Índia',
      stats: ['Projetos Entregues', 'Usuários SkillStacks', 'Sistemas de IA'],
      p1: "Sou Engenheiro Full-Stack e Criador de IA na **Freelancing**, desenvolvendo sistemas SaaS e agentes de IA avançados. Estou na graduação de Ciência da Computação (2023–2027).",
      p2: "Trabalho em toda a stack, de Next.js a LangChain RAG. Eu me importo profundamente em lançar coisas que **funcionem perfeitamente**, **sejam lindas** e **resolvam problemas reais**.",
      tags: ['Aberto a estágios', 'Aberto para tempo integral', 'Disponível para freelance']
    },
    certs: {
      btn: 'Ver Credencial',
      footer: 'Todas as credenciais verificadas no LinkedIn'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'Atualmente em Chennai, Índia',
      labels: { name: '$ nome', email: '$ email', subject: '$ assunto --select', msg: '$ mensagem --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['Oportunidade de Emprego', 'Colaboração', 'Freelance', 'Só dizendo oi'],
      placeholders: { name: 'Convidado', email: 'guest@network.local', msg: 'Inicializando comunicação...' },
      btn: 'Enviar',
      status: { success: '-> entregue ✓', error: '-> falhou. tente novamente.', sending: '$ enviando...' }
    },
    footer: 'Desenhado e Construído por Biju Damian. Todos os direitos reservados.'
  },
  ja: {
    nav: { work: '作品', skills: 'スキル', about: '自己紹介', certs: '資格', contact: '連絡先', available: '対応可能', coding: 'たぶんコーディング中' },
    name: { first: 'ビジュ', last: 'ダミアン' },
    hero: {
      tags: 'フルスタックエンジニア × AIビルダー × SaaS創設者',
      types: ["AIシステムを構築中。", "SaaS製品をリリース。", "未来のエンジニアリング。", "Freelance."],
      workBtn: '作品を見る',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ 案件を募集しています', building: '→ 構築中 Freelance', projCnt: '→ 8つの製品、3つのAIシステム' }
    },
    section: {
      work: '厳選された作品',
      skills: '技術的DNA',
      about: 'コードの背後にある精神',
      timeline: '軌跡',
      certsLabel: '検証済みの資格',
      certsTitle: 'ライセンスと認定資格',
      certsSub: 'IBMとCognitive Classの業界検証済みの資格'
    },
    timeline: [
      { year: "2021", text: "初めてコードを書いた。そこから止まらなかった。" },
      { year: "2022", text: "TypeScriptとNext.jsに没頭。実際のアプリを作り始めた。" },
      { year: "2023", text: "Sathyabama CSEに入学。KidsBankとSkillStacksをリリース。500人以上のユーザー。" },
      { year: "2024", text: "AIの世界へ — RAG、LangChain、エージェントシステム、マルチモーダルチャットボット。" },
      { year: "2025", text: "Freelancingに参加。本番環境のAIワークフローとCRMシステムを構築中。" },
      { year: "現在", text: "次の章を執筆中。", isNow: true }
    ],
    about: {
      loc: 'インド、チェンナイ',
      stats: ['ローンチした製品', 'SkillStacksユーザー', 'AIシステム'],
      p1: "私は現在**Freelancing**でフルスタックエンジニアおよびAIビルダーとして働き、SaaS製品とエージェント型AIを開発しています。コンピュータサイエンスの学士号の取得中です（2023年〜2027年）。",
      p2: "Next.jsからPython MLやLangChainまで、フルスタックで開発しています。**完璧に機能し**、**美しく**、**現実の問題を解決する**製品を出荷することを非常に重視しています。",
      tags: ['インターンシップ募集', 'フルタイム募集', 'フリーランスも受付中']
    },
    certs: {
      btn: '資格を表示',
      footer: 'すべての資格はLinkedInで確認済みです'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: '現在はインドのチェンナイを拠点としています',
      labels: { name: '$ なまえ', email: '$ メールアドレス', subject: '$ 件名 --select', msg: '$ メッセージ --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['お仕事の依頼', 'コラボレーション', 'フリーランス', 'ただの挨拶'],
      placeholders: { name: 'ゲスト', email: 'guest@network.local', msg: '通信を初期化中...' },
      btn: '送信',
      status: { success: '-> 送信完了 ✓', error: '-> 失敗しました。再試行してください。', sending: '$ 送信中...' }
    },
    footer: 'Biju Damian によって設計・開発されました。無断複写・転載を禁じます。'
  },
  ko: {
    nav: { work: '프로젝트', skills: '기술', about: '소개', certs: '자격증', contact: '연락처', available: '작업 가능', coding: '아마 코딩 중일 듯' },
    name: { first: '비주', last: '다미안' },
    hero: {
      tags: '풀스택 엔지니어 × AI 빌더 × SaaS 창립자',
      types: ["AI 시스템 구축 중.", "SaaS 제품 출시 중.", "미래를 구축합니다.", "Freelance."],
      workBtn: '작업 보기',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ 새로운 기회에 열려 있음', building: '→ Freelancing에서 빌드 중', projCnt: '→ 8개 출시, 3개 AI 시스템' }
    },
    section: {
      work: '주요 작업물',
      skills: '기술 DNA',
      about: '코드 뒤의 사람',
      timeline: '나의 여정',
      certsLabel: '검증된 자격 증명',
      certsTitle: '라이선스 및 자격증',
      certsSub: 'IBM 및 Cognitive Class의 검증된 자격 증명'
    },
    timeline: [
      { year: "2021", text: "나의 첫 코드 작성을 시작으로 멈추지 않았다." },
      { year: "2022", text: "TypeScript와 Next.js에 빠져 실제 앱을 만들기 시작했다." },
      { year: "2023", text: "Sathyabama CSE에 입학. KidsBank + SkillStacks 출시. 500+ 활성 사용자 보유." },
      { year: "2024", text: "AI 딥다이브 — RAG, LangChain, 에이전트 시스템, 다중 모달 챗봇." },
      { year: "2025", text: "Freelancing에 합류. 프로덕션 AI 워크플로우 및 CRM 시스템 구축 중." },
      { year: "현재", text: "새로운 장을 쓰는 중.", isNow: true }
    ],
    about: {
      loc: '인도 첸나이',
      stats: ['출시한 프로젝트', 'SkillStacks 사용자', 'AI 시스템'],
      p1: "저는 현재 **Freelancing**에서 풀스택 엔지니어 및 AI 빌더로 일하며 에이전트 AI 시스템과 SaaS 제품을 만들고 있습니다. 컴퓨터 과학 학부를 전공하고 있습니다 (2023-2027).",
      p2: "Next.js 프론트엔드부터 LangChain RAG 시스템까지 풀스택으로 작업합니다. **완벽하게 작동하고**, **아름답고**, **실제 문제를 해결하는** 제품을 출시하는 것을 깊이 중요하게 생각합니다.",
      tags: ['인턴십 지원 가능', '풀타임 지원 가능', '프리랜서 작업 가능']
    },
    certs: {
      btn: '자격증 보기',
      footer: '모든 자격 증명은 LinkedIn에서 확인 가능'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: '현재 인도 첸나이 거주',
      labels: { name: '$ 이름', email: '$ 이메일', subject: '$ 제목 --select', msg: '$ 메시지 --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['채용 제안', '콜라보레이션', '외주/프리랜서', '단순 인사'],
      placeholders: { name: '게스트', email: 'guest@network.local', msg: '통신 초기화 중...' },
      btn: '전송',
      status: { success: '-> 전송 완료 ✓', error: '-> 실패. 다시 시도하세요.', sending: '$ 전송 중...' }
    },
    footer: 'Biju Damian 디자인 & 제작. 모든 권리 보유.'
  },
  zh: {
    nav: { work: '作品', skills: '技能', about: '关于', certs: '证实', contact: '联系', available: '可以接单', coding: '大概在写代码' },
    name: { first: '比朱', last: '达米安' },
    hero: {
      tags: '全栈工程师 × AI构建者 × SaaS创始人',
      types: ["构建人工智能系统。", "发布SaaS产品。", "设计未来。", "Freelance."],
      workBtn: '查看我的作品',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ 欢迎合作机会', building: '→ 构建在 Freelancing', projCnt: '→ 发布8个项目, 3个AI系统' }
    },
    section: {
      work: '精选作品',
      skills: '技术基因DNA',
      about: '代码背后的思想',
      timeline: '职业旅程',
      certsLabel: '经验证的资质',
      certsTitle: '执照与认证',
      certsSub: '来自IBM的行业认证证书'
    },
    timeline: [
      { year: "2021", text: "写下了第一行代码，从未停下。" },
      { year: "2022", text: "涉足 TypeScript 和 Next.js，开始构建真正的应用程序。" },
      { year: "2023", text: "加入Sathyabama CSE。发布了KidsBank和SkillStacks。500+名用户。" },
      { year: "2024", text: "深入研究AI — RAG、LangChain、代理系统、多模态聊天机器人。" },
      { year: "2025", text: "加入Freelancing。构建生产级AI工作流和CRM系统。" },
      { year: "现在", text: "正在谱写新的篇章。", isNow: true }
    ],
    about: {
      loc: '印度，金奈',
      stats: ['已交付项目', 'SkillStacks用户', 'AI系统'],
      p1: "我是一名全栈工程师和人工智能构建者，目前在 **Freelancing** 构建代理AI系统和SaaS产品。我正在Sathyabama理工学院攻读计算机科学学士学位（2023-2027）。",
      p2: "我的技术栈覆盖广泛——从Next.js前端到Python机器学习管道和LangChain系统。我深切关注交付**运行完美**、**外表美观**且能**解决实际问题**的产品。",
      tags: ['寻找实习机会', '寻找全职机会', '可接兼职/自由职业']
    },
    certs: {
      btn: '查看证书',
      footer: '所有证书验证均可通过LinkedIn查看'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: '目前位于印度金奈基地',
      labels: { name: '$ 姓名', email: '$ 邮箱', subject: '$ 主题 --select', msg: '$ 留言 --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['工作机会', '合作', '自由职业外包', '打个招呼'],
      placeholders: { name: '访客', email: 'guest@network.local', msg: '初始化通信...' },
      btn: '发 送',
      status: { success: '-> 发送成功 ✓', error: '-> 发送失败。请重试。', sending: '$ 发送中...' }
    },
    footer: '由 Biju Damian 设计构建。保留所有权利。'
  },
  ar: {
    nav: { work: 'الأعمال', skills: 'المهارات', about: 'نبذة', certs: 'الشهادات', contact: 'اتصل بنا', available: 'متاح للعمل', coding: 'ربما يكتب الكود الآن' },
    name: { first: 'بيجو', last: 'داميان' },
    hero: {
      tags: 'مهندس فول-ستاك × باني ذكاء اصطناعي × مؤسس SaaS',
      types: ["بناء أنظمة الذكاء الاصطناعي.", "إطلاق منتجات SaaS.", "هندسة المستقبل.", "Freelance."],
      workBtn: 'رؤية أعمالي',
      term: { whoami: 'whoami', stack: 'stack --list', current: 'current', proj: 'projects --count', status: 'status', open: '✓ متاح للفرص والمشاريع', building: '→ يبني في Freelancing', projCnt: '→ 8 مشاريع, 3 أنظمة ذكاء اصطناعي' }
    },
    section: {
      work: 'أعمال مختارة',
      skills: 'الحمض النووي التقني',
      about: 'العقل خلف الكود',
      timeline: 'المسيرة التقنية',
      certsLabel: 'اعتمادات موثقة',
      certsTitle: 'التراخيص والشهادات',
      certsSub: 'اعتمادات صناعية موثقة من IBM و Cognitive Class'
    },
    timeline: [
      { year: "2021", text: "كتبت أول سطر برمجي، ولم أتوقف أبداً." },
      { year: "2022", text: "تعمقت في TypeScript و Next.js، وبدأت في بناء تطبيقات حقيقية." },
      { year: "2023", text: "التحقت بـ Sathyabama CSE. أطلقت KidsBank و SkillStacks. لأكثر من 500 مستخدم." },
      { year: "2024", text: "التعمق في الذكاء الاصطناعي — RAG، LangChain، الأنظمة الوكيلة، وتطبيقات الدردشة." },
      { year: "2025", text: "انضممت إلى Freelancing، أبني تدفقات عمل الذكاء الاصطناعي وأنظمة CRM." },
      { year: "الآن", text: "أكتب الفصل التالي.", isNow: true }
    ],
    about: {
      loc: 'تشيناي، الهند',
      stats: ['مشاريع تم تسليمها', 'مستخدمي SkillStacks', 'أنظمة ذكاء اصطناعي'],
      p1: "أنا مهندس فول-ستاك وباني ذكاء اصطناعي أعمل حالياً في **Freelancing** في بناء أنظمة الذكاء الاصطناعي المستقلة ومنتجات SaaS. أدرس علوم الكمبيوتر في (2023-2027).",
      p2: "أعمل على كامل التقنيات - من واجهات Next.js إلى خوادم Python ML وأنظمة LangChain. أهتم بعمق بإصدار منتجات **تعمل بشكل مثالي**، **شكلها جميل**، و**تحل مشاكل وتحديات حقيقية**.",
      tags: ['متاح للتدريب', 'متاح للعمل بدوام كامل', 'متاح للعمل الحر']
    },
    certs: {
      btn: 'عرض الشهادة',
      footer: 'جميع الاعتمادات تم توثيقها بالكامل على LinkedIn'
    },
    contact: {
      title1: "Let's Build",
      title2: "Something Insane Together.",
      loc: 'متواجد حالياً في تشيناي، الهند',
      labels: { name: '$ الاسم', email: '$ البريد الإلكتروني', subject: '$ الموضوع --select', msg: '$ الرسالة --write', emailCard: 'Email', hfCard: 'HuggingFace' },
      subs: ['فرصة عمل', 'تعاون', 'عمل حر', 'فقط لإلقاء التحية'],
      placeholders: { name: 'زائر', email: 'guest@network.local', msg: 'تهيئة الاتصال...' },
      btn: 'إرسال',
      status: { success: '-> تم التسليم ✓', error: '-> فشل. أعد المحاولة.', sending: '$ جاري الإرسال...' }
    },
    footer: 'تم التصميم والبناء بواسطة Biju Damian. جميع الحقوق محفوظة.'
  }
};
