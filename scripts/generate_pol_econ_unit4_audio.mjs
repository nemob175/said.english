import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_unit4_audio');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyUnit4Timings.json');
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

// Unit 4 — Terms 18 to 23, strictly starting with the exact wording from page 2 of the glossary sheet.
const TERMS = [
  {
    id: 'debt-sustainability',
    term: 'Debt sustainability',
    readingText:
      "Unit four, term eighteen. Debt sustainability. ... A country's ability to meet its debt obligations over time without defaulting or harming economic growth. ... Repeat after me: ... Debt sustainability. ... Meeting debt obligations without defaulting or harming growth.",
    readingLines: [
      { speaker: 'نص الورقة', text: 'Debt sustainability.' },
      {
        speaker: 'نص الورقة',
        text: "A country’s ability to meet its debt obligations over time without defaulting or harming economic growth.",
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Debt sustainability — meet debt obligations without defaulting.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: "أهلاً بيكم في الوحدة الرابعة من قاموس المصطلحات السياسية والاقتصادية، المصطلحات من تمنتاشر لتلاتة وعشرين من الصفحة التانية! نبدأ بالمصطلح التمنتاشر بالنص: Debt sustainability — استدامة الدين. يعني A country's ability to meet its debt obligations over time without defaulting or harming economic growth.",
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: قدرة الدولة على الوفاء بالتزامات ديونها بمرور الوقت دون التعثر عن السداد أو الإضرار بالنمو الاقتصادي. Notice the silent letter b in debt: بننطقها DET مش deb-t!',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات المهمة: sustain يحافظ على أو يستمر، sustainable مستدام، sustainability استدامة، obligation التزام مالي أو قانوني، default يتعثر أو تعثر عن السداد، وeconomic growth النمو الاقتصادي.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق والاستريس: sus-tain-a-BIL-i-ty الضغطة على BIL، وob-li-GA-tions الضغطة قبل tion. وفي تقارير صندوق النقد بنقول restore debt sustainability يعني استعادة استدامة الدين، وmeet debt obligations الوفاء بالتزامات الدين.',
      },
    ],
    repeatCloseCue: 'ردّد: Reforms aim to restore debt sustainability without harming economic growth.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'fdi',
    term: 'Foreign direct investment (FDI)',
    readingText:
      'Term nineteen. Foreign direct investment, F D I. ... Cross-border investment where a firm or individual gains significant influence or control over a business in another country. ... Repeat after me: ... Foreign direct investment. ... Cross-border investment with significant control.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Foreign direct investment (FDI).' },
      {
        speaker: 'نص الورقة',
        text: 'Cross-border investment where a firm or individual gains significant influence or control over a business in another country.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Foreign direct investment (FDI) — cross-border investment.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح التسعتاشر في الورقة هو: Foreign direct investment واختصاره FDI — الاستثمار الأجنبي المباشر. والنص الأولي بالظبط: Cross-border investment where a firm or individual gains significant influence or control over a business in another country.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: استثمار عابر للحدود تكتسب فيه شركة أو فرد نفوذاً أو سيطرة ملموسة على شركة أو مشروع في دولة أخرى. In simple English, it is when foreign investors build factories, buy companies, or hold a real controlling stake abroad.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات والمفردات: invest يستثمر، investor مستثمر، investment استثمار، cross-border عابر للحدود، firm شركة أو مؤسسة، وsignificant influence نفوذ كبير أو مؤثر.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق انتبه إن حرف g في كلمة foreign صامت تماماً: FOR-in! وكلمة significant الضغطة على NIF: sig-NIF-i-cant. ومهنياً في الأخبار الاقتصادية بنقول attract FDI يعني جذب الاستثمار الأجنبي المباشر.',
      },
    ],
    repeatCloseCue: 'ردّد: Stable policies help the country attract foreign direct investment.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'rule-of-law',
    term: 'Rule of law',
    readingText:
      'Term twenty. Rule of law. ... The principle that all individuals and institutions are subject to laws that are fairly applied and enforced by independent authorities. ... Repeat after me: ... Rule of law. ... All individuals and institutions are subject to laws.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Rule of law.' },
      {
        speaker: 'نص الورقة',
        text: 'The principle that all individuals and institutions are subject to laws that are fairly applied and enforced by independent authorities.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Rule of law — laws fairly applied by independent authorities.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح العشرين في الورقة هو: Rule of law — سيادة القانون. ونصه بالظبط: The principle that all individuals and institutions are subject to laws that are fairly applied and enforced by independent authorities.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: المبدأ الذي ينص على خضوع جميع الأفراد والمؤسسات لقوانين تُطبَّق بعدالة وتُنفَّذ من قِبل سلطات مستقلة. In simple English, nobody is above the law — not citizens, not companies, and not leaders.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات والتعبيرات: principle مبدأ (وفرّقها عن principal مدير مدرسة أو أصل قرض)، subject to خاضع لـ، enforce ينفّذ أو يطبّق القانون والاسم enforcement، وindependent authorities سلطات مستقلة.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: in-de-PEN-dent الضغطة على PEN، وau-THOR-i-ties الضغطة على THOR، وكلمة rule of law تتنطق متصلة: rule-əv-law. ومهنياً بنقول uphold the rule of law يعني صون أو ترسيخ سيادة القانون.',
      },
    ],
    repeatCloseCue: 'ردّد: Independent authorities uphold the rule of law equally for all.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'balance-of-payments-support',
    term: 'Balance of payments support',
    readingText:
      'Term twenty-one. Balance of payments support. ... Financial assistance provided to help a country stabilize its external accounts and manage trade or currency deficits. ... Repeat after me: ... Balance of payments support. ... Stabilize external accounts and manage deficits.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Balance of payments support.' },
      {
        speaker: 'نص الورقة',
        text: 'Financial assistance provided to help a country stabilize its external accounts and manage trade or currency deficits.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Balance of payments support — stabilize external accounts.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح الواحد وعشرين في الورقة هو: Balance of payments support — دعم ميزان المدفوعات. والتعريف بالنص: Financial assistance provided to help a country stabilize its external accounts and manage trade or currency deficits.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: مساعدات مالية تُقدَّم لمساعدة الدولة على تحقيق الاستقرار في حساباتها الخارجية وإدارة عجز التجارة أو العملة. In plain English, when more money leaves a country than comes in, this support keeps its foreign reserves steady.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات المهمة: balance توازن أو ميزان، payment دفعة أو مدفوعات، stabilize يحقق الاستقرار، external accounts الحسابات الخارجية، trade deficit عجز تجاري، وcurrency deficit عجز في العملة الأجنبية.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: BAL-ance الضغطة على أول مقطع، وDEF-i-cits الضغطة على DEF، وSTA-bi-lize الضغطة على STA. وفي أخبار البنك المركزي هتسمع دايماً balance of payments crisis أزمة ميزان المدفوعات.',
      },
    ],
    repeatCloseCue: 'ردّد: Balance of payments support helps stabilize external accounts.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'macroeconomic-stabilisation',
    term: 'Macroeconomic stabilisation',
    readingText:
      'Term twenty-two. Macroeconomic stabilisation. ... Policies aimed at controlling inflation, reducing deficits, and ensuring steady, sustainable economic growth. ... Repeat after me: ... Macroeconomic stabilisation. ... Controlling inflation, reducing deficits, and steady growth.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Macroeconomic stabilisation.' },
      {
        speaker: 'نص الورقة',
        text: 'Policies aimed at controlling inflation, reducing deficits, and ensuring steady, sustainable economic growth.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Macroeconomic stabilisation — controlling inflation and reducing deficits.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح الاتنين وعشرين في الورقة هو: Macroeconomic stabilisation — الاستقرار الكلي للاقتصاد. والنص الأولي: Policies aimed at controlling inflation, reducing deficits, and ensuring steady, sustainable economic growth.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: سياسات تهدف إلى السيطرة على التضخم وتقليص العجز وضمان نمو اقتصادي ثابت ومستدام. Notice the spelling note: بالبريطانية في الورقة stabilisation بحرف s، وبالأمريكية stabilization بحرف z!',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المفردات والمشتقات: macroeconomics الاقتصاد الكلي (عكس microeconomics الاقتصاد الجزئي)، stabilize يحقق الاستقرار، stable مستقر، steady ثابت ومطرد، وsustainable growth نمو مستدام.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: mac-ro-ec-o-NOM-ic الضغطة على NOM، وsta-bi-li-ZA-tion الضغطة قبل tion. وفي تقارير الاقتصاد الدولي بنقول macroeconomic stability الاستقرار الاقتصادي الكلي وmacroeconomic reforms الإصلاحات الكلية.',
      },
    ],
    repeatCloseCue: 'ردّد: Macroeconomic stabilisation controls inflation and reduces deficits.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'inflation',
    term: 'Inflation',
    readingText:
      'Term twenty-three. Inflation. ... A sustained increase in the general level of prices for goods and services in an economy over time. ... Repeat after me: ... Inflation. ... A sustained increase in the general level of prices.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Inflation.' },
      {
        speaker: 'نص الورقة',
        text: 'A sustained increase in the general level of prices for goods and services in an economy over time.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Inflation — a sustained increase in the general level of prices.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'ونختم الوحدة الرابعة بالمصطلح التلاتة وعشرين زي ما في الورقة بالظبط: Inflation — التضخم. يعني A sustained increase in the general level of prices for goods and services in an economy over time.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: زيادة مستمرة وممتدة في المستوى العام لأسعار السلع والخدمات في اقتصاد ما بمرور الوقت. In simple English, inflation means your money buys less over time because everyday prices keep rising.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات الاقتصادية الأساسية: inflate يضخّم أو يرتفع، inflationary تضخمي زي inflationary pressures ضغوط تضخمية، deflation الانكماش (هبوط الأسعار)، وgoods and services السلع والخدمات.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: in-FLA-tion الضغطة قبل tion، وsus-TAINED الضغطة على المقطع التاني، وin-CREASE كاسم IN-crease وكفعل in-CREASE. وفي الأخبار هتسمع دايماً curb inflation كبح التضخم وinflation rate معدل التضخم. وبكده خلّصنا الوحدة الرابعة من تمنتاشر لتلاتة وعشرين!',
      },
    ],
    repeatCloseCue: 'ردّد: Central banks raise rates to control sustained inflation over time.',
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
    'Speak as a vivid, calm, authoritative international news broadcaster and English professor. Read the exact glossary entry slowly, clearly, and warmly with natural pauses at ellipses so Political Science and Economics students can absorb pronunciation and word stress.';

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
    { id: 'pe4-ls-1', termId: 'debt-sustainability', windowSec: 8.5 },
    { id: 'pe4-ls-2', termId: 'fdi', windowSec: 8.5 },
    { id: 'pe4-ls-3', termId: 'rule-of-law', windowSec: 8.5 },
    { id: 'pe4-ls-4', termId: 'balance-of-payments-support', windowSec: 8.5 },
    { id: 'pe4-ls-5', termId: 'macroeconomic-stabilisation', windowSec: 8.5 },
    { id: 'pe4-ls-6', termId: 'inflation', windowSec: 8.5 },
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
    console.log('[synced] Updated Unit 4 listening clip timestamps in src/data/quizzesData.ts');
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
    audioPath: '/media/political-economy/unit4-full.mp3',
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

  const combinedWav = path.join(TMP_DIR, 'unit4-full.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', combinedWav],
    { stdio: 'ignore' }
  );

  const finalMp3 = path.join(OUT_DIR, 'unit4-full.mp3');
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
