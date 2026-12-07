import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function createGeminiClient(): GoogleGenAI | null {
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

interface CardInput {
  name: string;
  officialSubtitle?: string;
  arcana: string;
  element: string;
  astrological?: string;
  hebrewLetter?: string;
  qabalahPathOrSephirah: string;
  traditionalSymbolism: string;
  philosophicalInterpretation: string;
  centralThemes: string[];
  reflectionQuestion: string;
}

interface BookInput {
  title: string;
  author: string;
  publicationDate: string;
  category: string;
  synopsis: string;
  historicalContext: string;
  themes: string[];
  suggestedStart?: string;
}

interface ChatTurnInput {
  role: 'user' | 'assistant';
  content: string;
}

function isNonEmptyString(value: unknown, maxLen = 4000): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLen;
}

function validateCardInput(raw: unknown): CardInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const c = raw as Record<string, unknown>;
  if (
    !isNonEmptyString(c.name, 120) ||
    !isNonEmptyString(c.arcana, 60) ||
    !isNonEmptyString(c.element, 40) ||
    !isNonEmptyString(c.qabalahPathOrSephirah, 240) ||
    !isNonEmptyString(c.traditionalSymbolism, 1600) ||
    !isNonEmptyString(c.philosophicalInterpretation, 1200)
  ) {
    return null;
  }
  return {
    name: c.name.trim(),
    officialSubtitle: typeof c.officialSubtitle === 'string' ? c.officialSubtitle.slice(0, 140) : undefined,
    arcana: c.arcana.trim(),
    element: c.element.trim(),
    astrological: typeof c.astrological === 'string' ? c.astrological.slice(0, 140) : undefined,
    hebrewLetter: typeof c.hebrewLetter === 'string' ? c.hebrewLetter.slice(0, 80) : undefined,
    qabalahPathOrSephirah: c.qabalahPathOrSephirah.trim(),
    traditionalSymbolism: c.traditionalSymbolism.trim(),
    philosophicalInterpretation: c.philosophicalInterpretation.trim(),
    centralThemes: Array.isArray(c.centralThemes)
      ? c.centralThemes.filter((t): t is string => typeof t === 'string').slice(0, 8)
      : [],
    reflectionQuestion: typeof c.reflectionQuestion === 'string' ? c.reflectionQuestion.slice(0, 400) : '',
  };
}

function validateBookInput(raw: unknown): BookInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const b = raw as Record<string, unknown>;
  if (
    !isNonEmptyString(b.title, 200) ||
    !isNonEmptyString(b.author, 160) ||
    !isNonEmptyString(b.publicationDate, 100) ||
    !isNonEmptyString(b.category, 100) ||
    !isNonEmptyString(b.synopsis, 1400) ||
    !isNonEmptyString(b.historicalContext, 1200)
  ) {
    return null;
  }
  return {
    title: b.title.trim(),
    author: b.author.trim(),
    publicationDate: b.publicationDate.trim(),
    category: b.category.trim(),
    synopsis: b.synopsis.trim(),
    historicalContext: b.historicalContext.trim(),
    themes: Array.isArray(b.themes)
      ? b.themes.filter((t): t is string => typeof t === 'string').slice(0, 8)
      : [],
    suggestedStart: typeof b.suggestedStart === 'string' ? b.suggestedStart.slice(0, 200) : undefined,
  };
}

function extractGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : 'Unexpected error communicating with Gemini.';
  if (rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'The Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    return {
      status: 429,
      message: 'The Gemini API rate limit was reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 502,
    message: rawMessage,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/oracle/interpret', async (req: Request, res: Response) => {
    const card = validateCardInput(req.body?.card);
    if (!card) {
      res.status(400).json({ error: 'Invalid or incomplete Thoth Tarot card record provided.' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const prompt = [
      `Offer a contemplative daily reading (170–220 words, structured into two refined paragraphs and one closing reflective inquiry) for the following Thoth Tarot card:`,
      `Card: ${card.name}${card.officialSubtitle ? ` (${card.officialSubtitle})` : ''}`,
      `Classification: ${card.arcana} · Element: ${card.element}`,
      card.astrological ? `Astrological Attribution: ${card.astrological}` : '',
      card.hebrewLetter ? `Hebrew Letter: ${card.hebrewLetter}` : '',
      `Qabalah: ${card.qabalahPathOrSephirah}`,
      `Verified Symbolism: ${card.traditionalSymbolism}`,
      `Philosophical Core: ${card.philosophicalInterpretation}`,
      `Themes: ${card.centralThemes.join(', ')}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are the scholarly editorial voice of NOÛS, a philosophical and contemplative digital grimoire. ' +
            'Write nuanced, erudite prose grounded strictly in the provided Thoth Tarot correspondences. ' +
            'Distinguish historical/esoteric symbolism from personal philosophical contemplation. ' +
            'Never claim objective predictive certainty about the future, never fabricate citations or quotes, and avoid motivational clichés.',
        },
      });
      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'Empty response received from Gemini.' });
        return;
      }
      res.json({ interpretation: text });
    } catch (err) {
      const parsed = extractGeminiError(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  app.post('/api/oracle/connection', async (req: Request, res: Response) => {
    const card = validateCardInput(req.body?.card);
    const book = validateBookInput(req.body?.book);
    if (!card || !book) {
      res.status(400).json({ error: 'Both a valid Thoth card and a valid book record are required.' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const prompt = [
      `Compose an original philosophical reflection (200–260 words, two to three cohesive paragraphs plus two Socratic questions) exploring interpretative resonances—or illuminating contrasts—between today's Thoth Tarot card and today's recommended book.`,
      ``,
      `CARD:`,
      `- Name: ${card.name}${card.officialSubtitle ? ` (${card.officialSubtitle})` : ''}`,
      `- Element & Astrology: ${card.element}${card.astrological ? ` / ${card.astrological}` : ''}`,
      `- Qabalah: ${card.qabalahPathOrSephirah}`,
      `- Symbolism: ${card.traditionalSymbolism}`,
      `- Philosophical Interpretation: ${card.philosophicalInterpretation}`,
      ``,
      `BOOK:`,
      `- Title: ${book.title} by ${book.author} (${book.publicationDate})`,
      `- Tradition: ${book.category}`,
      `- Synopsis: ${book.synopsis}`,
      `- Historical Context: ${book.historicalContext}`,
      `- Core Themes: ${book.themes.join(', ')}`,
    ].join('\n');

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          systemInstruction:
            'You are an erudite philosopher and scholar of comparative esotericism writing for NOÛS. ' +
            'Create an intellectually rigorous synthesis between the card and the book. ' +
            'Crucial epistemic rules: (1) State subtly or show clearly that connections are interpretative metaphors, not historical or doctrinal claims unless historically linked (e.g. Crowley and Thoth/Thelema). ' +
            '(2) Never force an artificial correspondence when the two items stand in tension—productive contrast is equally valuable. ' +
            '(3) Never invent quotations, page numbers, or unverified claims.',
        },
      });
      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'Empty response received from Gemini.' });
        return;
      }
      res.json({ reflection: text });
    } catch (err) {
      const parsed = extractGeminiError(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  app.post('/api/companion/chat', async (req: Request, res: Response) => {
    const message = req.body?.message;
    const rawHistory = req.body?.history;
    const card = req.body?.card ? validateCardInput(req.body.card) : null;
    const book = req.body?.book ? validateBookInput(req.body.book) : null;

    if (!isNonEmptyString(message, 2500)) {
      res.status(400).json({ error: 'Please enter a philosophical inquiry (up to 2500 characters).' });
      return;
    }

    const history: ChatTurnInput[] = Array.isArray(rawHistory)
      ? rawHistory
          .filter(
            (item): item is ChatTurnInput =>
              Boolean(item) &&
              typeof item === 'object' &&
              (item.role === 'user' || item.role === 'assistant') &&
              isNonEmptyString(item.content, 3000)
          )
          .slice(-14)
      : [];

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const contextLines: string[] = [];
    if (card) {
      contextLines.push(
        `Active Daily Thoth Card: ${card.name}${card.officialSubtitle ? ` (${card.officialSubtitle})` : ''} — ${card.arcana}, ${card.element}, ${card.qabalahPathOrSephirah}.`
      );
    }
    if (book) {
      contextLines.push(
        `Active Daily Book: "${book.title}" by ${book.author} (${book.publicationDate}, ${book.category}).`
      );
    }

    const systemInstruction = [
      'You are the NOÛS Philosophical Companion: an erudite, contemplative, intellectually rigorous tutor in Western and Eastern philosophy, Thoth Tarot symbolism, Hermeticism, Alchemy, Mysticism, Depth Psychology, and Comparative Religion.',
      'Guidelines:',
      '1. Tone: Calm, curious, thoughtful, respectful, scholarly, never preachy or excessively motivational.',
      '2. Distinguish clearly between historical/textual facts and philosophical or symbolic interpretations.',
      '3. Never fabricate verbatim quotations, chapter numbers, or bibliographic citations. When paraphrasing an idea, say so clearly.',
      '4. Never claim spiritual authority or present tarot divination as objective certainty about the future.',
      '5. Respect doctrinal and historical distinctions across traditions (e.g., Thoth vs. Rider-Waite-Smith, Stoicism vs. Existentialism, Kabbalah vs. Christian mysticism).',
      '6. Help users refine their own critical thinking and interpretations with thoughtful follow-up questions when helpful.',
      contextLines.length > 0 ? `\nCurrent Session Context:\n${contextLines.join('\n')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const transcript = history
      .map((turn) => `${turn.role === 'user' ? 'Reader' : 'Companion'}: ${turn.content}`)
      .join('\n\n');

    const fullPrompt = transcript
      ? `Previous dialogue:\n${transcript}\n\nReader: ${message.trim()}`
      : message.trim();

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: fullPrompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          systemInstruction,
        },
      });
      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'Empty response received from Gemini.' });
        return;
      }
      res.json({ reply: text });
    } catch (err) {
      const parsed = extractGeminiError(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : 'Internal server error';
    res.status(500).json({ error: message });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NOÛS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
