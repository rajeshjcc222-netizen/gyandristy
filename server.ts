import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const GEMINI_MODEL = 'gemini-2.5-flash';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const bilingualSchema = {
  type: Type.OBJECT,
  properties: {
    hinglish: { type: Type.STRING },
    hindi: { type: Type.STRING },
  },
  required: ['hinglish', 'hindi'],
};

const studyPackResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    hindiSubtitle: { type: Type.STRING },
    subject: { type: Type.STRING },
    extracted: {
      type: Type.OBJECT,
      properties: {
        summary: bilingualSchema,
        detectedTerms: { type: Type.ARRAY, items: { type: Type.STRING } },
        formulas: { type: Type.ARRAY, items: { type: Type.STRING } },
        diagramNotes: bilingualSchema,
      },
      required: ['summary', 'detectedTerms', 'formulas', 'diagramNotes'],
    },
    deepSteps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          keyTerm: { type: Type.STRING },
          heading: bilingualSchema,
          detail: bilingualSchema,
        },
        required: ['keyTerm', 'heading', 'detail'],
      },
    },
    desiAnalogy: {
      type: Type.OBJECT,
      properties: {
        title: bilingualSchema,
        story: bilingualSchema,
        mapping: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              concept: { type: Type.STRING },
              everyday: bilingualSchema,
            },
            required: ['concept', 'everyday'],
          },
        },
      },
      required: ['title', 'story', 'mapping'],
    },
    examCorner: {
      type: Type.OBJECT,
      properties: {
        formulas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              expression: { type: Type.STRING },
              note: bilingualSchema,
            },
            required: ['name', 'expression', 'note'],
          },
        },
        twoMarkQuestions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              marks: { type: Type.INTEGER },
              question: bilingualSchema,
              answer: bilingualSchema,
            },
            required: ['marks', 'question', 'answer'],
          },
        },
        fiveMarkQuestion: {
          type: Type.OBJECT,
          properties: {
            marks: { type: Type.INTEGER },
            question: bilingualSchema,
            answer: bilingualSchema,
          },
          required: ['marks', 'question', 'answer'],
        },
      },
      required: ['formulas', 'twoMarkQuestions', 'fiveMarkQuestion'],
    },
    mindMap: {
      type: Type.OBJECT,
      properties: {
        centerLabel: { type: Type.STRING },
        centerSublabel: bilingualSchema,
        branches: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              hindiTitle: { type: Type.STRING },
              colorKey: { type: Type.STRING },
              summary: bilingualSchema,
              points: { type: Type.ARRAY, items: bilingualSchema },
            },
            required: ['id', 'title', 'hindiTitle', 'colorKey', 'summary', 'points'],
          },
        },
      },
      required: ['centerLabel', 'centerSublabel', 'branches'],
    },
    comparison: {
      type: Type.OBJECT,
      properties: {
        title: bilingualSchema,
        leftHeader: { type: Type.STRING },
        rightHeader: { type: Type.STRING },
        rows: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              aspect: bilingualSchema,
              left: bilingualSchema,
              right: bilingualSchema,
            },
            required: ['aspect', 'left', 'right'],
          },
        },
      },
      required: ['title', 'leftHeader', 'rightHeader', 'rows'],
    },
    flashcards: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          term: { type: Type.STRING },
          hindiTitle: { type: Type.STRING },
          phonetic: { type: Type.STRING },
          explanation: bilingualSchema,
          examTip: bilingualSchema,
        },
        required: ['id', 'term', 'hindiTitle', 'phonetic', 'explanation', 'examTip'],
      },
    },
    mcqs: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          topicTag: { type: Type.STRING },
          question: bilingualSchema,
          options: { type: Type.ARRAY, items: bilingualSchema },
          correctIndex: { type: Type.INTEGER },
          explanation: bilingualSchema,
        },
        required: ['id', 'topicTag', 'question', 'options', 'correctIndex', 'explanation'],
      },
    },
    paper: {
      type: Type.OBJECT,
      properties: {
        totalMarks: { type: Type.INTEGER },
        timeMinutes: { type: Type.INTEGER },
        sectionA: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: bilingualSchema,
              options: { type: Type.ARRAY, items: bilingualSchema },
              correctLabel: { type: Type.STRING },
            },
            required: ['question', 'options', 'correctLabel'],
          },
        },
        sectionB: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              marks: { type: Type.INTEGER },
              question: bilingualSchema,
              modelAnswer: bilingualSchema,
            },
            required: ['marks', 'question', 'modelAnswer'],
          },
        },
        sectionC: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              marks: { type: Type.INTEGER },
              question: bilingualSchema,
              modelAnswer: bilingualSchema,
            },
            required: ['marks', 'question', 'modelAnswer'],
          },
        },
      },
      required: ['totalMarks', 'timeMinutes', 'sectionA', 'sectionB', 'sectionC'],
    },
  },
  required: [
    'title',
    'hindiSubtitle',
    'subject',
    'extracted',
    'deepSteps',
    'desiAnalogy',
    'examCorner',
    'mindMap',
    'comparison',
    'flashcards',
    'mcqs',
    'paper',
  ],
};

function buildPrompt(classLevel: string, text: string, hasImage: boolean): string {
  return `You are GyanDrishti AI, an expert NCERT tutor helping Indian rural & state-board ${classLevel} students transition smoothly to English-medium NCERT curricula.
Analyze the provided ${hasImage ? 'textbook page/diagram image' : ''}${hasImage && text ? ' and ' : ''}${text ? 'NCERT text/topic' : ''}.
User text/topic: "${text || 'Analyze the uploaded textbook photo thoroughly.'}"

Return a rich, NCERT-accurate JSON object following the schema:
- Provide BOTH friendly Hinglish (Hindi + English scientific keywords) in "hinglish" AND crystal-clear Devanagari Pure Hindi in "hindi" for every bilingual field.
- "deepSteps": exactly 5 step-by-step explanations with **bold** key terms.
- "desiAnalogy": a vivid, relatable Indian rural/everyday analogy (e.g. village canal, tractor, solar pump, kitchen, cycle) with 3-4 concept-to-everyday mappings.
- "examCorner": key formulas/equations, exactly 2 two-mark questions, and 1 five-mark board question with model answers.
- "mindMap.branches": EXACTLY 5 branches in this order with these exact id and colorKey values:
  1. id="definition", title="Definition", hindiTitle="परिभाषा", colorKey="blue"
  2. id="components", title="Core Components", hindiTitle="मुख्य भाग व प्रकार", colorKey="emerald"
  3. id="process", title="Working Process & Formula", hindiTitle="कार्यप्रणाली व सूत्र", colorKey="amber"
  4. id="example", title="Daily Life Example", hindiTitle="व्यावहारिक उदाहरण", colorKey="violet"
  5. id="traps", title="Exam Traps & Exceptions", hindiTitle="परीक्षा में सावधानी", colorKey="rose"
- "comparison": a 3-5 row comparison table contrasting two related sub-concepts from the topic.
- "flashcards": 6 key English scientific terms with phonetic pronunciation, Hindi title, explanation, and board exam tip.
- "mcqs": 10 NCERT board-style MCQs (4 options each, 0-based correctIndex, topicTag, clear explanation).
- "paper": a 20-mark board practice paper (totalMarks=20, timeMinutes=45, sectionA: 5 MCQs x 1 mark, sectionB: 3 short questions x 2 marks, sectionC: 1 four-mark + 1 five-mark long question).`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/status', (_req, res) => {
    const ai = getGeminiClient();
    res.json({
      aiConfigured: Boolean(ai),
      model: GEMINI_MODEL,
    });
  });

  app.post('/api/analyze', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini Vision Live is not configured on the server yet. Switch to Smart Offline Mode or configure GEMINI_API_KEY in AI Studio Secrets.',
      });
      return;
    }

    const { text = '', imageBase64, imageMimeType, classLevel = 'Class 10' } = req.body ?? {};
    const cleanText = typeof text === 'string' ? text.trim() : '';
    const hasImage = typeof imageBase64 === 'string' && imageBase64.length > 0;

    if (!cleanText && !hasImage) {
      res.status(400).json({
        error: 'Please upload a textbook photo or paste an NCERT paragraph/topic before scanning.',
      });
      return;
    }

    try {
      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
      if (hasImage) {
        parts.push({
          inlineData: {
            mimeType: typeof imageMimeType === 'string' && imageMimeType.startsWith('image/')
              ? imageMimeType
              : 'image/jpeg',
            data: imageBase64,
          },
        });
      }
      parts.push({
        text: buildPrompt(String(classLevel), cleanText, hasImage),
      });

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: { parts },
        config: {
          responseMimeType: 'application/json',
          responseSchema: studyPackResponseSchema,
        },
      });

      const rawJson = (response.text ?? '').trim();
      if (!rawJson) {
        res.status(502).json({ error: 'Gemini returned an empty response. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawJson);
      res.json({
        ...parsed,
        id: `live-${Date.now()}`,
        classLevel,
        sourceType: 'live-ai',
      });
    } catch (err) {
      console.error('Gemini Vision analyze error:', err);
      const message = err instanceof Error ? err.message : 'Failed to analyze with Gemini Vision.';
      res.status(502).json({
        error: `Gemini Vision request failed: ${message}`,
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GyanDrishti AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start GyanDrishti AI server:', err);
  process.exit(1);
});
