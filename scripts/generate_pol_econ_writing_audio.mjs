import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_writing');
const RAW_BATCH = path.join(TMP_DIR, 'batch_all_raw.wav');
const STD_BATCH = path.join(TMP_DIR, 'batch_all_std.wav');

const PARAGRAPH_MP3 = path.join(OUT_DIR, 'writing-paragraph-full.mp3');
const ERRORS_MP3 = path.join(OUT_DIR, 'writing-errors-full.mp3');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyWritingTimings.json');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is missing');
  process.exit(1);
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// Single-request master script (~9,500 chars => ~11-12 min) covering BOTH Academic Writing lessons
// Lesson 1: Paragraph Structure (4 pages)
// Lesson 2: Common Sentence Errors (3 pages)
// Calm, patient, interactive Egyptian Arabic tutoring tone addressing the learner directly.
export const WRITING_BLOCKS = [
  // ==================== LESSON 1: PARAGRAPH STRUCTURE ====================
  {
    key: 'p-intro',
    lesson: 'paragraph',
    titleAr: 'تعريف الفقرة والمقارنة بين فقرة ضعيفة ومطوّرة',
    text: `أهلاً بيك يا بطل، خد نفس هادي وركز معايا. النهارده عندنا درسين مهمين: Paragraph Structure، يعني هيكل الفقرة، وCommon Sentence Errors، يعني الأخطاء الشائعة في الجملة.

نبدأ بهدوء بالدرس الأول: Paragraph Structure.
What is a paragraph? A paragraph is a group of related sentences that develop one main idea. يعني الفقرة مجموعة جمل مترابطة بتطوّر فكرة رئيسية واحدة بس.
In academic writing, a paragraph should be clear, focused, logically organized and developed. لازم تكون واضحة، مركّزة، منظمة منطقياً ومتطورة.
A paragraph is not simply a collection of sentences. Each sentence should contribute to the main idea. مش مجرد شوية جمل جنب بعض، كل جملة لازم تخدم الفكرة الرئيسية!

تمام؟ واخد بالك من المثال ده؟
Poor paragraph: University life is interesting. My brother likes football. The weather was cold yesterday. Students have many responsibilities.
الترجمة: الحياة الجامعية ممتعة. أخويا بيحب الكورة. الجو كان برد إمبارح. الطلاب عندهم مسؤوليات كتير.
ها؟ فين الترابط؟ مفيش! الفكرة ضايعة لأن الجمل مش بتخدم فكرة واحدة.

شوف بقى Improved paragraph:
University life offers students many opportunities to develop new skills. They learn to manage their time, work independently, and communicate with different people. They can also participate in student activities and join academic clubs. These experiences help students prepare for their future careers.
الترجمة: الحياة الجامعية بتقدم فرص كتير لتطوير مهارات جديدة: تنظيم الوقت، العمل باستقلالية، التواصل مع ناس مختلفة، المشاركة في الأنشطة والأندية، وكل ده بيجهزهم لمستقبلهم المهني.
برافو عليك! شوفت إزاي كل الجمل هنا بترجع لفكرة واحدة: فرص الحياة الجامعية؟`,
  },
  {
    key: 'p-parts-topic',
    lesson: 'paragraph',
    titleAr: 'الأجزاء الثلاثة للفقرة وجملة الموضوع (Topic Sentence)',
    text: `ممتاز! الفقرة الأكاديمية بتتكون من تلات أجزاء رئيسية:
واحد: Topic Sentence، جملة الموضوع — بتقدّم الفكرة الرئيسية.
اتنين: Supporting Sentences، الجمل الداعمة — بتشرح وتطوّر الفكرة بأسباب وتفاصيل وحقائق وأمثلة.
تلاتة: Concluding Sentence، جملة الخاتمة — بتقفل الفقرة بتلخيص الفكرة أو فكرة ختامية.
نعيدهم بهدوء: Topic, Supporting, Concluding. تمام؟

أول جزء: 1. Topic Sentence.
The topic sentence tells the reader what the paragraph is mainly about. It is usually the first sentence.
وبتشيل عنصرين مهمين:
Topic، الموضوع — الشخص أو القضية اللي بنتكلم عنها.
وControlling idea، الفكرة المتحكمة — النقطة المحددة اللي الكاتب عايز يقولها عن الموضوع.

مركز معايا؟ شوف شرطين جملة الموضوع الناجحة:
أولاً: Not too general — ما تكونش عامة أوي.
مثال غلط: Technology is important. التكنولوجيا مهمة. ليه غلط؟ ما بتقولش ليه ولا إزاي مهمة!
المثال الصح: Technology helps university students access information and collaborate on academic projects. التكنولوجيا بتساعد طلاب الجامعة يوصلوا للمعلومات ويتعاونوا في المشاريع.
فين الـ Topic؟ Technology. وفين الـ Controlling idea؟ Helps university students access information and collaborate! برافو عليك.

ثانياً: Not too specific — ما تكونش ضيقة أوي.
مثال غلط: Studying English vocabulary for twenty minutes every evening helps first-year university students remember five new words each week.
مذاكرة المفردات عشرين دقيقة كل مساء بتساعد طلاب سنة أولى يحفظوا خمس كلمات في الأسبوع. ليه غلط؟ محددة أوي بالوقت والرقم والنشاط، فمش سايبة مساحة نكتب فقرة كاملة!`,
  },
  {
    key: 'p-support',
    lesson: 'paragraph',
    titleAr: 'الجمل الداعمة (Supporting Sentences) وشرط الارتباط',
    text: `تاني جزء: 2. Supporting sentences — الجمل الداعمة.
Supporting sentences explain and develop the topic sentence. من غيرها الفقرة فكرة من غير شرح كافي.
والكاتب بيدعم الفكرة بأربع طرق:
A. Explanation — الشرح والتوضيح.
B. Reasons — الأسباب.
C. Examples — الأمثلة.
D. Facts or evidence — الحقائق والأدلة.
واخد بالك من الملاحظة المهمة؟ Supporting sentences must be relevant to the topic sentence. أي معلومة خارج الموضوع بتضعف الفقرة فوراً. تمام؟`,
  },
  {
    key: 'p-conclude',
    lesson: 'paragraph',
    titleAr: 'جملة الخاتمة (Concluding Sentence) وطرق كتابتها الثلاث',
    text: `تالت جزء: 3. The concluding sentence — جملة الخاتمة.
بتنهي الفقرة وبتقوّي فكرتها الرئيسية. وركز: ما تدخلش فكرة جديدة تماماً، وما تنسخش جملة الموضوع بالحرف!
عندنا تلات طرق:
A. Restate the main idea using different words — إعادة الصياغة بكلمات مختلفة.
Topic sentence: Reading regularly improves students' language skills.
Concluding sentence: Therefore, making reading a habit can help students become more effective language users.
نفس المعنى (القراءة بتحسن اللغة) لكن بكلمات جديدة تماماً!

B. Summarize the main supporting points — تلخيص النقاط الداعمة.
Topic sentence: Preparing meals at home has several advantages.
Concluding sentence: For these reasons, home cooking can save money, provide greater control over ingredients, and encourage healthier eating habits.
جمعت المزايا التلاتة في جملة واحدة: توفير الفلوس، التحكم في المكونات، وأكل صحي!

C. Present a final thought or implication — فكرة ختامية أو نتيجة مترتبة. مثلاً: If students exercise daily, they will carry healthier habits into the rest of their lives. نتيجة طبيعية بدون فكرة غريبة.`,
  },
  {
    key: 'p-model',
    lesson: 'paragraph',
    titleAr: 'تحليل الفقرة النموذجية: أهمية تنظيم الوقت لطلاب الجامعة',
    text: `يلا نطبّق على الفقرة النموذجية: The Importance of Time Management for University Students.
أولاً الـ Topic sentence:
Time management is an essential skill for university students because it helps them balance their academic responsibilities.
تنظيم الوقت مهارة أساسية للطلاب لأنه بيساعدهم يوازنوا بين مسؤولياتهم الأكاديمية. فين الـ Topic؟ Time management. برافو عليك!

ثانياً الـ Supporting sentences:
Students usually have several tasks to complete, including attending lectures, preparing for examinations, and writing assignments. عندهم حضور محاضرات، استعداد للامتحانات، وكتابة واجبات — ده شرح!
By creating a weekly schedule, they can organize these tasks and decide which ones require immediate attention. بجدول أسبوعي بينظموا المهام — ده توضيح للطريقة!
For example, a student who plans ahead can divide a large research assignment into smaller tasks instead of completing everything at the last minute. على سبيل المثال، تقسيم البحث الكبير لمهام صغيرة — واخد بالك؟ ده مثال!
This approach can also reduce unnecessary stress and leave more time for rest and personal activities. وده بيقلل التوتر ويسيب وقت للراحة — دي نتيجة داعمة!

ثالثاً الـ Concluding sentence:
Therefore, effective time management helps university students become more organized and better prepared for academic challenges.
لذلك تنظيم الوقت الفعّال بيخليهم أكتر تنظيماً واستعداداً للتحديات. أعادت الفكرة بكلمات جديدة من غير تكرار حرفي. برافو عليك، كده خلصنا الدرس الأول!`,
  },

  // ==================== LESSON 2: COMMON SENTENCE ERRORS ====================
  {
    key: 'e-fragments',
    lesson: 'errors',
    titleAr: 'الخطأ الأول: الجمل الناقصة (Fragments)',
    text: `خد نفس هادي ويلا نبدأ الدرس التاني: Common Sentence Errors — الأخطاء الشائعة في الجملة.

أول خطأ: 1. Fragments — الجملة الناقصة.
An incomplete sentence presented as if it were complete. بيكون ناقصها فاعل، أو فعل، أو معنى كامل.

مركز معايا؟ شوف أول مثال غلط: Because Sam is healthy. لأن سام بصحة جيدة... وسكتّ! ناقصها معنى كامل.
التصحيح: Because Sam is healthy, he was able to take part in the competition. كده المعنى اكتمل!

تاني مثال غلط: Whether you agree or not. سواء وافقت أو لأ... فين التكملة؟
التصحيح: Whether you agree or not, you should respect other people's opinions. تمام!

تالت مثال غلط: The author, after many years, finally his greatest book.
فين الغلط هنا؟ واخد بالك؟ مفيش فعل رئيسي! نصلحها بفعل زي published أو wrote: The author, after many years, finally published his greatest book. برافو عليك!`,
  },
  {
    key: 'e-runon',
    lesson: 'errors',
    titleAr: 'الخطأ الثاني: الجمل المتلاحقة بلا ترقيم (Run-on Sentences)',
    text: `تاني خطأ: 2. Run-on Sentences — الجمل المتلاحقة.
Two independent clauses combined without any punctuation. جملتين مستقلتين لازقين في بعض من غير ترقيم ولا ربط!
شوف الأمثلة:
I am afraid of that dog it looks scary.
It barked I ran.
Pizza is good tacos are better.
واخد بالك من الملاحظة دي؟ الخطأ مالوش علاقة بطول الجملة! جملة It barked I ran أربع كلمات بس، لكنها Run-on!

نصلحها إزاي؟ بتلات طرق:
a. Add a semi-colon: I am afraid of the dog; it looks scary. فاصلة منقوطة تفصلهم.
b. Add a coordinating conjunction: Pizza is good, but tacos are better. It barked, so I ran. فاصلة مع but أو so.
c. Add a full stop: I am afraid of that dog. It looks scary. نقطة ونعملهم جملتين منفصلتين! تمام؟`,
  },
  {
    key: 'e-comma',
    lesson: 'errors',
    titleAr: 'الخطأ الثالث: وصل الجمل بفاصلة فقط (Comma Splices)',
    text: `تالت خطأ: 3. Comma Splices — الوصل بفاصلة بس.
Two independent clauses combined by a comma only, without a coordinating conjunction.
جملتين كاملتين وبينهم فاصلة لوحدها، والفاصلة أضعف من إنها تمسكهم!
شوف الأمثلة الغلط:
I don't like studying grammar, it's too hard.
I ran, the dog chased me.
The pizza fell on the floor, the carpet is ruined.

التصحيح بتلات طرق:
a. Semi-colon: I don't like studying grammar; it's too hard.
b. Coordinating conjunction: The pizza fell on the floor, and the carpet is ruined.
c. Conjunctive adverb: I ran; therefore, the dog chased me.

واستنى! الاستثناء المهم: الفاصلة لوحدها صح لما تربط dependent clause مع independent clause، زي: Because I ran, the dog chased me. هنا Because I ran تابعة مش مستقلة، فالكوما صح مية في المية! برافو عليك!`,
  },
  {
    key: 'e-parallel',
    lesson: 'errors',
    titleAr: 'الخطأ الرابع: التوازي النحوي (Parallelism)',
    text: `رابع وأخير خطأ: 4. Parallelism — التوازي النحوي.
Matching grammatical structures. لما تعدّد أفكار أو أفعال متشابهة، لازم كلهم ياخدوا نفس الوزن والشكل النحوي!

شوف أول مثال غلط:
My favorite hobbies are drawing, playing baseball, and to watch television.
واخد بالك؟ drawing (gerund), playing (gerund), وفجأة to watch (infinitive)! كسرت التوازي!
الصح: My favorite hobbies are drawing, playing baseball and watching television. كلهم gerund — تمام!

تاني مثال غلط:
She would rather read a book than listening to music.
فين الغلط؟ بعد would rather جه المصدر read، وبعد than جه listening بالـ ing!
الصح: She would rather read a book than listen to music. read قصاد listen — مصدر قصاد مصدر!

برافو عليك! راجعنا بهدوء هيكل الفقرة (Topic, Supporting, Concluding Sentences) والفقرة النموذجية، والأخطاء الأربعة (Fragments, Run-on, Comma Splices, Parallelism). اسمع وعيد براحتك، وبالتوفيق دايماً!`,
  },
];

function getDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  return Number(out) || 0;
}

function toStdWav(inp, out) {
  execFileSync('ffmpeg', ['-y', '-i', inp, '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', out], { stdio: 'ignore' });
}

function saveBase64Audio(b64, outPath) {
  const buf = Buffer.from(b64, 'base64');
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    fs.writeFileSync(outPath, buf);
    return;
  }
  const sr = 24000;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + buf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sr, 24);
  header.writeUInt32LE(sr * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(buf.length, 40);
  fs.writeFileSync(outPath, Buffer.concat([header, buf]));
}

function detectSilences(wavPath) {
  const res = spawnSync(
    'ffmpeg',
    ['-i', wavPath, '-af', 'silencedetect=noise=-32dB:d=0.50', '-f', 'null', '-'],
    { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }
  );
  const silences = [];
  let start = null;
  for (const line of (res.stderr || '').split('\n')) {
    const m1 = line.match(/silence_start:\s*([\d.]+)/);
    if (m1) start = parseFloat(m1[1]);
    const m2 = line.match(/silence_end:\s*([\d.]+)\s*\|\s*silence_duration:\s*([\d.]+)/);
    if (m2 && start !== null) {
      silences.push({ start, end: parseFloat(m2[1]), dur: parseFloat(m2[2]), mid: (start + parseFloat(m2[1])) / 2 });
      start = null;
    }
  }
  return silences;
}

function parseMmSs(str) {
  if (typeof str === 'number') return str;
  const s = String(str || '').trim();
  const parts = s.split(':').map((p) => Number(p));
  if (parts.length === 2 && parts.every(Number.isFinite)) return parts[0] * 60 + parts[1];
  if (parts.length === 3 && parts.every(Number.isFinite)) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return Number(s) || 0;
}

function snapToNearestSilence(targetSec, silences, maxWindow = 5.0) {
  let best = null;
  let bestScore = Infinity;
  for (const s of silences) {
    const dist = Math.abs(s.mid - targetSec);
    if (dist > maxWindow) continue;
    const score = dist - s.dur * 2.0;
    if (score < bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best || { start: targetSec, end: targetSec, mid: targetSec, dur: 0 };
}

async function ensureBatchGenerated() {
  if (fs.existsSync(RAW_BATCH) && fs.statSync(RAW_BATCH).size > 100000) {
    console.log('[skip] cached raw batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
    return;
  }

  const fullText = WRITING_BLOCKS.map((b) => b.text).join('\n\n... ... ...\n\n');
  console.log(`[tts] Total script length: ${fullText.length} chars across ${WRITING_BLOCKS.length} sections`);
  console.log('[tts] Sending 1 SINGLE TTS request to gemini-3.8-flash-lite-tts (Puck, ar-EG)...');

  const r = await audioAi.interactions.create({
    model: 'gemini-3.8-flash-lite-tts',
    input: [
      {
        type: 'text',
        text: fullText,
        annotations: [
          {
            type: 'speech_metadata',
            style:
              'Speak as a calm, patient, warm, encouraging Egyptian Arabic English tutor giving a relaxed one-on-one lesson. Read every English rule, definition, sentence, and example slowly, clearly, and distinctly with crisp international pronunciation. Explain everything warmly and patiently in natural Egyptian Arabic, giving gentle emphasis on interactive check-ins like واخد بالك، مركز معايا، تمام، برافو عليك. Pause naturally for 2 seconds whenever you see ellipses (... ... ...). Never rush.',
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [{ language: 'ar-EG', voice: 'Puck' }],
    },
    store: false,
  });

  const data = r?.output_audio?.data;
  if (!data) throw new Error('Empty output_audio.data');
  saveBase64Audio(data, RAW_BATCH);
  console.log('[tts] SAVED master batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
}

async function analyzeBoundariesWithGemini(totalDur) {
  const checkMp3 = path.join(TMP_DIR, 'check.mp3');
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-codec:a', 'libmp3lame', '-b:a', '24k', '-ar', '16000', '-ac', '1', checkMp3],
    { stdio: 'ignore' }
  );
  const b64 = fs.readFileSync(checkMp3).toString('base64');
  const totalMm = Math.floor(totalDur / 60);
  const totalSs = Math.floor(totalDur % 60);
  const totalStr = `${totalMm}:${String(totalSs).padStart(2, '0')}`;

  const res = await audioAi.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    config: {
      responseMimeType: 'application/json',
    },
    contents: [
      {
        role: 'user',
        parts: [
          { inlineData: { mimeType: 'audio/mp3', data: b64 } },
          {
            text: `Listen carefully to this Arabic/English tutoring audio. Its EXACT total duration is ${totalStr}.
Return JSON ONLY with exact "MM:SS" strings for where each section STARTS (strictly increasing, all less than ${totalStr}):
{
  "sections": [
    { "key": "p-intro", "start": "0:00" },
    { "key": "p-parts-topic", "start": "MM:SS" },
    { "key": "p-support", "start": "MM:SS" },
    { "key": "p-conclude", "start": "MM:SS" },
    { "key": "p-model", "start": "MM:SS" },
    { "key": "e-fragments", "start": "MM:SS" },
    { "key": "e-runon", "start": "MM:SS" },
    { "key": "e-comma", "start": "MM:SS" },
    { "key": "e-parallel", "start": "MM:SS" }
  ]
}
Exact Arabic/English spoken cues:
- "p-intro": beginning ("أهلاً بيك يا بطل")
- "p-parts-topic": "ممتاز! الفقرة الأكاديمية بتتكون من تلات أجزاء رئيسية"
- "p-support": "تاني جزء: 2. Supporting sentences"
- "p-conclude": "تالت جزء: 3. The concluding sentence"
- "p-model": "يلا نطبّق على الفقرة النموذجية"
- "e-fragments": "خد نفس هادي ويلا نبدأ الدرس التاني: Common Sentence Errors"
- "e-runon": "تاني خطأ: 2. Run-on Sentences"
- "e-comma": "تالت خطأ: 3. Comma Splices"
- "e-parallel": "رابع وأخير خطأ: 4. Parallelism"
Use strict MM:SS format (e.g. "3:45", "6:12"). Double check that every timestamp is strictly less than ${totalStr}.`,
          },
        ],
      },
    ],
  });
  const raw = (res.text || '').replace(/```json|```/g, '').trim();
  console.log('[analyze] raw:', raw);
  return JSON.parse(raw);
}

async function main() {
  if (process.argv.includes('--dry-run')) {
    const fullText = WRITING_BLOCKS.map((b) => b.text).join('\n\n... ... ...\n\n');
    console.log(`Dry run OK. ${WRITING_BLOCKS.length} sections, ${fullText.length} chars.`);
    for (const b of WRITING_BLOCKS) {
      console.log(`  - ${b.key.padEnd(14)} (${b.lesson}) ${b.text.length} chars`);
    }
    return;
  }

  await ensureBatchGenerated();
  toStdWav(RAW_BATCH, STD_BATCH);
  const totalDur = getDurationSec(STD_BATCH);
  const silences = detectSilences(STD_BATCH);
  console.log(`Master batch duration: ${totalDur.toFixed(2)}s (${(totalDur / 60).toFixed(2)} min), silences >=0.50s: ${silences.length}`);

  const analysisPath = path.join(TMP_DIR, 'analysis.json');
  let analysis = null;
  if (fs.existsSync(analysisPath)) {
    analysis = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
  } else {
    console.log('[analyze] Detecting exact MM:SS boundaries via gemini-3.5-flash-lite...');
    analysis = await analyzeBoundariesWithGemini(totalDur);
    fs.writeFileSync(analysisPath, JSON.stringify(analysis, null, 2));
  }
  console.log('Analysis:', JSON.stringify(analysis, null, 2));

  // Validate & fallback proportionally ONLY for any invalid/non-monotonic timestamp
  const weights = WRITING_BLOCKS.map((b) => b.text.length);
  const totalW = weights.reduce((a, b) => a + b, 0);
  const propStarts = [];
  let accW = 0;
  for (let i = 0; i < WRITING_BLOCKS.length; i++) {
    propStarts.push((accW / totalW) * totalDur);
    accW += weights[i];
  }

  const rawStarts = WRITING_BLOCKS.map((b, i) => {
    if (i === 0) return { key: b.key, est: 0, start: 0, end: 0, sec: 0, dur: 0, source: 'start' };
    const found = (analysis.sections || []).find((s) => s.key === b.key);
    let est = found ? parseMmSs(found.start) : propStarts[i];
    let source = found ? 'gemini' : 'prop';
    if (!Number.isFinite(est) || est <= 5 || est >= totalDur - 5) {
      est = propStarts[i];
      source = 'prop-clamped';
    }
    const snapped = snapToNearestSilence(est, silences, 6.0);
    return { key: b.key, est: +est.toFixed(2), start: snapped.start, end: snapped.end, sec: snapped.end, dur: snapped.dur, source };
  });

  // Enforce monotonic order just in case
  for (let i = 1; i < rawStarts.length; i++) {
    if (rawStarts[i].sec <= rawStarts[i - 1].sec + 8) {
      const fallbackEst = propStarts[i];
      const snapped = snapToNearestSilence(fallbackEst, silences, 8.0);
      if (snapped.end > rawStarts[i - 1].sec + 8 && snapped.end < totalDur - 5) {
        rawStarts[i] = { key: rawStarts[i].key, est: +fallbackEst.toFixed(2), start: snapped.start, end: snapped.end, sec: snapped.end, dur: snapped.dur, source: 'prop-monotonic' };
      }
    }
  }
  console.log('Snapped boundaries:', JSON.stringify(rawStarts, null, 2));

  if (process.argv.includes('--inspect-only')) return;

  const splitIdx = WRITING_BLOCKS.findIndex((b) => b.key === 'e-fragments');
  const splitInfo = rawStarts[splitIdx];
  const pEnd = Math.min(totalDur, (splitInfo.start ?? splitInfo.sec) + 0.15);
  const eStart = Math.max(0, (splitInfo.end ?? splitInfo.sec) - 0.15);

  const pWav = path.join(TMP_DIR, 'paragraph-raw.wav');
  const eWav = path.join(TMP_DIR, 'errors-raw.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-ss', '0', '-to', pEnd.toFixed(3), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', pWav],
    { stdio: 'ignore' }
  );
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-ss', eStart.toFixed(3), '-to', totalDur.toFixed(3), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', eWav],
    { stdio: 'ignore' }
  );

  // Encode BOTH final MP3 files at 32 kbps CBR mono 24 kHz
  execFileSync(
    'ffmpeg',
    ['-y', '-i', pWav, '-codec:a', 'libmp3lame', '-b:a', '32k', '-ar', '24000', '-ac', '1', PARAGRAPH_MP3],
    { stdio: 'ignore' }
  );
  execFileSync(
    'ffmpeg',
    ['-y', '-i', eWav, '-codec:a', 'libmp3lame', '-b:a', '32k', '-ar', '24000', '-ac', '1', ERRORS_MP3],
    { stdio: 'ignore' }
  );

  const pDur = getDurationSec(PARAGRAPH_MP3);
  const eDur = getDurationSec(ERRORS_MP3);

  const pBlocks = WRITING_BLOCKS.slice(0, splitIdx);
  const eBlocks = WRITING_BLOCKS.slice(splitIdx);

  const paragraphSections = pBlocks.map((b, i) => {
    const startSec = i === 0 ? 0 : +rawStarts[i].sec.toFixed(2);
    const endSec = i === pBlocks.length - 1 ? +pDur.toFixed(2) : +(rawStarts[i + 1].start ?? rawStarts[i + 1].sec).toFixed(2);
    return { key: b.key, titleAr: b.titleAr, startSec, endSec: Math.max(startSec + 1, Math.min(+pDur.toFixed(2), endSec)) };
  });

  const errorsSections = eBlocks.map((b, i) => {
    const globalIdx = splitIdx + i;
    const startSec = i === 0 ? 0 : +Math.max(0, rawStarts[globalIdx].sec - eStart).toFixed(2);
    const nextEnd =
      i === eBlocks.length - 1
        ? +eDur.toFixed(2)
        : +Math.max(0, (rawStarts[globalIdx + 1].start ?? rawStarts[globalIdx + 1].sec) - eStart).toFixed(2);
    return { key: b.key, titleAr: b.titleAr, startSec, endSec: Math.max(startSec + 1, Math.min(+eDur.toFixed(2), nextEnd)) };
  });

  const timings = {
    sourceMasterDurationSec: +totalDur.toFixed(2),
    ttsRequestsUsed: 1,
    lessons: {
      paragraph: {
        audioPath: '/media/political-economy/writing-paragraph-full.mp3',
        totalDurationSec: +pDur.toFixed(2),
        sections: paragraphSections,
      },
      errors: {
        audioPath: '/media/political-economy/writing-errors-full.mp3',
        totalDurationSec: +eDur.toFixed(2),
        sections: errorsSections,
      },
    },
  };

  fs.writeFileSync(TIMINGS_PATH, JSON.stringify(timings, null, 2) + '\n');
  console.log(`LESSON 1 READY: ${PARAGRAPH_MP3} (${pDur.toFixed(2)}s, ${(fs.statSync(PARAGRAPH_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`LESSON 2 READY: ${ERRORS_MP3} (${eDur.toFixed(2)}s, ${(fs.statSync(ERRORS_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`TIMINGS SAVED: ${TIMINGS_PATH}`);
}

main().catch((err) => {
  console.error('FAILED:', String(err?.message || err).slice(0, 800));
  process.exit(1);
});
