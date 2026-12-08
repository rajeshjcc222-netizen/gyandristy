import type { ClassLevel } from '../types/study';

export interface SkillRoadmapItem {
  id: string;
  classLevel: ClassLevel;
  title: string;
  hindiTitle: string;
  deviceRequirement: string;
  duration: string;
  skills: string[];
  zeroCostProject: string;
  hindiProject: string;
  careerPaths: string[];
}

export interface FreeCertificateItem {
  id: string;
  provider: string;
  title: string;
  hindiDesc: string;
  domain: string;
  cost: string;
  url: string;
  recommendedFor: ClassLevel[];
}

export interface ScholarshipItem {
  id: string;
  name: string;
  hindiName: string;
  benefit: string;
  provider: string;
  url: string;
  deadlineNote: string;
  eligibilityChecklist: string[];
}

export const SKILL_ROADMAPS: SkillRoadmapItem[] = [
  {
    id: 'road-9',
    classLevel: 'Class 9',
    title: 'Digital Literacy, Spreadsheet Logic & Scratch Science Models',
    hindiTitle: 'डिजिटल साक्षरता, स्प्रेडशीट एवं विज्ञान मॉडल',
    deviceRequirement: 'Basic Android Phone / School Computer',
    duration: '4–6 Weeks (30 min/day)',
    skills: ['LibreOffice / Google Sheets', 'Scratch Block Coding', 'Hindi-English Technical Typing'],
    zeroCostProject: 'Build a Village Rainfall & Crop Expense Tracker in Google Sheets + an animated Water Cycle model in Scratch.',
    hindiProject: 'गूगल शीट्स में गाँव की वर्षा व फसल खर्च ट्रैकर तथा स्क्रैच में जल चक्र का एनिमेटेड मॉडल बनाएँ।',
    careerPaths: ['Data Analyst', 'Agri-Tech Innovator', 'Software Engineer'],
  },
  {
    id: 'road-10',
    classLevel: 'Class 10',
    title: 'HTML/CSS Web Basics, Canva Visual Notes & Science Exhibition Prototype',
    hindiTitle: 'वेब डिजाइनिंग, विजुअल नोट्स एवं विज्ञान प्रदर्शनी प्रोजेक्ट',
    deviceRequirement: 'Android Phone (TrebEdit / Replit) or School PC',
    duration: '6–8 Weeks',
    skills: ['HTML5 & CSS3', 'Scientific Diagram Design', 'Problem Pitching for INSPIRE-MANAK'],
    zeroCostProject: 'Create a Bilingual School Noticeboard & NCERT Formula Revision Webpage hosted free on GitHub Pages.',
    hindiProject: 'अपने विद्यालय के लिए द्विभाषी सूचना बोर्ड एवं NCERT सूत्र रिविजन वेबपेज बनाकर मुफ्त में प्रकाशित करें।',
    careerPaths: ['Frontend Developer', 'UI/UX Designer', 'Science Communicator'],
  },
  {
    id: 'road-11',
    classLevel: 'Class 11',
    title: 'Python Problem Solving, GitHub Portfolio & Applied AI Literacy',
    hindiTitle: 'पायथन प्रोग्रामिंग, गिटहब पोर्टफोलियो एवं एआई साक्षरता',
    deviceRequirement: 'Phone (Pydroid 3 / Google Colab) or Laptop',
    duration: '8–10 Weeks',
    skills: ['Python Fundamentals', 'NumPy / Physics Formula Calculators', 'Prompt Engineering & AI Safety'],
    zeroCostProject: 'Build a Python NCERT Numerical Solver for Kinematics & Ohm’s Law + publish clean notes on GitHub.',
    hindiProject: 'पायथन में गति विज्ञान और ओम के नियम का आंकिक सॉल्वर बनाएँ और गिटहब पर साझा करें।',
    careerPaths: ['AI/ML Engineer', 'Backend Developer', 'Research Scientist'],
  },
  {
    id: 'road-12',
    classLevel: 'Class 12',
    title: 'Full-Stack Web App, Data Visualization & Competitive Exam Readiness',
    hindiTitle: 'फुल-स्टैक वेब ऐप, डेटा विश्लेषण एवं प्रतियोगी तैयारी',
    deviceRequirement: 'School Lab PC / Entry-Level Laptop',
    duration: '8–12 Weeks',
    skills: ['JavaScript & APIs', 'SQL / Database Basics', 'CUET / JEE / NEET Smart Revision Analytics'],
    zeroCostProject: 'Launch a Local Mandi Price or Career Guidance Mini-App solving a real problem in your district for hackathons.',
    hindiProject: 'अपने जिले की किसी वास्तविक समस्या (जैसे मंडी भाव या करियर गाइड) के लिए एक उपयोगी मिनी-ऐप तैयार करें।',
    careerPaths: ['Full-Stack Engineer', 'Product Builder', 'Civil Services / Tech Policy'],
  },
];

export const FREE_CERTIFICATES: FreeCertificateItem[] = [
  {
    id: 'cert-swayam',
    provider: 'Ministry of Education, Govt. of India',
    title: 'SWAYAM / NPTEL School & Foundation Courses',
    hindiDesc: 'आईआईटी व एनसीईआरटी के प्रोफेसरों द्वारा निःशुल्क विज्ञान, गणित, कंप्यूटर और करियर पाठ्यक्रम।',
    domain: 'NCERT · Engineering · Science',
    cost: '100% Free Learning (Govt Verified)',
    url: 'https://swayam.gov.in/',
    recommendedFor: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
  },
  {
    id: 'cert-skillindia',
    provider: 'Ministry of Skill Development (NSDC)',
    title: 'Skill India Digital Hub (SIDH)',
    hindiDesc: 'भारत सरकार के आधिकारिक पोर्टल पर हिंदी व अंग्रेजी में एआई, डेटा एंट्री, इलेक्ट्रॉनिक्स और डिजिटल स्किल सर्टिफिकेट।',
    domain: 'Vocational · AI · Digital Skills',
    cost: '100% Free Govt Certificate',
    url: 'https://www.skillindiadigital.gov.in/',
    recommendedFor: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
  },
  {
    id: 'cert-mslearn',
    provider: 'Microsoft',
    title: 'Microsoft Learn Student Hub (AI & Python Paths)',
    hindiDesc: 'बिना किसी शुल्क के पायथन, क्लाउड कंप्यूटिंग और जनरेटिव एआई सीखने के आधिकारिक लर्निंग पाथ और बैज।',
    domain: 'Python · Cloud · AI Basics',
    cost: '100% Free Badges & Modules',
    url: 'https://learn.microsoft.com/en-us/training/student-hub/',
    recommendedFor: ['Class 10', 'Class 11', 'Class 12'],
  },
  {
    id: 'cert-tcsion',
    provider: 'Tata Consultancy Services (TCS iON)',
    title: 'TCS iON Career Edge — Young Professional & YUVA AI',
    hindiDesc: 'कम्युनिकेशन स्किल्स, रिज्यूमे लेखन, आईटी फाउंडेशन और एआई जागरूकता पर निःशुल्क प्रमाणपत्र।',
    domain: 'Career Skills · AI Literacy',
    cost: '100% Free Certificate',
    url: 'https://www.tcsion.com/hub/national-qualifier-test/',
    recommendedFor: ['Class 11', 'Class 12'],
  },
  {
    id: 'cert-gcsb',
    provider: 'Google Cloud',
    title: 'Google Cloud Skills Boost — Generative AI Learning Path',
    hindiDesc: 'गूगल क्लाउड के निःशुल्क परिचय मॉड्यूल द्वारा जनरेटिव एआई, मशीन लर्निंग और डेटा एनालिटिक्स सीखें।',
    domain: 'Generative AI · Cloud',
    cost: 'Free Intro Courses & Skill Badges',
    url: 'https://www.cloudskillsboost.google/paths/118',
    recommendedFor: ['Class 10', 'Class 11', 'Class 12'],
  },
];

export const SCHOLARSHIPS: ScholarshipItem[] = [
  {
    id: 'sch-nsp',
    name: 'National Scholarship Portal (NSP)',
    hindiName: 'राष्ट्रीय छात्रवृत्ति पोर्टल (भारत सरकार)',
    benefit: '₹3,000 – ₹12,000+ / Year (Pre & Post-Matric Schemes)',
    provider: 'Government of India (MeitY & Ministries)',
    url: 'https://scholarships.gov.in/',
    deadlineNote: 'Annual Window: Usually August – November',
    eligibilityChecklist: [
      'Enrolled in Class 9–12 at a recognized government or private school',
      'Active Aadhaar-seeded student bank account (NPCI DBT enabled)',
      'Valid Income Certificate & Previous Class Marksheet (>50% for most schemes)',
      'One-Time Registration (OTR) completed on NSP portal',
    ],
  },
  {
    id: 'sch-inspire',
    name: 'INSPIRE-MANAK Science Innovation Award',
    hindiName: 'इंस्पायर-मानक विज्ञान नवाचार पुरस्कार',
    benefit: '₹10,000 Direct Innovation Grant (DBT to Student)',
    provider: 'Dept. of Science & Technology (DST) & NIF India',
    url: 'https://www.inspireawards-dst.gov.in/',
    deadlineNote: 'School Nomination Window: June – September every year',
    eligibilityChecklist: [
      'Student of Class 6 to Class 10 (age 10–15 years)',
      'Original science or rural-problem-solving prototype idea submitted via School Principal',
      'Top 5 ideas per school nominated on the E-MIAS portal',
      'Selected students receive ₹10,000 to build a working model for District/State Exhibition',
    ],
  },
  {
    id: 'sch-up',
    name: 'UP Post-Matric Scholarship (Class 11–12)',
    hindiName: 'उत्तर प्रदेश दशमोत्तर छात्रवृत्ति एवं शुल्क प्रतिपूर्ति',
    benefit: 'Tuition Fee Reimbursement + Annual Maintenance Allowance',
    provider: 'Social Welfare Dept., Govt. of Uttar Pradesh',
    url: 'https://scholarship.up.gov.in/',
    deadlineNote: 'Annual Window: July – December (Check Official Portal)',
    eligibilityChecklist: [
      'Domicile of Uttar Pradesh studying in Class 11 or Class 12',
      'Annual family income within prescribed category limit (₹2.0–2.5 Lakh)',
      'Valid Income, Caste (if applicable), and Domicile certificates verified online',
      'Aadhaar e-KYC & NPCI bank seeding completed before form lock',
    ],
  },
];
