import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type TeacherVoiceId = 'Puck' | 'Charon' | 'Zephyr';

const ALLOWED_VOICES = new Set<TeacherVoiceId>(['Puck', 'Charon', 'Zephyr']);

const DEFAULT_STYLES: Record<TeacherVoiceId, string> = {
  Puck: 'Speak as a warm, lively, expressive, encouraging human Quran teacher with natural conversational rhythm in English, switching seamlessly into authentic, crystal-clear Classical Arabic pronunciation for every Arabic word.',
  Charon:
    'Speak as a calm, patient, authoritative senior teacher with clear articulation and measured pacing in English, pronouncing every Arabic Quranic and Tajweed term in authentic, resonant Arabic.',
  Zephyr:
    'Speak with a cheerful, gentle, smiling, friendly voice ideal for young learners, maintaining natural lively English intonation and authentic Arabic pronunciation for Arabic terms.',
};

// Dedicated module-scope TTS client using v1beta (required for speechMetadata & speechConfig).
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const TERM_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bAssalamu\s*['’]?(?:A|a)laikum\b/gi, 'اَلسَّلَامُ عَلَيْكُمْ'],
  [/\bMasha\s*['’]?Allah\b/gi, 'مَا شَاءَ اللَّهُ'],
  [/\bBarak\s*Allahu\s*feek(?:um)?\b/gi, 'بَارَكَ اللَّهُ فِيكَ'],
  [/\bJazak\s*Allahu\s*khayr(?:an)?\b/gi, 'جَزَاكُمُ اللَّهُ خَيْراً'],
  [/\bAlhamdulillah\b/gi, 'اَلْحَمْدُ لِلَّهِ'],
  [/\bSubhanAllah\b/gi, 'سُبْحَانَ اللَّهِ'],
  [/\bIsti['’]?adhah\b/gi, 'الاِسْتِعَاذَة'],
  [/\bBasmalah\b/gi, 'البَسْمَلَة'],
  [/\bMushaf\b/gi, 'المُصْحَف'],
  [/\bQuran\b/gi, 'القُرْآن'],
  [/\bIdgham\b/gi, 'الإِدْغَام'],
  [/\bIkhfa['’]?\b/gi, 'الإِخْفَاء'],
  [/\bIzhar\b/gi, 'الإِظْهَار'],
  [/\bIqlab\b/gi, 'الإِقْلَاب'],
  [/\bGhunnah\b/gi, 'الغُنَّة'],
  [/\bQalqalah\b/gi, 'القَلْقَلَة'],
  [/\bMadd\b/gi, 'المَدّ'],
  [/\bTajweed\b/gi, 'التَّجْوِيد'],
  [/\bMakharij\b/gi, 'المَخَارِج'],
  [/\bTilawah\b/gi, 'التِّلَاوَة'],
  [/\bSurah\b/gi, 'سُورَة'],
  [/\bAyah\b/gi, 'آيَة'],
  // Also normalize common unvowelized Arabic spellings for crisp Tajweed pronunciation
  [/القرءان|القران/g, 'القُرْآن'],
  [/المصحف/g, 'المُصْحَف'],
  [/الاستعاذه|الاستعاذة/g, 'الاِسْتِعَاذَة'],
  [/البسمله|البسملة/g, 'البَسْمَلَة'],
  [/الادغام|الإدغام/g, 'الإِدْغَام'],
  [/الاخفاء|الإخفاء/g, 'الإِخْفَاء'],
  [/الغنه|الغنة/g, 'الغُنَّة'],
  [/القلقله|القلقلة/g, 'القَلْقَلَة'],
  [/التجويد/g, 'التَّجْوِيد'],
  [/المخارج/g, 'المَخَارِج'],
];

function normalizeBilingualQuranTerms(input: string): string {
  let out = input.trim();
  for (const [pattern, replacement] of TERM_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

const MAX_CACHE_ENTRIES = 120;
const ttsCache = new Map<string, string>();

function setCache(key: string, value: string): void {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

function ensureWavBase64(base64Data: string): string {
  const buf = Buffer.from(base64Data, 'base64');
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    return base64Data;
  }
  const sampleRate = 24000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + buf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(buf.length, 40);
  return Buffer.concat([header, buf]).toString('base64');
}

async function synthesizeWithFallback(
  text: string,
  voiceName: TeacherVoiceId,
  style: string
): Promise<string> {
  const attempts: Array<{ model: string; usesSpeechMetadata: boolean }> = [
    { model: 'gemini-3.8-flash-lite-tts', usesSpeechMetadata: true },
    { model: 'gemini-3.8-flash-tts', usesSpeechMetadata: true },
    { model: 'gemini-2.5-flash-preview-tts', usesSpeechMetadata: false },
  ];
  let lastError: unknown = null;

  for (const { model, usesSpeechMetadata } of attempts) {
    try {
      const response = await ttsAi.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: usesSpeechMetadata
              ? [{ text, speechMetadata: { style } }]
              : [{ text: `${style}: ${text}` }],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });
      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) return ensureWavBase64(base64Audio);
      lastError = new Error('Empty audio payload from TTS model');
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('TTS synthesis failed');
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: 'مفتاح الخدمة الصوتية غير مُعد على الخادم.' });
      return;
    }

    const body = (req.body ?? {}) as {
      text?: unknown;
      voiceName?: unknown;
      style?: unknown;
    };

    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'الرجاء إدخال عبارة للنطق.' });
      return;
    }
    if (rawText.length > 600) {
      res.status(400).json({ error: 'النص أطول من الحد المسموح (600 حرف).' });
      return;
    }

    const requestedVoice = typeof body.voiceName === 'string' ? body.voiceName : 'Puck';
    const voiceName: TeacherVoiceId = ALLOWED_VOICES.has(requestedVoice as TeacherVoiceId)
      ? (requestedVoice as TeacherVoiceId)
      : 'Puck';

    const style =
      typeof body.style === 'string' && body.style.trim().length > 0
        ? body.style.trim().slice(0, 400)
        : DEFAULT_STYLES[voiceName];

    const normalizedText = normalizeBilingualQuranTerms(rawText);
    const cacheKey = `${voiceName}:${style}:${normalizedText}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      res.json({
        audioBase64: cached,
        mimeType: 'audio/wav',
        normalizedText,
      });
      return;
    }

    try {
      const audioBase64 = await synthesizeWithFallback(normalizedText, voiceName, style);
      setCache(cacheKey, audioBase64);
      res.json({
        audioBase64,
        mimeType: 'audio/wav',
        normalizedText,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const isQuota = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED');
      res.status(isQuota ? 429 : 502).json({
        error: isQuota
          ? 'تم تجاوز حد الطلبات الصوتية المؤقت، انتظر ثوانٍ قليلة ثم أعد المحاولة.'
          : 'تعذر توليد الصوت حالياً، يرجى المحاولة مرة أخرى.',
      });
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

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
