import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_unit2_audio');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyUnit2Timings.json');
const CHIME_SOFT = path.resolve('public/media/quran-podcasts/transition-chime.mp3');
const CHIME_TERM = path.resolve('public/media/quran-podcasts/transition-module.mp3');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is missing');
  process.exit(1);
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

const TERMS = [
  {
    id: 'de-escalation',
    term: 'De-escalation',
    readingText:
      'Term one, Unit two. De-escalation. ... Deliberate political, diplomatic, or military steps taken to reduce tension and prevent a crisis from turning into wider armed conflict. ... Repeat after me: ... De-escalation. ... Steps taken to reduce tension.',
    readingLines: [
      { speaker: 'القراءة', text: 'De-escalation.' },
      { speaker: 'القراءة', text: 'Deliberate political, diplomatic, or military steps taken to reduce tension and prevent a crisis from turning into wider armed conflict.' },
      { speaker: 'القراءة', text: 'ردّد معي: De-escalation — steps taken to reduce tension.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostM', display: 'الشاب', text: 'أهلاً بيكم في الوحدة التانية من قاموس السياسة والاقتصاد! وأول مصطلح معانا هو De-escalation — خفض التصعيد. يعني خطوات مقصودة political, diplomatic, or military steps لتقليل التوتر reduce tension ومنع تحوّل الأزمة لصراع مسلح أوسع.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'In simple English, de-escalation means cooling things down before a crisis gets out of control. ولاحظوا كلمة deliberate يعني مقصودة ومدروسة، وwider armed conflict يعني صراع مسلح أوسع نطاقاً.' },
      { speaker: 'HostM', display: 'الشاب', text: 'تعالوا نفصّل مشتقات العائلة دي لأنها بتظهر في الأخبار كل يوم: الفعل escalate يعني يصعّد أو يتفاقم — وبتتقال اقتصادياً كمان زي escalating prices أسعار متصاعدة! والاسم escalation تصعيد، وعكسها de-escalate يخفض التصعيد وde-escalation خفض التصعيد.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'وكمان كلمة tension توتر، وجمعها tensions توترات — زي regional tensions توترات إقليمية أو trade tensions توترات تجارية بين الاقتصادات الكبرى! وعندنا preventive وقائي من الفعل prevent يمنع.' },
      { speaker: 'HostM', display: 'الشاب', text: 'في النطق والاستريس ركّز جداً: dee-es-ca-LA-tion، الضغطة الأساسية قبل tion، وكمان حرفَي الـ e بين de وescalation مش بيتدمجوا، قولهم بوضوح: dee-es-ca-LA-tion. وفي الكلام المتصل: turning into بتتقال متصلة وسلسة!' },
      { speaker: 'HostF', display: 'الفتاة', text: 'ونصيحة للتقارير الصحفية: دايماً استخدم الفعل call for de-escalation أو urge de-escalation، وممكن تذكر de-escalation talks يعني محادثات خفض التصعيد. ردّد الجملة دي بصوت واضح: Diplomats called for urgent de-escalation to ease regional tensions.' },
    ],
    repeatCloseCue: 'ردّد: Diplomats called for urgent de-escalation to ease regional tensions.',
    repeatPauseSec: 3.0,
  },
  {
    id: 'humanitarian-corridor',
    term: 'Humanitarian corridor',
    readingText:
      'Term two. Humanitarian corridor. ... A designated, temporary safe passage allowing civilians to evacuate conflict zones and enabling food, water, and medical supplies to enter safely. ... Repeat after me: ... Humanitarian corridor. ... Temporary safe passage.',
    readingLines: [
      { speaker: 'القراءة', text: 'Humanitarian corridor.' },
      { speaker: 'القراءة', text: 'A designated, temporary safe passage allowing civilians to evacuate conflict zones and enabling food, water, and medical supplies to enter safely.' },
      { speaker: 'القراءة', text: 'ردّد معي: Humanitarian corridor — temporary safe passage.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostF', display: 'الفتاة', text: 'المصطلح التاني مرتبط مباشرةً بحماية المدنيين والإغاثة: Humanitarian corridor — ممر إنساني. يعني a designated, temporary safe passage ممر آمن ومؤقت ومحدد، بيسمح للمدنيين بإخلاء مناطق النزاع evacuate conflict zones وإدخال الغذاء والماء والإمدادات الطبية بأمان.' },
      { speaker: 'HostM', display: 'الشاب', text: 'In plain English, it is a safe route agreed upon during fighting so civilians can leave safely and emergency aid can arrive. وخدوا بالكم إن الممر ده بيكون designated يعني مخصّص ومحدد بالخريطة والتوقيت.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'ندخل على المشتقات المهمة: الفعل evacuate يعني يُخلي أو يجلي السكان، والاسم evacuation عملية إخلاء، وevacuee شخص مُخلى أو تم إجلاؤه. وكمان civilian مدني كاسم أو صفة زي civilian infrastructure البنية التحتية المدنية.' },
      { speaker: 'HostM', display: 'الشاب', text: 'وكلمة supplies إمدادات أو مستلزمات، هتسمعوها في الاقتصاد كمان زي supply chains سلاسل الإمداد وmedical supplies الإمدادات الطبية! والفعل designate يخصّص أو يعيّن، ومشتقها designation تخصيص أو تصنيف رسمي.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'في النطق والاستريس: hu-man-i-TAR-i-an، الضغطة على TAR، وكلمة COR-ri-dor على أول مقطع بوضوح مش cor-ri-DOR! وكلمة e-VAC-u-ate الضغطة على VAC. وفي الكلام المتصل: safe passage اربطها بسلاسة، وto enter بتتقال بحركة خفيفة.' },
      { speaker: 'HostM', display: 'الشاب', text: 'مهنياً في البيانات الرسمية بنقول open a humanitarian corridor أو secure a humanitarian corridor مش make a corridor! يلا ردّد معايا: Both sides agreed to open a humanitarian corridor for civilians.' },
    ],
    repeatCloseCue: 'ردّد: Both sides agreed to open a humanitarian corridor for civilians.',
    repeatPauseSec: 3.0,
  },
  {
    id: 'reconstruction',
    term: 'Reconstruction',
    readingText:
      'Term three. Reconstruction. ... The long-term process of rebuilding destroyed infrastructure, housing, public services, and economic institutions after armed conflict or a major disaster. ... Repeat after me: ... Reconstruction. ... Rebuilding destroyed infrastructure.',
    readingLines: [
      { speaker: 'القراءة', text: 'Reconstruction.' },
      { speaker: 'القراءة', text: 'The long-term process of rebuilding destroyed infrastructure, housing, public services, and economic institutions after armed conflict or a major disaster.' },
      { speaker: 'القراءة', text: 'ردّد معي: Reconstruction — rebuilding destroyed infrastructure.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostM', display: 'الشاب', text: 'بعد ما تهدأ الأزمة وتوصل المساعدات، بتبدأ المرحلة الأكبر: Reconstruction — إعادة الإعمار. وهي عملية طويلة الأمد لإعادة بناء البنية التحتية المدمرة destroyed infrastructure والمساكن والخدمات العامة والمؤسسات الاقتصادية بعد النزاع أو الكوارث الكبرى.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'In simple English, reconstruction is rebuilding roads, schools, hospitals, and the economy after a war or major disaster. لاحظوا إن كلمة infrastructure مش مباني وبس، دي تشمل الكهرباء والمياه والطرق والاتصالات!' },
      { speaker: 'HostM', display: 'الشاب', text: 'مشتقات كلمة reconstruction كنز لغوي: construct يبني أو يشيّد، construction البناء والتشييد — وبتظهر كتير في الاقتصاد زي construction sector قطاع التشييد! وreconstruct يعيد بناء، وconstructive بنّاء زي constructive dialogue حوار بنّاء.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'وكمان institution مؤسسة، زي financial institutions المؤسسات المالية، والصفة institutional مؤسسي زي institutional reform الإصلاح المؤسسي! ومعاها disaster كارثة، وdisastrous كارثي، وhousing قطاع الإسكان.' },
      { speaker: 'HostM', display: 'الشاب', text: 'في النطق والاستريس: re-con-STRUC-tion الضغطة قبل tion دايماً، وكلمة IN-fra-struc-ture على أول مقطع مش infra-STRUC-ture! وكلمة in-sti-TU-tions الضغطة على TU. وفي الكلام المتصل: after armed conflict اربط r مع a بسلاسة.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'في المؤتمرات الدولية هتسمع دايماً المصطلح المعتمد post-conflict reconstruction يعني إعادة الإعمار بعد النزاع، وdonor conference مؤتمر المانحين. ردّد ورايا الجملة دي: Donors pledged billions for post-conflict reconstruction.' },
    ],
    repeatCloseCue: 'ردّد: Donors pledged billions for post-conflict reconstruction.',
    repeatPauseSec: 3.0,
  },
  {
    id: 'concessional-financing',
    term: 'Concessional financing',
    readingText:
      'Term four. Concessional financing. ... Loans or financial support offered on more generous terms than market rates, featuring lower interest rates and longer grace or repayment periods. ... Repeat after me: ... Concessional financing. ... Lower interest rates.',
    readingLines: [
      { speaker: 'القراءة', text: 'Concessional financing.' },
      { speaker: 'القراءة', text: 'Loans or financial support offered on more generous terms than market rates, featuring lower interest rates and longer grace or repayment periods.' },
      { speaker: 'القراءة', text: 'ردّد معي: Concessional financing — lower interest rates.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostF', display: 'الفتاة', text: 'طيب إعادة الإعمار بتحتاج فلوس كتير، فبيظهر المصطلح الاقتصادي المهم ده: Concessional financing — التمويل الميسّر. يعني قروض أو دعم مالي loans or financial support بشروط أكتر سخاءً من أسعار السوق العادية، بفائدة أقل lower interest rates وفترات سماح وسداد أطول!' },
      { speaker: 'HostM', display: 'الشاب', text: 'In plain English, it is money lent on easier terms than normal bank loans, with lower interest and more time to pay back. وعبارة grace period معناها فترة السماح قبل ما يبدأ سداد أصل القرض.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'تعالوا نفكّك المشتقات لأنها أساسية في تقارير البنك الدولي وصندوق النقد: الفعل finance يموّل، financing تمويل، financial مالي. أما concession فلها معنيان: امتياز أو تنازل! ففي الاقتصاد concessional يعني ميسّر، وفي السياسة make a concession يعني يقدّم تنازلاً تفاوضياً.' },
      { speaker: 'HostM', display: 'الشاب', text: 'وعندنا interest rate سعر الفائدة، وrepay يسدّد، والاسم repayment السداد، وكلمة generous سخي أو ميسّر لما تيجي مع شروط القروض! وعكس التمويل الميسّر هو commercial financing التمويل التجاري بأسعار السوق.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'في النطق والاستريس انتبهوا: con-CES-sion-al بتتنطق بصوت sh ناعم /ʃ/ والضغطة على CES. وكلمة fi-NAN-cing الضغطة على NAN (وممكن FI-nancing في الأمريكية). وفي الكلام المتصل: terms than market rates، وlonger grace period.' },
      { speaker: 'HostM', display: 'الشاب', text: 'نصيحة لطلبة الاقتصاد: دايماً وضّح الفرق بين grants المنح اللي مش بتترد، وconcessional loans القروض الميسّرة اللي بتترد بشروط سهلة! ردّد الجملة دي: Developing nations rely on concessional financing to rebuild infrastructure.' },
    ],
    repeatCloseCue: 'ردّد: Developing nations rely on concessional financing to rebuild infrastructure.',
    repeatPauseSec: 3.0,
  },
  {
    id: 'debt-relief',
    term: 'Debt relief',
    readingText:
      'Term five. Debt relief. ... The partial or full reduction, restructuring, or cancellation of a country’s sovereign debt to ease economic pressure and free up funds for recovery. ... Repeat after me: ... Debt relief. ... Ease economic pressure.',
    readingLines: [
      { speaker: 'القراءة', text: 'Debt relief.' },
      { speaker: 'القراءة', text: 'The partial or full reduction, restructuring, or cancellation of a country’s sovereign debt to ease economic pressure and free up funds for recovery.' },
      { speaker: 'القراءة', text: 'ردّد معي: Debt relief — ease economic pressure.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostM', display: 'الشاب', text: 'ونختم الوحدة التانية بمصطلح اقتصادي محوري جداً: Debt relief — تخفيف أعباء الديون. يعني خفض جزئي أو كلي partial or full reduction، أو إعادة هيكلة restructuring، أو إلغاء cancellation للديون السيادية sovereign debt عشان نخفف الضغط الاقتصادي ونوفّر تمويل للتعافي!' },
      { speaker: 'HostF', display: 'الفتاة', text: 'In simple English, debt relief means reducing or canceling part of what a country owes so it can spend more on health, schools, and recovery. وعبارة free up funds معناها إتاحة أو تحرير أموال كانت محبوسة لخدمة الدين.' },
      { speaker: 'HostM', display: 'الشاب', text: 'مشتقات المصطلح مهمة جداً في الأخبار الاقتصادية: sovereign debt الدَّين السيادي، debtor دولة أو جهة مدينة، creditor دائن أو مقرض. وعندنا restructure يعيد هيكلة، وdebt restructuring إعادة هيكلة الديون — وده غير default اللي معناه تعثّر أو تخلف عن السداد!' },
      { speaker: 'HostF', display: 'الفتاة', text: 'وكمان relief بتعني تخفيف في الاقتصاد زي debt relief أو tax relief إعفاء ضريبي، وفي السياسة والإغاثة بتعني إغاثة زي humanitarian relief! والفعل relieve يخفف، وpartial جزئي عكسها full أو complete كلي، وrecovery تعافٍ اقتصادي.' },
      { speaker: 'HostM', display: 'الشاب', text: 'أشهر غلطة نطق في الاقتصاد كله: حرف b في كلمة debt صامت تماماً! بنقولها DET مش deb-t! وكمان في debtor حرف b صامت: DET-er! وre-LIEF الضغطة على المقطع التاني، وSOV-er-eign الـ g صامتة.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'مهنياً في البيانات الرسمية استخدم تعبيرات دقيقة زي negotiate debt relief أو qualify for debt relief. يلا اختموا الوحدة التانية بترديد الجملة دي بثقة: Creditors agreed on debt relief to free up funds for economic recovery.' },
    ],
    repeatCloseCue: 'ردّد: Creditors agreed on debt relief to free up funds for economic recovery.',
    repeatPauseSec: 3.2,
  },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getDurationSec(filePath) {
  const out = execFileSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    filePath,
  ], { encoding: 'utf8' }).trim();
  const num = Number(out);
  return Number.isFinite(num) ? num : 0;
}

function convertToStandardWav(inputPath, outWavPath) {
  execFileSync('ffmpeg', [
    '-y',
    '-i', inputPath,
    '-ar', '24000',
    '-ac', '1',
    '-sample_fmt', 's16',
    outWavPath,
  ], { stdio: 'ignore' });
}

function makeSilenceWav(durationSec, outWavPath) {
  execFileSync('ffmpeg', [
    '-y',
    '-f', 'lavfi',
    '-i', 'anullsrc=r=24000:cl=mono',
    '-t', String(durationSec),
    '-sample_fmt', 's16',
    outWavPath,
  ], { stdio: 'ignore' });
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

async function generateReadingWav(term) {
  const outWav = path.join(TMP_DIR, `${term.id}-reading.wav`);
  if (fs.existsSync(outWav) && fs.statSync(outWav).size > 2000) {
    console.log(`[skip] reading ${term.id}`);
    return outWav;
  }

  console.log(`[tts] reading ${term.id}...`);
  const style =
    'Speak as a vivid, calm, authoritative international news broadcaster and English professor. Read slowly, clearly, and warmly with natural pauses at ellipses so Political Science students can absorb pronunciation and word stress.';

  const maxAttempts = 4;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: term.readingText,
            annotations: [{ type: 'speech_metadata', style }],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ language: 'en-US', voice: 'Charon' }],
        },
        store: false,
      });

      const audioData = interaction?.output_audio?.data;
      if (!audioData) throw new Error('Empty output_audio.data');
      const rawPath = path.join(TMP_DIR, `${term.id}-reading-raw.wav`);
      saveBase64Audio(audioData, rawPath);
      convertToStandardWav(rawPath, outWav);
      console.log(`  OK (${getDurationSec(outWav).toFixed(2)}s)`);
      return outWav;
    } catch (err) {
      const msg = String(err?.message || err);
      const is429 = /429|Rate limit|RESOURCE_EXHAUSTED|quota/i.test(msg);
      console.warn(`  reading attempt ${attempt} failed:`, msg.slice(0, 220));
      if (attempt < maxAttempts) await sleep(is429 ? 25000 : 2500 * attempt);
      else throw err;
    }
  }
}

async function generateDialogueWav(term) {
  const outWav = path.join(TMP_DIR, `${term.id}-dialogue.wav`);
  if (fs.existsSync(outWav) && fs.statSync(outWav).size > 2000) {
    console.log(`[skip] dialogue ${term.id}`);
    return outWav;
  }

  console.log(`[tts] dialogue ${term.id}...`);
  const inputBlocks = term.dialogue.map((line) => ({
    type: 'text',
    text: `${line.speaker}: ${line.text}`,
    annotations: [
      {
        type: 'speech_metadata',
        speaker: line.speaker,
        style:
          line.speaker === 'HostM'
            ? 'Warm, energetic, encouraging Egyptian Arabic male educator explaining political and economic terms naturally in Egyptian colloquial Arabic, switching smoothly to crisp clear English pronunciation for every English word and phrase. Never mention any personal name.'
            : 'Bright, friendly, articulate Egyptian Arabic female educator explaining political and economic terms naturally in Egyptian colloquial Arabic, switching smoothly to crisp clear English pronunciation for every English word and phrase. Never mention any personal name.',
      },
    ],
  }));

  const maxAttempts = 4;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-tts',
        input: inputBlocks,
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: {
            speakers: [
              { speaker: 'HostM', voice: 'Puck' },
              { speaker: 'HostF', voice: 'Kore' },
            ],
          },
        },
        store: false,
      });

      const audioData = interaction?.output_audio?.data;
      if (!audioData) throw new Error('Empty output_audio.data from flash-tts');
      const rawPath = path.join(TMP_DIR, `${term.id}-dialogue-raw.wav`);
      saveBase64Audio(audioData, rawPath);
      convertToStandardWav(rawPath, outWav);
      console.log(`  OK (${getDurationSec(outWav).toFixed(2)}s)`);
      return outWav;
    } catch (err) {
      const msg = String(err?.message || err);
      const is429 = /429|Rate limit|RESOURCE_EXHAUSTED|quota/i.test(msg);
      console.warn(`  dialogue attempt ${attempt} failed:`, msg.slice(0, 220));
      if (attempt < maxAttempts) await sleep(is429 ? 25000 : 3000 * attempt);
      else throw err;
    }
  }
}

function distributeLineTimings(lines, blockStart, blockEnd) {
  const totalDur = Math.max(0.1, blockEnd - blockStart);
  const weights = lines.map((l) => Math.max(18, l.text.length) + 18);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let cursor = blockStart;
  return lines.map((line, i) => {
    const dur = (weights[i] / totalWeight) * totalDur;
    const startSec = Number(cursor.toFixed(2));
    cursor += dur;
    const endSec = Number(Math.min(blockEnd, cursor).toFixed(2));
    return {
      speaker: line.display || line.speaker,
      text: line.text,
      isRepeatCue: Boolean(line.isRepeatCue),
      repeatPauseSec: line.repeatPauseSec || 0,
      startSec,
      endSec,
    };
  });
}

function updateQuizClipTimings(timings) {
  const quizzesPath = path.resolve('src/data/quizzesData.ts');
  if (!fs.existsSync(quizzesPath)) return;
  const map = [
    { id: 'pe2-ls-1', termId: 'de-escalation', windowSec: 8.0 },
    { id: 'pe2-ls-2', termId: 'humanitarian-corridor', windowSec: 8.0 },
    { id: 'pe2-ls-3', termId: 'reconstruction', windowSec: 8.0 },
    { id: 'pe2-ls-4', termId: 'concessional-financing', windowSec: 8.5 },
    { id: 'pe2-ls-5', termId: 'debt-relief', windowSec: 8.0 },
  ];
  let content = fs.readFileSync(quizzesPath, 'utf8');
  let changed = false;
  for (const item of map) {
    const t = timings.terms[item.termId];
    if (!t) continue;
    const start = Number(t.readingStartSec.toFixed(2));
    const end = Number((t.readingStartSec + item.windowSec).toFixed(2));
    const re = new RegExp(
      `(id:\\s*'${item.id}'[\\s\\S]*?clipStart:\\s*)[0-9.]+(,[\\s\\S]*?clipEnd:\\s*)[0-9.]+`
    );
    const next = content.replace(re, `$1${start}$2${end}`);
    if (next !== content) {
      content = next;
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(quizzesPath, content);
    console.log('[synced] Updated Unit 2 listening clip timestamps in src/data/quizzesData.ts');
  }
}

async function main() {
  const chimeSoftWav = path.join(TMP_DIR, 'chime-soft.wav');
  const chimeTermWav = path.join(TMP_DIR, 'chime-term.wav');
  const silShort = path.join(TMP_DIR, 'sil-0.6.wav');
  const silMid = path.join(TMP_DIR, 'sil-2.6.wav');
  const silLong = path.join(TMP_DIR, 'sil-3.0.wav');

  convertToStandardWav(CHIME_SOFT, chimeSoftWav);
  convertToStandardWav(CHIME_TERM, chimeTermWav);
  makeSilenceWav(0.6, silShort);
  makeSilenceWav(2.6, silMid);
  makeSilenceWav(3.0, silLong);

  const chimeSoftDur = getDurationSec(chimeSoftWav);
  const chimeTermDur = getDurationSec(chimeTermWav);

  const concatParts = [];
  const timings = {
    audioPath: '/media/political-economy/unit2-full.mp3',
    totalDurationSec: 0,
    terms: {},
    allLines: [],
  };

  let cursor = 0;

  for (let i = 0; i < TERMS.length; i++) {
    const term = TERMS[i];
    const readWav = await generateReadingWav(term);
    await sleep(600);
    const dialWav = await generateDialogueWav(term);
    await sleep(600);

    const readDur = getDurationSec(readWav);
    const dialDur = getDurationSec(dialWav);

    const termStartSec = Number(cursor.toFixed(2));

    // 1. Reading block
    concatParts.push(readWav);
    const readingStartSec = cursor;
    const readingEndSec = cursor + readDur;
    const readingTimed = distributeLineTimings(term.readingLines, readingStartSec, readingEndSec);
    cursor = readingEndSec;

    // 2. Real repeat silence after reading (2.6s) + soft chime + short gap
    concatParts.push(silMid);
    cursor += 2.6;
    concatParts.push(chimeSoftWav);
    cursor += chimeSoftDur;
    concatParts.push(silShort);
    cursor += 0.6;

    // 3. Dialogue block
    concatParts.push(dialWav);
    const dialogueStartSec = cursor;
    const dialogueEndSec = cursor + dialDur;
    const dialogueTimed = distributeLineTimings(term.dialogue, dialogueStartSec, dialogueEndSec);
    cursor = dialogueEndSec;

    // 4. Repeat-after-me silence at end of dialogue (3.0s)
    const repeatStartSec = Number(cursor.toFixed(2));
    concatParts.push(silLong);
    cursor += 3.0;
    const repeatEndSec = Number(cursor.toFixed(2));

    const termLines = [
      ...readingTimed.map((l) => ({ ...l, termId: term.id, phase: 'reading' })),
      ...dialogueTimed.map((l) => ({ ...l, termId: term.id, phase: 'dialogue' })),
      {
        speaker: 'تدريب الترديد',
        text: term.repeatCloseCue,
        isRepeatCue: true,
        repeatPauseSec: 3.0,
        startSec: repeatStartSec,
        endSec: repeatEndSec,
        termId: term.id,
        phase: 'repeat',
      },
    ];

    const termEndSec = Number(cursor.toFixed(2));
    timings.terms[term.id] = {
      startSec: termStartSec,
      endSec: termEndSec,
      readingStartSec: Number(readingStartSec.toFixed(2)),
      readingEndSec: Number(readingEndSec.toFixed(2)),
      dialogueStartSec: Number(dialogueStartSec.toFixed(2)),
      dialogueEndSec: Number(dialogueEndSec.toFixed(2)),
      questionTriggerSec: repeatEndSec,
      lines: termLines,
    };
    timings.allLines.push(...termLines);

    // 5. Term transition chime between terms (except after last)
    if (i < TERMS.length - 1) {
      concatParts.push(chimeTermWav);
      cursor += chimeTermDur;
      concatParts.push(silShort);
      cursor += 0.6;
    }
  }

  const listFile = path.join(TMP_DIR, 'concat.txt');
  fs.writeFileSync(
    listFile,
    concatParts.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n')
  );

  const combinedWav = path.join(TMP_DIR, 'unit2-full.wav');
  execFileSync('ffmpeg', [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', listFile,
    '-c', 'copy',
    combinedWav,
  ], { stdio: 'ignore' });

  const finalMp3 = path.join(OUT_DIR, 'unit2-full.mp3');
  execFileSync('ffmpeg', [
    '-y',
    '-i', combinedWav,
    '-codec:a', 'libmp3lame',
    '-b:a', '64k',
    '-ar', '24000',
    '-ac', '1',
    finalMp3,
  ], { stdio: 'ignore' });

  const actualDuration = getDurationSec(finalMp3);
  timings.totalDurationSec = Number(actualDuration.toFixed(2));
  fs.writeFileSync(TIMINGS_PATH, JSON.stringify(timings, null, 2));
  updateQuizClipTimings(timings);

  console.log(`\nDONE! Generated ${finalMp3}`);
  console.log(`Size: ${(fs.statSync(finalMp3).size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Duration: ${actualDuration.toFixed(2)}s (${(actualDuration / 60).toFixed(2)} min)`);
}

main().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
