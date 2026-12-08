import { NCERT_SAMPLES } from '../data/ncertSamples';
import type {
  ClassLevel,
  ComparisonMatrix,
  McqQuestion,
  QuizEvaluation,
  StudyPack,
} from '../types/study';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'from', 'this', 'into', 'when', 'where',
  'which', 'their', 'there', 'these', 'those', 'about', 'after', 'before', 'while',
  'during', 'between', 'through', 'under', 'over', 'such', 'also', 'more', 'most',
  'some', 'many', 'each', 'other', 'than', 'then', 'they', 'them', 'have', 'has',
  'been', 'being', 'were', 'will', 'would', 'could', 'should', 'into', 'onto',
  'what', 'does', 'explain', 'define', 'write', 'short', 'note', 'chapter', 'ncert',
  'class', 'page', 'question', 'answer', 'called', 'known', 'process', 'system',
]);

/**
 * Extracts mathematical/chemical equations or formulas from textbook text.
 */
export function extractFormulas(rawText: string): string[] {
  const formulas = new Set<string>();
  const eqMatches = rawText.match(
    /(?:[A-Za-z0-9μθΔΩ()²³√·]+(?:\s*[+\-*/·]\s*[A-Za-z0-9μθΔΩ()²³√·]+)*)\s*(?:->|→|=|∝)\s*(?:[A-Za-z0-9μθΔΩ()²³√·]+(?:\s*[+\-*/·]\s*[A-Za-z0-9μθΔΩ()²³√·]+)*)/g
  );
  if (eqMatches) {
    for (const match of eqMatches) {
      const cleaned = match.replace(/\s+/g, ' ').trim();
      if (cleaned.length >= 4 && cleaned.length <= 75) {
        formulas.add(cleaned);
      }
    }
  }
  const chemMatches = rawText.match(/\b(?:[A-Z][a-z]?\d+){2,}\b|\b(?:CO2|H2O|O2|N2|H2SO4|HCl|NaOH|NaCl|C6H12O6|ATP|NADPH|DNA|RNA)\b/g);
  if (chemMatches && formulas.size < 3) {
    for (const chem of chemMatches) {
      formulas.add(chem);
    }
  }
  return Array.from(formulas).slice(0, 4);
}

/**
 * Extracts salient scientific/academic terms from raw English NCERT text.
 */
export function extractKeyTerms(rawText: string): string[] {
  const cleaned = rawText.replace(/[^\w\s\-()+/]/g, ' ');
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const scores = new Map<string, number>();

  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const lower = word.toLowerCase();
    if (lower.length < 4 || STOP_WORDS.has(lower) || /^\d+$/.test(lower)) continue;

    const isCapitalized = /^[A-Z][a-z]{2,}/.test(word) && i > 0;
    const isScientificSuffix = /(tion|sion|sis|ism|ity|ment|ogy|ase|ine|ate|ide|ic|al|force|energy|law|cell|wave|acid|base|current|voltage|velocity|speed|heat|light)$/i.test(lower);
    const weight = (isCapitalized ? 3 : 1) + (isScientificSuffix ? 2 : 0);

    const display = word.charAt(0).toUpperCase() + word.slice(1);
    scores.set(display, (scores.get(display) ?? 0) + weight);
  }

  return Array.from(scores.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([term]) => term)
    .slice(0, 8);
}

/**
 * Detects if the text contrasts two concepts (e.g. "Speed vs Velocity" or "Aerobic and Anaerobic").
 */
export function detectComparisonPair(rawText: string, fallbackTitle: string): [string, string] | null {
  const vsMatch = rawText.match(
    /\b([A-Za-z][a-zA-Z\-]{2,22}(?:\s+[a-zA-Z\-]{3,16})?)\s+(?:vs\.?|versus)\s+([A-Za-z][a-zA-Z\-]{2,22}(?:\s+[a-zA-Z\-]{3,16})?)\b/i
  );
  if (vsMatch) {
    const left = vsMatch[1]
      .replace(/^(?:compare|explain|define|distinguish|study|about|between)\s+/i, '')
      .trim();
    const right = vsMatch[2]
      .replace(/\s+(?:in|for|of|with|class|ncert|biology|physics|chemistry).*$/i, '')
      .trim();
    if (left && right) {
      return [toTitleCase(left), toTitleCase(right)];
    }
  }

  const diffMatch = rawText.match(
    /(?:difference|distinguish|compare|comparison)\s+between\s+([a-zA-Z\s]{3,28}?)\s+and\s+([a-zA-Z\s]{3,28}?)(?:[.,;?!]|$)/i
  );
  if (diffMatch) {
    return [toTitleCase(diffMatch[1].trim()), toTitleCase(diffMatch[2].trim())];
  }

  const lower = rawText.toLowerCase();
  if (lower.includes('speed') && lower.includes('velocity')) return ['Speed (चाल)', 'Velocity (वेग)'];
  if (lower.includes('aerobic') && lower.includes('anaerobic')) return ['Aerobic Respiration', 'Anaerobic Respiration'];
  if (lower.includes('acid') && lower.includes('base')) return ['Acids (अम्ल)', 'Bases (क्षार)'];
  if (lower.includes('series') && lower.includes('parallel')) return ['Series Circuit', 'Parallel Circuit'];
  if (lower.includes('scalar') && lower.includes('vector')) return ['Scalar Quantity', 'Vector Quantity'];
  if (lower.includes('ohm') || (lower.includes('current') && lower.includes('voltage'))) {
    return ['Ohmic Conductors', 'Non-Ohmic Conductors'];
  }

  if (fallbackTitle.toLowerCase().includes(' vs ')) {
    const parts = fallbackTitle.split(/\s+vs\.?\s+/i);
    if (parts.length >= 2) return [toTitleCase(parts[0]), toTitleCase(parts[1])];
  }

  return null;
}

function toTitleCase(str: string): string {
  return str
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function guessSubject(lowerText: string): string {
  if (/(chloroplast|photosynthesis|mitosis|meiosis|cell|dna|respiration|xylem|phloem|enzyme|neuron|heart|stomata|genetics|biology)/.test(lowerText)) {
    return 'Biology';
  }
  if (/(acid|base|salt|ph|mole|atom|periodic|carbon|alkane|oxidation|reduction|chemical|reaction|bond|chemistry|metal)/.test(lowerText)) {
    return 'Chemistry';
  }
  if (/(force|friction|newton|ohm|voltage|current|resistance|velocity|acceleration|lens|mirror|refraction|magnetic|gravity|work|power|physics)/.test(lowerText)) {
    return 'Physics';
  }
  if (/(quadratic|trigonometry|polynomial|derivative|integral|matrix|probability|triangle|theorem|equation|math)/.test(lowerText)) {
    return 'Mathematics';
  }
  return 'NCERT Science';
}

function pickDesiAnalogy(subject: string, topicTitle: string, lowerText: string) {
  if (lowerText.includes('ohm') || lowerText.includes('resistance') || lowerText.includes('current')) {
    return {
      title: {
        hinglish: 'Khet ki Sinchai Pipe Model (खेत की सिंचाई पाइप और पानी का बहाव)',
        hindi: 'खेत की सिंचाई पाइप एवं जल प्रवाह का व्यावहारिक उदाहरण',
      },
      story: {
        hinglish:
          'Electric circuit ko gaon ke tubewell aur sinchai pipe se samjho: **Voltage (V)** us water tank ka pressure hai jo paani ko aage dhakelta hai. **Current (I)** pipe ke andar behne wale paani ki speed/matra hai. Aur **Resistance (R)** pipe ke andar jama kachra ya patla rasta hai jo paani ko rokta hai. Jitna zyada pressure (V), utna tez bahav (I); aur jitna zyada rukawat (R), utna kam bahav (I = V / R)!',
        hindi:
          'विद्युत परिपथ को खेत की सिंचाई पाइप से समझें: **विभवांतर (V)** टंकी का दाब है जो जल को आगे धकेलता है, **विद्युत धारा (I)** पाइप में बहते जल की मात्रा है तथा **प्रतिरोध (R)** पाइप के भीतर की रुकावट है। दाब बढ़ने पर प्रवाह बढ़ता है और रुकावट बढ़ने पर प्रवाह घटता है (V = I · R)।',
      },
      mapping: [
        { concept: 'Voltage (V)', everyday: { hinglish: 'Paani ki tanki ka pressure (Dhakka)', hindi: 'जल टंकी का दाब' } },
        { concept: 'Current (I)', everyday: { hinglish: 'Pipe se behne wale paani ki dhar', hindi: 'पाइप से बहने वाले जल की धारा' } },
        { concept: 'Resistance (R)', everyday: { hinglish: 'Patla pipe ya kachre ki rukawat', hindi: 'संकरे पाइप या कचरे की रुकावट' } },
      ],
    };
  }

  if (subject === 'Biology') {
    return {
      title: {
        hinglish: 'Gaon ki Nahar, Rasoi aur Kheti System (गाँव का प्राकृतिक तंत्र)',
        hindi: 'ग्रामीण कृषि एवं रसोई तंत्र का व्यावहारिक उदाहरण',
      },
      story: {
        hinglish:
          `**${topicTitle}** ko aise samjho jaise ek chhote gaon mein har kaam ke liye alag zimmedari hoti hai: khet mein kachcha saman aata hai, channi/gate (membrane) tay karta hai kya andar jayega, aur rasoi mein energy banti hai. Biology mein bhi har cell organ ek smart worker ki tarah milkar zindagi chalata hai — ratne ki bajay kaam (function) yaad rakho!`,
        hindi:
          `**${topicTitle}** को एक सुव्यवस्थित ग्रामीण तंत्र की भाँति समझें जहाँ प्रत्येक अंग का निश्चित कार्य होता है। जिस प्रकार खेत से अनाज, नहर से जल और छलनी से छनकर शुद्ध सामग्री रसोई तक पहुँचती है, उसी प्रकार जीवविज्ञान में प्रत्येक कोशिकांग मिलकर जीवन प्रक्रिया को सुचारु रूप से चलाता है।`,
      },
      mapping: [
        { concept: 'Core Input', everyday: { hinglish: 'Khet aur nahar se aane wali kachchi samagri', hindi: 'कच्ची सामग्री व पोषक स्रोत' } },
        { concept: 'Control Mechanism', everyday: { hinglish: 'Nahar ka gate ya channi (Selective entry)', hindi: 'नहर का फाटक या छलनी (चयनात्मक प्रवेश)' } },
        { concept: 'Final Output', everyday: { hinglish: 'Fasal / taiyar energy jo poore parivar ko chalaye', hindi: 'तैयार उत्पाद एवं ऊर्जा' } },
      ],
    };
  }

  if (subject === 'Chemistry') {
    return {
      title: {
        hinglish: 'Chai-Sharbat aur Rasoi ke Tadke ka Science (रसोई का रसायन विज्ञान)',
        hindi: 'रसोईघर एवं दैनिक जीवन के रासायनिक परिवर्तन का उदाहरण',
      },
      story: {
        hinglish:
          `**${topicTitle}** bilkul hamare ghar ki rasoi mein hone wale badlav jaisa hai. Jaise nimbu ka ras (Acid) aur meetha soda (Base) milte hi jhaag (CO2 gas) aur naya swad (Salt + Water) banta hai, waise hi Chemistry mein reactants ke purane bonds toot kar naye stable products bante hain.`,
        hindi:
          `**${topicTitle}** को घर की रसोई के उदाहरण से समझें। जिस प्रकार नींबू के रस और मीठे सोडे के मिलने पर बुदबुदाहट के साथ नया पदार्थ बनता है, उसी प्रकार रसायन विज्ञान में अभिकारकों के पुराने बंध टूटकर नए स्थायी उत्पाद बनते हैं।`,
      },
      mapping: [
        { concept: 'Reactants', everyday: { hinglish: 'Chai/khane ki kachchi samagri', hindi: 'अभिक्रिया से पूर्व कच्ची सामग्री' } },
        { concept: 'Reaction Condition', everyday: { hinglish: 'Chulhe ki aanch (Heat / Catalyst)', hindi: 'ऊष्मा या उत्प्रेरक की भूमिका' } },
        { concept: 'Products', everyday: { hinglish: 'Bilkul naye gun wala taiyar pakwan', hindi: 'नए गुणधर्म वाला अंतिम उत्पाद' } },
      ],
    };
  }

  return {
    title: {
      hinglish: 'Cycle, Handpump aur Gaon ke Sadak ka Science (रोज़मर्रा का व्यावहारिक मॉडल)',
      hindi: 'साइकिल, हैंडपंप एवं दैनिक जीवन का व्यावहारिक उदाहरण',
    },
    story: {
      hinglish:
        `**${topicTitle}** ko kitab ke bhari English words se nahi, balki roz dekhe jaane wale **Cycle aur Handpump** ke logic se samjho: jab hum pedal par force (input) lagate hain, to ek nishchit niyam (law/formula) ke hisab se motion ya output milta hai. Agar input double karoge to formula batata hai output kitna badlega — yahi Physics/Maths ka asli maza hai!`,
      hindi:
        `**${topicTitle}** को कठिन अंग्रेजी शब्दों के बजाय दैनिक जीवन के साइकिल व हैंडपंप के सिद्धांत से समझें। जिस प्रकार पैडल या हत्थे पर बल लगाने से निश्चित नियम के अनुसार परिणाम प्राप्त होता है, उसी प्रकार प्रत्येक वैज्ञानिक सूत्र कारण और परिणाम के मध्य सटीक संबंध दर्शाता है।`,
    },
    mapping: [
      { concept: 'Cause / Input', everyday: { hinglish: 'Cycle pedal ya handpump par lagaya gaya zor', hindi: 'आरोपित बल या प्रारंभिक कारक' } },
      { concept: 'Governing Rule', everyday: { hinglish: 'Chain aur gear ka niyam (Formula relation)', hindi: 'नियम एवं गणितीय संबंध' } },
      { concept: 'Observed Effect', everyday: { hinglish: 'Pahiye ki raftar ya paani ka bahav', hindi: 'प्राप्त परिणाम या गति' } },
    ],
  };
}

/**
 * Matches input text or sampleId against curated NCERT packs, or dynamically parses
 * any arbitrary NCERT paragraph/topic into a full bilingual StudyPack offline.
 */
export function analyzeOfflineStudyInput(
  rawText: string,
  classLevel: ClassLevel,
  sampleId?: string,
  hasUploadedImage = false
): StudyPack {
  if (sampleId && NCERT_SAMPLES[sampleId]) {
    const sample = NCERT_SAMPLES[sampleId];
    return {
      ...sample,
      sourceType: 'sample',
    };
  }

  const trimmed = rawText.trim();
  const lower = trimmed.toLowerCase();

  // Check smart match with rich built-in NCERT packs when user types/pastes matching topics
  if (/(photosynthesis|chloroplast|thylakoid|calvin cycle|photolysis|प्रकाश संश्लेषण)/.test(lower)) {
    return {
      ...NCERT_SAMPLES.photosynthesis,
      classLevel,
      sourceType: 'offline-nlp',
    };
  }
  if (/(inclined plane|static friction|kinetic friction|newton.*law|angle of repose|free body diagram|घर्षण)/.test(lower)) {
    return {
      ...NCERT_SAMPLES.newtonFriction,
      classLevel,
      sourceType: 'offline-nlp',
    };
  }
  if (/(mitosis|meiosis|crossing over|pachytene|diploid|haploid|cell division|समसूत्री|अर्धसूत्री)/.test(lower)) {
    return {
      ...NCERT_SAMPLES.cellDivision,
      classLevel,
      sourceType: 'offline-nlp',
    };
  }

  // Dynamic Offline NLP Parser for ANY custom NCERT topic or pasted paragraph
  const effectiveText =
    trimmed.length > 0
      ? trimmed
      : 'Uploaded NCERT Textbook Diagram & Concept Page Analysis';

  const sentences = effectiveText
    .split(/(?<=[.?!।])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 6);

  const keyTerms = extractKeyTerms(effectiveText);
  const formulas = extractFormulas(effectiveText);
  const subject = guessSubject(lower);

  const rawTitle =
    trimmed.length <= 56 && sentences.length <= 1
      ? toTitleCase(trimmed.replace(/[?.!]+$/, ''))
      : keyTerms.slice(0, 3).join(' · ') || `${subject} Concept Breakdown`;

  const topicTitle = rawTitle || `${subject} Concept`;
  const comparisonPair = detectComparisonPair(effectiveText, topicTitle);
  const analogy = pickDesiAnalogy(subject, topicTitle, lower);

  const leadTerm = keyTerms[0] ?? topicTitle;
  const secondTerm = keyTerms[1] ?? 'Key Mechanism';
  const thirdTerm = keyTerms[2] ?? 'Application';
  const fourthTerm = keyTerms[3] ?? 'Board Formula';
  const primaryFormula = formulas[0] ?? `${leadTerm} ∝ Input / System Factor`;

  const comparison: ComparisonMatrix = comparisonPair
    ? {
        title: {
          hinglish: `${comparisonPair[0]} vs ${comparisonPair[1]}`,
          hindi: `${comparisonPair[0]} बनाम ${comparisonPair[1]} तुलना`,
        },
        leftHeader: comparisonPair[0],
        rightHeader: comparisonPair[1],
        rows: [
          {
            aspect: { hinglish: 'Core Definition', hindi: 'मूल परिभाषा' },
            left: {
              hinglish: `${comparisonPair[0]} ek specific physical/scientific property ya process ko darshata hai.`,
              hindi: `${comparisonPair[0]} एक विशिष्ट वैज्ञानिक गुण या प्रक्रिया को दर्शाता है।`,
            },
            right: {
              hinglish: `${comparisonPair[1]} uske vipreet ya complementary behavior ko define karta hai.`,
              hindi: `${comparisonPair[1]} इसके पूरक अथवा विपरीत गुणधर्म को परिभाषित करता है।`,
            },
          },
          {
            aspect: { hinglish: 'Key Feature / Condition', hindi: 'मुख्य विशेषता' },
            left: {
              hinglish: 'NCERT context mein primary condition ya direction/magnitude par focused.',
              hindi: 'एनसीईआरटी के अनुसार प्राथमिक स्थिति एवं मान पर केंद्रित।',
            },
            right: {
              hinglish: 'Alag condition ya combined factor (jaise direction/oxygen/path) shamil hota hai.',
              hindi: 'इसमें अतिरिक्त कारक अथवा भिन्न परिस्थिति सम्मिलित होती है।',
            },
          },
          {
            aspect: { hinglish: 'Exam Tip', hindi: 'परीक्षा टिप' },
            left: {
              hinglish: 'Hamesha definition ke saath 1 SI unit ya clear example zaroor likhein.',
              hindi: 'परिभाषा के साथ एक मात्रक या स्पष्ट उदाहरण अवश्य लिखें।',
            },
            right: {
              hinglish: 'Tabular form mein 3–4 antar likhne par poore marks milte hain.',
              hindi: 'सारणी रूप में 3–4 बिंदु लिखने पर पूर्ण अंक मिलते हैं।',
            },
          },
        ],
      }
    : {
        title: {
          hinglish: `${topicTitle}: Conceptual Theory vs Exam Application`,
          hindi: `${topicTitle}: सैद्धांतिक अवधारणा बनाम परीक्षा अनुप्रयोग`,
        },
        leftHeader: 'Concept Theory (अवधारणा)',
        rightHeader: 'Board Exam Writing (परीक्षा उत्तर)',
        rows: [
          {
            aspect: { hinglish: 'Focus Area', hindi: 'मुख्य बिंदु' },
            left: { hinglish: `${leadTerm} aur ${secondTerm} ka asli kaaran (Why it happens)`, hindi: `${leadTerm} तथा ${secondTerm} का मूल वैज्ञानिक कारण` },
            right: { hinglish: 'Point-wise definition, labeled diagram & formula', hindi: 'बिंदुवार परिभाषा, नामांकित चित्र एवं सूत्र' },
          },
          {
            aspect: { hinglish: 'Key Formula / Term', hindi: 'प्रमुख सूत्र / शब्द' },
            left: { hinglish: primaryFormula, hindi: primaryFormula },
            right: { hinglish: 'Box mein formula highlight karein + SI units likhein', hindi: 'सूत्र को बॉक्स में लिखें तथा SI मात्रक दर्शाएँ' },
          },
          {
            aspect: { hinglish: 'Common Mistake', hindi: 'सामान्य त्रुटि' },
            left: { hinglish: 'English terms bina samjhe ratna', hindi: 'अंग्रेजी शब्दों को बिना समझे रटना' },
            right: { hinglish: 'Units ya conditions (e.g., constant temp) chhod dena', hindi: 'मात्रक अथवा आवश्यक शर्तें लिखना भूल जाना' },
          },
        ],
      };

  const flashcardTerms = [
    ...keyTerms.slice(0, 6),
    'Board Definition',
    'Key Principle',
    'SI Unit & Formula',
    'Daily Example',
    'Exam Condition',
    'Summary Concept',
  ].slice(0, 6);

  const flashcards = flashcardTerms.map((term, idx) => ({
    id: `dyn-fc-${idx + 1}`,
    term,
    hindiTitle: `${topicTitle} — मुख्य शब्द ${idx + 1}`,
    phonetic: term.toUpperCase().split('').join('-').slice(0, 18),
    explanation: {
      hinglish:
        sentences[idx % Math.max(1, sentences.length)]
          ? `${term} ka matlab: ${sentences[idx % sentences.length]}`
          : `${term} is chapter (${topicTitle}) ka ek core NCERT concept hai jise definition aur example ke saath yaad rakhna chahiye.`,
      hindi:
        `${term} इस अध्याय (${topicTitle}) की एक प्रमुख एनसीईआरटी शब्दावली है। बोर्ड परीक्षा में इसकी सटीक परिभाषा तथा एक व्यावहारिक उदाहरण लिखना अत्यंत उपयोगी है।`,
    },
    examTip: {
      hinglish: `Board paper mein "${term}" ko underline karke likhne se examiner ko turant clarity milti hai.`,
      hindi: `उत्तर पुस्तिका में "${term}" को रेखांकित करने से परीक्षक को स्पष्टता मिलती है।`,
    },
  }));

  const mcqs: McqQuestion[] = [
    {
      id: 'dyn-q1',
      topicTag: 'Core Concept',
      question: {
        hinglish: `${topicTitle} ka mukhya sambandh kis subject aur NCERT topic se hai?`,
        hindi: `${topicTitle} का मुख्य संबंध किस विषय से है?`,
      },
      options: [
        { hinglish: `${subject} — ${leadTerm}`, hindi: `${subject} — ${leadTerm}` },
        { hinglish: 'Ancient World History', hindi: 'प्राचीन विश्व इतिहास' },
        { hinglish: 'Financial Accounting', hindi: 'वित्तीय लेखांकन' },
        { hinglish: 'Fine Arts Sketching', hindi: 'ललित कला' },
      ],
      correctIndex: 0,
      explanation: {
        hinglish: `Diye gaye NCERT text ke mutabik yeh ${subject} ka concept hai jisme ${leadTerm} mukhya bhumika nibhata hai.`,
        hindi: `दिए गए एनसीईआरटी पाठ के अनुसार यह ${subject} का विषय है जिसमें ${leadTerm} प्रमुख है।`,
      },
    },
    {
      id: 'dyn-q2',
      topicTag: 'Key Terminology',
      question: {
        hinglish: `Inme se kaunsa technical term "${topicTitle}" ke explanation mein directly aata hai?`,
        hindi: `इनमें से कौन-सा वैज्ञानिक शब्द "${topicTitle}" की व्याख्या में प्रत्यक्ष रूप से प्रयुक्त होता है?`,
      },
      options: [
        { hinglish: 'Monetary Inflation', hindi: 'मुद्रास्फीति' },
        { hinglish: leadTerm, hindi: leadTerm },
        { hinglish: 'Feudal System', hindi: 'सामंतवाद' },
        { hinglish: 'Sonnet Rhyme', hindi: 'कविता छंद' },
      ],
      correctIndex: 1,
      explanation: {
        hinglish: `${leadTerm} is topic ka primary NCERT keyword hai.`,
        hindi: `${leadTerm} इस अध्याय का प्रमुख वैज्ञानिक शब्द है।`,
      },
    },
    {
      id: 'dyn-q3',
      topicTag: 'Formula & Relation',
      question: {
        hinglish: `Is topic mein sabse important mathematical ya scientific expression kaunsa hai?`,
        hindi: `इस विषय से संबंधित प्रमुख वैज्ञानिक सूत्र या संबंध कौन-सा है?`,
      },
      options: [
        { hinglish: primaryFormula, hindi: primaryFormula },
        { hinglish: 'Area = π · r³', hindi: 'क्षेत्रफल = π · r³' },
        { hinglish: 'Profit = Loss × 2', hindi: 'लाभ = हानि × 2' },
        { hinglish: 'Inme se koi nahi', hindi: 'इनमें से कोई नहीं' },
      ],
      correctIndex: 0,
      explanation: {
        hinglish: `Text analysis se detect hua mukhya expression "${primaryFormula}" hai.`,
        hindi: `विश्लेषण के अनुसार प्रमुख वैज्ञानिक संबंध "${primaryFormula}" है।`,
      },
    },
    {
      id: 'dyn-q4',
      topicTag: 'Board Writing Strategy',
      question: {
        hinglish: `${topicTitle} par 5-mark Board Question mein full marks paane ka best tarika kya hai?`,
        hindi: `${topicTitle} पर 5 अंक के बोर्ड प्रश्न में पूर्ण अंक प्राप्त करने की सर्वश्रेष्ठ विधि क्या है?`,
      },
      options: [
        { hinglish: 'Sirf ek lamba paragraph likh dena', hindi: 'केवल एक लंबा अनुच्छेद लिखना' },
        { hinglish: 'Definition + Key Formula/Equation + Labeled Diagram + Daily Example', hindi: 'परिभाषा + मुख्य सूत्र + नामांकित चित्र + व्यावहारिक उदाहरण' },
        { hinglish: 'Sirf heading likh kar chhod dena', hindi: 'केवल शीर्षक लिखना' },
        { hinglish: 'Units aur conditions chhod dena', hindi: 'मात्रक और शर्तें छोड़ देना' },
      ],
      correctIndex: 1,
      explanation: {
        hinglish: 'CBSE aur State Board marking scheme mein structured points, formula aur labeled diagram par step-wise marks milte hain.',
        hindi: 'बोर्ड की अंक योजना में बिंदुवार उत्तर, सूत्र तथा नामांकित चित्र पर चरणबद्ध अंक प्रदान किए जाते हैं।',
      },
    },
    {
      id: 'dyn-q5',
      topicTag: 'Mechanism & Process',
      question: {
        hinglish: `${topicTitle} mein "${secondTerm}" ka role samajhne ka sabse sahi tarika kya hai?`,
        hindi: `${topicTitle} में "${secondTerm}" की भूमिका समझने का सही तरीका क्या है?`,
      },
      options: [
        { hinglish: 'Bina samjhe spelling ratna', hindi: 'बिना समझे वर्तनी रटना' },
        { hinglish: 'Isko cause-and-effect aur real-life analogy se jodkar dekhna', hindi: 'इसे कारण-परिणाम तथा व्यावहारिक उदाहरण से जोड़कर समझना' },
        { hinglish: 'Diagram ko skip kar dena', hindi: 'आरेख को छोड़ देना' },
        { hinglish: 'Sirf numerical answer yaad karna', hindi: 'केवल उत्तर संख्या याद करना' },
      ],
      correctIndex: 1,
      explanation: {
        hinglish: 'Cause-effect aur everyday analogy se concept lambe samay tak yaad rehta hai aur twisted MCQs bhi solve ho jaate hain.',
        hindi: 'कारण-परिणाम एवं व्यावहारिक उदाहरण से अवधारणा स्थायी होती है और कठिन प्रश्न भी हल हो जाते हैं।',
      },
    },
    {
      id: 'dyn-q6',
      topicTag: 'NCERT Vocabulary',
      question: {
        hinglish: `English-medium NCERT padhte waqt "${thirdTerm}" jaise shabdon ko yaad rakhne ki best technique:`,
        hindi: `अंग्रेजी माध्यम एनसीईआरटी पढ़ते समय "${thirdTerm}" जैसे शब्दों को याद रखने की श्रेष्ठ विधि:`,
      },
      options: [
        { hinglish: 'Hindi meaning + English keyword dono saath mein flashcard se revise karna', hindi: 'हिंदी अर्थ तथा अंग्रेजी मुख्य शब्द को फ्लैशकार्ड से दोहराना' },
        { hinglish: 'Chapter chhod dena', hindi: 'अध्याय छोड़ देना' },
        { hinglish: 'Dictionary bina context ke ratna', hindi: 'संदर्भ के बिना शब्दकोश रटना' },
        { hinglish: 'Sirf exam ke ek ghante pehle dekhna', hindi: 'केवल परीक्षा से एक घंटे पूर्व पढ़ना' },
      ],
      correctIndex: 0,
      explanation: {
        hinglish: 'Active recall (bilingual flashcards) se English scientific terms bina dar ke yaad ho jaate hain.',
        hindi: 'द्विभाषी फ्लैशकार्ड द्वारा सक्रिय स्मरण से अंग्रेजी वैज्ञानिक शब्द सरलता से याद होते हैं।',
      },
    },
    {
      id: 'dyn-q7',
      topicTag: 'Exam Traps',
      question: {
        hinglish: `${subject} ke board exam mein numericals ya equations likhte waqt sabse badi galti kya hoti hai?`,
        hindi: `${subject} की बोर्ड परीक्षा में सूत्र या समीकरण लिखते समय सबसे सामान्य त्रुटि क्या होती है?`,
      },
      options: [
        { hinglish: 'Saaf handwriting rakhna', hindi: 'स्वच्छ लेखन रखना' },
        { hinglish: 'SI units, arrow conditions ya balancing bhool jana', hindi: 'SI मात्रक, आवश्यक शर्तें अथवा संतुलन भूल जाना' },
        { hinglish: 'Formula box mein likhna', hindi: 'सूत्र को बॉक्स में लिखना' },
        { hinglish: 'Diagram ko pencil se label karna', hindi: 'पेंसिल से चित्र नामांकित करना' },
      ],
      correctIndex: 1,
      explanation: {
        hinglish: 'SI units ya reaction conditions missing hone par 0.5 se 1 mark seedha kat jata hai.',
        hindi: 'SI मात्रक या अभिक्रिया की शर्तें न लिखने पर सीधे अंक कटते हैं।',
      },
    },
    {
      id: 'dyn-q8',
      topicTag: 'Application',
      question: {
        hinglish: `${topicTitle} ka practical connection kis real-life analogy se joda gaya hai?`,
        hindi: `${topicTitle} को किस व्यावहारिक उदाहरण से जोड़ा गया है?`,
      },
      options: [
        { hinglish: analogy.title.hinglish, hindi: analogy.title.hindi },
        { hinglish: 'Deep space black hole', hindi: 'अंतरिक्ष का ब्लैक होल' },
        { hinglish: 'Stock market chart', hindi: 'शेयर बाज़ार चार्ट' },
        { hinglish: 'Koi practical use nahi hai', hindi: 'कोई व्यावहारिक उपयोग नहीं है' },
      ],
      correctIndex: 0,
      explanation: {
        hinglish: 'Desi everyday analogy se abstract scientific rule dimaag mein turant clear ho jata hai.',
        hindi: 'रोज़मर्रा के देसी उदाहरण से जटिल वैज्ञानिक सिद्धांत तुरंत स्पष्ट हो जाता है।',
      },
    },
    {
      id: 'dyn-q9',
      topicTag: 'Comparison Logic',
      question: {
        hinglish: `${comparison.leftHeader} aur ${comparison.rightHeader} ke beech antar likhne ka best format kya hai?`,
        hindi: `${comparison.leftHeader} तथा ${comparison.rightHeader} के बीच अंतर लिखने का सर्वोत्तम प्रारूप क्या है?`,
      },
      options: [
        { hinglish: '2-column Comparison Table with Basis/Aspect column', hindi: 'आधार स्तंभ सहित दो-स्तंभ तुलना तालिका' },
        { hinglish: 'Single messy sentence', hindi: 'एक अव्यवस्थित वाक्य' },
        { hinglish: 'Bina heading ke rough notes', hindi: 'बिना शीर्षक के रफ नोट्स' },
        { hinglish: 'Sirf ek side likhna', hindi: 'केवल एक पक्ष का वर्णन' },
      ],
      correctIndex: 0,
      explanation: {
        hinglish: 'Basis/Aspect column wali table board examiners ko turant points check karne mein madad karti hai.',
        hindi: 'आधार सहित तुलना तालिका परीक्षक को स्पष्ट अंक देने में सहायक होती है।',
      },
    },
    {
      id: 'dyn-q10',
      topicTag: 'Revision Strategy',
      question: {
        hinglish: `Class ${classLevel.replace('Class ', '')} NCERT "${topicTitle}" ko 5 minute mein revise karne ka best tool kaunsa hai?`,
        hindi: `कक्षा ${classLevel.replace('Class ', '')} के "${topicTitle}" को 5 मिनट में दोहराने का सर्वश्रेष्ठ माध्यम कौन-सा है?`,
      },
      options: [
        { hinglish: '5-Branch Visual Mind-Map + Key Formulas Card', hindi: '5-शाखा विजुअल माइंड-मैप एवं प्रमुख सूत्र कार्ड' },
        { hinglish: 'Puri textbook dobara copy karna', hindi: 'पूरी पाठ्यपुस्तक दोबारा नकल करना' },
        { hinglish: 'Bina practice kiye seedha exam dena', hindi: 'बिना अभ्यास के परीक्षा देना' },
        { hinglish: 'Random videos dekhna', hindi: 'अप्रासंगिक वीडियो देखना' },
      ],
      correctIndex: 0,
      explanation: {
        hinglish: 'Visual mind-map (Definition, Components, Formula, Example, Traps) poore chapter ko ek page mein yaad dilata hai.',
        hindi: 'विजुअल माइंड-मैप पूरे अध्याय के मुख्य बिंदुओं को एक दृष्टि में स्मरण कराता है।',
      },
    },
  ];

  return {
    id: `custom-${Date.now()}`,
    title: topicTitle,
    hindiSubtitle: `${subject} विश्लेषण (${classLevel} · स्मार्ट ऑफलाइन इंजन)`,
    subject,
    classLevel,
    sourceType: 'offline-nlp',
    extracted: {
      summary: {
        hinglish: hasUploadedImage
          ? `Aapke upload kiye gaye textbook photo aur text ("${topicTitle}") ko Smart Offline Engine ne parse kiya hai. Mukhya detected terms: ${keyTerms.slice(0, 5).join(', ') || topicTitle}. (Deep OCR photo reading ke liye Gemini Vision Live mode use karein.)`
          : `NCERT input ("${topicTitle}") se ${keyTerms.length} mukhya scientific terms aur ${formulas.length} formula/relation patterns detect kiye gaye hain.`,
        hindi: hasUploadedImage
          ? `आपके अपलोड किए गए पाठ्यपुस्तक चित्र और पाठ ("${topicTitle}") का स्मार्ट ऑफलाइन इंजन द्वारा विश्लेषण किया गया है। प्रमुख शब्द: ${keyTerms.slice(0, 5).join(', ') || topicTitle}।`
          : `आपके दिए गए एनसीईआरटी पाठ ("${topicTitle}") से ${keyTerms.length} प्रमुख वैज्ञानिक शब्द तथा ${formulas.length} सूत्र/संबंध पहचाने गए हैं।`,
      },
      detectedTerms: keyTerms.length > 0 ? keyTerms : [topicTitle, subject, 'Definition', 'Formula'],
      formulas: formulas.length > 0 ? formulas : [primaryFormula],
      diagramNotes: {
        hinglish:
          sentences[0]
            ? `Key Statement Extracted: "${sentences[0]}"`
            : `Concept "${topicTitle}" ko Definition → Mechanism → Formula → Exam Questions ke 4-step structure mein toda gaya hai.`,
        hindi:
          sentences[0]
            ? `प्रमुख निष्कर्ष: "${sentences[0]}"`
            : `"${topicTitle}" को परिभाषा, कार्यप्रणाली, सूत्र तथा परीक्षा प्रश्नों के चार स्पष्ट भागों में विभाजित किया गया है।`,
      },
    },
    deepSteps: [
      {
        keyTerm: leadTerm,
        heading: {
          hinglish: `Step 1: "${leadTerm}" ka aasan matlab samjhein`,
          hindi: `चरण 1: "${leadTerm}" की सरल परिभाषा और अर्थ`,
        },
        detail: {
          hinglish: sentences[0]
            ? `Original NCERT line: **${sentences[0]}** — Iska seedha matlab hai ki **${leadTerm}** is poore topic ka base (neev) hai.`
            : `**${leadTerm}** is chapter ka main concept hai jise pehle simple Hindi mein samajhna zaroori hai, phir English keyword yaad karna aasan ho jata hai.`,
          hindi: sentences[0]
            ? `मूल पाठ का सार: **${sentences[0]}** — इसका तात्पर्य है कि **${leadTerm}** इस संपूर्ण अवधारणा का मुख्य आधार है।`
            : `**${leadTerm}** इस अध्याय की केंद्रीय अवधारणा है। इसे सरल हिंदी में समझकर अंग्रेजी शब्दावली जोड़ना परीक्षा के लिए सर्वाधिक प्रभावी है।`,
        },
      },
      {
        keyTerm: secondTerm,
        heading: {
          hinglish: `Step 2: Working Mechanism — "${secondTerm}" kaise kaam karta hai`,
          hindi: `चरण 2: कार्यप्रणाली — "${secondTerm}" की भूमिका`,
        },
        detail: {
          hinglish: sentences[1]
            ? `Agla kadam: **${sentences[1]}** — Yahan cause-and-effect link par dhyan dein ki ek factor badalne se result par kya asar padta hai.`
            : `Is process mein **${secondTerm}** aur **${leadTerm}** ek dusre ke saath direct relation mein kaam karte hain. Har step ko arrow flow (Input → Process → Output) mein likh kar yaad karein.`,
          hindi: sentences[1]
            ? `अगला चरण: **${sentences[1]}** — यहाँ कारण एवं परिणाम के संबंध को स्पष्ट रूप से समझें।`
            : `इस प्रक्रिया में **${secondTerm}** और **${leadTerm}** परस्पर जुड़े रहते हैं। इसे क्रमबद्ध प्रवाह (आगत → प्रक्रिया → उत्पाद) के रूप में याद रखें।`,
        },
      },
      {
        keyTerm: thirdTerm,
        heading: {
          hinglish: `Step 3: Formula / Scientific Rule (${primaryFormula})`,
          hindi: `चरण 3: प्रमुख सूत्र एवं वैज्ञानिक नियम (${primaryFormula})`,
        },
        detail: {
          hinglish: `Exam mein sabse zyada weightage **${primaryFormula}** aur **${thirdTerm}** ko milta hai. Numericals solve karte waqt pehle "Given" values SI units mein likhein, phir formula lagayein.`,
          hindi: `बोर्ड परीक्षा में **${primaryFormula}** तथा **${thirdTerm}** पर विशेष अंक निर्धारित होते हैं। आंकिक प्रश्न हल करते समय पहले सभी मान SI मात्रकों में लिखें।`,
        },
      },
      {
        keyTerm: fourthTerm,
        heading: {
          hinglish: `Step 4: Key Condition & Exception (${fourthTerm})`,
          hindi: `चरण 4: आवश्यक शर्तें एवं अपवाद (${fourthTerm})`,
        },
        detail: {
          hinglish: sentences[2]
            ? `Important detail: **${sentences[2]}** — Board MCQs aksar isi line ki condition ya exception se banaye jaate hain.`
            : `Har NCERT law tabhi valid hota hai jab uski standard conditions (jaise constant temperature, ideal medium ya balanced state) poori hon.`,
          hindi: sentences[2]
            ? `महत्वपूर्ण बिंदु: **${sentences[2]}** — बहुविकल्पीय प्रश्न प्रायः इसी शर्त या अपवाद से पूछे जाते हैं।`
            : `प्रत्येक एनसीईआरटी नियम अपनी मानक परिस्थितियों (जैसे नियत ताप या संतुलित अवस्था) में ही लागू होता है।`,
        },
      },
      {
        keyTerm: 'Exam Mastery Checklist',
        heading: {
          hinglish: 'Step 5: Board Exam mein Full Marks likhne ki Trick',
          hindi: 'चरण 5: बोर्ड परीक्षा में पूर्ण अंक प्राप्त करने की रणनीति',
        },
        detail: {
          hinglish: `Answer hamesha 3 parts mein likho: (1) 2-line exact definition with **${leadTerm}**, (2) Boxed formula **${primaryFormula}**, (3) Neat labeled pencil diagram ya everyday example.`,
          hindi: `उत्तर सदैव तीन भागों में लिखें: (1) **${leadTerm}** सहित स्पष्ट परिभाषा, (2) बॉक्स में सूत्र **${primaryFormula}**, तथा (3) स्वच्छ नामांकित चित्र या उदाहरण।`,
        },
      },
    ],
    desiAnalogy: analogy,
    examCorner: {
      formulas: [
        {
          name: `${topicTitle} Primary Relation`,
          expression: primaryFormula,
          note: {
            hinglish: 'Answer sheet mein formula ko box ke andar likh kar har symbol ka matlab batayein.',
            hindi: 'उत्तर पुस्तिका में सूत्र को बॉक्स में लिखें और प्रत्येक प्रतीक का अर्थ स्पष्ट करें।',
          },
        },
      ],
      twoMarkQuestions: [
        {
          marks: 2,
          question: {
            hinglish: `Q1 (2 Marks): ${topicTitle} ko define kijiye aur uske 2 mukhya features (${leadTerm}, ${secondTerm}) likhiye.`,
            hindi: `प्रश्न 1 (2 अंक): ${topicTitle} को परिभाषित कीजिए तथा इसकी दो प्रमुख विशेषताएँ लिखिए।`,
          },
          answer: {
            hinglish: `${topicTitle} (${subject}) ka ek mahatvapurna NCERT concept hai. ${sentences[0] ?? `${leadTerm} aur ${secondTerm} iski mukhya process ko control karte hain.`} Key relation: ${primaryFormula}.`,
            hindi: `${topicTitle} (${subject}) की एक प्रमुख एनसीईआरटी अवधारणा है। इसमें ${leadTerm} तथा ${secondTerm} मुख्य भूमिका निभाते हैं। प्रमुख संबंध: ${primaryFormula}।`,
          },
        },
        {
          marks: 2,
          question: {
            hinglish: `Q2 (2 Marks): Daily life mein ${topicTitle} ka ek practical example dijiye.`,
            hindi: `प्रश्न 2 (2 अंक): दैनिक जीवन में ${topicTitle} का एक व्यावहारिक उदाहरण लिखिए।`,
          },
          answer: {
            hinglish: analogy.story.hinglish,
            hindi: analogy.story.hindi,
          },
        },
      ],
      fiveMarkQuestion: {
        marks: 5,
        question: {
          hinglish: `Q3 (5 Marks): ${topicTitle} ko step-by-step explain kijiye, mukhya formula (${primaryFormula}) likhiye aur ${comparison.leftHeader} vs ${comparison.rightHeader} ka antar batayein.`,
          hindi: `प्रश्न 3 (5 अंक): ${topicTitle} की चरणबद्ध व्याख्या कीजिए, प्रमुख सूत्र (${primaryFormula}) लिखिए तथा ${comparison.leftHeader} एवं ${comparison.rightHeader} में अंतर स्पष्ट कीजिए।`,
        },
        answer: {
          hinglish: `1. Definition: ${sentences[0] ?? topicTitle}. 2. Key Terms: ${keyTerms.slice(0, 4).join(', ')}. 3. Formula: ${primaryFormula}. 4. Practical Analogy: ${analogy.title.hinglish}. 5. Comparison table mein 3-4 clear points likhein.`,
          hindi: `1. परिभाषा: ${topicTitle}। 2. प्रमुख शब्दावली: ${keyTerms.slice(0, 4).join(', ')}। 3. सूत्र: ${primaryFormula}। 4. व्यावहारिक उदाहरण: ${analogy.title.hindi}। 5. तुलना तालिका में स्पष्ट अंतर लिखें।`,
        },
      },
    },
    mindMap: {
      centerLabel: topicTitle,
      centerSublabel: {
        hinglish: `${subject} (${classLevel})`,
        hindi: `${subject} (${classLevel})`,
      },
      branches: [
        {
          id: 'definition',
          title: 'Definition',
          hindiTitle: 'परिभाषा',
          colorKey: 'blue',
          summary: {
            hinglish: `${topicTitle} ka saral aur exact NCERT arth.`,
            hindi: `${topicTitle} की सटीक एनसीईआरटी परिभाषा।`,
          },
          points: [
            { hinglish: sentences[0] ?? `${topicTitle} ${subject} ka ek foundational concept hai.`, hindi: `${topicTitle} ${subject} की एक आधारभूत अवधारणा है।` },
            { hinglish: `Core Keyword: ${leadTerm}.`, hindi: `मुख्य शब्द: ${leadTerm}।` },
          ],
        },
        {
          id: 'components',
          title: 'Core Components',
          hindiTitle: 'मुख्य भाग व शब्द',
          colorKey: 'emerald',
          summary: {
            hinglish: `Detected NCERT terms: ${keyTerms.slice(0, 4).join(', ') || topicTitle}.`,
            hindi: `प्रमुख पहचाने गए घटक: ${keyTerms.slice(0, 4).join(', ') || topicTitle}।`,
          },
          points: keyTerms.slice(0, 3).map((t) => ({
            hinglish: `${t}: Is topic ka zaroori component/keyword.`,
            hindi: `${t}: इस विषय का आवश्यक घटक एवं शब्दावली।`,
          })),
        },
        {
          id: 'process',
          title: 'Working Process & Formula',
          hindiTitle: 'कार्यप्रणाली व सूत्र',
          colorKey: 'amber',
          summary: {
            hinglish: `Formula / Rule: ${primaryFormula}`,
            hindi: `प्रमुख सूत्र / नियम: ${primaryFormula}`,
          },
          points: [
            { hinglish: `Primary Expression: ${primaryFormula}`, hindi: `मुख्य समीकरण/संबंध: ${primaryFormula}` },
            { hinglish: sentences[1] ?? `Input → ${secondTerm} → Measurable Output.`, hindi: `प्रक्रिया क्रम: आगत → ${secondTerm} → परिणाम।` },
          ],
        },
        {
          id: 'example',
          title: 'Daily Life Example',
          hindiTitle: 'व्यावहारिक उदाहरण',
          colorKey: 'violet',
          summary: analogy.title,
          points: analogy.mapping.map((m) => ({
            hinglish: `${m.concept} ≈ ${m.everyday.hinglish}`,
            hindi: `${m.concept} ≈ ${m.everyday.hindi}`,
          })),
        },
        {
          id: 'traps',
          title: 'Exam Traps & Exceptions',
          hindiTitle: 'परीक्षा में सावधानी',
          colorKey: 'rose',
          summary: {
            hinglish: 'Board paper mein marks bachane ke 3 golden rules.',
            hindi: 'बोर्ड परीक्षा में अंक कटने से बचाने के तीन प्रमुख नियम।',
          },
          points: [
            { hinglish: 'Formula ke saath hamesha SI units aur conditions mention karein.', hindi: 'सूत्र के साथ सदैव SI मात्रक तथा आवश्यक शर्तें लिखें।' },
            { hinglish: `Key English term ("${leadTerm}") ki spelling sahi likhkar underline karein.`, hindi: `प्रमुख वैज्ञानिक शब्द ("${leadTerm}") को स्पष्ट लिखकर रेखांकित करें।` },
          ],
        },
      ],
    },
    comparison,
    flashcards,
    mcqs,
    paper: {
      totalMarks: 20,
      timeMinutes: 45,
      sectionA: mcqs.slice(0, 5).map((q) => ({
        question: q.question,
        options: q.options.map((opt, idx) => ({
          hinglish: `(${String.fromCharCode(97 + idx)}) ${opt.hinglish}`,
          hindi: `(${['क', 'ख', 'ग', 'घ'][idx]}) ${opt.hindi}`,
        })),
        correctLabel: `(${String.fromCharCode(97 + q.correctIndex)}) ${q.options[q.correctIndex].hinglish}`,
      })),
      sectionB: [
        {
          marks: 2,
          question: {
            hinglish: `Define ${topicTitle} and write the significance of ${leadTerm}.`,
            hindi: `${topicTitle} को परिभाषित कीजिए तथा ${leadTerm} का महत्व लिखिए।`,
          },
          modelAnswer: {
            hinglish: `${sentences[0] ?? topicTitle}. ${leadTerm} forms the foundation of this ${subject} principle.`,
            hindi: `${topicTitle} ${subject} का महत्वपूर्ण सिद्धांत है जिसमें ${leadTerm} आधारभूत भूमिका निभाता है।`,
          },
        },
        {
          marks: 2,
          question: {
            hinglish: `Write the governing formula/relation for ${topicTitle} and explain each term.`,
            hindi: `${topicTitle} का प्रमुख सूत्र/संबंध लिखिए तथा प्रत्येक पद को स्पष्ट कीजिए।`,
          },
          modelAnswer: {
            hinglish: `Primary relation: ${primaryFormula}. Mention standard SI units and boundary conditions.`,
            hindi: `प्रमुख सूत्र: ${primaryFormula}। साथ ही मानक SI मात्रक व शर्तें स्पष्ट करें।`,
          },
        },
        {
          marks: 2,
          question: {
            hinglish: `Give one everyday real-life application of ${topicTitle}.`,
            hindi: `दैनिक जीवन में ${topicTitle} का एक व्यावहारिक अनुप्रयोग लिखिए।`,
          },
          modelAnswer: {
            hinglish: analogy.title.hinglish,
            hindi: analogy.title.hindi,
          },
        },
      ],
      sectionC: [
        {
          marks: 4,
          question: {
            hinglish: `Compare ${comparison.leftHeader} and ${comparison.rightHeader} in a structured table.`,
            hindi: `${comparison.leftHeader} तथा ${comparison.rightHeader} के मध्य सारणी रूप में अंतर लिखिए।`,
          },
          modelAnswer: {
            hinglish: comparison.rows.map((r) => `${r.aspect.hinglish}: ${r.left.hinglish} vs ${r.right.hinglish}`).join(' | '),
            hindi: comparison.rows.map((r) => `${r.aspect.hindi}: ${r.left.hindi} बनाम ${r.right.hindi}`).join(' | '),
          },
        },
        {
          marks: 5,
          question: {
            hinglish: `Explain the step-by-step working mechanism of ${topicTitle} with key terms (${keyTerms.slice(0, 4).join(', ') || leadTerm}) and exam precautions.`,
            hindi: `${topicTitle} की चरणबद्ध कार्यप्रणाली, प्रमुख शब्दावली तथा परीक्षा संबंधी सावधानियों का विस्तृत वर्णन कीजिए।`,
          },
          modelAnswer: {
            hinglish: `Steps: (1) ${leadTerm}, (2) ${secondTerm}, (3) Formula ${primaryFormula}, (4) Everyday analogy (${analogy.title.hinglish}), (5) Always state SI units & conditions.`,
            hindi: `चरण: (1) ${leadTerm}, (2) ${secondTerm}, (3) सूत्र ${primaryFormula}, (4) व्यावहारिक उदाहरण (${analogy.title.hindi}), (5) मात्रक एवं शर्तें।`,
          },
        },
      ],
    },
  };
}

/**
 * Pure scoring & weak-area diagnosis engine for the 10-Question MCQ Quiz.
 */
export function evaluateQuiz(
  mcqs: McqQuestion[],
  userAnswers: Record<string, number>
): QuizEvaluation {
  let score = 0;
  let answeredCount = 0;
  const tagStats = new Map<string, { missed: number; total: number }>();

  for (const q of mcqs) {
    const stat = tagStats.get(q.topicTag) ?? { missed: 0, total: 0 };
    stat.total += 1;

    const chosen = userAnswers[q.id];
    if (chosen !== undefined) {
      answeredCount += 1;
      if (chosen === q.correctIndex) {
        score += 1;
      } else {
        stat.missed += 1;
      }
    } else {
      stat.missed += 1;
    }

    tagStats.set(q.topicTag, stat);
  }

  const total = mcqs.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let gradeLabel = {
    hinglish: 'Needs Revision — Ek baar Mind-Map & Flashcards dobara dekho!',
    hindi: 'पुनरावृत्ति आवश्यक — एक बार माइंड-मैप व फ्लैशकार्ड पुनः पढ़ें!',
  };

  if (percentage >= 90) {
    gradeLabel = {
      hinglish: 'Board Topper Level — Concept bilkul crystal clear hai!',
      hindi: 'बोर्ड टॉपर स्तर — आपकी अवधारणा अत्यंत सुदृढ़ है!',
    };
  } else if (percentage >= 70) {
    gradeLabel = {
      hinglish: 'Strong Grip — Bas 1–2 weak areas polish kar lo!',
      hindi: 'मजबूत पकड़ — केवल 1–2 कमजोर बिंदुओं का अभ्यास करें!',
    };
  } else if (percentage >= 50) {
    gradeLabel = {
      hinglish: 'Good Start — Desi Analogy aur Exam Traps dobara padho!',
      hindi: 'अच्छी शुरुआत — देसी उदाहरण व परीक्षा सावधानियाँ दोबारा पढ़ें!',
    };
  }

  const weakAreas = Array.from(tagStats.entries())
    .filter(([, s]) => s.missed > 0)
    .map(([topicTag, s]) => ({
      topicTag,
      missedCount: s.missed,
      totalCount: s.total,
    }))
    .sort((a, b) => b.missedCount - a.missedCount);

  return {
    score,
    total,
    percentage,
    answeredCount,
    gradeLabel,
    weakAreas,
  };
}
