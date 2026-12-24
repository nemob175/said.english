import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy/unit2-quiz-audio');
const TMP_DIR = path.resolve('/tmp/pol_econ_unit2_quiz_audio');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY missing');
  process.exit(1);
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

const CLIPS = [
  // Term 1: De-escalation
  {
    name: 'de-escalation-q',
    voice: 'Kore',
    style: 'Warm, lively, clear Egyptian Arabic female educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن مصطلح De-escalation! وفقاً لتعريف المصطلح، ما الهدف الأساسي من خفض التصعيد؟ الاختيار الأول: Deliberate steps to reduce tension and prevent wider armed conflict. الاختيار الثاني: Increasing trade tariffs to pressure rival economies. الاختيار الثالث: Canceling all sovereign debt obligations immediately.',
  },
  {
    name: 'de-escalation-praise',
    voice: 'Puck',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic male educator praising a student warmly.',
    text: 'برافو عليك! ممتاز جداً، إجابة دقيقة! فعلاً De-escalation هي خطوات مقصودة ومدروسة لتقليل التوتر ومنع تحول الأزمة إلى صراع مسلح أوسع.',
  },
  {
    name: 'de-escalation-hint',
    voice: 'Kore',
    style: 'Gentle, kind, supportive Egyptian Arabic female educator giving a subtle hint and encouraging the student to try again.',
    text: 'خلي بالك، دي مش الإجابة الأدق! ركّز على المعنى الأساسي لكلمة de-escalation: إحنا بنقلل التوتر وبنمنع توسّع الصراع المسلح — يعني reduce tension. يلا حاول تاني!',
  },

  // Term 2: Humanitarian corridor
  {
    name: 'humanitarian-corridor-q',
    voice: 'Puck',
    style: 'Warm, lively, clear Egyptian Arabic male educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن Humanitarian corridor! ما الدور الرئيسي للممر الإنساني؟ الاختيار الأول: Building permanent military bases along contested borders. الاختيار الثاني: A temporary safe passage for civilian evacuation and medical or food supplies. الاختيار الثالث: Negotiating long-term interest rates with international lenders.',
  },
  {
    name: 'humanitarian-corridor-praise',
    voice: 'Kore',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic female educator praising a student warmly.',
    text: 'رائع وممتاز! إجابة مظبوطة مية في المية! الممر الإنساني هو ممر آمن ومؤقت لإجلاء المدنيين وإدخال الغذاء والماء والإمدادات الطبية بأمان.',
  },
  {
    name: 'humanitarian-corridor-hint',
    voice: 'Puck',
    style: 'Gentle, kind, supportive Egyptian Arabic male educator giving a subtle hint and encouraging the student to try again.',
    text: 'قربت بس ركّز أكتر! الممر الإنساني هدفه إنساني ومؤقت لحماية المدنيين وإدخال الإمدادات الطبية والغذائية — يعني safe passage. يلا حاول تاني!',
  },

  // Term 3: Reconstruction
  {
    name: 'reconstruction-q',
    voice: 'Kore',
    style: 'Warm, lively, clear Egyptian Arabic female educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن Reconstruction! أي من العبارات التالية تعبّر عن المعنى المقصود بإعادة الإعمار؟ الاختيار الأول: Enforcing strict border closures after a crisis. الاختيار الثاني: Hosting an emergency ceasefire negotiation only. الاختيار الثالث: Long-term rebuilding of infrastructure, housing, public services, and institutions.',
  },
  {
    name: 'reconstruction-praise',
    voice: 'Puck',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic male educator praising a student warmly.',
    text: 'أحسنت جداً! إجابة موفّقة! إعادة الإعمار تشمل البنية التحتية والمساكن والخدمات العامة والمؤسسات الاقتصادية على المدى الطويل.',
  },
  {
    name: 'reconstruction-hint',
    voice: 'Kore',
    style: 'Gentle, kind, supportive Egyptian Arabic female educator giving a subtle hint and encouraging the student to try again.',
    text: 'تلميح سريع: كلمة reconstruction فيها الفعل construct يعني يبني ويشيّد... فاختار الخيار اللي بيتكلم عن إعادة بناء البنية التحتية والمؤسسات! يلا جرّب تاني!',
  },

  // Term 4: Concessional financing
  {
    name: 'concessional-financing-q',
    voice: 'Puck',
    style: 'Warm, lively, clear Egyptian Arabic male educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن التمويل الميسّر Concessional financing! بماذا يتميز التمويل الميسّر عن القروض التجارية العادية؟ الاختيار الأول: Higher market interest rates with zero grace period. الاختيار الثاني: Lower interest rates and longer grace or repayment periods. الاختيار الثالث: Full cancellation of all taxes for private companies.',
  },
  {
    name: 'concessional-financing-praise',
    voice: 'Kore',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic female educator praising a student warmly.',
    text: 'ممتاز ومبهر! فعلاً التمويل الميسّر بيتميز بفائدة أقل من السوق وفترات سماح وسداد أطول، وده اللي بيخليه مناسب لتمويل إعادة الإعمار!',
  },
  {
    name: 'concessional-financing-hint',
    voice: 'Puck',
    style: 'Gentle, kind, supportive Egyptian Arabic male educator giving a subtle hint and encouraging the student to try again.',
    text: 'خلي بالك! كلمة ميسّر أو generous terms معناها شروط أسهل من البنوك التجارية: فائدة أقل ووقت أطول للسداد! يلا حاول تاني!',
  },

  // Term 5: Debt relief
  {
    name: 'debt-relief-q',
    voice: 'Kore',
    style: 'Warm, lively, clear Egyptian Arabic female educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'آخر سؤال تفاعلي في الوحدة التانية عن Debt relief! أي حرف في كلمة debt يكون صامتاً تماماً عند النطق الصحيح؟ الاختيار الأول: The silent letter b, pronounced DET. الاختيار الثاني: The silent letter t, pronounced DEB. الاختيار الثالث: The silent letter d, pronounced EBT.',
  },
  {
    name: 'debt-relief-praise',
    voice: 'Puck',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic male educator praising a student warmly.',
    text: 'هايل ومبدع! فعلاً أشهر غلطة في الاقتصاد إن الناس تنطق حرف الـ b، لكنه صامت تماماً في debt وdebtor فبنقولها DET وDET-er!',
  },
  {
    name: 'debt-relief-hint',
    voice: 'Kore',
    style: 'Gentle, kind, supportive Egyptian Arabic female educator giving a subtle hint and encouraging the student to try again.',
    text: 'افتكر أشهر قاعدة نطق في آخر المصطلح: بننطق أول حرف وآخر حرف عادي، والحرف اللي في النص هو اللي صامت تماماً... يلا جرّب تاني!',
  },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function saveBase64Audio(base64Data, outPath) {
  const buf = Buffer.from(base64Data, 'base64');
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    fs.writeFileSync(outPath, buf);
    return;
  }
  const sampleRate = 24000;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + buf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(buf.length, 40);
  fs.writeFileSync(outPath, Buffer.concat([header, buf]));
}

async function generateClip(clip, idx) {
  const outMp3 = path.join(OUT_DIR, `${clip.name}.mp3`);
  if (fs.existsSync(outMp3) && fs.statSync(outMp3).size > 2000) {
    console.log(`[skip] ${clip.name}`);
    return;
  }
  const preferredModel = 'gemini-3.8-flash-lite-tts';
  const fallbackModel = 'gemini-3.8-flash-tts';
  const models = [preferredModel, fallbackModel];

  console.log(`[tts] ${clip.name} (${preferredModel})...`);
  for (let attempt = 1; attempt <= 6; attempt++) {
    const model = models[(attempt - 1) % models.length];
    try {
      const interaction = await audioAi.interactions.create({
        model,
        input: [
          {
            type: 'text',
            text: clip.text,
            annotations: [{ type: 'speech_metadata', style: clip.style }],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ language: 'ar-EG', voice: clip.voice }],
        },
        store: false,
      });

      const data = interaction?.output_audio?.data;
      if (!data) throw new Error('Empty audio payload');
      const rawWav = path.join(TMP_DIR, `${clip.name}.wav`);
      saveBase64Audio(data, rawWav);
      execFileSync(
        'ffmpeg',
        ['-y', '-i', rawWav, '-codec:a', 'libmp3lame', '-b:a', '56k', '-ar', '24000', '-ac', '1', outMp3],
        { stdio: 'ignore' }
      );
      console.log(`  OK (${(fs.statSync(outMp3).size / 1024).toFixed(0)} KB) via ${model}`);
      return;
    } catch (err) {
      const msg = String(err?.message || err);
      const is429 = /429|Rate limit|RESOURCE_EXHAUSTED|quota/i.test(msg);
      console.warn(`  attempt ${attempt} (${model}) failed:`, msg.slice(0, 140));
      if (attempt < 6) {
        await sleep(is429 ? 22000 : 2500 * attempt);
      } else {
        throw err;
      }
    }
  }
}

async function main() {
  for (let i = 0; i < CLIPS.length; i++) {
    await generateClip(CLIPS[i], i);
    await sleep(600);
  }
  console.log('ALL 15 UNIT 2 QUIZ AUDIO CLIPS GENERATED!');
}

main().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
