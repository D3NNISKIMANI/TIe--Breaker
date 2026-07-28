import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Decision analysis endpoint
  app.post('/api/analyze-decision', async (req, res) => {
    try {
      const { title, options: rawOptions, context } = req.body;

      if (!title || !rawOptions || !Array.isArray(rawOptions) || rawOptions.length < 2) {
        res.status(400).json({ error: 'Please provide a decision title and at least two options to compare.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'GEMINI_API_KEY environment variable is missing. Please check your app secrets.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const optionsListFormatted = rawOptions
        .map((opt: string, idx: number) => `Option ${idx + 1} (id: opt-${idx + 1}): "${opt.trim()}"`)
        .join('\n');

      const systemInstruction = `You are "Tie Breaker", a master decision analyst, behavioral strategist, and executive counselor.
Your job is to objectively analyze a decision dilemma, evaluate options without bias, and give a comprehensive breakdown with a decisive recommendation.

Required tasks for each option:
1. Provide 3-5 distinct Pros (benefits) with impact weights (High, Medium, Low) and brief reasoning.
2. Provide 3-5 distinct Cons (drawbacks/risks) with impact weights (High, Medium, Low) and brief reasoning.
3. Provide a SWOT Analysis (Strengths, Weaknesses, Opportunities, Threats).

For Comparison Criteria:
1. Generate 4-6 crucial decision criteria relevant to this dilemma (e.g., Financial Cost, Career Growth, Effort/Complexity, Long-term Value, Flexibility, Risk Level).
2. For each criterion, assign an importance weight (1 to 5) and give a 1-10 rating score + detail explanation for EACH option.

For Final Verdict:
1. Pick the single best winning option ID and Title based on rigorous trade-off analysis.
2. Provide a confidence score (0-100%).
3. Provide a clear punchy headline and detailed multi-paragraph rationale explaining WHY this option wins.
4. List key trade-offs accepted by choosing this option.
5. List "Pivot Conditions" (e.g. "Switch to Option B if budget is less than $1000/mo").
6. Provide 3 actionable immediate next steps.`;

      const prompt = `Decision Dilemma: "${title}"
${context ? `Additional Context & Priorities: "${context}"` : ''}

Options to compare:
${optionsListFormatted}`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          category: { type: Type.STRING, description: 'Category name, e.g., Career, Finance, Lifestyle, Tech, Business, Personal' },
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: 'Matching option ID (e.g., opt-1, opt-2)' },
                title: { type: Type.STRING },
                description: { type: Type.STRING, description: 'Concise summary of this option' },
                pros: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      point: { type: Type.STRING },
                      weight: { type: Type.STRING, description: 'High, Medium, or Low' },
                      reasoning: { type: Type.STRING },
                    },
                    required: ['id', 'point', 'weight', 'reasoning'],
                  },
                },
                cons: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      point: { type: Type.STRING },
                      weight: { type: Type.STRING, description: 'High, Medium, or Low' },
                      reasoning: { type: Type.STRING },
                    },
                    required: ['id', 'point', 'weight', 'reasoning'],
                  },
                },
                swot: {
                  type: Type.OBJECT,
                  properties: {
                    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                    opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
                    threats: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ['strengths', 'weaknesses', 'opportunities', 'threats'],
                },
              },
              required: ['id', 'title', 'description', 'pros', 'cons', 'swot'],
            },
          },
          comparisonCriteria: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                category: { type: Type.STRING },
                weight: { type: Type.INTEGER, description: 'Importance weight 1 to 5' },
                optionScores: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      optionId: { type: Type.STRING },
                      rating: { type: Type.INTEGER, description: 'Score from 1 to 10' },
                      detail: { type: Type.STRING },
                    },
                    required: ['optionId', 'rating', 'detail'],
                  },
                },
              },
              required: ['id', 'category', 'weight', 'optionScores'],
            },
          },
          verdict: {
            type: Type.OBJECT,
            properties: {
              winningOptionId: { type: Type.STRING },
              winningOptionTitle: { type: Type.STRING },
              confidenceScore: { type: Type.INTEGER },
              headline: { type: Type.STRING },
              detailedRationale: { type: Type.STRING },
              keyTradeOffs: { type: Type.ARRAY, items: { type: Type.STRING } },
              pivotConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
              nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'winningOptionId',
              'winningOptionTitle',
              'confidenceScore',
              'headline',
              'detailedRationale',
              'keyTradeOffs',
              'pivotConditions',
              'nextSteps',
            ],
          },
        },
        required: ['title', 'category', 'options', 'comparisonCriteria', 'verdict'],
      };

      const geminiRes = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema,
          temperature: 0.3,
        },
      });

      const responseText = geminiRes.text;
      if (!responseText) {
        throw new Error('Empty response from Gemini model');
      }

      const parsedData = JSON.parse(responseText);

      // Normalize scores array into Record<string, CriterionScore> for ease of client consumption
      const normalizedCriteria = (parsedData.comparisonCriteria || []).map((crit: any, i: number) => {
        const scoresMap: Record<string, { rating: number; detail: string }> = {};
        if (Array.isArray(crit.optionScores)) {
          crit.optionScores.forEach((s: any) => {
            scoresMap[s.optionId] = {
              rating: Number(s.rating) || 5,
              detail: s.detail || '',
            };
          });
        }
        return {
          id: crit.id || `crit-${i + 1}`,
          category: crit.category,
          weight: crit.weight || 3,
          scores: scoresMap,
        };
      });

      const result = {
        id: `decision-${Date.now()}`,
        title: parsedData.title || title,
        context: context || '',
        category: parsedData.category || 'General',
        options: parsedData.options || [],
        comparisonCriteria: normalizedCriteria,
        verdict: parsedData.verdict,
        createdAt: new Date().toISOString(),
      };

      res.json(result);
    } catch (err: any) {
      console.error('Error analyzing decision:', err);
      res.status(500).json({
        error: err.message || 'Failed to analyze decision. Please try again.',
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tie Breaker server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
