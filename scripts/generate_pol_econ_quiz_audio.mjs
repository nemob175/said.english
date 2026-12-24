import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy/quiz-audio');
const TMP_DIR = path.resolve('/tmp/pol_econ_quiz_audio');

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
  // Term 1: Ceasefire
  {
    name: 'ceasefire-q',
    voice: 'Kore',
    style: 'Warm, lively, clear Egyptian Arabic female educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن مصطلح Ceasefire! ما الفرق الأساسي بين وقف إطلاق النار والسلام الدائم؟ الاختيار الأول: وقف إطلاق النار يعني إلغاء جميع الخلافات السياسية إلى الأبد. الاختيار الثاني: وقف إطلاق النار هو تعليق مؤقت للقتال لإتاحة المفاوضات أو المساعدات الإنسانية. الاختيار الثالث: وقف إطلاق النار يقتصر على الشؤون التجارية والاقتصادية فقط.',
  },
  {
    name: 'ceasefire-praise',
    voice: 'Puck',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic male educator praising a student warmly.',
    text: 'برافو عليك! ممتاز جداً، إجابة صحيحة مية في المية! بالظبط، Ceasefire يعني temporary suspension of fighting، تعليق مؤقت للقتال لإتاحة المفاوضات أو المساعدات الإنسانية.',
  },
  {
    name: 'ceasefire-hint',
    voice: 'Kore',
    style: 'Gentle, kind, supportive Egyptian Arabic female educator giving a subtle hint and encouraging the student to try again.',
    text: 'خلي بالك، دي مش الإجابة الأدق! خلّيني أقرّبلك الفكرة: افتكر كلمة temporary suspension في أول التعريف... يعني توقف مؤقت عشان الناس تتفاوض وتدخل المساعدات. يلا حاول تاني، هسمّعك السؤال من جديد!',
  },

  // Term 2: Peace summit
  {
    name: 'peace-summit-q',
    voice: 'Puck',
    style: 'Warm, lively, clear Egyptian Arabic male educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن مصطلح Peace summit! أي من الخيارات التالية يعبّر عن معنى fiscal consolidation في التقارير الاقتصادية؟ الاختيار الأول: الضبط والإصلاح المالي لتقليل العجز وترسيخ الاستقرار. الاختيار الثاني: زيادة الصراعات الدولية داخل القمم الدبلوماسية. الاختيار الثالث: تصريح غير رسمي من متحدث إعلامي.',
  },
  {
    name: 'peace-summit-praise',
    voice: 'Kore',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic female educator praising a student warmly.',
    text: 'يا سلام عليك! إجابة رائعة فعلاً! إنت كده بتربط بين السياسة والاقتصاد باحترافية: fiscal consolidation يعني الضبط والإصلاح المالي لتقليل العجز وترسيخ الاستقرار.',
  },
  {
    name: 'peace-summit-hint',
    voice: 'Puck',
    style: 'Gentle, kind, supportive Egyptian Arabic male educator giving a subtle hint and encouraging the student to try again.',
    text: 'قربت بس محتاج تركز أكتر! افتكر إن الفعل consolidate معناه يرسّخ أو يضبط، وكلمة fiscal معناها مالي... يعني بنتكلم عن خطوات لإصلاح الميزانية وتقليل العجز. يلا حاول تاني!',
  },

  // Term 3: Mediation
  {
    name: 'mediation-q',
    voice: 'Kore',
    style: 'Warm, lively, clear Egyptian Arabic female educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن مصطلح Mediation! في جملة صحفية: The cyberattack could compromise national security. ماذا يعني الفعل compromise هنا؟ الاختيار الأول: يعرّض الأمن القومي للخطر أو يُضعفه. الاختيار الثاني: يبني حلاً وسطاً مع الهجوم الإلكتروني. الاختيار الثالث: يفرض عقوبات جمركية جديدة.',
  },
  {
    name: 'mediation-praise',
    voice: 'Puck',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic male educator praising a student warmly.',
    text: 'أحسنت جداً! لقطت الخدعة الصحفية بسرعة! فعلاً، لما compromise تيجي مع الأمن أو النزاهة في التقارير، معناها يعرّض للخطر أو يُضعف.',
  },
  {
    name: 'mediation-hint',
    voice: 'Kore',
    style: 'Gentle, kind, supportive Egyptian Arabic female educator giving a subtle hint and encouraging the student to try again.',
    text: 'تنبيه بسيط: مش دايماً compromise معناها حل وسط! بص في الجملة على كلمة cyberattack يعني هجوم إلكتروني... هل الهجوم هيقدّم حل وسط ولا هيعرّض الأمن للخطر؟ يلا حاول تاني!',
  },

  // Term 4: CBMs
  {
    name: 'cbms-q',
    voice: 'Puck',
    style: 'Warm, lively, clear Egyptian Arabic male educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'سؤالنا التفاعلي عن إجراءات بناء الثقة CBMs! أي من العبارات التالية تعني إنشاء خطوط ساخنة لمنع التصعيد وسوء الفهم؟ الاختيار الأول: imposing economic tariffs. الاختيار الثاني: establishing hotlines. الاختيار الثالث: fiscal consolidation.',
  },
  {
    name: 'cbms-praise',
    voice: 'Kore',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic female educator praising a student warmly.',
    text: 'ممتاز ومبهر! ذاكرتك حاضرة بقوة: establishing hotlines هي إنشاء قنوات اتصال مباشر وسريع بين القيادات لمنع التصعيد وسوء الفهم.',
  },
  {
    name: 'cbms-hint',
    voice: 'Puck',
    style: 'Gentle, kind, supportive Egyptian Arabic male educator giving a subtle hint and encouraging the student to try again.',
    text: 'محاولة طيبة بس دي مش الإجابة الصحيحة. فكّر معايا: كلمة خطوط ساخنة بالإنجليزي إيه؟ بالظبط، فيها كلمة lines أو hotlines! يلا اسمع السؤال تاني وجرّب!',
  },

  // Term 5: Verification mechanism
  {
    name: 'verification-mechanism-q',
    voice: 'Kore',
    style: 'Warm, lively, clear Egyptian Arabic female educator asking an interactive quiz question and reading options clearly, switching smoothly to crisp English pronunciation.',
    text: 'آخر سؤال تفاعلي معانا عن آلية التحقق Verification mechanism! اختر حرف الجر الصحيح مع كلمة compliance في التقارير الرسمية. الاختيار الأول: compliance to peace deals. الاختيار الثاني: compliance with peace deals. الاختيار الثالث: compliance at peace deals.',
  },
  {
    name: 'verification-mechanism-praise',
    voice: 'Puck',
    style: 'Enthusiastic, encouraging, proud Egyptian Arabic male educator praising a student warmly.',
    text: 'هايل ومبدع! أتقنت التراكيب الدبلوماسية بامتياز! القاعدة الذهبية هي comply with وcompliance with دايماً مع peace deals أو قرارات الأمم المتحدة.',
  },
  {
    name: 'verification-mechanism-hint',
    voice: 'Kore',
    style: 'Gentle, kind, supportive Egyptian Arabic female educator giving a subtle hint and encouraging the student to try again.',
    text: 'خد بالك، حرف الجر ده بيتلخبط فيه كتير! افتكر القاعدة اللي قلناها في آخر الشرح: مع compliance بنستخدم حرف الجر اللي معناه مع أو بـ، يعني مش to ومش at! يلا حاول تاني!',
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
  const preferredModel = idx % 2 === 0 ? 'gemini-3.8-flash-tts' : 'gemini-3.8-flash-lite-tts';
  const fallbackModel = idx % 2 === 0 ? 'gemini-3.8-flash-lite-tts' : 'gemini-3.8-flash-tts';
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
      const is429 = msg.includes('429') || msg.includes('Rate limit') || msg.includes('RESOURCE_EXHAUSTED');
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
  console.log('ALL 15 QUIZ AUDIO CLIPS GENERATED!');
}

main().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
