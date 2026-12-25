import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_unit3_audio');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyUnit3Timings.json');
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

// Unit 3 — Terms 12 to 17, strictly starting with the exact wording from the photographed glossary sheet.
const TERMS = [
  {
    id: 'governance',
    term: 'Governance',
    readingText:
      'Unit three, term twelve. Governance. ... The framework of rules, processes, and institutions that determine how power is exercised, decisions are made, and accountability is ensured. ... Repeat after me: ... Governance. ... How power is exercised, decisions are made, and accountability is ensured.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Governance.' },
      {
        speaker: 'نص الورقة',
        text: 'The framework of rules, processes, and institutions that determine how power is exercised, decisions are made, and accountability is ensured.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Governance — how power is exercised and accountability is ensured.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'أهلاً بيكم في الوحدة التالتة من قاموس المصطلحات السياسية والاقتصادية، المصطلحات من اتناشر لسبعتاشر! نبدأ بالمصطلح الاتناشر زي ما في الورقة بالظبط: Governance — الحوكمة. يعني The framework of rules, processes, and institutions that determine how power is exercised, decisions are made, and accountability is ensured.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة المباشرة: إطار القواعد والعمليات والمؤسسات التي تحدد كيفية ممارسة السلطة واتخاذ القرارات وضمان المساءلة. In simple English, governance is how a country or organization is run fairly and transparently.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات الأساسية: govern يحكم أو يدير، government حكومة، governor محافظ أو حاكم، accountable خاضع للمساءلة، وaccountability المساءلة والمحاسبة. وكمان framework إطار عمل، وensure يضمن.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق والاستريس: GOV-er-nance الضغطة على أول مقطع، وac-count-a-BIL-i-ty الضغطة على BIL. وفي التقارير الرسمية هتسمع دايماً good governance الحوكمة الرشيدة وcorporate governance حوكمة الشركات.',
      },
    ],
    repeatCloseCue: 'ردّد: Good governance ensures transparency and accountability.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'two-state-solution',
    term: 'Two-state solution',
    readingText:
      'Term thirteen. Two-state solution. ... A framework for resolving the Israeli-Palestinian conflict by creating two states, Israel and Palestine, with secure borders. ... Repeat after me: ... Two-state solution. ... A framework for resolving the conflict with secure borders.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Two-state solution.' },
      {
        speaker: 'نص الورقة',
        text: 'A framework for resolving the Israeli-Palestinian conflict by creating two states, Israel and Palestine, with secure borders.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Two-state solution — creating two states with secure borders.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح التلتاشر في الورقة هو: Two-state solution — حل الدولتين. والنص الأولي بالظبط: A framework for resolving the Israeli-Palestinian conflict by creating two states, Israel and Palestine, with secure borders.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة الدقيقة: إطار لحل الصراع الإسرائيلي الفلسطيني من خلال إنشاء دولتين، إسرائيل وفلسطين، بحدود آمنة. Notice how the verb resolve means finding a lasting settlement for a conflict.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات والمفردات المرتبطة: resolve يحلّ نزاعاً، resolution حل أو قرار دولي زي UN resolution، state دولة، secure borders حدود آمنة، وframework إطار سياسي أو تفاوضي.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: TWO-state so-LU-tion الضغطة الأساسية قبل tion، وكلمة secure الضغطة على المقطع التاني: se-CURE. وفي البيانات الدبلوماسية بنقول support a two-state solution أو revive the two-state solution.',
      },
    ],
    repeatCloseCue: 'ردّد: Diplomats discussed a framework for the two-state solution with secure borders.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'transitional-administration',
    term: 'Transitional administration',
    readingText:
      'Term fourteen. Transitional administration. ... A temporary authority, sometimes international, that governs a territory after conflict until permanent institutions are established. ... Repeat after me: ... Transitional administration. ... A temporary authority that governs until permanent institutions are established.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Transitional administration.' },
      {
        speaker: 'نص الورقة',
        text: 'A temporary authority, sometimes international, that governs a territory after conflict until permanent institutions are established.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Transitional administration — a temporary authority after conflict.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح الأربعتاشر في الورقة هو: Transitional administration — إدارة انتقالية. ونص الورقة: A temporary authority, sometimes international, that governs a territory after conflict until permanent institutions are established.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'بالعربية: سلطة مؤقتة، تكون أحياناً دولية، تحكم إقليماً بعد النزاع إلى أن يتم تأسيس مؤسسات دائمة. In simple English, it acts as a bridge government while a place recovers and prepares permanent rule.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات المهمة: transition انتقال، transitional انتقالي، administer يدير، administration إدارة، authority سلطة، territory إقليم، وعكس كلمة temporary مؤقت هو permanent دائم.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: tran-ZI-tion-al الضغطة على ZI، وad-min-is-TRA-tion الضغطة قبل tion، وكلمة authority الضغطة على THOR: au-THOR-i-ty. وفي الأخبار بنقول establish a transitional administration.',
      },
    ],
    repeatCloseCue: 'ردّد: A transitional administration governed the territory until permanent institutions were established.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'normalization',
    term: 'Normalization',
    readingText:
      'Term fifteen. Normalization. ... The process of establishing regular diplomatic, political, and economic relations between two states previously hostile. ... Repeat after me: ... Normalization. ... Establishing regular diplomatic, political, and economic relations.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Normalization.' },
      {
        speaker: 'نص الورقة',
        text: 'The process of establishing regular diplomatic, political, and economic relations between two states previously hostile.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Normalization — regular diplomatic, political, and economic relations.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح الخمستاشر في الورقة هو: Normalization — تطبيع. ونصه بالظبط: The process of establishing regular diplomatic, political, and economic relations between two states previously hostile.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: عملية إقامة علاقات دبلوماسية وسياسية واقتصادية منتظمة بين دولتين كانتا معاديتين في السابق. Notice the UK spelling uses s (Normalisation) while the US spelling in the sheet uses z (Normalization).',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات والمفردات: normal عادي، normalize يطبّع، establish يقيم أو يؤسّس، diplomatic relations علاقات دبلوماسية، previously سابقاً، وhostile معادٍ والاسم hostility عداء أو خصومة.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: nor-mal-i-ZA-tion الضغطة الأساسية قبل tion، وكلمة hostile تُنطق HOS-tile في البريطانية أو HOS-tl في الأمريكية، وdiplomatic الضغطة على MAT: dip-lo-MAT-ic.',
      },
    ],
    repeatCloseCue: 'ردّد: Normalization establishes regular diplomatic and economic relations.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'sanctions-relief',
    term: 'Sanctions relief',
    readingText:
      'Term sixteen. Sanctions relief. ... The lifting or easing of economic or political restrictions imposed on a country as part of negotiations. ... Repeat after me: ... Sanctions relief. ... The lifting or easing of economic or political restrictions.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Sanctions relief.' },
      {
        speaker: 'نص الورقة',
        text: 'The lifting or easing of economic or political restrictions imposed on a country as part of negotiations.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Sanctions relief — lifting or easing restrictions imposed on a country.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح الستاشر في الورقة هو: Sanctions relief — تخفيف العقوبات. والتعريف بالنص: The lifting or easing of economic or political restrictions imposed on a country as part of negotiations.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: رفع أو تخفيف القيود الاقتصادية أو السياسية المفروضة على دولة ما كجزء من المفاوضات. Notice the two verbs paired with sanctions: lift يعني يرفع كلياً، وease يعني يخفف تدريجياً.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات المهمة: sanction عقوبة أو يفرض عقوبة، impose يفرض (وimpose sanctions on يفرض عقوبات على)، lift sanctions يرفع العقوبات، ease restrictions يخفف القيود، وnegotiations مفاوضات.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: SANC-tions re-LIEF، حرف c في sanctions يُنطق /k/، وrelief الضغطة على المقطع التاني LIEF، وimposed الضغطة على POSED. ومهنياً نستخدم offer sanctions relief أو negotiate sanctions relief.',
      },
    ],
    repeatCloseCue: 'ردّد: Negotiators discussed gradual sanctions relief as part of the agreement.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'social-safety-nets',
    term: 'Social safety nets',
    readingText:
      'Term seventeen. Social safety nets. ... Programs designed to protect vulnerable groups from poverty or shocks, such as food aid, cash transfers, or unemployment benefits. ... Repeat after me: ... Social safety nets. ... Programs designed to protect vulnerable groups from poverty or shocks.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Social safety nets.' },
      {
        speaker: 'نص الورقة',
        text: 'Programs designed to protect vulnerable groups from poverty or shocks, such as food aid, cash transfers, or unemployment benefits.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Social safety nets — protect vulnerable groups from poverty or shocks.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'ونختم الوحدة التالتة بالمصطلح السبعتاشر زي ما جه في الورقة بالظبط: Social safety nets — شبكات الحماية الاجتماعية. يعني Programs designed to protect vulnerable groups from poverty or shocks, such as food aid, cash transfers, or unemployment benefits.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: برامج مصممة لحماية الفئات الأكثر ضعفاً وهشاشة من الفقر أو الصدمات، مثل المساعدات الغذائية، والتحويلات النقدية، أو إعانات البطالة. In simple English, they stop families from falling into deep poverty during hard times.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المفردات الاقتصادية المهمة في التعريف: vulnerable هشّ أو ضعيف أو أكثر تضرراً، poverty الفقر، economic shocks الصدمات الاقتصادية، food aid مساعدات غذائية، cash transfers تحويلات نقدية، وunemployment benefits إعانات البطالة.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق انتبه لكلمة vulnerable: VUL-ner-a-ble الضغطة على أول مقطع، وunemployment الضغطة على PLOY: un-em-PLOY-ment. وفي تقارير البنك الدولي هتسمع دايماً expand social safety nets يعني توسيع شبكات الحماية الاجتماعية. مبروك، خلّصنا الوحدة التالتة من اتناشر لسبعتاشر!',
      },
    ],
    repeatCloseCue: 'ردّد: Social safety nets protect vulnerable groups from poverty and shocks.',
    repeatPauseSec: 3.0,
  },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  const num = Number(out);
  return Number.isFinite(num) ? num : 0;
}

function convertToStandardWav(inputPath, outWavPath) {
  execFileSync(
    'ffmpeg',
    ['-y', '-i', inputPath, '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', outWavPath],
    { stdio: 'ignore' }
  );
}

function makeSilenceWav(durationSec, outWavPath) {
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(durationSec), '-sample_fmt', 's16', outWavPath],
    { stdio: 'ignore' }
  );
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
    'Speak as a vivid, calm, authoritative international news broadcaster and English professor. Read the exact glossary entry slowly, clearly, and warmly with natural pauses at ellipses so Political Science students can absorb pronunciation and word stress.';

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
    { id: 'pe3-ls-1', termId: 'governance', windowSec: 8.5 },
    { id: 'pe3-ls-2', termId: 'two-state-solution', windowSec: 8.5 },
    { id: 'pe3-ls-3', termId: 'transitional-administration', windowSec: 8.5 },
    { id: 'pe3-ls-4', termId: 'normalization', windowSec: 8.5 },
    { id: 'pe3-ls-5', termId: 'sanctions-relief', windowSec: 8.5 },
    { id: 'pe3-ls-6', termId: 'social-safety-nets', windowSec: 8.5 },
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
    console.log('[synced] Updated Unit 3 listening clip timestamps in src/data/quizzesData.ts');
  }
}

async function main() {
  const chimeSoftWav = path.join(TMP_DIR, 'chime-soft.wav');
  const chimeTermWav = path.join(TMP_DIR, 'chime-term.wav');
  const silShort = path.join(TMP_DIR, 'sil-0.6.wav');
  const silMid = path.join(TMP_DIR, 'sil-2.6.wav');
  const silLong = path.join(TMP_DIR, 'sil-2.8.wav');

  convertToStandardWav(CHIME_SOFT, chimeSoftWav);
  convertToStandardWav(CHIME_TERM, chimeTermWav);
  makeSilenceWav(0.6, silShort);
  makeSilenceWav(2.6, silMid);
  makeSilenceWav(2.8, silLong);

  const chimeSoftDur = getDurationSec(chimeSoftWav);
  const chimeTermDur = getDurationSec(chimeTermWav);

  const concatParts = [];
  const timings = {
    audioPath: '/media/political-economy/unit3-full.mp3',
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

    // 1. Verbatim Reading block
    concatParts.push(readWav);
    const readingStartSec = cursor;
    const readingEndSec = cursor + readDur;
    const readingTimed = distributeLineTimings(term.readingLines, readingStartSec, readingEndSec);
    cursor = readingEndSec;

    // 2. Real repeat silence + soft chime
    concatParts.push(silMid);
    cursor += 2.6;
    concatParts.push(chimeSoftWav);
    cursor += chimeSoftDur;
    concatParts.push(silShort);
    cursor += 0.6;

    // 3. Explanation Dialogue block
    concatParts.push(dialWav);
    const dialogueStartSec = cursor;
    const dialogueEndSec = cursor + dialDur;
    const dialogueTimed = distributeLineTimings(term.dialogue, dialogueStartSec, dialogueEndSec);
    cursor = dialogueEndSec;

    // 4. Repeat-after-me silence at end of dialogue
    const repeatStartSec = Number(cursor.toFixed(2));
    concatParts.push(silLong);
    cursor += 2.8;
    const repeatEndSec = Number(cursor.toFixed(2));

    const termLines = [
      ...readingTimed.map((l) => ({ ...l, termId: term.id, phase: 'reading' })),
      ...dialogueTimed.map((l) => ({ ...l, termId: term.id, phase: 'dialogue' })),
      {
        speaker: 'تدريب الترديد',
        text: term.repeatCloseCue,
        isRepeatCue: true,
        repeatPauseSec: 2.8,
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

    // 5. Transition chime between terms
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

  const combinedWav = path.join(TMP_DIR, 'unit3-full.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', combinedWav],
    { stdio: 'ignore' }
  );

  const finalMp3 = path.join(OUT_DIR, 'unit3-full.mp3');
  execFileSync(
    'ffmpeg',
    ['-y', '-i', combinedWav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', finalMp3],
    { stdio: 'ignore' }
  );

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
