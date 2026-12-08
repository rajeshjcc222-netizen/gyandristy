import type { StudyPack } from '../types/study';

export const SAMPLE_IMAGE_PATHS = {
  photosynthesis: '/src/assets/images/ncert_photosynthesis_diagram_1796737303953.jpg',
  newtonFriction: '/src/assets/images/ncert_newton_friction_diagram_1796737303297.jpg',
  cellDivision: '/src/assets/images/ncert_cell_division_diagram_1796737304781.jpg',
} as const;

export const NCERT_SAMPLES: Record<string, StudyPack> = {
  photosynthesis: {
    id: 'photosynthesis',
    title: 'Photosynthesis & Light Reaction',
    hindiSubtitle: 'प्रकाश संश्लेषण एवं प्रकाशीय अभिक्रिया (NCERT Class 10 · Ch 6)',
    subject: 'Biology',
    classLevel: 'Class 10',
    sourceType: 'sample',
    sampleImageUrl: SAMPLE_IMAGE_PATHS.photosynthesis,
    sampleSourceText:
      'Photosynthesis is the autotrophic process by which green plants convert solar energy into chemical energy inside chloroplasts. During the Light-Dependent Reaction in the thylakoid membranes (grana), chlorophyll absorbs sunlight to split water (photolysis) into H+ ions, electrons, and O2 gas while generating ATP and NADPH. In the Light-Independent Reaction (Calvin Cycle) inside the stroma, ATP and NADPH reduce CO2 into glucose (C6H12O6). Overall equation: 6CO2 + 6H2O + Sunlight -> C6H12O6 + 6O2.',
    extracted: {
      summary: {
        hinglish:
          'NCERT Class 10 Life Processes page se Chloroplast structure, Light-Dependent Reaction (Thylakoid/Granum) aur Calvin Cycle / Dark Reaction (Stroma) detect hui hai. Paudhe sunlight, CO2 aur paani se apna food (Glucose) banate hain aur Oxygen release karte hain.',
        hindi:
          'एनसीईआरटी कक्षा 10 के "जैव प्रक्रम" अध्याय के इस पृष्ठ में हरितलवक (क्लोरोप्लास्ट) की संरचना, प्रकाशीय अभिक्रिया (थाइलाकॉइड/ग्रेनम) तथा अप्रकाशीय अभिक्रिया या केल्विन चक्र (स्ट्रोमा) का विवरण है। हरे पौधे सूर्य के प्रकाश, कार्बन डाइऑक्साइड और जल से ग्लूकोज का निर्माण करते हैं तथा ऑक्सीजन मुक्त करते हैं।',
      },
      detectedTerms: [
        'Chloroplast',
        'Thylakoid (Granum)',
        'Stroma',
        'Photolysis of Water',
        'ATP & NADPH',
        'Calvin Cycle',
        'Stomata',
        'Phloem',
      ],
      formulas: [
        '6CO2 + 6H2O + Sunlight (Chlorophyll) → C6H12O6 + 6O2',
        '2H2O → 4H+ + 4e- + O2 (Photolysis)',
      ],
      diagramNotes: {
        hinglish:
          'Diagram mein 2 main zones dikh rahe hain: (1) Leaf cross-section jahan xylem se H2O upar aata hai aur stomata se CO2 andar jaati hai, (2) Chloroplast ka zoom-in jahan Granum (sikke jaisi stacks) mein Light Reaction aur Stroma (liquid space) mein Calvin Cycle hoti hai.',
        hindi:
          'चित्र में दो मुख्य भाग स्पष्ट हैं: (1) पत्ती की संरचना जहाँ जाइलम द्वारा जल ऊपर आता है और रंध्रों (स्टोमेटा) से कार्बन डाइऑक्साइड प्रवेश करती है, (2) क्लोरोप्लास्ट का विस्तारित दृश्य जहाँ ग्रेनम में प्रकाशीय अभिक्रिया और स्ट्रोमा में केल्विन चक्र संपन्न होता है।',
      },
    },
    deepSteps: [
      {
        keyTerm: 'Sunlight Absorption (Chlorophyll)',
        heading: {
          hinglish: 'Step 1: Chlorophyll ka Solar Panel jaise Light pakadna',
          hindi: 'चरण 1: पर्णहरिम (क्लोरोफिल) द्वारा सौर ऊर्जा का अवशोषण',
        },
        detail: {
          hinglish:
            'Patti ke andar Chloroplast hota hai aur uske Thylakoid stacks (Granum) mein hara pigment **Chlorophyll** hota hai. Jaise hi sunlight padti hai, chlorophyll photons ko absorb karke electrons ko excite kar deta hai.',
          hindi:
            'पत्ती की कोशिकाओं में स्थित क्लोरोप्लास्ट के थाइलाकॉइड (ग्रेनम) में हरा वर्णक **क्लोरोफिल** होता है। सूर्य का प्रकाश पड़ते ही क्लोरोफिल प्रकाश ऊर्जा को अवशोषित कर इलेक्ट्रॉन उत्तेजित करता है।',
        },
      },
      {
        keyTerm: 'Photolysis of Water (H2O Splitting)',
        heading: {
          hinglish: 'Step 2: Paani ka tootna (Photolysis) aur Oxygen nikalna',
          hindi: 'चरण 2: जल का प्रकाशिक अपघटन (फोटोलिसिस) और ऑक्सीजन मुक्ति',
        },
        detail: {
          hinglish:
            'Light energy ki madad se roots se aaya hua paani (**H2O**) toot kar Hydrogen ions (H+), electrons aur **Oxygen (O2)** banata hai. Yaad rakho: jo O2 hum saans mein lete hain woh CO2 se nahi, balki paani (H2O) ke tootne se aati hai!',
          hindi:
            'प्रकाश ऊर्जा की सहायता से जड़ों द्वारा अवशोषित जल (**H2O**) विघटित होकर हाइड्रोजन आयन, इलेक्ट्रॉन और **ऑक्सीजन (O2)** बनाता है। ध्यान दें कि मुक्त होने वाली ऑक्सीजन जल के अपघटन से आती है, CO2 से नहीं।',
        },
      },
      {
        keyTerm: 'ATP & NADPH Formation',
        heading: {
          hinglish: 'Step 3: Energy Battery charge hona (ATP aur NADPH)',
          hindi: 'चरण 3: ऊर्जा वाहक अणुओं (ATP व NADPH) का निर्माण',
        },
        detail: {
          hinglish:
            'Light Reaction ka asli kaam seedha glucose banana nahi, balki **ATP** (energy currency) aur **NADPH** (reducing power) banana hai. Yeh dono Granum se nikal kar Stroma mein jaate hain.',
          hindi:
            'प्रकाशीय अभिक्रिया का मुख्य उद्देश्य सीधा ग्लूकोज बनाना नहीं, बल्कि **ATP** और **NADPH** जैसे ऊर्जा अणुओं का निर्माण करना है जो ग्रेनम से स्ट्रोमा में स्थानांतरित होते हैं।',
        },
      },
      {
        keyTerm: 'Calvin Cycle (Dark Reaction)',
        heading: {
          hinglish: 'Step 4: Stroma mein CO2 se Glucose banana (Calvin Cycle)',
          hindi: 'चरण 4: स्ट्रोमा में CO2 का अपचयन कर ग्लूकोज निर्माण (केल्विन चक्र)',
        },
        detail: {
          hinglish:
            'Stroma mein stomata se aayi hui **CO2** ko ATP aur NADPH ki madad se reduce karke **Glucose (C6H12O6)** banaya jata hai. Is step ko seedhi dhoop nahi chahiye, isliye ise Light-Independent ya Dark Reaction kehte hain (par yeh din mein bhi hoti hai!).',
          hindi:
            'स्ट्रोमा में रंध्रों से आई **CO2** का ATP तथा NADPH की सहायता से अपचयन कर **ग्लूकोज (C6H12O6)** बनाया जाता है। इसे प्रत्यक्ष प्रकाश की आवश्यकता नहीं होती, इसलिए इसे अप्रकाशीय अभिक्रिया कहा जाता है।',
        },
      },
      {
        keyTerm: 'Storage & Phloem Transport',
        heading: {
          hinglish: 'Step 5: Starch ke roop mein storage aur Phloem se supply',
          hindi: 'चरण 5: मंड (स्टार्च) के रूप में संचय तथा फ्लोएम द्वारा परिवहन',
        },
        detail: {
          hinglish:
            'Bana hua glucose turant energy ke liye use hota hai, aur bacha hua food **Starch** ban kar store ho jata hai. **Phloem** tissues is food ko patti se pure paudhe (tana, phal, jad) tak pahunchate hain.',
          hindi:
            'निर्मित ग्लूकोज का अतिरिक्त भाग **मंड (स्टार्च)** के रूप में संचित हो जाता है तथा **फ्लोएम** ऊतक इस भोजन को पत्ती से पौधे के सभी भागों तक पहुँचाते हैं।',
        },
      },
    ],
    desiAnalogy: {
      title: {
        hinglish: 'Gaon ka Solar Atta Chakki & Rasoi Model (सोलर चक्की और रसोई)',
        hindi: 'ग्रामीण सौर ऊर्जा पंप एवं रसोईघर उदाहरण',
      },
      story: {
        hinglish:
          'Socho paudhe ki patti ek smart gaon ki rasoi hai. Chhat par laga **Solar Panel (Chlorophyll)** dhoop se battery (**ATP & NADPH**) charge karta hai — yahi **Light Reaction** hai. Battery charge hone ke baad rasoi ke andar (**Stroma**) chulha chalta hai jahan kachcha aata (**CO2**) aur paani milakar roti (**Glucose**) banti hai — yahi **Calvin Cycle** hai! Chahe bahar thodi chhaaon aa jaye, agar battery charged hai to roti banti rahegi.',
        hindi:
          'कल्पना कीजिए कि पौधे की पत्ती एक आधुनिक ग्रामीण रसोईघर है। छत पर लगा **सौर पैनल (क्लोरोफिल)** धूप से बैटरी (**ATP और NADPH**) चार्ज करता है — यही **प्रकाशीय अभिक्रिया** है। इसके बाद रसोई के भीतर (**स्ट्रोमा**) उसी बैटरी की ऊर्जा से कच्ची सामग्री (**CO2**) को पकाकर भोजन (**ग्लूकोज**) तैयार किया जाता है — यही **केल्विन चक्र** है।',
      },
      mapping: [
        {
          concept: 'Chlorophyll (Granum)',
          everyday: {
            hinglish: 'Chhat ka Solar Panel jo dhoop pakadta hai',
            hindi: 'छत का सौर पैनल जो धूप अवशोषित करता है',
          },
        },
        {
          concept: 'ATP & NADPH',
          everyday: {
            hinglish: 'Charged Inverter Battery (Energy storage)',
            hindi: 'चार्ज की हुई इन्वर्टर बैटरी (ऊर्जा भंडार)',
          },
        },
        {
          concept: 'Stroma (Calvin Cycle)',
          everyday: {
            hinglish: 'Rasoi ghar jahan roti (Glucose) banti hai',
            hindi: 'रसोईघर जहाँ भोजन (ग्लूकोज) तैयार होता है',
          },
        },
        {
          concept: 'Xylem & Phloem',
          everyday: {
            hinglish: 'Xylem = paani ka handpump pipe, Phloem = tiffin delivery cycle',
            hindi: 'जाइलम = जल की पाइपलाइन, फ्लोएम = भोजन पहुँचाने वाला मार्ग',
          },
        },
      ],
    },
    examCorner: {
      formulas: [
        {
          name: 'Balanced Photosynthesis Equation',
          expression: '6CO2 + 6H2O  --[Sunlight / Chlorophyll]-->  C6H12O6 + 6O2',
          note: {
            hinglish: 'Board exam mein arrow ke upar Sunlight aur niche Chlorophyll likhna zaroori hai, warna 0.5 mark kat sakta hai.',
            hindi: 'बोर्ड परीक्षा में तीर के ऊपर सूर्य का प्रकाश तथा नीचे क्लोरोफिल लिखना अनिवार्य है।',
          },
        },
        {
          name: 'Photolysis of Water',
          expression: '2H2O  --[Light Energy]-->  4H+ + 4e- + O2 ↑',
          note: {
            hinglish: 'Yeh step Thylakoid lumen mein hota hai aur Oxygen release karta hai.',
            hindi: 'यह चरण थाइलाकॉइड में होता है तथा ऑक्सीजन गैस मुक्त करता है।',
          },
        },
      ],
      twoMarkQuestions: [
        {
          marks: 2,
          question: {
            hinglish: 'Q1 (2 Marks): Desert plants (jaise Cactus) raat mein CO2 kyon lete hain?',
            hindi: 'प्रश्न 1 (2 अंक): मरुस्थलीय पौधे (जैसे नागफनी) रात्रि में कार्बन डाइऑक्साइड क्यों ग्रहण करते हैं?',
          },
          answer: {
            hinglish:
              'Desert plants din ki tez garmi mein paani bachane ke liye stomata band rakhte hain. Raat mein stomata kholkar CO2 lete hain aur ek intermediate acid bana lete hain, jise din mein sunlight milne par glucose mein badal diya jata hai.',
            hindi:
              'मरुस्थलीय पौधे दिन के उच्च तापमान में वाष्पोत्सर्जन द्वारा जल की हानि रोकने के लिए रंध्र बंद रखते हैं। वे रात्रि में CO2 ग्रहण कर एक मध्यवर्ती यौगिक बनाते हैं और दिन में सूर्य के प्रकाश की उपस्थिति में उससे ग्लूकोज का निर्माण करते हैं।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'Q2 (2 Marks): Photosynthesis mein Oxygen (O2) kis reactant se aati hai — CO2 ya H2O?',
            hindi: 'प्रश्न 2 (2 अंक): प्रकाश संश्लेषण में मुक्त होने वाली ऑक्सीजन किस अभिकारक से प्राप्त होती है — CO2 या H2O?',
          },
          answer: {
            hinglish:
              'Oxygen (O2) paani (H2O) ke Photolysis (splitting) se aati hai, jo Light Reaction ke dauran Thylakoid (Granum) mein hota hai.',
            hindi:
              'ऑक्सीजन गैस जल (H2O) के प्रकाशिक अपघटन (फोटोलिसिस) से प्राप्त होती है, जो ग्रेनम के थाइलाकॉइड में संपन्न होता है।',
          },
        },
      ],
      fiveMarkQuestion: {
        marks: 5,
        question: {
          hinglish:
            'Q3 (5 Marks): Photosynthesis ke 3 main events likhiye, balanced chemical equation dijiye aur Light Reaction vs Dark Reaction ka antar samjhaiye.',
          hindi:
            'प्रश्न 3 (5 अंक): प्रकाश संश्लेषण की तीन प्रमुख घटनाएँ लिखिए, संतुलित रासायनिक समीकरण दीजिए तथा प्रकाशीय एवं अप्रकाशीय अभिक्रिया में अंतर स्पष्ट कीजिए।',
        },
        answer: {
          hinglish:
            '3 Events: (1) Chlorophyll dwara light energy ka absorption, (2) Light energy ka chemical energy mein conversion aur H2O ka H2 & O2 mein splitting, (3) CO2 ka reduction karke Carbohydrate (Glucose) banana. Equation: 6CO2 + 6H2O -> C6H12O6 + 6O2 (in presence of Sunlight & Chlorophyll). Light reaction Grana mein hoti hai aur ATP/NADPH/O2 banati hai; Dark reaction Stroma mein hoti hai aur CO2 se Glucose banati hai.',
          hindi:
            'तीन प्रमुख घटनाएँ: (1) क्लोरोफिल द्वारा प्रकाश ऊर्जा का अवशोषण, (2) प्रकाश ऊर्जा का रासायनिक ऊर्जा में रूपांतरण तथा जल अणुओं का हाइड्रोजन व ऑक्सीजन में अपघटन, (3) कार्बन डाइऑक्साइड का कार्बोहाइड्रेट (ग्लूकोज) में अपचयन। संतुलित समीकरण: 6CO2 + 6H2O -> C6H12O6 + 6O2। प्रकाशीय अभिक्रिया ग्रेनम में तथा अप्रकाशीय अभिक्रिया स्ट्रोमा में होती है।',
        },
      },
    },
    mindMap: {
      centerLabel: 'Photosynthesis',
      centerSublabel: {
        hinglish: 'प्रकाश संश्लेषण (Class 10)',
        hindi: 'प्रकाश संश्लेषण (कक्षा 10)',
      },
      branches: [
        {
          id: 'definition',
          title: 'Definition',
          hindiTitle: 'परिभाषा',
          colorKey: 'blue',
          summary: {
            hinglish: 'Autotrophic nutrition jisme green plants sunlight se chemical food (Glucose) banate hain.',
            hindi: 'स्वपोषी पोषण की वह प्रक्रिया जिसमें हरे पौधे सौर ऊर्जा से ग्लूकोज का निर्माण करते हैं।',
          },
          points: [
            {
              hinglish: 'Photo = Light, Synthesis = Banana (to combine).',
              hindi: 'प्रकाश (फोटो) की उपस्थिति में भोजन का संश्लेषण।',
            },
            {
              hinglish: 'Site: Chloroplast ke andar (mainly leaf mesophyll cells).',
              hindi: 'स्थल: पत्ती की कोशिकाओं में स्थित क्लोरोप्लास्ट।',
            },
            {
              hinglish: 'Endothermic & Anabolic process (energy absorb hoti hai).',
              hindi: 'यह एक ऊष्माशोषी एवं उपचयी (एनाबॉलिक) जैव प्रक्रिया है।',
            },
          ],
        },
        {
          id: 'components',
          title: 'Core Components',
          hindiTitle: 'मुख्य भाग व घटक',
          colorKey: 'emerald',
          summary: {
            hinglish: '4 zaroori raw materials aur 2 chloroplast chambers.',
            hindi: 'चार आवश्यक कच्चे घटक तथा क्लोरोप्लास्ट के दो प्रमुख भाग।',
          },
          points: [
            {
              hinglish: 'Raw Materials: Sunlight, Chlorophyll, CO2 (via Stomata), H2O (via Xylem).',
              hindi: 'आवश्यक घटक: सूर्य का प्रकाश, क्लोरोफिल, CO2 (रंध्रों से), जल (जाइलम से)।',
            },
            {
              hinglish: 'Granum / Thylakoid: Sikke jaise stacks jahan Light Reaction hoti hai.',
              hindi: 'ग्रेनम / थाइलाकॉइड: सिक्कों जैसी संरचना जहाँ प्रकाशीय अभिक्रिया होती है।',
            },
            {
              hinglish: 'Stroma: Liquid matrix jahan Dark Reaction (Calvin Cycle) chalti hai.',
              hindi: 'स्ट्रोमा: तरल आधात्री जहाँ अप्रकाशीय अभिक्रिया (केल्विन चक्र) होती है।',
            },
          ],
        },
        {
          id: 'process',
          title: 'Working Process & Formula',
          hindiTitle: 'कार्यप्रणाली व सूत्र',
          colorKey: 'amber',
          summary: {
            hinglish: '6CO2 + 6H2O + Sunlight → C6H12O6 + 6O2 (2-Stage Pipeline).',
            hindi: '6CO2 + 6H2O + सूर्य का प्रकाश → C6H12O6 + 6O2 (दो चरणों की प्रक्रिया)।',
          },
          points: [
            {
              hinglish: 'Stage 1 (Light Reaction): Water splitting (Photolysis) → O2 + ATP + NADPH.',
              hindi: 'चरण 1 (प्रकाशीय): जल का अपघटन → O2, ATP एवं NADPH का निर्माण।',
            },
            {
              hinglish: 'Stage 2 (Calvin Cycle): CO2 + ATP + NADPH → Glucose (C6H12O6).',
              hindi: 'चरण 2 (केल्विन चक्र): CO2 का अपचयन → ग्लूकोज (C6H12O6) का निर्माण।',
            },
            {
              hinglish: 'Extra glucose Starch ban kar leaf mein store ho jata hai.',
              hindi: 'अतिरिक्त ग्लूकोज मंड (स्टार्च) के रूप में संचित हो जाता है।',
            },
          ],
        },
        {
          id: 'example',
          title: 'Daily Life Example',
          hindiTitle: 'व्यावहारिक उदाहरण',
          colorKey: 'violet',
          summary: {
            hinglish: 'Gaon ka Solar Panel + Rasoi model aur Iodine Starch Test.',
            hindi: 'सौर पैनल-रसोई मॉडल तथा आयोडीन स्टार्च परीक्षण।',
          },
          points: [
            {
              hinglish: 'Solar Panel = Chlorophyll; Inverter Battery = ATP/NADPH; Roti = Glucose.',
              hindi: 'सौर पैनल = क्लोरोफिल; बैटरी = ATP/NADPH; भोजन = ग्लूकोज।',
            },
            {
              hinglish: 'Iodine Test: Boiled leaf par Iodine dalne se starch Blue-Black ho jata hai.',
              hindi: 'आयोडीन परीक्षण: उबाली पत्ती पर आयोडीन डालने से स्टार्च नीला-काला हो जाता है।',
            },
            {
              hinglish: 'Pedon ke niche din mein thandi aur taazi hawa O2 release ki wajah se hoti hai.',
              hindi: 'दिन में पेड़ों के नीचे ताजी वायु ऑक्सीजन उत्सर्जन के कारण मिलती है।',
            },
          ],
        },
        {
          id: 'traps',
          title: 'Exam Traps & Exceptions',
          hindiTitle: 'परीक्षा में सावधानी',
          colorKey: 'rose',
          summary: {
            hinglish: '3 sabse common mistakes jahan board exams mein marks katte hain.',
            hindi: 'तीन प्रमुख गलतियाँ जिनसे बोर्ड परीक्षा में अंक कटते हैं।',
          },
          points: [
            {
              hinglish: 'TRAP 1: "Dark Reaction" ka matlab yeh nahi ki yeh sirf raat mein hoti hai! Yeh din mein bhi chalti hai.',
              hindi: 'सावधानी 1: "अप्रकाशीय अभिक्रिया" केवल रात में नहीं होती, यह दिन में भी प्रकाश की अनुपस्थिति पर निर्भर हुए बिना चलती है।',
            },
            {
              hinglish: 'TRAP 2: Oxygen H2O se aati hai, CO2 se nahi — MCQ mein aksar puchha jata hai.',
              hindi: 'सावधानी 2: मुक्त ऑक्सीजन जल (H2O) से आती है, कार्बन डाइऑक्साइड से नहीं।',
            },
            {
              hinglish: 'TRAP 3: Desert plants (CAM) raat mein CO2 lete hain aur din mein photosynthesis karte hain.',
              hindi: 'सावधानी 3: मरुस्थलीय पौधे रात में CO2 ग्रहण कर दिन में प्रकाश संश्लेषण पूर्ण करते हैं।',
            },
          ],
        },
      ],
    },
    comparison: {
      title: {
        hinglish: 'Light-Dependent Reaction vs Dark Reaction (Calvin Cycle)',
        hindi: 'प्रकाशीय अभिक्रिया बनाम अप्रकाशीय अभिक्रिया (केल्विन चक्र)',
      },
      leftHeader: 'Light Reaction (प्रकाशीय)',
      rightHeader: 'Dark Reaction / Calvin Cycle (अप्रकाशीय)',
      rows: [
        {
          aspect: { hinglish: 'Site inside Chloroplast', hindi: 'क्लोरोप्लास्ट में स्थान' },
          left: { hinglish: 'Thylakoid membranes (Granum)', hindi: 'थाइलाकॉइड झिल्ली (ग्रेनम)' },
          right: { hinglish: 'Stroma (fluid matrix)', hindi: 'स्ट्रोमा (तरल आधात्री)' },
        },
        {
          aspect: { hinglish: 'Direct Sunlight Needed?', hindi: 'प्रत्यक्ष प्रकाश की आवश्यकता' },
          left: { hinglish: 'Yes — bilkul zaroori hai', hindi: 'हाँ — अनिवार्य रूप से आवश्यक' },
          right: { hinglish: 'No — Light reaction ke products par nirbhar', hindi: 'नहीं — प्रकाशीय उत्पादों पर निर्भर' },
        },
        {
          aspect: { hinglish: 'Main Input', hindi: 'मुख्य अभिकारक' },
          left: { hinglish: 'Sunlight + Water (H2O)', hindi: 'सूर्य का प्रकाश + जल (H2O)' },
          right: { hinglish: 'CO2 + ATP + NADPH', hindi: 'CO2 + ATP + NADPH' },
        },
        {
          aspect: { hinglish: 'Main Output', hindi: 'मुख्य उत्पाद' },
          left: { hinglish: 'ATP, NADPH, and Oxygen (O2)', hindi: 'ATP, NADPH और ऑक्सीजन (O2)' },
          right: { hinglish: 'Glucose (C6H12O6)', hindi: 'ग्लूकोज (C6H12O6)' },
        },
      ],
    },
    flashcards: [
      {
        id: 'ps-1',
        term: 'Chloroplast',
        hindiTitle: 'हरितलवक',
        phonetic: 'KLOR-oh-plast',
        explanation: {
          hinglish: 'Plant cell ka woh kitchen organelle jiske andar chlorophyll hota hai aur poori photosynthesis process chalti hai.',
          hindi: 'पादप कोशिका का वह कोशिकांग जिसमें क्लोरोफिल पाया जाता है और प्रकाश संश्लेषण संपन्न होता है।',
        },
        examTip: {
          hinglish: 'Double-membrane organelle hai; isme Grana aur Stroma dono hote hain.',
          hindi: 'यह दोहरी झिल्ली युक्त कोशिकांग है जिसमें ग्रेनम और स्ट्रोमा होते हैं।',
        },
      },
      {
        id: 'ps-2',
        term: 'Photolysis',
        hindiTitle: 'प्रकाशिक अपघटन',
        phonetic: 'foh-TOL-uh-sis',
        explanation: {
          hinglish: 'Sunlight ki energy se Water (H2O) molecule ka H+, electrons aur Oxygen gas (O2) mein tootna.',
          hindi: 'सूर्य के प्रकाश की ऊर्जा द्वारा जल के अणुओं का हाइड्रोजन तथा ऑक्सीजन में विघटन।',
        },
        examTip: {
          hinglish: 'Photo = Light, Lysis = Breaking. O2 yahi se release hoti hai!',
          hindi: 'यही अभिक्रिया वायुमंडल को ऑक्सीजन प्रदान करती है।',
        },
      },
      {
        id: 'ps-3',
        term: 'Stomata',
        hindiTitle: 'रंध्र',
        phonetic: 'STOH-mah-tah',
        explanation: {
          hinglish: 'Patti ki surface par tiny pores jinhe Guard Cells kholte aur band karte hain — CO2 intake aur transpiration ke liye.',
          hindi: 'पत्ती की सतह पर सूक्ष्म छिद्र जो द्वार कोशिकाओं द्वारा नियंत्रित होते हैं और गैसों का विनिमय करते हैं।',
        },
        examTip: {
          hinglish: 'Guard cells mein paani bharne (turgid) par stomata khul jaate hain.',
          hindi: 'द्वार कोशिकाओं में जल प्रवेश करने पर रंध्र खुल जाते हैं।',
        },
      },
      {
        id: 'ps-4',
        term: 'Thylakoid (Granum)',
        hindiTitle: 'थाइलाकॉइड (ग्रेनम)',
        phonetic: 'THY-lah-koyd',
        explanation: {
          hinglish: 'Chloroplast ke andar sikke (coins) jaisi membrane discs jahan chlorophyll hota hai aur Light Reaction hoti hai.',
          hindi: 'क्लोरोप्लास्ट के भीतर सिक्कों के ढेर जैसी झिल्लीदार संरचना जहाँ प्रकाशीय अभिक्रिया होती है।',
        },
        examTip: {
          hinglish: '1-mark MCQ favorite: "Site of Light Reaction = Thylakoid / Granum".',
          hindi: 'प्रकाशीय अभिक्रिया का स्थल = थाइलाकॉइड / ग्रेनम।',
        },
      },
      {
        id: 'ps-5',
        term: 'Calvin Cycle (Stroma)',
        hindiTitle: 'केल्विन चक्र (स्ट्रोमा)',
        phonetic: 'KAL-vin SY-kul',
        explanation: {
          hinglish: 'Chloroplast ke fluid Stroma mein hone wali reaction jo ATP & NADPH ki madad se CO2 ko Glucose mein badalti hai.',
          hindi: 'स्ट्रोमा में होने वाली अप्रकाशीय अभिक्रिया जिसमें CO2 को ग्लूकोज में परिवर्तित किया जाता है।',
        },
        examTip: {
          hinglish: 'Ise Light-Independent Reaction bhi kehte hain.',
          hindi: 'इसे प्रकाश-निरपेक्ष अभिक्रिया भी कहा जाता है।',
        },
      },
      {
        id: 'ps-6',
        term: 'ATP & NADPH',
        hindiTitle: 'ऊर्जा वाहक अणु',
        phonetic: 'A-T-P and N-A-D-P-H',
        explanation: {
          hinglish: 'Light Reaction mein bani hui charged energy molecules jo Calvin Cycle ko chalane ka fuel deti hain.',
          hindi: 'प्रकाशीय अभिक्रिया में निर्मित रासायनिक ऊर्जा अणु जो केल्विन चक्र को संचालित करते हैं।',
        },
        examTip: {
          hinglish: 'ATP = Adenosine Triphosphate (Cell ki energy currency).',
          hindi: 'ATP = एडिनोसिन ट्राइफॉस्फेट (कोशिका की ऊर्जा मुद्रा)।',
        },
      },
    ],
    mcqs: [
      {
        id: 'ps-q1',
        topicTag: 'Chloroplast Structure',
        question: {
          hinglish: 'Photosynthesis ki Light-Dependent Reaction chloroplast ke kis hisse mein hoti hai?',
          hindi: 'प्रकाश संश्लेषण की प्रकाशीय अभिक्रिया क्लोरोप्लास्ट के किस भाग में होती है?',
        },
        options: [
          { hinglish: 'Stroma', hindi: 'स्ट्रोमा' },
          { hinglish: 'Thylakoid (Granum)', hindi: 'थाइलाकॉइड (ग्रेनम)' },
          { hinglish: 'Mitochondria', hindi: 'माइटोकॉन्ड्रिया' },
          { hinglish: 'Ribosome', hindi: 'राइबोसोम' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Chlorophyll Thylakoid membranes (Granum) mein hota hai, isliye Light Reaction wahin hoti hai.',
          hindi: 'क्लोरोफिल थाइलाकॉइड झिल्ली (ग्रेनम) में स्थित होता है, अतः प्रकाशीय अभिक्रिया यहीं होती है।',
        },
      },
      {
        id: 'ps-q2',
        topicTag: 'Photolysis',
        question: {
          hinglish: 'Photosynthesis ke dauran nikalne wali Oxygen (O2) kahan se aati hai?',
          hindi: 'प्रकाश संश्लेषण के दौरान मुक्त होने वाली ऑक्सीजन किससे प्राप्त होती है?',
        },
        options: [
          { hinglish: 'Carbon Dioxide (CO2)', hindi: 'कार्बन डाइऑक्साइड (CO2)' },
          { hinglish: 'Glucose (C6H12O6)', hindi: 'ग्लूकोज (C6H12O6)' },
          { hinglish: 'Water (H2O)', hindi: 'जल (H2O)' },
          { hinglish: 'Chlorophyll', hindi: 'क्लोरोफिल' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'Photolysis ke dauran Water (H2O) molecules split hote hain aur Oxygen (O2) release karte hain.',
          hindi: 'फोटोलिसिस के दौरान जल (H2O) के अपघटन से ऑक्सीजन गैस उत्पन्न होती है।',
        },
      },
      {
        id: 'ps-q3',
        topicTag: 'Calvin Cycle',
        question: {
          hinglish: 'Calvin Cycle (Dark Reaction) chloroplast ke kis region mein hoti hai?',
          hindi: 'केल्विन चक्र (अप्रकाशीय अभिक्रिया) क्लोरोप्लास्ट के किस भाग में संपन्न होती है?',
        },
        options: [
          { hinglish: 'Stroma', hindi: 'स्ट्रोमा' },
          { hinglish: 'Granum', hindi: 'ग्रेनम' },
          { hinglish: 'Cell Wall', hindi: 'कोशिका भित्ति' },
          { hinglish: 'Nucleus', hindi: 'केंद्रक' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'Stroma mein zaroori enzymes hote hain jo CO2 ko Glucose mein reduce karte hain.',
          hindi: 'स्ट्रोमा में वे एंजाइम उपस्थित होते हैं जो CO2 का अपचयन कर ग्लूकोज बनाते हैं।',
        },
      },
      {
        id: 'ps-q4',
        topicTag: 'Equation & Products',
        question: {
          hinglish: '1 molecule Glucose (C6H12O6) banane ke liye kitne CO2 molecules use hote hain?',
          hindi: 'ग्लूकोज (C6H12O6) के एक अणु के निर्माण हेतु कितने CO2 अणुओं की आवश्यकता होती है?',
        },
        options: [
          { hinglish: '2 molecules', hindi: '2 अणु' },
          { hinglish: '4 molecules', hindi: '4 अणु' },
          { hinglish: '6 molecules', hindi: '6 अणु' },
          { hinglish: '12 molecules', hindi: '12 अणु' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'Balanced equation 6CO2 + 6H2O -> C6H12O6 + 6O2 ke mutabik 6 CO2 molecules lagte hain.',
          hindi: 'संतुलित समीकरण 6CO2 + 6H2O -> C6H12O6 + 6O2 के अनुसार 6 CO2 अणु प्रयुक्त होते हैं।',
        },
      },
      {
        id: 'ps-q5',
        topicTag: 'Stomata & Transport',
        question: {
          hinglish: 'Stomata ke khulne aur band hone ko kaun control karta hai?',
          hindi: 'रंध्रों (स्टोमेटा) के खुलने एवं बंद होने की क्रिया को कौन नियंत्रित करता है?',
        },
        options: [
          { hinglish: 'Xylem vessels', hindi: 'जाइलम वाहिकाएँ' },
          { hinglish: 'Guard cells', hindi: 'द्वार कोशिकाएँ (गार्ड सेल्स)' },
          { hinglish: 'Root hairs', hindi: 'मूल रोम' },
          { hinglish: 'Epidermal cuticle', hindi: 'क्यूटिकल' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Guard cells paani absorb karke phool (swell) jaati hain to stomata pore khul jata hai.',
          hindi: 'द्वार कोशिकाओं में जल प्रवेश करने से वे स्फीत हो जाती हैं और रंध्र खुल जाते हैं।',
        },
      },
      {
        id: 'ps-q6',
        topicTag: 'Storage & Transport',
        question: {
          hinglish: 'Plants mein extra Glucose kis roop mein store hota hai?',
          hindi: 'पौधों में अतिरिक्त ग्लूकोज किस रूप में संचित किया जाता है?',
        },
        options: [
          { hinglish: 'Glycogen', hindi: 'ग्लाइकोजन' },
          { hinglish: 'Starch', hindi: 'मंड (स्टार्च)' },
          { hinglish: 'Protein', hindi: 'प्रोटीन' },
          { hinglish: 'Urea', hindi: 'यूरिया' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Animals mein Glycogen store hota hai, jabki Plants mein Starch ke roop mein food store hota hai.',
          hindi: 'पौधों में भोजन मंड (स्टार्च) के रूप में तथा जंतुओं में ग्लाइकोजन के रूप में संचित होता है।',
        },
      },
      {
        id: 'ps-q7',
        topicTag: 'Energy Carriers',
        question: {
          hinglish: 'Light Reaction se banne wale 2 energy molecules jo Calvin Cycle ko chalate hain:',
          hindi: 'प्रकाशीय अभिक्रिया में बनने वाले दो ऊर्जा अणु जो केल्विन चक्र को चलाते हैं:',
        },
        options: [
          { hinglish: 'DNA and RNA', hindi: 'डीएनए तथा आरएनए' },
          { hinglish: 'ATP and NADPH', hindi: 'ATP तथा NADPH' },
          { hinglish: 'CO2 and O2', hindi: 'CO2 तथा O2' },
          { hinglish: 'Starch and Cellulose', hindi: 'स्टार्च तथा सेलुलोज' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'ATP energy deta hai aur NADPH hydrogen/electrons dekar CO2 ko Glucose mein reduce karta hai.',
          hindi: 'ATP ऊर्जा प्रदान करता है तथा NADPH CO2 का ग्लूकोज में अपचयन करता है।',
        },
      },
      {
        id: 'ps-q8',
        topicTag: 'Stomata & Transport',
        question: {
          hinglish: 'Patti mein bana hua food (Glucose) paudhe ke baaki hisson tak kaun le jata hai?',
          hindi: 'पत्ती में निर्मित भोजन को पौधे के अन्य भागों तक कौन पहुँचाता है?',
        },
        options: [
          { hinglish: 'Xylem', hindi: 'जाइलम' },
          { hinglish: 'Phloem', hindi: 'फ्लोएम' },
          { hinglish: 'Stomata', hindi: 'स्टोमेटा' },
          { hinglish: 'Cortex', hindi: 'कॉर्टेक्स' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Phloem food ka translocation karta hai (yaad rakho: Ph = Food, Xy = Water).',
          hindi: 'फ्लोएम ऊतक भोजन का स्थानांतरण (ट्रांसलोकेशन) करता है।',
        },
      },
      {
        id: 'ps-q9',
        topicTag: 'Exam Exceptions',
        question: {
          hinglish: 'Desert plants (Cactus) mein CO2 absorption kab hota hai?',
          hindi: 'मरुस्थलीय पौधों (कैक्टस) में CO2 का अवशोषण कब होता है?',
        },
        options: [
          { hinglish: 'Sirf dopahar mein', hindi: 'केवल दोपहर में' },
          { hinglish: 'Raat mein (At night)', hindi: 'रात्रि के समय' },
          { hinglish: 'Kabhi nahi', hindi: 'कभी नहीं' },
          { hinglish: 'Sirf baarish mein', hindi: 'केवल वर्षा में' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Paani ka loss rokne ke liye desert plants raat mein stomata kholkar CO2 absorb karte hain.',
          hindi: 'जल हानि रोकने हेतु मरुस्थलीय पौधे रात में रंध्र खोलकर CO2 ग्रहण करते हैं।',
        },
      },
      {
        id: 'ps-q10',
        topicTag: 'Experimental Proof',
        question: {
          hinglish: 'Starch ki presence check karne ke liye patti par kaunsa chemical test kiya jata hai?',
          hindi: 'पत्ती में स्टार्च की उपस्थिति जांचने के लिए किस विलयन का उपयोग किया जाता है?',
        },
        options: [
          { hinglish: 'Iodine solution (Blue-Black color)', hindi: 'आयोडीन विलयन (नीला-काला रंग)' },
          { hinglish: 'Lime water (Milky)', hindi: 'चूने का पानी' },
          { hinglish: 'Hydrochloric Acid', hindi: 'हाइड्रोक्लोरिक अम्ल' },
          { hinglish: 'Baking Soda', hindi: 'बेकिंग सोडा' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'Starch ke saath Iodine solution milne par gehra Blue-Black rang aata hai.',
          hindi: 'स्टार्च के साथ आयोडीन विलयन की अभिक्रिया से नीला-काला रंग प्राप्त होता है।',
        },
      },
    ],
    paper: {
      totalMarks: 20,
      timeMinutes: 45,
      sectionA: [
        {
          question: {
            hinglish: 'Site of Light-Dependent Reaction inside chloroplast is:',
            hindi: 'क्लोरोप्लास्ट के भीतर प्रकाशीय अभिक्रिया का स्थल है:',
          },
          options: [
            { hinglish: '(a) Stroma', hindi: '(क) स्ट्रोमा' },
            { hinglish: '(b) Thylakoid / Granum', hindi: '(ख) थाइलाकॉइड / ग्रेनम' },
            { hinglish: '(c) Cytoplasm', hindi: '(ग) कोशिकाद्रव्य' },
            { hinglish: '(d) Vacuole', hindi: '(घ) रिक्तिका' },
          ],
          correctLabel: '(b) Thylakoid / Granum',
        },
        {
          question: {
            hinglish: 'Oxygen released during photosynthesis comes from:',
            hindi: 'प्रकाश संश्लेषण में मुक्त ऑक्सीजन किससे आती है:',
          },
          options: [
            { hinglish: '(a) CO2', hindi: '(क) CO2' },
            { hinglish: '(b) H2O', hindi: '(ख) H2O' },
            { hinglish: '(c) Glucose', hindi: '(ग) ग्लूकोज' },
            { hinglish: '(d) Chlorophyll', hindi: '(घ) क्लोरोफिल' },
          ],
          correctLabel: '(b) H2O',
        },
        {
          question: {
            hinglish: 'Reserve food material stored in green plants is:',
            hindi: 'हरे पौधों में संचित भोज्य पदार्थ है:',
          },
          options: [
            { hinglish: '(a) Glycogen', hindi: '(क) ग्लाइकोजन' },
            { hinglish: '(b) Starch', hindi: '(ख) मंड (स्टार्च)' },
            { hinglish: '(c) Urea', hindi: '(ग) यूरिया' },
            { hinglish: '(d) Insulin', hindi: '(घ) इंसुलिन' },
          ],
          correctLabel: '(b) Starch',
        },
        {
          question: {
            hinglish: 'Which tissue transports prepared glucose from leaves to roots?',
            hindi: 'कौन-सा ऊतक पत्तियों से जड़ों तक भोजन पहुँचाता है?',
          },
          options: [
            { hinglish: '(a) Xylem', hindi: '(क) जाइलम' },
            { hinglish: '(b) Phloem', hindi: '(ख) फ्लोएम' },
            { hinglish: '(c) Sclerenchyma', hindi: '(ग) दृढ़ोतक' },
            { hinglish: '(d) Guard Cell', hindi: '(घ) द्वार कोशिका' },
          ],
          correctLabel: '(b) Phloem',
        },
        {
          question: {
            hinglish: 'Energy carriers produced in Light Reaction are:',
            hindi: 'प्रकाशीय अभिक्रिया में बनने वाले ऊर्जा वाहक हैं:',
          },
          options: [
            { hinglish: '(a) ATP & NADPH', hindi: '(क) ATP व NADPH' },
            { hinglish: '(b) DNA & RNA', hindi: '(ख) DNA व RNA' },
            { hinglish: '(c) CO2 & H2O', hindi: '(ग) CO2 व H2O' },
            { hinglish: '(d) HCl & NaOH', hindi: '(घ) HCl व NaOH' },
          ],
          correctLabel: '(a) ATP & NADPH',
        },
      ],
      sectionB: [
        {
          marks: 2,
          question: {
            hinglish: 'Write the balanced chemical equation for photosynthesis mentioning both essential conditions.',
            hindi: 'दोनों आवश्यक परिस्थितियों का उल्लेख करते हुए प्रकाश संश्लेषण का संतुलित रासायनिक समीकरण लिखिए।',
          },
          modelAnswer: {
            hinglish: '6CO2 + 6H2O --(Sunlight, Chlorophyll)--> C6H12O6 + 6O2.',
            hindi: '6CO2 + 6H2O --(सूर्य का प्रकाश, क्लोरोफिल)--> C6H12O6 + 6O2।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'Explain the role of Guard Cells in opening and closing of stomatal pores.',
            hindi: 'रंध्रों के खुलने व बंद होने में द्वार कोशिकाओं की भूमिका स्पष्ट कीजिए।',
          },
          modelAnswer: {
            hinglish: 'When water flows into guard cells, they swell (become turgid) causing the stomatal pore to open. When water leaves, they shrink (flaccid) and close the pore.',
            hindi: 'द्वार कोशिकाओं में जल प्रवेश करने पर वे फूल जाती हैं जिससे रंध्र खुल जाते हैं। जल बाहर निकलने पर वे सिकुड़ जाती हैं और रंध्र बंद हो जाते हैं।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'How do desert plants carry out photosynthesis without losing excessive water?',
            hindi: 'मरुस्थलीय पौधे अत्यधिक जल हानि के बिना प्रकाश संश्लेषण कैसे करते हैं?',
          },
          modelAnswer: {
            hinglish: 'They open stomata at night to take in CO2 and form an intermediate compound, which is converted to glucose during the day using sunlight while stomata remain closed.',
            hindi: 'वे रात्रि में रंध्र खोलकर CO2 ग्रहण करते हैं और मध्यवर्ती यौगिक बनाते हैं, जिसे दिन में प्रकाश की ऊर्जा से ग्लूकोज में बदला जाता है।',
          },
        },
      ],
      sectionC: [
        {
          marks: 4,
          question: {
            hinglish: 'Differentiate between Light-Dependent Reaction and Dark Reaction (Calvin Cycle) on four clear parameters.',
            hindi: 'चार स्पष्ट बिंदुओं के आधार पर प्रकाशीय एवं अप्रकाशीय अभिक्रिया (केल्विन चक्र) में अंतर लिखिए।',
          },
          modelAnswer: {
            hinglish: '(1) Site: Granum vs Stroma. (2) Light: Directly required vs Light-independent. (3) Inputs: H2O + Light vs CO2 + ATP + NADPH. (4) Products: ATP, NADPH, O2 vs Glucose (C6H12O6).',
            hindi: '(1) स्थान: ग्रेनम बनाम स्ट्रोमा। (2) प्रकाश: प्रत्यक्ष आवश्यक बनाम अप्रत्यक्ष। (3) अभिकारक: जल व प्रकाश बनाम CO2, ATP, NADPH। (4) उत्पाद: ATP, NADPH, O2 बनाम ग्लूकोज।',
          },
        },
        {
          marks: 5,
          question: {
            hinglish: 'List the three major events occurring during photosynthesis and explain Photolysis of Water with an equation.',
            hindi: 'प्रकाश संश्लेषण की तीन प्रमुख घटनाओं को सूचीबद्ध कीजिए तथा जल के प्रकाशिक अपघटन को समीकरण सहित समझाइए।',
          },
          modelAnswer: {
            hinglish: 'Events: (1) Absorption of light by chlorophyll, (2) Conversion of light energy to chemical energy & splitting of H2O, (3) Reduction of CO2 to carbohydrates. Photolysis: 2H2O -> 4H+ + 4e- + O2 in thylakoids.',
            hindi: 'घटनाएँ: (1) क्लोरोफिल द्वारा प्रकाश अवशोषण, (2) प्रकाश ऊर्जा का रासायनिक ऊर्जा में रूपांतरण व जल अपघटन, (3) CO2 का कार्बोहाइड्रेट में अपचयन। समीकरण: 2H2O -> 4H+ + 4e- + O2।',
          },
        },
      ],
    },
  },

  newtonFriction: {
    id: 'newtonFriction',
    title: "Newton's Laws & Friction on Inclined Plane",
    hindiSubtitle: 'न्यूटन के गति के नियम एवं आनत तल पर घर्षण (NCERT Class 11 · Ch 5)',
    subject: 'Physics',
    classLevel: 'Class 11',
    sourceType: 'sample',
    sampleImageUrl: SAMPLE_IMAGE_PATHS.newtonFriction,
    sampleSourceText:
      'A wooden block of mass m rests on a rough inclined plane making angle theta with the horizontal and is connected by a light string over a frictionless pulley to a hanging mass M. The gravitational force mg resolves into mg sin(theta) parallel to the incline and mg cos(theta) perpendicular to it. Normal reaction FN = mg cos(theta). Static friction f_s opposes impending motion up to f_s(max) = mu_s * FN, while kinetic friction during sliding is f_k = mu_k * FN. By Newton Second Law: F_net = m * a.',
    extracted: {
      summary: {
        hinglish:
          'NCERT Class 11 Physics Laws of Motion (Figure 5.4) ka Free Body Diagram (FBD) detect hua hai: ek inclined plane (angle θ) par mass m ka block rakha hai jo pulley se mass M se juda hai. Isme Gravity (mg), Normal Force (FN), Tension (T) aur Friction (f) ke beech balance dikhaya gaya hai.',
        hindi:
          'एनसीईआरटी कक्षा 11 भौतिकी के "गति के नियम" अध्याय से आनत तल (कोण θ) पर रखे गुटके का मुक्त पिंड आरेख (FBD) पहचाना गया है। इसमें गुरुत्वाकर्षण बल (mg), अभिलंब प्रतिक्रिया (FN), तनाव बल (T) तथा घर्षण बल (f) के मध्य संतुलन दर्शाया गया है।',
      },
      detectedTerms: [
        'Free Body Diagram (FBD)',
        'Normal Force (FN)',
        'Gravity Components (mg sin θ, mg cos θ)',
        'Static Friction (fs)',
        'Kinetic Friction (fk)',
        'Tension (T)',
        'Angle of Repose',
        'Newton Second Law (F = ma)',
      ],
      formulas: [
        'F_net = m · a',
        'FN = mg cos(θ)',
        'f_max = μ_s · FN = μ_s · mg cos(θ)',
        'T - mg sin(θ) - f = m · a',
      ],
      diagramNotes: {
        hinglish:
          'Figure 5.4 mein block par 4 main arrows hain: (1) mg seedha niche Earth ki taraf, (2) FN plane ke 90° perpendicular upar, (3) Tension T rassi ke saath upar pulley ki taraf, aur (4) Friction f motion ke opposite direction mein slope ke niche.',
        hindi:
          'चित्र 5.4 में गुटके पर चार प्रमुख बल सदिश हैं: (1) गुरुत्व बल mg सीधे नीचे, (2) अभिलंब बल FN तल के लंबवत ऊपर, (3) तनाव T डोरी के अनुदिश ऊपर, तथा (4) घर्षण बल f गति की विपरीत दिशा में।',
      },
    },
    deepSteps: [
      {
        keyTerm: 'Gravity Resolution (mg sin θ & mg cos θ)',
        heading: {
          hinglish: 'Step 1: Wajan (mg) ko 2 hisson mein todna',
          hindi: 'चरण 1: गुरुत्वीय भार (mg) को दो घटकों में विभाजित करना',
        },
        detail: {
          hinglish:
            'Slope (inclined plane) par seedha mg use nahi karte, usko 2 tukdon mein todte hain: **mg sin θ** jo block ko dhalan par niche khinchta hai, aur **mg cos θ** jo block ko slope ke upar dabata hai.',
          hindi:
            'आनत तल पर भार mg को दो घटकों में वियोजित किया जाता है: **mg sin θ** जो गुटके को ढलान के नीचे खींचता है, तथा **mg cos θ** जो तल पर लंबवत दाब डालता है।',
        },
      },
      {
        keyTerm: 'Normal Reaction (FN)',
        heading: {
          hinglish: 'Step 2: Normal Force (FN) ka balance banana',
          hindi: 'चरण 2: अभिलंब प्रतिक्रिया बल (FN) का संतुलन',
        },
        detail: {
          hinglish:
            'Block na to hawa mein ud raha hai na slope ke andar dhans raha hai. Isliye perpendicular direction mein forces equal hote hain: **FN = mg cos θ**. Yahi FN friction ki taqat tay karta hai!',
          hindi:
            'क्योंकि गुटका तल के लंबवत दिशा में गति नहीं करता, इसलिए अभिलंब बल भार के लंबवत घटक को संतुलित करता है: **FN = mg cos θ**।',
        },
      },
      {
        keyTerm: 'Static vs Kinetic Friction',
        heading: {
          hinglish: 'Step 3: Friction (f) — Ruka hua vs Phisalta hua',
          hindi: 'चरण 3: स्थैतिक एवं गतिक घर्षण बल को समझना',
        },
        detail: {
          hinglish:
            'Jab tak block ruka hai, **Static Friction (f_s)** khud ko adjust karta hai maximum limit **μ_s · FN** tak. Ek baar block chal pade to **Kinetic Friction (f_k = μ_k · FN)** lagta hai, jo hamesha maximum static friction se thoda kam hota hai.',
          hindi:
            'जब तक गुटका विराम में है, **स्थैतिक घर्षण (f_s)** स्वयं को अधिकतम सीमा **μ_s · FN** तक समायोजित करता है। गति प्रारंभ होने पर **गतिक घर्षण (f_k = μ_k · FN)** कार्य करता है, जो सीमांत स्थैतिक घर्षण से कम होता है।',
        },
      },
      {
        keyTerm: 'Newton Second Law Equation',
        heading: {
          hinglish: 'Step 4: Pulley & Tension ke saath F = ma lagana',
          hindi: 'चरण 4: घिरनी व तनाव बल के साथ न्यूटन का द्वितीय नियम लागू करना',
        },
        detail: {
          hinglish:
            'Agar block upar ki taraf acceleration `a` se ja raha hai, to upar khinchne wala force (T) minus niche rokne wale forces (mg sin θ + f) = **m · a**. Aur latke hue mass M ke liye: **Mg - T = M · a**.',
          hindi:
            'यदि गुटका त्वरण `a` से ऊपर की ओर गति करता है, तो **T - mg sin θ - f = m · a** तथा लटके हुए द्रव्यमान M के लिए **Mg - T = M · a** समीकरण प्राप्त होते हैं।',
        },
      },
      {
        keyTerm: 'Angle of Repose',
        heading: {
          hinglish: 'Step 5: Angle of Repose — Bina rassi ke kab phislega?',
          hindi: 'चरण 5: विराम कोण (एंगल ऑफ रिपोज़) की अवधारणा',
        },
        detail: {
          hinglish:
            'Agar rassi na ho aur hum dhalan ka angle badhate jayein, to jis minimum angle θ par block phisalna shuru kare, wahan **tan θ = μ_s** hota hai. Isse direct friction coefficient nikala ja sakta hai!',
          hindi:
            'बिना डोरी के वह न्यूनतम कोण जिस पर गुटका ठीक फिसलना प्रारंभ करता है, विराम कोण कहलाता है और इस स्थिति में **tan θ = μ_s** होता है।',
        },
      },
    ],
    desiAnalogy: {
      title: {
        hinglish: 'Nahar ki Chadhayi par Tractor-Trolley (नहर की चढ़ाई पर ट्रैक्टर)',
        hindi: 'नहर की चढ़ाई पर ट्रैक्टर-ट्रॉली का व्यावहारिक उदाहरण',
      },
      story: {
        hinglish:
          'Socho gaon mein nahar ke pul ki chadhayi (inclined plane) par ek bhari **Trolley (mass m)** khadi hai aur aage se **Tractor (Tension T)** usse chain se upar khinch raha hai. Dhalan ki wajah se trolley ko piche khinchne wala wajan hai **mg sin θ**. Raste ke mitti-gitti aur tyre ke beech ki pakad hai **Friction (f)**. Shuru mein ruki hui trolley ko hilane mein tractor ko zyada zor lagana padta hai (**Static Friction** zyada hota hai), par ek baar pahiya ghoom jaye to chadhayi aasan ho jaati hai (**Kinetic Friction** kam hota hai)!',
        hindi:
          'कल्पना कीजिए कि नहर के ऊँचे पुल की चढ़ाई (आनत तल) पर एक भारी **ट्रॉली (द्रव्यमान m)** खड़ी है जिसे सामने से **ट्रैक्टर (तनाव बल T)** खींच रहा है। ढलान के कारण ट्रॉली को पीछे खींचने वाला बल **mg sin θ** है और टायर व सड़क की पकड़ **घर्षण (f)** है। रुकी हुई ट्रॉली को पहली बार हिलाने में अधिक बल लगता है (उच्च स्थैतिक घर्षण), परंतु गति प्रारंभ होने पर खिंचाव अपेक्षाकृत सरल हो जाता है (कम गतिक घर्षण)।',
      },
      mapping: [
        {
          concept: 'Tension (T)',
          everyday: {
            hinglish: 'Tractor ki lohe ki chain ka khinchav',
            hindi: 'ट्रैक्टर की जंजीर का खिंचाव बल',
          },
        },
        {
          concept: 'mg sin(θ)',
          everyday: {
            hinglish: 'Chadhayi par trolley ka piche ludhakne ka zor',
            hindi: 'चढ़ाई पर ट्रॉली के पीछे लुढ़कने की प्रवृत्ति',
          },
        },
        {
          concept: 'Normal Force (FN)',
          everyday: {
            hinglish: 'Sadak ka upar ki taraf sahara (jo tyre ko dabakar rakhta hai)',
            hindi: 'सड़क द्वारा टायर पर ऊपर की ओर लगाया गया सहारा',
          },
        },
        {
          concept: 'Static > Kinetic Friction',
          everyday: {
            hinglish: 'Ruki trolley ko dhakka dena mushkil, chalti trolley ko aasan',
            hindi: 'रुकी ट्रॉली को गति देना कठिन, चलती ट्रॉली को बनाए रखना सरल',
          },
        },
      ],
    },
    examCorner: {
      formulas: [
        {
          name: 'Normal Force on Incline',
          expression: 'FN = mg · cos(θ)',
          note: {
            hinglish: 'Flat road par FN = mg hota hai, par slope par cos(θ) multiply hota hai.',
            hindi: 'समतल पर FN = mg होता है, जबकि आनत तल पर cos(θ) का गुणा होता है।',
          },
        },
        {
          name: 'Limiting Static Friction',
          expression: 'f_s(max) = μ_s · FN = μ_s · mg · cos(θ)',
          note: {
            hinglish: 'Yaad rakho: Static friction self-adjusting hota hai; yeh hamesha μ_s·FN nahi hota jab tak block slip hone ki kagar par na ho.',
            hindi: 'स्थैतिक घर्षण स्व-समायोजित होता है; इसकी अधिकतम सीमा ही μ_s·FN होती है।',
          },
        },
        {
          name: 'Angle of Repose Condition',
          expression: 'tan(θ_repose) = μ_s',
          note: {
            hinglish: 'JEE/NEET aur Class 11 Board ka sabse favorite 1-step numerical shortcut.',
            hindi: 'कक्षा 11 बोर्ड एवं प्रतियोगी परीक्षाओं का अत्यंत महत्वपूर्ण सूत्र।',
          },
        },
      ],
      twoMarkQuestions: [
        {
          marks: 2,
          question: {
            hinglish: 'Q1 (2 Marks): Static friction ko "Self-Adjusting Force" kyon kaha jata hai?',
            hindi: 'प्रश्न 1 (2 अंक): स्थैतिक घर्षण को "स्व-समायोजित बल" क्यों कहा जाता है?',
          },
          answer: {
            hinglish:
              'Kyunki jab tak object rest par hai, static friction ka magnitude aur direction dono applied force ke barabar aur opposite khud adjust hote rehte hain (0 se lekar limiting friction μ_s·FN tak).',
            hindi:
              'क्योंकि जब तक वस्तु विराम में रहती है, स्थैतिक घर्षण का परिमाण और दिशा स्वयं आरोपित बल के बराबर व विपरीत समायोजित होते रहते हैं (शून्य से सीमांत घर्षण μ_s·FN तक)।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'Q2 (2 Marks): Ek 5 kg block 30° inclined plane par rakha hai (g = 10 m/s²). Normal reaction FN nikaliye.',
            hindi: 'प्रश्न 2 (2 अंक): एक 5 किग्रा का गुटका 30° आनत तल पर रखा है (g = 10 m/s²)। अभिलंब बल FN ज्ञात कीजिए।',
          },
          answer: {
            hinglish:
              'FN = mg cos(30°) = 5 × 10 × (√3 / 2) = 25√3 N ≈ 43.3 N.',
            hindi:
              'FN = mg cos(30°) = 5 × 10 × (√3 / 2) = 25√3 न्यूटन ≈ 43.3 न्यूटन।',
          },
        },
      ],
      fiveMarkQuestion: {
        marks: 5,
        question: {
          hinglish:
            'Q3 (5 Marks): Rough inclined plane par pulley-block system ka Free Body Diagram banaiye aur common acceleration `a` aur Tension `T` ka derivation likhiye.',
          hindi:
            'प्रश्न 3 (5 अंक): खुरदरे आनत तल पर घिरनी-गुटका निकाय का मुक्त पिंड आरेख बनाइए तथा उभयनिष्ठ त्वरण `a` व तनाव `T` का व्यंजक व्युत्पन्न कीजिए।',
        },
        answer: {
          hinglish:
            'Block m par along incline: T - mg sin(θ) - μ_k·mg cos(θ) = m·a ...(1). Hanging mass M par: Mg - T = M·a ...(2). Equation (1) aur (2) ko jodne par T cancel ho jata hai: a = [Mg - mg(sin θ + μ_k cos θ)] / (M + m). Is `a` ko eq (2) mein rakh kar T = M(g - a) mil jata hai.',
          hindi:
            'गुटके m के लिए: T - mg sin(θ) - μ_k·mg cos(θ) = m·a ...(1)। लटके द्रव्यमान M के लिए: Mg - T = M·a ...(2)। दोनों समीकरणों को जोड़ने पर a = [Mg - mg(sin θ + μ_k cos θ)] / (M + m) प्राप्त होता है तथा T = M(g - a)।',
        },
      },
    },
    mindMap: {
      centerLabel: "Newton's Laws & Friction",
      centerSublabel: {
        hinglish: 'आनत तल और घर्षण (Class 11)',
        hindi: 'आनत तल एवं घर्षण (कक्षा 11)',
      },
      branches: [
        {
          id: 'definition',
          title: 'Definition',
          hindiTitle: 'परिभाषा',
          colorKey: 'blue',
          summary: {
            hinglish: 'Contact surfaces ke beech relative motion (ya uski koshish) ka virodh karne wala force.',
            hindi: 'दो संपर्क सतहों के मध्य सापेक्ष गति अथवा गति की प्रवृत्ति का विरोध करने वाला बल।',
          },
          points: [
            {
              hinglish: 'Friction hamesha surface ke parallel (tangential) lagta hai.',
              hindi: 'घर्षण बल सदैव संपर्क सतह के समानांतर कार्य करता है।',
            },
            {
              hinglish: 'Newton 2nd Law: Net external force = mass × acceleration (F = ma).',
              hindi: 'न्यूटन का द्वितीय नियम: परिणामी बाह्य बल = द्रव्यमान × त्वरण।',
            },
          ],
        },
        {
          id: 'components',
          title: 'Core Components',
          hindiTitle: 'मुख्य बल व प्रकार',
          colorKey: 'emerald',
          summary: {
            hinglish: 'Incline FBD ke 4 vectors aur Friction ke 3 types.',
            hindi: 'आनत तल के चार बल सदिश तथा घर्षण के तीन प्रकार।',
          },
          points: [
            {
              hinglish: 'Forces on Block: mg sin θ (down), mg cos θ (into plane), FN (out of plane), Tension T, Friction f.',
              hindi: 'गुटके पर बल: mg sin θ, mg cos θ, अभिलंब बल FN, तनाव T, घर्षण f।',
            },
            {
              hinglish: 'Types: Static (ruka hua), Kinetic/Sliding (phisalta hua), Rolling (ludhakata hua).',
              hindi: 'प्रकार: स्थैतिक, गतिक/सर्पी तथा लोटनिक घर्षण।',
            },
            {
              hinglish: 'Order of strength: μ_static > μ_kinetic > μ_rolling.',
              hindi: 'परिमाण क्रम: μ_स्थैतिक > μ_गतिक > μ_लोटनिक।',
            },
          ],
        },
        {
          id: 'process',
          title: 'Working Process & Formula',
          hindiTitle: 'कार्यप्रणाली व सूत्र',
          colorKey: 'amber',
          summary: {
            hinglish: '3-Step FBD Recipe: Resolve mg → Find FN → Apply F_net = ma.',
            hindi: 'तीन-चरणीय विधि: mg का वियोजन → FN की गणना → F_net = ma का प्रयोग।',
          },
          points: [
            {
              hinglish: 'Normal Reaction: FN = mg cos(θ).',
              hindi: 'अभिलंब प्रतिक्रिया: FN = mg cos(θ)।',
            },
            {
              hinglish: 'Limiting Friction: f_max = μ_s · mg cos(θ).',
              hindi: 'सीमांत घर्षण: f_max = μ_s · mg cos(θ)।',
            },
            {
              hinglish: 'Angle of Repose: tan(θ) = μ_s (slipping threshold).',
              hindi: 'विराम कोण: tan(θ) = μ_s (फिसलने की सीमा)।',
            },
          ],
        },
        {
          id: 'example',
          title: 'Daily Life Example',
          hindiTitle: 'व्यावहारिक उदाहरण',
          colorKey: 'violet',
          summary: {
            hinglish: 'Tractor-trolley on canal slope, cycle brakes, aur zameen par chalna.',
            hindi: 'नहर की चढ़ाई पर ट्रैक्टर-ट्रॉली, साइकिल ब्रेक व पैदल चलना।',
          },
          points: [
            {
              hinglish: 'Bina friction ke hum geeli mitti par phisal jaate hain — chalne ke liye static friction zaroori hai.',
              hindi: 'घर्षण के बिना गीली मिट्टी पर पैर फिसलते हैं — चलने हेतु स्थैतिक घर्षण आवश्यक है।',
            },
            {
              hinglish: 'Ball bearings sliding friction ko rolling friction mein badal kar energy bachate hain.',
              hindi: 'बॉल बेयरिंग सर्पी घर्षण को लोटनिक घर्षण में बदलकर ऊर्जा की बचत करते हैं।',
            },
          ],
        },
        {
          id: 'traps',
          title: 'Exam Traps & Exceptions',
          hindiTitle: 'परीक्षा में सावधानी',
          colorKey: 'rose',
          summary: {
            hinglish: 'Incline numericals mein sabse aam galtiyan jo marks katwati hain.',
            hindi: 'आंकिक प्रश्नों में होने वाली प्रमुख त्रुटियाँ।',
          },
          points: [
            {
              hinglish: 'TRAP 1: Inclined plane par FN = mg mat likh dena! Hamesha FN = mg cos(θ) hota hai.',
              hindi: 'सावधानी 1: आनत तल पर FN = mg न लिखें; सदैव FN = mg cos(θ) होता है।',
            },
            {
              hinglish: 'TRAP 2: Friction area of contact par depend nahi karta (sirf Normal force aur surface nature par karta hai).',
              hindi: 'सावधानी 2: घर्षण संपर्क क्षेत्रफल पर निर्भर नहीं करता, केवल अभिलंब बल व सतह की प्रकृति पर निर्भर करता है।',
            },
            {
              hinglish: 'TRAP 3: Agar block ruka hai to f = applied force (not μ_s·FN).',
              hindi: 'सावधानी 3: विराम की अवस्था में घर्षण बल आरोपित बल के बराबर होता है, न कि सदैव μ_s·FN।',
            },
          ],
        },
      ],
    },
    comparison: {
      title: {
        hinglish: 'Static Friction vs Kinetic Friction',
        hindi: 'स्थैतिक घर्षण बनाम गतिक घर्षण',
      },
      leftHeader: 'Static Friction (स्थैतिक घर्षण)',
      rightHeader: 'Kinetic Friction (गतिक घर्षण)',
      rows: [
        {
          aspect: { hinglish: 'State of Object', hindi: 'वस्तु की अवस्था' },
          left: { hinglish: 'Object is at rest (impending motion)', hindi: 'वस्तु विराम में (गति की प्रवृत्ति)' },
          right: { hinglish: 'Object is already sliding/moving', hindi: 'वस्तु सतह पर फिसल रही है' },
        },
        {
          aspect: { hinglish: 'Magnitude Behavior', hindi: 'परिमाण का व्यवहार' },
          left: { hinglish: 'Variable / Self-adjusting (0 to μ_s·FN)', hindi: 'परिवर्तनशील / स्व-समायोजित (0 से μ_s·FN)' },
          right: { hinglish: 'Nearly constant (f_k = μ_k · FN)', hindi: 'लगभग नियत (f_k = μ_k · FN)' },
        },
        {
          aspect: { hinglish: 'Coefficient Value', hindi: 'घर्षण गुणांक का मान' },
          left: { hinglish: 'Higher (μ_s > μ_k)', hindi: 'अधिक (μ_s > μ_k)' },
          right: { hinglish: 'Lower (μ_k < μ_s)', hindi: 'कम (μ_k < μ_s)' },
        },
        {
          aspect: { hinglish: 'Example', hindi: 'उदाहरण' },
          left: { hinglish: 'Pushing a parked heavy almirah', hindi: 'रुकी हुई भारी अलमारी को धक्का देना' },
          right: { hinglish: 'Sliding a wooden crate across floor', hindi: 'फर्श पर लकड़ी के बक्से को सरकाना' },
        },
      ],
    },
    flashcards: [
      {
        id: 'nf-1',
        term: 'Normal Force (FN)',
        hindiTitle: 'अभिलंब प्रतिक्रिया बल',
        phonetic: 'NOR-mul FORS',
        explanation: {
          hinglish: 'Surface dwara object par 90° perpendicular upar ki taraf lagaya gaya contact support force. Incline par FN = mg cos θ.',
          hindi: 'संपर्क सतह द्वारा वस्तु पर लंबवत ऊपर की ओर लगाया गया प्रतिक्रिया बल। आनत तल पर FN = mg cos θ।',
        },
        examTip: {
          hinglish: 'Normal ka matlab math mein "Perpendicular (90°)" hota hai.',
          hindi: 'भौतिकी में अभिलंब का अर्थ सतह के 90° लंबवत होता है।',
        },
      },
      {
        id: 'nf-2',
        term: 'Static Friction (fs)',
        hindiTitle: 'स्थैतिक घर्षण',
        phonetic: 'STAT-ik FRIK-shun',
        explanation: {
          hinglish: 'Woh self-adjusting friction jo ruki hui vastu ko phisalne se rokta hai, max limit μ_s·FN tak.',
          hindi: 'वह स्व-समायोजित घर्षण बल जो विराम में स्थित वस्तु को फिसलने से रोकता है।',
        },
        examTip: {
          hinglish: '0 ≤ f_s ≤ μ_s · FN.',
          hindi: 'इसकी सीमा 0 से μ_s · FN तक होती है।',
        },
      },
      {
        id: 'nf-3',
        term: 'Kinetic Friction (fk)',
        hindiTitle: 'गतिक घर्षण',
        phonetic: 'kih-NET-ik FRIK-shun',
        explanation: {
          hinglish: 'Jab object ek baar slide karna shuru kar de, tab lagne wala constant opposing force: f_k = μ_k · FN.',
          hindi: 'वस्तु के सतह पर फिसलने की अवस्था में लगने वाला लगभग नियत विरोधी बल: f_k = μ_k · FN।',
        },
        examTip: {
          hinglish: 'Hamesha limiting static friction se thoda kam hota hai.',
          hindi: 'यह सदैव सीमांत स्थैतिक घर्षण से कम होता है।',
        },
      },
      {
        id: 'nf-4',
        term: 'Angle of Repose',
        hindiTitle: 'विराम कोण',
        phonetic: 'ANG-gul ov rih-POHZ',
        explanation: {
          hinglish: 'Inclined plane ka woh minimum angle θ jis par rakha hua block bina kisi dhakke ke just phisalna shuru kar de.',
          hindi: 'आनत तल का वह न्यूनतम कोण जिस पर रखा गुटका बिना बाह्य बल के ठीक फिसलना प्रारंभ कर दे।',
        },
        examTip: {
          hinglish: 'Formula: tan(θ) = μ_s.',
          hindi: 'सूत्र: tan(θ) = μ_s।',
        },
      },
      {
        id: 'nf-5',
        term: 'Tension (T)',
        hindiTitle: 'तनाव बल',
        phonetic: 'TEN-shun',
        explanation: {
          hinglish: 'Khichi hui rassi ya chain mein lagne wala pulling force jo hamesha object se door rassi ke along lagta hai.',
          hindi: 'तनी हुई डोरी या जंजीर में उत्पन्न खिंचाव बल जो सदैव वस्तु से दूर डोरी के अनुदिश कार्य करता है।',
        },
        examTip: {
          hinglish: 'Massless string & frictionless pulley mein har jagah Tension T same rehta hai.',
          hindi: 'भारहीन डोरी व घर्षणरहित घिरनी में सर्वत्र तनाव T समान रहता है।',
        },
      },
      {
        id: 'nf-6',
        term: 'Free Body Diagram (FBD)',
        hindiTitle: 'मुक्त पिंड आरेख',
        phonetic: 'FREE BOD-ee DY-uh-gram',
        explanation: {
          hinglish: 'Ek akeli body ko alag karke us par lagne wale saare external forces ko arrows (vectors) se dikhane ka diagram.',
          hindi: 'किसी एक पिंड को पृथक कर उस पर कार्यरत सभी बाह्य बलों को सदिश तीरों द्वारा दर्शाने वाला चित्र।',
        },
        examTip: {
          hinglish: 'Mechanics ke har tough numerical ka pehla step FBD banana hota hai.',
          hindi: 'यांत्रिकी के किसी भी आंकिक प्रश्न का प्रथम चरण FBD बनाना है।',
        },
      },
    ],
    mcqs: [
      {
        id: 'nf-q1',
        topicTag: 'Normal Force',
        question: {
          hinglish: 'Angle θ wale inclined plane par rakhe mass m ke block par Normal Reaction FN kya hoga?',
          hindi: 'कोण θ वाले आनत तल पर रखे द्रव्यमान m के गुटके पर अभिलंब प्रतिक्रिया FN क्या होगी?',
        },
        options: [
          { hinglish: 'mg', hindi: 'mg' },
          { hinglish: 'mg sin(θ)', hindi: 'mg sin(θ)' },
          { hinglish: 'mg cos(θ)', hindi: 'mg cos(θ)' },
          { hinglish: 'mg tan(θ)', hindi: 'mg tan(θ)' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'Plane ke perpendicular gravity ka component mg cos(θ) hota hai, jise FN balance karta hai.',
          hindi: 'तल के लंबवत गुरुत्वीय घटक mg cos(θ) होता है, जिसे अभिलंब बल FN संतुलित करता है।',
        },
      },
      {
        id: 'nf-q2',
        topicTag: 'Gravity Resolution',
        question: {
          hinglish: 'Block ko slope par niche ki taraf khinchne wala gravity component kaunsa hai?',
          hindi: 'गुटके को ढलान पर नीचे की ओर खींचने वाला गुरुत्व बल का घटक कौन-सा है?',
        },
        options: [
          { hinglish: 'mg sin(θ)', hindi: 'mg sin(θ)' },
          { hinglish: 'mg cos(θ)', hindi: 'mg cos(θ)' },
          { hinglish: 'μ · mg', hindi: 'μ · mg' },
          { hinglish: 'm · v² / r', hindi: 'm · v² / r' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'Slope ke parallel niche lagne wala component mg sin(θ) hota hai.',
          hindi: 'आनत तल के समानांतर नीचे की ओर लगने वाला घटक mg sin(θ) होता है।',
        },
      },
      {
        id: 'nf-q3',
        topicTag: 'Friction Types',
        question: {
          hinglish: 'Inme se sabse zyada value kiski hoti hai?',
          hindi: 'इनमें से किस घर्षण गुणांक का मान सर्वाधिक होता है?',
        },
        options: [
          { hinglish: 'Rolling friction (μ_r)', hindi: 'लोटनिक घर्षण (μ_r)' },
          { hinglish: 'Kinetic friction (μ_k)', hindi: 'गतिक घर्षण (μ_k)' },
          { hinglish: 'Static friction (μ_s)', hindi: 'स्थैतिक घर्षण (μ_s)' },
          { hinglish: 'Sab barabar hote hain', hindi: 'सभी समान होते हैं' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'Hamesha μ_s > μ_k > μ_r hota hai kyunki ruki surfaces ke beech interlocking zyada hoti hai.',
          hindi: 'विराम में सतहों के बीच अंतर्बंधन अधिक होने के कारण μ_s > μ_k > μ_r होता है।',
        },
      },
      {
        id: 'nf-q4',
        topicTag: 'Angle of Repose',
        question: {
          hinglish: 'Agar μ_s = 1 / √3 hai, to Angle of Repose kitna hoga?',
          hindi: 'यदि μ_s = 1 / √3 हो, तो विराम कोण (Angle of Repose) का मान क्या होगा?',
        },
        options: [
          { hinglish: '30°', hindi: '30°' },
          { hinglish: '45°', hindi: '45°' },
          { hinglish: '60°', hindi: '60°' },
          { hinglish: '90°', hindi: '90°' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'tan(θ) = μ_s = 1/√3, aur tan(30°) = 1/√3 hota hai. Isliye θ = 30°.',
          hindi: 'tan(θ) = μ_s = 1/√3, तथा tan(30°) = 1/√3 होता है। अतः θ = 30°।',
        },
      },
      {
        id: 'nf-q5',
        topicTag: 'Friction Properties',
        question: {
          hinglish: 'Limiting friction kis cheez par depend NAHI karta?',
          hindi: 'सीमांत घर्षण बल किस कारक पर निर्भर नहीं करता?',
        },
        options: [
          { hinglish: 'Normal reaction FN', hindi: 'अभिलंब प्रतिक्रिया FN' },
          { hinglish: 'Nature of surfaces in contact', hindi: 'संपर्क सतहों की प्रकृति' },
          { hinglish: 'Apparent area of contact', hindi: 'संपर्क का आभासी क्षेत्रफल' },
          { hinglish: 'Roughness of plane', hindi: 'तल का खुरदरापन' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'Amontons law ke hisab se limiting friction contact area se independent hota hai.',
          hindi: 'घर्षण के नियमों के अनुसार सीमांत घर्षण संपर्क क्षेत्रफल से स्वतंत्र होता है।',
        },
      },
      {
        id: 'nf-q6',
        topicTag: 'Newton Second Law',
        question: {
          hinglish: 'SI unit of Coefficient of Friction (μ) kya hai?',
          hindi: 'घर्षण गुणांक (μ) का SI मात्रक क्या है?',
        },
        options: [
          { hinglish: 'Newton (N)', hindi: 'न्यूटन (N)' },
          { hinglish: 'm/s²', hindi: 'मी/से²' },
          { hinglish: 'Unitless / Dimensionless', hindi: 'मात्रकहीन / विमाहीन' },
          { hinglish: 'Joule', hindi: 'जूल' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'μ = f / FN dono forces ka ratio hai (N / N), isliye yeh dimensionless hai.',
          hindi: 'μ = f / FN दो बलों का अनुपात है, इसलिए यह मात्रकहीन एवं विमाहीन है।',
        },
      },
      {
        id: 'nf-q7',
        topicTag: 'Self-Adjusting Friction',
        question: {
          hinglish: 'Ek block par max static friction 20 N hai. Agar hum 12 N ka horizontal force lagayein to friction kitna hoga?',
          hindi: 'यदि किसी गुटके पर सीमांत घर्षण 20 N है और हम 12 N बल लगाएँ, तो घर्षण बल कितना होगा?',
        },
        options: [
          { hinglish: '20 N', hindi: '20 N' },
          { hinglish: '12 N', hindi: '12 N' },
          { hinglish: '8 N', hindi: '8 N' },
          { hinglish: '0 N', hindi: '0 N' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Block abhi hilega nahi (12 < 20), isliye self-adjusting static friction thik applied force = 12 N ke barabar hoga.',
          hindi: 'क्योंकि 12 N < 20 N, वस्तु विराम में रहेगी और स्व-समायोजित स्थैतिक घर्षण ठीक 12 N होगा।',
        },
      },
      {
        id: 'nf-q8',
        topicTag: 'Newton Second Law',
        question: {
          hinglish: 'Newton Second Law ka mathematical form hai:',
          hindi: 'न्यूटन के द्वितीय नियम का गणितीय रूप है:',
        },
        options: [
          { hinglish: 'F = m / a', hindi: 'F = m / a' },
          { hinglish: 'F = dp / dt = m · a', hindi: 'F = dp / dt = m · a' },
          { hinglish: 'F = m · v', hindi: 'F = m · v' },
          { hinglish: 'F = m · g · h', hindi: 'F = m · g · h' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Force = rate of change of momentum (dp/dt), constant mass ke liye F = ma.',
          hindi: 'बल संवेग परिवर्तन की दर (dp/dt) के बराबर होता है, नियत द्रव्यमान हेतु F = ma।',
        },
      },
      {
        id: 'nf-q9',
        topicTag: 'Daily Applications',
        question: {
          hinglish: 'Machines mein Ball Bearings kyon lagaye jaate hain?',
          hindi: 'मशीनों में बॉल बेयरिंग का उपयोग क्यों किया जाता है?',
        },
        options: [
          { hinglish: 'Weight badhane ke liye', hindi: 'भार बढ़ाने के लिए' },
          { hinglish: 'Sliding friction ko Rolling friction mein badalne ke liye', hindi: 'सर्पी घर्षण को लोटनिक घर्षण में बदलने के लिए' },
          { hinglish: 'Static friction badhane ke liye', hindi: 'स्थैतिक घर्षण बढ़ाने के लिए' },
          { hinglish: 'Normal force zero karne ke liye', hindi: 'अभिलंब बल शून्य करने के लिए' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Rolling friction bahut kam hota hai, isliye ball bearings ghisawat (wear & tear) aur heat kam karte hain.',
          hindi: 'लोटनिक घर्षण बहुत कम होने से घिसाव व ऊष्मा हानि घटती है।',
        },
      },
      {
        id: 'nf-q10',
        topicTag: 'Pulley & Tension',
        question: {
          hinglish: 'Massless string aur frictionless pulley mein dono taraf Tension T:',
          hindi: 'भारहीन डोरी और घर्षणरहित घिरनी में दोनों ओर तनाव बल T:',
        },
        options: [
          { hinglish: 'Same (Equal) hota hai', hindi: 'समान होता है' },
          { hinglish: 'Zero hota hai', hindi: 'शून्य होता है' },
          { hinglish: 'Double ho jata hai', hindi: 'दोगुना हो जाता है' },
          { hinglish: 'Infinite hota hai', hindi: 'अनंत होता है' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'Ideal light string aur frictionless pulley ke har point par tension uniform (same) hota hai.',
          hindi: 'आदर्श भारहीन डोरी व घर्षणरहित घिरनी में प्रत्येक बिंदु पर तनाव समान रहता है।',
        },
      },
    ],
    paper: {
      totalMarks: 20,
      timeMinutes: 45,
      sectionA: [
        {
          question: {
            hinglish: 'Normal reaction FN on a block of mass m on an incline of angle θ is:',
            hindi: 'कोण θ वाले आनत तल पर द्रव्यमान m के गुटके पर अभिलंब बल FN है:',
          },
          options: [
            { hinglish: '(a) mg sin θ', hindi: '(क) mg sin θ' },
            { hinglish: '(b) mg cos θ', hindi: '(ख) mg cos θ' },
            { hinglish: '(c) mg tan θ', hindi: '(ग) mg tan θ' },
            { hinglish: '(d) mg', hindi: '(घ) mg' },
          ],
          correctLabel: '(b) mg cos θ',
        },
        {
          question: {
            hinglish: 'SI unit of coefficient of friction μ is:',
            hindi: 'घर्षण गुणांक μ का SI मात्रक है:',
          },
          options: [
            { hinglish: '(a) Newton', hindi: '(क) न्यूटन' },
            { hinglish: '(b) Joule', hindi: '(ख) जूल' },
            { hinglish: '(c) Dimensionless', hindi: '(ग) मात्रकहीन' },
            { hinglish: '(d) kg·m/s', hindi: '(घ) किग्रा·मी/से' },
          ],
          correctLabel: '(c) Dimensionless',
        },
        {
          question: {
            hinglish: 'Which relation between friction coefficients is correct?',
            hindi: 'घर्षण गुणांकों के मध्य कौन-सा संबंध सही है?',
          },
          options: [
            { hinglish: '(a) μ_s > μ_k > μ_r', hindi: '(क) μ_s > μ_k > μ_r' },
            { hinglish: '(b) μ_r > μ_k > μ_s', hindi: '(ख) μ_r > μ_k > μ_s' },
            { hinglish: '(c) μ_s = μ_k = μ_r', hindi: '(ग) μ_s = μ_k = μ_r' },
            { hinglish: '(d) μ_k > μ_s > μ_r', hindi: '(घ) μ_k > μ_s > μ_r' },
          ],
          correctLabel: '(a) μ_s > μ_k > μ_r',
        },
        {
          question: {
            hinglish: 'If μ_s = 1, the angle of repose is:',
            hindi: 'यदि μ_s = 1 हो, तो विराम कोण होगा:',
          },
          options: [
            { hinglish: '(a) 30°', hindi: '(क) 30°' },
            { hinglish: '(b) 45°', hindi: '(ख) 45°' },
            { hinglish: '(c) 60°', hindi: '(ग) 60°' },
            { hinglish: '(d) 0°', hindi: '(घ) 0°' },
          ],
          correctLabel: '(b) 45°',
        },
        {
          question: {
            hinglish: 'A block with f_max = 15 N is pulled with 10 N force. Actual friction is:',
            hindi: '15 N सीमांत घर्षण वाले गुटके पर 10 N बल लगाने पर वास्तविक घर्षण है:',
          },
          options: [
            { hinglish: '(a) 15 N', hindi: '(क) 15 N' },
            { hinglish: '(b) 10 N', hindi: '(ख) 10 N' },
            { hinglish: '(c) 5 N', hindi: '(ग) 5 N' },
            { hinglish: '(d) 25 N', hindi: '(घ) 25 N' },
          ],
          correctLabel: '(b) 10 N',
        },
      ],
      sectionB: [
        {
          marks: 2,
          question: {
            hinglish: 'Why is static friction called a self-adjusting force?',
            hindi: 'स्थैतिक घर्षण को स्व-समायोजित बल क्यों कहा जाता है?',
          },
          modelAnswer: {
            hinglish: 'Up to its limiting value μ_s·FN, static friction automatically adjusts its magnitude equal to the applied force and opposes impending motion.',
            hindi: 'अपनी सीमांत सीमा μ_s·FN तक स्थैतिक घर्षण स्वयं आरोपित बल के बराबर व विपरीत समायोजित होता रहता है।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'Define Angle of Repose and prove that tan(θ) = μ_s.',
            hindi: 'विराम कोण को परिभाषित कीजिए और सिद्ध कीजिए कि tan(θ) = μ_s।',
          },
          modelAnswer: {
            hinglish: 'At impending slip on incline: mg sin θ = f_max = μ_s · mg cos θ. Dividing both sides by mg cos θ gives tan θ = μ_s.',
            hindi: 'फिसलन की सीमांत स्थिति में mg sin θ = μ_s · mg cos θ, अतः tan θ = μ_s।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'State two methods to reduce unwanted friction in machines.',
            hindi: 'मशीनों में अवांछित घर्षण कम करने के दो उपाय लिखिए।',
          },
          modelAnswer: {
            hinglish: '(1) Using lubricants/grease between moving parts, (2) Using ball bearings to convert sliding friction into rolling friction.',
            hindi: '(1) स्नेहक (तेल/ग्रीस) का उपयोग, (2) बॉल बेयरिंग द्वारा सर्पी घर्षण को लोटनिक घर्षण में बदलना।',
          },
        },
      ],
      sectionC: [
        {
          marks: 4,
          question: {
            hinglish: 'Distinguish between Static Friction and Kinetic Friction on four clear points.',
            hindi: 'चार स्पष्ट बिंदुओं के आधार पर स्थैतिक घर्षण व गतिक घर्षण में अंतर स्पष्ट कीजिए।',
          },
          modelAnswer: {
            hinglish: 'Static acts at rest, is self-adjusting (0 to μ_s·FN), has higher μ_s. Kinetic acts during sliding, is nearly constant (μ_k·FN), has lower μ_k.',
            hindi: 'स्थैतिक घर्षण विराम में लगता है, स्व-समायोजित है और μ_s अधिक होता है। गतिक घर्षण फिसलते समय लगता है, लगभग नियत रहता है और μ_k कम होता है।',
          },
        },
        {
          marks: 5,
          question: {
            hinglish: 'Draw the Free Body Diagram of a block of mass m on a rough inclined plane pulled by a hanging mass M over a pulley. Derive expressions for acceleration a and tension T.',
            hindi: 'खुरदरे आनत तल पर घिरनी से जुड़े द्रव्यमान m व M का मुक्त पिंड आरेख बनाइए तथा त्वरण a और तनाव T के सूत्र व्युत्पन्न कीजिए।',
          },
          modelAnswer: {
            hinglish: 'For m: T - mg sin θ - μ_k mg cos θ = ma. For M: Mg - T = Ma. Adding both: a = [Mg - mg(sin θ + μ_k cos θ)] / (M + m), and T = M(g - a).',
            hindi: 'm हेतु: T - mg sin θ - μ_k mg cos θ = ma। M हेतु: Mg - T = Ma। जोड़ने पर a = [Mg - mg(sin θ + μ_k cos θ)] / (M + m) तथा T = M(g - a)।',
          },
        },
      ],
    },
  },

  cellDivision: {
    id: 'cellDivision',
    title: 'Cell Division — Mitosis vs Meiosis',
    hindiSubtitle: 'कोशिका विभाजन — समसूत्री एवं अर्धसूत्री विभाजन (NCERT Class 11 · Ch 10)',
    subject: 'Biology',
    classLevel: 'Class 11',
    sourceType: 'sample',
    sampleImageUrl: SAMPLE_IMAGE_PATHS.cellDivision,
    sampleSourceText:
      'Cell division occurs by two major processes: Mitosis (equational division) and Meiosis (reductional division). In Mitosis, one diploid parent cell (2n) divides once through Prophase, Metaphase, Anaphase, and Telophase to produce two genetically identical diploid daughter cells (2n), essential for growth and tissue repair. In Meiosis, one diploid cell (2n) undergoes two sequential divisions (Meiosis I and Meiosis II) including crossing over in Prophase I to produce four genetically unique haploid gametes (n), maintaining constant chromosome number across generations.',
    extracted: {
      summary: {
        hinglish:
          'NCERT Class 11 Biology Figure 10.6 se Mitosis (Equational Division) aur Meiosis (Reductional Division) ka complete stage-by-stage comparison detect hua hai — Interphase se lekar 2 Diploid cells (Mitosis) aur 4 Haploid Gametes (Meiosis) tak.',
        hindi:
          'एनसीईआरटी कक्षा 11 जीवविज्ञान के चित्र 10.6 से समसूत्री (माइटोसिस) तथा अर्धसूत्री (मियोसिस) कोशिका विभाजन के सभी चरणों की तुलना पहचानी गई है — इंटरफेज से 2 द्विगुणित कोशिकाओं व 4 अगुणित युग्मकों तक।',
      },
      detectedTerms: [
        'Diploid (2n) & Haploid (n)',
        'Prophase, Metaphase, Anaphase, Telophase',
        'Spindle Fibers & Kinetochore',
        'Homologous Chromosomes',
        'Crossing Over (Pachytene)',
        'Bivalents / Tetrads',
        'Cytokinesis',
        'Gametes',
      ],
      formulas: [
        'Mitosis: 1 Cell (2n) → 2 Identical Cells (2n) [Equational]',
        'Meiosis: 1 Cell (2n) → Meiosis I (2 × n) → Meiosis II (4 × n) [Reductional]',
      ],
      diagramNotes: {
        hinglish:
          'Left column mein Mitosis dikhaya gaya hai jahan chromosomes Metaphase plate par single line mein lagte hain aur 2 identical cells (2n=4) bante hain. Right column mein Meiosis I (homologous pairs alag hote hain) aur Meiosis II (sister chromatids alag hote hain) se 4 haploid gametes (n=2) bante hain.',
        hindi:
          'बाएँ स्तंभ में समसूत्री विभाजन है जहाँ गुणसूत्र एक पंक्ति में संरेखित होकर 2 समान द्विगुणित कोशिकाएँ (2n=4) बनाते हैं। दाएँ स्तंभ में अर्धसूत्री I व II द्वारा 4 अगुणित युग्मक (n=2) बनते हैं।',
      },
    },
    deepSteps: [
      {
        keyTerm: 'PMAT Sequence (Prophase → Telophase)',
        heading: {
          hinglish: 'Step 1: PMAT Trick se 4 stages hamesha ke liye yaad karo',
          hindi: 'चरण 1: PMAT क्रम से चारों चरणों को सरलता से समझें',
        },
        detail: {
          hinglish:
            '**P = Prophase** (Chromosomes condense hote hain, nuclear membrane gayab), **M = Metaphase** (Middle mein line up), **A = Anaphase** (Apart / alag khinch kar poles par jaate hain), **T = Telophase** (Two new nuclei bante hain).',
          hindi:
            '**P = पूर्वावस्था (प्रोफेज)** में गुणसूत्र संघनित होते हैं, **M = मध्यावस्था (मेटाफेज)** में मध्य रेखा पर संरेखित होते हैं, **A = पश्चावस्था (एनाफेज)** में ध्रुवों की ओर खिंचते हैं तथा **T = अंत्यावस्था (टीलोफेज)** में दो नए केंद्रक बनते हैं।',
        },
      },
      {
        keyTerm: 'Mitosis = Equational Division (2n → 2n)',
        heading: {
          hinglish: 'Step 2: Mitosis — Chot bharne aur body badhne ka division',
          hindi: 'चरण 2: समसूत्री विभाजन — वृद्धि और ऊतक मरम्मत का आधार',
        },
        detail: {
          hinglish:
            'Mitosis hamari somatic (body) cells mein hota hai. Ek parent cell (2n) se **2 bilkul same daughter cells (2n)** bante hain — chromosome number half nahi hota! Isliye ise **Equational Division** kehte hain.',
          hindi:
            'समसूत्री विभाजन दैहिक (सोमैटिक) कोशिकाओं में होता है। इसमें एक द्विगुणित (2n) कोशिका से **दो समान द्विगुणित (2n) पुत्री कोशिकाएँ** बनती हैं, अतः इसे समविभाजन कहते हैं।',
        },
      },
      {
        keyTerm: 'Meiosis I = Reductional Division (2n → n)',
        heading: {
          hinglish: 'Step 3: Meiosis I — Chromosome number aadha hona + Crossing Over',
          hindi: 'चरण 3: अर्धसूत्री-I — गुणसूत्र संख्या आधी होना एवं जीन विनिमय',
        },
        detail: {
          hinglish:
            'Meiosis sirf reproductive cells (gametes) banane ke liye hota hai. **Prophase I (Pachytene)** mein homologous chromosomes apna DNA swap karte hain (**Crossing Over**), jisse bhai-behen mein alag-alag chehre aur variation aata hai! Anaphase I mein homologous pairs alag hote hain aur chromosome count aadha (n) ho jata hai.',
          hindi:
            'अर्धसूत्री विभाजन युग्मक (गैमीट्स) निर्माण में होता है। **प्रोफेज-I (पैकीटीन)** में समजात गुणसूत्रों के मध्य **जीन विनिमय (क्रॉसिंग ओवर)** होता है जिससे आनुवंशिक विविधता आती है तथा एनाफेज-I में गुणसूत्र संख्या आधी (n) रह जाती है।',
        },
      },
      {
        keyTerm: 'Meiosis II = Mitosis-like Split',
        heading: {
          hinglish: 'Step 4: Meiosis II — 2 haploid cells se 4 gametes banna',
          hindi: 'चरण 4: अर्धसूत्री-II — दो अगुणित कोशिकाओं से चार युग्मक बनना',
        },
        detail: {
          hinglish:
            'Meiosis II bilkul Mitosis jaisa hota hai — yahan sister chromatids alag hote hain aur ant mein **4 genetically unique haploid (n) gametes** (sperm / ovum / pollen) ban jaate hain.',
          hindi:
            'अर्धसूत्री-II समसूत्री विभाजन के समान होता है जहाँ संतति क्रोमैटिड पृथक होकर अंततः **4 आनुवंशिक रूप से भिन्न अगुणित (n) युग्मक** निर्मित करते हैं।',
        },
      },
      {
        keyTerm: 'Why Meiosis Matters for Generations',
        heading: {
          hinglish: 'Step 5: Agar Meiosis na hota to kya hota?',
          hindi: 'चरण 5: पीढ़ी दर पीढ़ी गुणसूत्र संख्या स्थिर रखने में महत्व',
        },
        detail: {
          hinglish:
            'Insaan mein 46 chromosomes (2n) hote hain. Meiosis se sperm (23) aur egg (23) bante hain; milne par baby mein phir se thik **23 + 23 = 46** chromosomes rehte hain. Agar Meiosis na hota to har peedhi mein chromosomes double hote jaate!',
          hindi:
            'मनुष्य में 46 गुणसूत्र (2n) होते हैं। अर्धसूत्री विभाजन से शुक्राणु (23) और अंडाणु (23) बनते हैं, जिनके निषेचन से संतान में पुनः **46 गुणसूत्र** स्थिर रहते हैं।',
        },
      },
    ],
    desiAnalogy: {
      title: {
        hinglish: 'Photocopy Machine (Mitosis) vs Parivar ki Virasat (Meiosis)',
        hindi: 'फोटोकॉपी मशीन (समसूत्री) बनाम पारिवारिक विरासत (अर्धसूत्री)',
      },
      story: {
        hinglish:
          '**Mitosis** bilkul **Photocopy Machine** jaisa hai — ek 46-page ki kitab rakho aur uski 2 exact duplicate copies (46-46 pages) nikal aayengi (jisse ghav bharta hai aur sharir badhta hai). Lekin **Meiosis** **Naye Ghar ki Zameen aur Virasat** jaisa hai — Mata aur Pita dono apni 46-page ki kitab se aadhe-aadhe unique pages (23 + 23) mix karke (**Crossing Over**) dete hain, taki bachche mein dono ke gun aayein aur kul pages hamesha 46 hi rahein!',
        hindi:
          '**समसूत्री विभाजन (माइटोसिस)** एक **फोटोकॉपी मशीन** जैसा है — एक 46-पृष्ठ की पुस्तक से दो हूबहू समान प्रतियाँ बनती हैं, जिससे शरीर की वृद्धि और घाव भरते हैं। वहीं **अर्धसूत्री विभाजन (मियोसिस)** **पारिवारिक विरासत** जैसा है — माता व पिता दोनों अपने आधे-आधे विशिष्ट गुण (23 + 23) जीन विनिमय द्वारा मिलाते हैं ताकि संतान में विविधता आए और कुल गुणसूत्र सदैव 46 बने रहें।',
      },
      mapping: [
        {
          concept: 'Mitosis (2n → 2n)',
          everyday: {
            hinglish: 'Exact Xerox / Photocopy (Skin heal & plant growth)',
            hindi: 'सटीक फोटोकॉपी (त्वचा मरम्मत एवं शरीर वृद्धि)',
          },
        },
        {
          concept: 'Meiosis (2n → 4 × n)',
          everyday: {
            hinglish: 'Aadhe-aadhe unique hisse dena (Gametes / Next generation)',
            hindi: 'आधे-आधे विशिष्ट अंश बाँटना (युग्मक निर्माण)',
          },
        },
        {
          concept: 'Crossing Over (Prophase I)',
          everyday: {
            hinglish: 'Taash ke patte phentna (Shuffling for genetic variety)',
            hindi: 'ताश के पत्तों की तरह जीन का मिश्रण (आनुवंशिक विविधता)',
          },
        },
        {
          concept: 'Spindle Fibers',
          everyday: {
            hinglish: 'Kuen se balti khinchne wali rassi (Chromosomes ko poles par khinchna)',
            hindi: 'कुएँ से बाल्टी खींचने की रस्सी (गुणसूत्रों को ध्रुवों तक खींचना)',
          },
        },
      ],
    },
    examCorner: {
      formulas: [
        {
          name: 'Mitosis Outcome',
          expression: '1 Diploid Cell (2n)  -->  2 Identical Diploid Cells (2n)',
          note: {
            hinglish: 'Number of mitotic divisions to get N cells from 1 cell = N - 1.',
            hindi: '1 कोशिका से N कोशिकाएँ बनाने हेतु N - 1 समसूत्री विभाजन लगते हैं।',
          },
        },
        {
          name: 'Meiosis Outcome',
          expression: '1 Diploid Cell (2n)  -->  4 Unique Haploid Gametes (n)',
          note: {
            hinglish: 'NEET / Board MCQ: 100 pollen grains banane ke liye 100 / 4 = 25 meiotic divisions chahiye.',
            hindi: '100 परागकण बनाने के लिए 100 / 4 = 25 अर्धसूत्री विभाजन आवश्यक हैं।',
          },
        },
      ],
      twoMarkQuestions: [
        {
          marks: 2,
          question: {
            hinglish: 'Q1 (2 Marks): Crossing Over kya hai aur yeh Meiosis ke kis sub-stage mein hota hai?',
            hindi: 'प्रश्न 1 (2 अंक): जीन विनिमय (क्रॉसिंग ओवर) क्या है तथा यह अर्धसूत्री विभाजन की किस उप-अवस्था में होता है?',
          },
          answer: {
            hinglish:
              'Non-sister chromatids of homologous chromosomes ke beech genetic material ka exchange Crossing Over kehlata hai. Yeh Prophase I ke Pachytene sub-stage mein Recombinase enzyme ki madad se hota hai.',
            hindi:
              'समजात गुणसूत्रों के असंतति क्रोमैटिड्स के मध्य आनुवंशिक पदार्थ का आदान-प्रदान जीन विनिमय कहलाता है। यह प्रोफेज-I की पैकीटीन उप-अवस्था में रिकॉम्बिनेज़ एंजाइम की सहायता से होता है।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'Q2 (2 Marks): Metaphase stage chromosomes ki morphology padhne ke liye sabse best kyon mani jaati hai?',
            hindi: 'प्रश्न 2 (2 अंक): गुणसूत्रों की आकृति के अध्ययन के लिए मध्यावस्था (मेटाफेज) को सर्वश्रेष्ठ क्यों माना जाता है?',
          },
          answer: {
            hinglish:
              'Metaphase mein chromosomes puri tarah condense ho chuke hote hain aur cell ke center (equatorial plate) par saaf-saaf dikhayi dete hain.',
            hindi:
              'मेटाफेज में गुणसूत्र पूर्णतः संघनित होकर कोशिका के मध्य तल (मध्यावस्था पट्टिका) पर स्पष्ट रूप से दिखाई देते हैं।',
          },
        },
      ],
      fiveMarkQuestion: {
        marks: 5,
        question: {
          hinglish:
            'Q3 (5 Marks): Mitosis aur Meiosis mein 5 mukhya antar likhiye aur sexual reproduction mein Meiosis ka mahatva samjhaiye.',
          hindi:
            'प्रश्न 3 (5 अंक): समसूत्री एवं अर्धसूत्री विभाजन में पाँच प्रमुख अंतर लिखिए तथा लैंगिक जनन में अर्धसूत्री विभाजन का महत्व समझाइए।',
        },
        answer: {
          hinglish:
            'Antar: (1) Somatic vs Germ cells, (2) 1 division vs 2 divisions, (3) 2 diploid cells vs 4 haploid cells, (4) No crossing over vs Crossing over in Prophase I, (5) Identical clones vs Genetic variation. Importance: Meiosis har generation mein chromosome number (2n) ko constant rakhta hai aur evolution ke liye variations paida karta hai.',
          hindi:
            'अंतर: (1) दैहिक बनाम जनन कोशिका, (2) एक विभाजन बनाम दो विभाजन, (3) 2 द्विगुणित बनाम 4 अगुणित कोशिकाएँ, (4) जीन विनिमय अनुपस्थित बनाम उपस्थित, (5) आनुवंशिक समानता बनाम विविधता। महत्व: यह प्रजाति में गुणसूत्र संख्या स्थिर रखता है और जैव विकास हेतु विविधता उत्पन्न करता है।',
        },
      },
    },
    mindMap: {
      centerLabel: 'Mitosis vs Meiosis',
      centerSublabel: {
        hinglish: 'कोशिका विभाजन (Class 11)',
        hindi: 'कोशिका विभाजन (कक्षा 11)',
      },
      branches: [
        {
          id: 'definition',
          title: 'Definition',
          hindiTitle: 'परिभाषा',
          colorKey: 'blue',
          summary: {
            hinglish: 'Parent cell ka divide hokar nayi daughter cells banana (Equational vs Reductional).',
            hindi: 'मातृ कोशिका का विभाजित होकर नई पुत्री कोशिकाओं का निर्माण करना।',
          },
          points: [
            {
              hinglish: 'Mitosis: Equational division (2n → 2n), growth & repair ke liye.',
              hindi: 'समसूत्री: समविभाजन (2n → 2n), वृद्धि एवं मरम्मत के लिए।',
            },
            {
              hinglish: 'Meiosis: Reductional division (2n → n), gametes banane ke liye.',
              hindi: 'अर्धसूत्री: न्यूनकारी विभाजन (2n → n), युग्मक निर्माण हेतु।',
            },
          ],
        },
        {
          id: 'components',
          title: 'Core Stages',
          hindiTitle: 'मुख्य चरण (PMAT)',
          colorKey: 'emerald',
          summary: {
            hinglish: 'Karyokinesis (PMAT) + Cytokinesis (cell cytoplasm split).',
            hindi: 'केंद्रक विभाजन (PMAT) तथा कोशिकाद्रव्य विभाजन (साइटोकाइनेसिस)।',
          },
          points: [
            {
              hinglish: 'Prophase → Metaphase → Anaphase → Telophase (PMAT).',
              hindi: 'प्रोफेज → मेटाफेज → एनाफेज → टीलोफेज (PMAT)।',
            },
            {
              hinglish: 'Prophase I ke 5 sub-stages: Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis (LZPDD).',
              hindi: 'प्रोफेज-I की 5 उप-अवस्थाएँ: लेप्टोटीन, जाइगोटीन, पैकीटीन, डिप्लोटीन, डायकाइनेसिस।',
            },
          ],
        },
        {
          id: 'process',
          title: 'Key Mechanisms',
          hindiTitle: 'कार्यप्रणाली व अंतर',
          colorKey: 'amber',
          summary: {
            hinglish: 'Spindle attachment, Crossing Over aur Centromere splitting.',
            hindi: 'तर्कु तंतु संयोजन, जीन विनिमय तथा सेंट्रोमियर विभाजन।',
          },
          points: [
            {
              hinglish: 'Anaphase (Mitosis) & Anaphase II: Centromere split hota hai, sister chromatids alag hote hain.',
              hindi: 'एनाफेज (समसूत्री) व एनाफेज-II में सेंट्रोमियर टूटता है और संतति क्रोमैटिड अलग होते हैं।',
            },
            {
              hinglish: 'Anaphase I (Meiosis): Homologous chromosomes alag hote hain, centromere NAHI tootata!',
              hindi: 'एनाफेज-I में समजात गुणसूत्र अलग होते हैं, सेंट्रोमियर नहीं टूटता।',
            },
          ],
        },
        {
          id: 'example',
          title: 'Daily Life Example',
          hindiTitle: 'व्यावहारिक उदाहरण',
          colorKey: 'violet',
          summary: {
            hinglish: 'Cut lagne par skin ka bharna (Mitosis) aur siblings ka alag dikhna (Meiosis).',
            hindi: 'घाव भरना (समसूत्री) तथा भाई-बहनों में भिन्नता (अर्धसूत्री)।',
          },
          points: [
            {
              hinglish: 'Mitosis: Kati hui ungli ki skin wapas banna, plant root tips ka badhna.',
              hindi: 'समसूत्री: त्वचा के घाव का भरना तथा पौधों के मूलाग्र की वृद्धि।',
            },
            {
              hinglish: 'Meiosis: Flower mein pollen grains aur humans mein sperm/ovum banna.',
              hindi: 'अर्धसूत्री: पुष्प में परागकण तथा मानव में शुक्राणु/अंडाणु का निर्माण।',
            },
          ],
        },
        {
          id: 'traps',
          title: 'Exam Traps & Exceptions',
          hindiTitle: 'परीक्षा में सावधानी',
          colorKey: 'rose',
          summary: {
            hinglish: 'NEET aur Class 11 Board ke sabse tricky questions.',
            hindi: 'बोर्ड एवं नीट परीक्षा के अत्यंत संवेदनशील प्रश्न बिंदु।',
          },
          points: [
            {
              hinglish: 'TRAP 1: DNA replication (S-phase) Meiosis I aur II ke beech DOBARA nahi hota! Sirf ek baar hota hai.',
              hindi: 'सावधानी 1: मियोसिस-I व II के मध्य DNA प्रतिकृति दोबारा नहीं होती, यह केवल एक बार S-अवस्था में होती है।',
            },
            {
              hinglish: 'TRAP 2: Crossing over Pachytene mein hota hai, Synapsis Zygotene mein.',
              hindi: 'सावधानी 2: जीन विनिमय पैकीटीन में तथा सिनैप्सिस जाइगोटीन में होता है।',
            },
          ],
        },
      ],
    },
    comparison: {
      title: {
        hinglish: 'Mitosis vs Meiosis — Board Exam Comparison Table',
        hindi: 'समसूत्री (माइटोसिस) बनाम अर्धसूत्री (मियोसिस) तुलना तालिका',
      },
      leftHeader: 'Mitosis (समसूत्री)',
      rightHeader: 'Meiosis (अर्धसूत्री)',
      rows: [
        {
          aspect: { hinglish: 'Occurs in', hindi: 'किस कोशिका में होता है' },
          left: { hinglish: 'Somatic (body) cells', hindi: 'दैहिक (शरीर की) कोशिकाओं में' },
          right: { hinglish: 'Germ / Reproductive cells', hindi: 'जनन कोशिकाओं में' },
        },
        {
          aspect: { hinglish: 'Daughter Cells Formed', hindi: 'पुत्री कोशिकाओं की संख्या' },
          left: { hinglish: '2 Diploid cells (2n)', hindi: '2 द्विगुणित कोशिकाएँ (2n)' },
          right: { hinglish: '4 Haploid cells (n)', hindi: '4 अगुणित युग्मक (n)' },
        },
        {
          aspect: { hinglish: 'Crossing Over', hindi: 'जीन विनिमय (क्रॉसिंग ओवर)' },
          left: { hinglish: 'Absent (No genetic mixing)', hindi: 'अनुपस्थित' },
          right: { hinglish: 'Present (Prophase I — Pachytene)', hindi: 'उपस्थित (प्रोफेज-I पैकीटीन)' },
        },
        {
          aspect: { hinglish: 'Genetic Identity', hindi: 'आनुवंशिक समानता' },
          left: { hinglish: '100% identical to parent', hindi: 'मातृ कोशिका के पूर्णतः समान' },
          right: { hinglish: 'Genetically unique (Variation)', hindi: 'आनुवंशिक रूप से भिन्न (विविधता)' },
        },
        {
          aspect: { hinglish: 'Primary Purpose', hindi: 'मुख्य कार्य' },
          left: { hinglish: 'Growth & tissue repair', hindi: 'वृद्धि तथा ऊतक मरम्मत' },
          right: { hinglish: 'Gamete formation & evolution', hindi: 'युग्मक निर्माण एवं जैव विकास' },
        },
      ],
    },
    flashcards: [
      {
        id: 'cd-1',
        term: 'Mitosis',
        hindiTitle: 'समसूत्री विभाजन',
        phonetic: 'my-TOH-sis',
        explanation: {
          hinglish: 'Equational cell division jisme 1 diploid cell (2n) se 2 identical diploid cells (2n) bante hain.',
          hindi: 'समविभाजन जिसमें एक द्विगुणित कोशिका (2n) से दो समान द्विगुणित कोशिकाएँ (2n) बनती हैं।',
        },
        examTip: {
          hinglish: 'Growth, healing aur asexual reproduction ka main engine.',
          hindi: 'शरीर वृद्धि और घाव भरने की मुख्य प्रक्रिया।',
        },
      },
      {
        id: 'cd-2',
        term: 'Meiosis',
        hindiTitle: 'अर्धसूत्री विभाजन',
        phonetic: 'my-OH-sis',
        explanation: {
          hinglish: 'Reductional division jisme 1 diploid cell (2n) 2 steps mein 4 haploid gametes (n) banati hai.',
          hindi: 'न्यूनकारी विभाजन जिसमें एक द्विगुणित कोशिका दो चरणों में चार अगुणित युग्मक बनाती है।',
        },
        examTip: {
          hinglish: 'Chromosome number ko generation-to-generation constant rakhta hai.',
          hindi: 'पीढ़ी दर पीढ़ी गुणसूत्र संख्या को स्थिर रखता है।',
        },
      },
      {
        id: 'cd-3',
        term: 'Crossing Over',
        hindiTitle: 'जीन विनिमय',
        phonetic: 'KROS-ing OH-ver',
        explanation: {
          hinglish: 'Prophase I (Pachytene) mein homologous chromosomes ke non-sister chromatids ke beech DNA exchange.',
          hindi: 'प्रोफेज-I की पैकीटीन अवस्था में समजात गुणसूत्रों के मध्य आनुवंशिक खंडों का आदान-प्रदान।',
        },
        examTip: {
          hinglish: 'Enzyme involved: Recombinase.',
          hindi: 'सहायक एंजाइम: रिकॉम्बिनेज़।',
        },
      },
      {
        id: 'cd-4',
        term: 'Metaphase Plate',
        hindiTitle: 'मध्यावस्था पट्टिका',
        phonetic: 'MET-uh-fayz PLAYT',
        explanation: {
          hinglish: 'Cell ka middle equator jahan saare chromosomes line lagakar spindle fibers se judte hain.',
          hindi: 'कोशिका का मध्य तल जहाँ सभी गुणसूत्र एक पंक्ति में संरेखित होकर तर्कु तंतुओं से जुड़ते हैं।',
        },
        examTip: {
          hinglish: 'Chromosome morphology study karne ka best stage.',
          hindi: 'गुणसूत्र आकारिकी के अध्ययन हेतु सर्वोत्तम अवस्था।',
        },
      },
      {
        id: 'cd-5',
        term: 'Diploid (2n) vs Haploid (n)',
        hindiTitle: 'द्विगुणित बनाम अगुणित',
        phonetic: 'DIP-loyd vs HAP-loyd',
        explanation: {
          hinglish: 'Diploid mein chromosomes ke 2 sets (pairs, humans = 46) hote hain; Haploid mein sirf 1 set (humans = 23).',
          hindi: 'द्विगुणित में गुणसूत्रों के दो समुच्चय (46) तथा अगुणित में केवल एक समुच्चय (23) होता है।',
        },
        examTip: {
          hinglish: 'Somatic cells = 2n; Gametes (sperm/egg) = n.',
          hindi: 'दैहिक कोशिकाएँ = 2n; युग्मक = n।',
        },
      },
      {
        id: 'cd-6',
        term: 'Cytokinesis',
        hindiTitle: 'कोशिकाद्रव्य विभाजन',
        phonetic: 'sy-toh-kih-NEE-sis',
        explanation: {
          hinglish: 'Nucleus divide (Karyokinesis) hone ke baad poori cell ke cytoplasm ka 2 alag cells mein batna.',
          hindi: 'केंद्रक विभाजन के पश्चात कोशिकाद्रव्य का दो पृथक पुत्री कोशिकाओं में विभाजन।',
        },
        examTip: {
          hinglish: 'Animal cell mein Cleavage Furrow se aur Plant cell mein Cell Plate se hota hai.',
          hindi: 'जंतु कोशिका में विदलन खाँच तथा पादप कोशिका में कोशिका पट्टिका द्वारा होता है।',
        },
      },
    ],
    mcqs: [
      {
        id: 'cd-q1',
        topicTag: 'Mitosis Basics',
        question: {
          hinglish: 'Mitosis ke ant mein 1 diploid parent cell (2n) se kitni daughter cells banti hain?',
          hindi: 'समसूत्री विभाजन के अंत में एक द्विगुणित कोशिका से कितनी पुत्री कोशिकाएँ बनती हैं?',
        },
        options: [
          { hinglish: '2 haploid cells (n)', hindi: '2 अगुणित कोशिकाएँ (n)' },
          { hinglish: '2 diploid cells (2n)', hindi: '2 द्विगुणित कोशिकाएँ (2n)' },
          { hinglish: '4 haploid cells (n)', hindi: '4 अगुणित कोशिकाएँ (n)' },
          { hinglish: '4 diploid cells (2n)', hindi: '4 द्विगुणित कोशिकाएँ (2n)' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Mitosis equational division hai, isliye 2 identical diploid (2n) daughter cells banti hain.',
          hindi: 'समसूत्री विभाजन समविभाजन है, अतः 2 समान द्विगुणित (2n) कोशिकाएँ बनती हैं।',
        },
      },
      {
        id: 'cd-q2',
        topicTag: 'Crossing Over',
        question: {
          hinglish: 'Crossing Over Meiosis I ke kis sub-stage mein hota hai?',
          hindi: 'जीन विनिमय (क्रॉसिंग ओवर) प्रोफेज-I की किस उप-अवस्था में होता है?',
        },
        options: [
          { hinglish: 'Leptotene', hindi: 'लेप्टोटीन' },
          { hinglish: 'Zygotene', hindi: 'जाइगोटीन' },
          { hinglish: 'Pachytene', hindi: 'पैकीटीन' },
          { hinglish: 'Diakinesis', hindi: 'डायकाइनेसिस' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: 'Pachytene mein recombinase enzyme non-sister chromatids ke beech crossing over karata hai.',
          hindi: 'पैकीटीन उप-अवस्था में रिकॉम्बिनेज़ एंजाइम की सहायता से जीन विनिमय होता है।',
        },
      },
      {
        id: 'cd-q3',
        topicTag: 'PMAT Stages',
        question: {
          hinglish: 'Chromosomes ka shape aur morphology dekhne ke liye sabse best stage kaunsi hai?',
          hindi: 'गुणसूत्रों की संरचना का अध्ययन करने के लिए सर्वश्रेष्ठ अवस्था कौन-सी है?',
        },
        options: [
          { hinglish: 'Prophase', hindi: 'प्रोफेज' },
          { hinglish: 'Metaphase', hindi: 'मेटाफेज' },
          { hinglish: 'Telophase', hindi: 'टीलोफेज' },
          { hinglish: 'Interphase', hindi: 'इंटरफेज' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Metaphase mein chromosomes maximum condensed aur equatorial plate par clear dikhte hain.',
          hindi: 'मेटाफेज में गुणसूत्र सर्वाधिक संघनित और मध्य रेखा पर स्पष्ट होते हैं।',
        },
      },
      {
        id: 'cd-q4',
        topicTag: 'Meiosis Mechanics',
        question: {
          hinglish: 'Anaphase I (Meiosis I) mein kya alag hota hai?',
          hindi: 'अर्धसूत्री विभाजन की एनाफेज-I अवस्था में क्या पृथक होते हैं?',
        },
        options: [
          { hinglish: 'Sister chromatids', hindi: 'संतति क्रोमैटिड्स' },
          { hinglish: 'Homologous chromosomes', hindi: 'समजात गुणसूत्र' },
          { hinglish: 'Ribosomes', hindi: 'राइबोसोम' },
          { hinglish: 'Cell walls', hindi: 'कोशिका भित्तियाँ' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Anaphase I mein homologous pairs separate hote hain jabki sister chromatids centromere par jude rehte hain.',
          hindi: 'एनाफेज-I में समजात गुणसूत्र विपरीत ध्रुवों पर जाते हैं जबकि संतति क्रोमैटिड जुड़े रहते हैं।',
        },
      },
      {
        id: 'cd-q5',
        topicTag: 'Meiosis Numericals',
        question: {
          hinglish: '40 haploid pollen grains banane ke liye kitne Meiotic divisions ki zaroorat hogi?',
          hindi: '40 अगुणित परागकण बनाने के लिए कितने अर्धसूत्री विभाजनों की आवश्यकता होगी?',
        },
        options: [
          { hinglish: '40', hindi: '40' },
          { hinglish: '20', hindi: '20' },
          { hinglish: '10', hindi: '10' },
          { hinglish: '5', hindi: '5' },
        ],
        correctIndex: 2,
        explanation: {
          hinglish: '1 Meiosis se 4 haploid cells bante hain, isliye 40 / 4 = 10 meiotic divisions lagenge.',
          hindi: 'एक अर्धसूत्री विभाजन से 4 अगुणित कोशिकाएँ बनती हैं, अतः 40 / 4 = 10 विभाजन।',
        },
      },
      {
        id: 'cd-q6',
        topicTag: 'Cytokinesis',
        question: {
          hinglish: 'Plant cells mein Cytokinesis kis structure ke banne se hota hai?',
          hindi: 'पादप कोशिकाओं में कोशिकाद्रव्य विभाजन (साइटोकाइनेसिस) किसके द्वारा होता है?',
        },
        options: [
          { hinglish: 'Cleavage furrow', hindi: 'विदलन खाँच' },
          { hinglish: 'Cell plate', hindi: 'कोशिका पट्टिका (सेल प्लेट)' },
          { hinglish: 'Centriole', hindi: 'सेंट्रियोल' },
          { hinglish: 'Lysosome', hindi: 'लाइसोसोम' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Rigid cell wall ki wajah se plant cells mein center se bahar ki taraf Cell Plate banti hai.',
          hindi: 'कठोर कोशिका भित्ति के कारण पादप कोशिका में केंद्र से बाहर की ओर कोशिका पट्टिका बनती है।',
        },
      },
      {
        id: 'cd-q7',
        topicTag: 'DNA Replication',
        question: {
          hinglish: 'Cell cycle ke kis phase mein DNA replication (doubling) hota hai?',
          hindi: 'कोशिका चक्र की किस प्रावस्था में DNA का द्विगुणन होता है?',
        },
        options: [
          { hinglish: 'G1 phase', hindi: 'G1 प्रावस्था' },
          { hinglish: 'S phase (Synthesis)', hindi: 'S प्रावस्था (संश्लेषण)' },
          { hinglish: 'M phase', hindi: 'M प्रावस्था' },
          { hinglish: 'Interkinesis', hindi: 'इंटरकाइनेसिस' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Interphase ke S-phase mein DNA amount 2C se 4C double ho jata hai.',
          hindi: 'इंटरफेज की S प्रावस्था में DNA की मात्रा दोगुनी हो जाती है।',
        },
      },
      {
        id: 'cd-q8',
        topicTag: 'Spindle Apparatus',
        question: {
          hinglish: 'Spindle fibers chromosome ke kis specific disc-shaped part par attach hote hain?',
          hindi: 'तर्कु तंतु गुणसूत्र के किस तश्तरीनुमा भाग से जुड़ते हैं?',
        },
        options: [
          { hinglish: 'Kinetochore', hindi: 'काइनेटोकोर' },
          { hinglish: 'Telomere', hindi: 'टीलोमियर' },
          { hinglish: 'Nucleolus', hindi: 'केंद्रिका' },
          { hinglish: 'Vacuole', hindi: 'रिक्तिका' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'Centromere ki surface par small disc-shaped Kinetochores hote hain jahan spindle fibers judte hain.',
          hindi: 'सेंट्रोमियर की सतह पर स्थित काइनेटोकोर पर तर्कु तंतु संलग्न होते हैं।',
        },
      },
      {
        id: 'cd-q9',
        topicTag: 'Crossing Over',
        question: {
          hinglish: 'Homologous chromosomes ka pairing (Synapsis) kis stage mein hota hai?',
          hindi: 'समजात गुणसूत्रों का युग्मन (सिनैप्सिस) किस उप-अवस्था में होता है?',
        },
        options: [
          { hinglish: 'Zygotene', hindi: 'जाइगोटीन' },
          { hinglish: 'Anaphase', hindi: 'एनाफेज' },
          { hinglish: 'Telophase', hindi: 'टीलोफेज' },
          { hinglish: 'G2 phase', hindi: 'G2 प्रावस्था' },
        ],
        correctIndex: 0,
        explanation: {
          hinglish: 'Zygotene mein homologous chromosomes joda banate hain (Synapsis) aur Bivalent/Tetrad dikhta hai.',
          hindi: 'जाइगोटीन उप-अवस्था में समजात गुणसूत्र युग्मित होकर द्विसंयोजक (बाइवैलेंट) बनाते हैं।',
        },
      },
      {
        id: 'cd-q10',
        topicTag: 'Meiosis Purpose',
        question: {
          hinglish: 'Meiosis ko "Reductional Division" kyon kaha jata hai?',
          hindi: 'अर्धसूत्री विभाजन को "न्यूनकारी विभाजन" क्यों कहा जाता है?',
        },
        options: [
          { hinglish: 'Cell size aadha ho jata hai', hindi: 'कोशिका का आकार आधा हो जाता है' },
          { hinglish: 'Chromosome number aadha (2n se n) ho jata hai', hindi: 'गुणसूत्रों की संख्या आधी (2n से n) हो जाती है' },
          { hinglish: 'Organelles gayab ho jaate hain', hindi: 'कोशिकांग समाप्त हो जाते हैं' },
          { hinglish: 'Sirf plants mein hota hai', hindi: 'केवल पौधों में होता है' },
        ],
        correctIndex: 1,
        explanation: {
          hinglish: 'Diploid parent cell (2n) se haploid daughter cells (n) banti hain jisme chromosome count half hota hai.',
          hindi: 'द्विगुणित मातृ कोशिका (2n) से अगुणित पुत्री कोशिकाएँ (n) बनती हैं जिनमें गुणसूत्र संख्या आधी रह जाती है।',
        },
      },
    ],
    paper: {
      totalMarks: 20,
      timeMinutes: 45,
      sectionA: [
        {
          question: {
            hinglish: 'Crossing over occurs during which sub-stage of Prophase I?',
            hindi: 'जीन विनिमय प्रोफेज-I की किस उप-अवस्था में होता है?',
          },
          options: [
            { hinglish: '(a) Leptotene', hindi: '(क) लेप्टोटीन' },
            { hinglish: '(b) Zygotene', hindi: '(ख) जाइगोटीन' },
            { hinglish: '(c) Pachytene', hindi: '(ग) पैकीटीन' },
            { hinglish: '(d) Diplotene', hindi: '(घ) डिप्लोटीन' },
          ],
          correctLabel: '(c) Pachytene',
        },
        {
          question: {
            hinglish: 'Best stage to study chromosome morphology is:',
            hindi: 'गुणसूत्रों की आकृति के अध्ययन हेतु सर्वोत्तम अवस्था है:',
          },
          options: [
            { hinglish: '(a) Prophase', hindi: '(क) प्रोफेज' },
            { hinglish: '(b) Metaphase', hindi: '(ख) मेटाफेज' },
            { hinglish: '(c) Anaphase', hindi: '(ग) एनाफेज' },
            { hinglish: '(d) Telophase', hindi: '(घ) टीलोफेज' },
          ],
          correctLabel: '(b) Metaphase',
        },
        {
          question: {
            hinglish: 'Spindle fibers attach to chromosomes at the:',
            hindi: 'तर्कु तंतु गुणसूत्र के किस भाग से जुड़ते हैं:',
          },
          options: [
            { hinglish: '(a) Kinetochore', hindi: '(क) काइनेटोकोर' },
            { hinglish: '(b) Telomere', hindi: '(ख) टीलोमियर' },
            { hinglish: '(c) Ribosome', hindi: '(ग) राइबोसोम' },
            { hinglish: '(d) Nucleolus', hindi: '(घ) केंद्रिका' },
          ],
          correctLabel: '(a) Kinetochore',
        },
        {
          question: {
            hinglish: 'Number of meiotic divisions needed to produce 100 pollen grains:',
            hindi: '100 परागकण बनाने के लिए आवश्यक अर्धसूत्री विभाजनों की संख्या:',
          },
          options: [
            { hinglish: '(a) 100', hindi: '(क) 100' },
            { hinglish: '(b) 50', hindi: '(ख) 50' },
            { hinglish: '(c) 25', hindi: '(ग) 25' },
            { hinglish: '(d) 10', hindi: '(घ) 10' },
          ],
          correctLabel: '(c) 25',
        },
        {
          question: {
            hinglish: 'Plant cytokinesis occurs through formation of:',
            hindi: 'पादप कोशिकाओं में साइटोकाइनेसिस किसके निर्माण से होता है:',
          },
          options: [
            { hinglish: '(a) Cleavage furrow', hindi: '(क) विदलन खाँच' },
            { hinglish: '(b) Cell plate', hindi: '(ख) कोशिका पट्टिका' },
            { hinglish: '(c) Centriole', hindi: '(ग) सेंट्रियोल' },
            { hinglish: '(d) Aster', hindi: '(घ) एस्टर' },
          ],
          correctLabel: '(b) Cell plate',
        },
      ],
      sectionB: [
        {
          marks: 2,
          question: {
            hinglish: 'Why is Mitosis called Equational Division whereas Meiosis is called Reductional Division?',
            hindi: 'समसूत्री को समविभाजन तथा अर्धसूत्री को न्यूनकारी विभाजन क्यों कहा जाता है?',
          },
          modelAnswer: {
            hinglish: 'Mitosis preserves the same chromosome number (2n -> 2n) in daughter cells, while Meiosis reduces the chromosome number to half (2n -> n).',
            hindi: 'समसूत्री में पुत्री कोशिकाओं में गुणसूत्र संख्या समान (2n -> 2n) रहती है जबकि अर्धसूत्री में यह आधी (2n -> n) हो जाती है।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'Differentiate between Anaphase of Mitosis and Anaphase I of Meiosis.',
            hindi: 'समसूत्री की एनाफेज तथा अर्धसूत्री की एनाफेज-I में अंतर स्पष्ट कीजिए।',
          },
          modelAnswer: {
            hinglish: 'In Mitotic Anaphase, centromeres split and sister chromatids separate. In Anaphase I, homologous chromosomes separate while centromeres do not split.',
            hindi: 'समसूत्री एनाफेज में सेंट्रोमियर विभाजित होकर संतति क्रोमैटिड अलग होते हैं, जबकि एनाफेज-I में समजात गुणसूत्र पृथक होते हैं।',
          },
        },
        {
          marks: 2,
          question: {
            hinglish: 'What is Crossing Over and why is it biologically significant?',
            hindi: 'जीन विनिमय क्या है तथा इसका जैविक महत्व क्या है?',
          },
          modelAnswer: {
            hinglish: 'Exchange of genetic segments between non-sister chromatids of homologous chromosomes during Pachytene; it creates genetic variation essential for evolution.',
            hindi: 'पैकीटीन में समजात गुणसूत्रों के मध्य जीन खंडों का विनिमय; यह जैव विकास हेतु आनुवंशिक विविधता उत्पन्न करता है।',
          },
        },
      ],
      sectionC: [
        {
          marks: 4,
          question: {
            hinglish: 'Write four major differences between Mitosis and Meiosis in tabular form.',
            hindi: 'सारणी रूप में समसूत्री एवं अर्धसूत्री विभाजन में चार प्रमुख अंतर लिखिए।',
          },
          modelAnswer: {
            hinglish: '(1) Somatic vs Germ cells, (2) 2 diploid cells vs 4 haploid cells, (3) Crossing over absent vs present, (4) Growth/repair vs Gamete formation & variation.',
            hindi: '(1) दैहिक बनाम जनन कोशिका, (2) 2 द्विगुणित बनाम 4 अगुणित कोशिकाएँ, (3) जीन विनिमय अनुपस्थित बनाम उपस्थित, (4) वृद्धि बनाम युग्मक निर्माण।',
          },
        },
        {
          marks: 5,
          question: {
            hinglish: 'Describe the four stages of Mitosis (Prophase, Metaphase, Anaphase, Telophase) and explain how Cytokinesis differs in plant and animal cells.',
            hindi: 'समसूत्री विभाजन की चारों अवस्थाओं का वर्णन कीजिए तथा पादप एवं जंतु कोशिका में साइटोकाइनेसिस का अंतर स्पष्ट कीजिए।',
          },
          modelAnswer: {
            hinglish: 'Prophase: condensation & nuclear envelope breakdown. Metaphase: alignment at equatorial plate. Anaphase: centromere splits & chromatids move to poles. Telophase: nuclear envelopes reform. Cytokinesis: cleavage furrow in animals vs cell plate in plants.',
            hindi: 'प्रोफेज: संघनन व केंद्रक झिल्ली विघटन। मेटाफेज: मध्य तल पर संरेखण। एनाफेज: क्रोमैटिड का ध्रुवों की ओर गमन। टीलोफेज: नए केंद्रक निर्माण। साइटोकाइनेसिस: जंतुओं में विदलन खाँच तथा पौधों में कोशिका पट्टिका।',
          },
        },
      ],
    },
  },
};

export const SAMPLE_LIST = [
  {
    id: 'photosynthesis',
    badge: 'Class 10 · Biology',
    label: 'Photosynthesis & Light Reaction',
    hindiLabel: 'प्रकाश संश्लेषण एवं प्रकाशीय अभिक्रिया',
  },
  {
    id: 'newtonFriction',
    badge: 'Class 11 · Physics',
    label: "Newton's Laws & Friction",
    hindiLabel: 'न्यूटन के नियम एवं घर्षण',
  },
  {
    id: 'cellDivision',
    badge: 'Class 11 · Biology',
    label: 'Cell Division — Mitosis vs Meiosis',
    hindiLabel: 'कोशिका विभाजन — समसूत्री बनाम अर्धसूत्री',
  },
] as const;
