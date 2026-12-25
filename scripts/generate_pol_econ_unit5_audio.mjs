import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_unit5_audio');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyUnit5Timings.json');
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

// Unit 5 — Terms 24 to 29, strictly starting with the exact wording from page 2 of the glossary sheet.
const TERMS = [
  {
    id: 'fiscal-deficit',
    term: 'Fiscal deficit',
    readingText:
      "Unit five, term twenty-four. Fiscal deficit. ... The gap when a government's total expenditures exceed its revenues, excluding borrowing. ... Repeat after me: ... Fiscal deficit. ... When total expenditures exceed revenues, excluding borrowing.",
    readingLines: [
      { speaker: 'نص الورقة', text: 'Fiscal deficit.' },
      {
        speaker: 'نص الورقة',
        text: 'The gap when a government’s total expenditures exceed its revenues, excluding borrowing.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Fiscal deficit — expenditures exceed revenues, excluding borrowing.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: "أهلاً بيكم في الوحدة الخامسة من قاموس المصطلحات السياسية والاقتصادية، المصطلحات من أربعة وعشرين لتسعة وعشرين من الصفحة التانية! نبدأ بالمصطلح الأربعة وعشرين بالنص: Fiscal deficit — عجز مالي. يعني The gap when a government's total expenditures exceed its revenues, excluding borrowing.",
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: الفجوة التي تنشأ عندما تتجاوز إجمالي نفقات الحكومة إيراداتها، باستثناء الاقتراض. In simple English, the government spends more than it collects in taxes and other income, before counting borrowed money.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات والمفردات: fiscal مالي أو متعلق بالموازنة العامة، expenditure نفقات أو إنفاق، exceed يتجاوز أو يفوق، revenue إيرادات، وexclude يستثني عكسها include يشمل، وborrowing الاقتراض.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: FIS-cal الضغطة على FIS، وDEF-i-cit الضغطة على DEF، وex-PEN-di-tures الضغطة على PEN، وREV-e-nues الضغطة على REV. وفي الأخبار الاقتصادية بنقول narrow the fiscal deficit يعني تقليص العجز المالي.',
      },
    ],
    repeatCloseCue: 'ردّد: The government announced plans to narrow the fiscal deficit.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'remittances',
    term: 'Remittances',
    readingText:
      'Term twenty-five. Remittances. ... Money sent by citizens working abroad to their families at home, often a key source of foreign currency. ... Repeat after me: ... Remittances. ... Money sent by citizens working abroad.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Remittances.' },
      {
        speaker: 'نص الورقة',
        text: 'Money sent by citizens working abroad to their families at home, often a key source of foreign currency.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Remittances — money sent by citizens working abroad.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح الخمسة وعشرين في الورقة هو: Remittances — تحويلات العاملين بالخارج. ونصه بالظبط: Money sent by citizens working abroad to their families at home, often a key source of foreign currency.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: الأموال التي يرسلها المواطنون العاملون في الخارج إلى أسرهم في الوطن، وغالباً ما تكون مصدراً رئيسياً للعملة الأجنبية. In simple English, when people work overseas and send part of their salary back home, that flow is called remittances.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات والمفردات: remit يحوّل مالاً أو يرسل، remittance تحويلة مالية، citizen مواطن، abroad في الخارج، source مصدر، وforeign currency العملة الأجنبية.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: re-MIT-tan-ces الضغطة على المقطع التاني MIT، وانتبه إن حرف g في foreign صامت: FOR-in. وفي تقارير البنك المركزي بنقول remittance inflows تدفقات تحويلات العاملين بالخارج.',
      },
    ],
    repeatCloseCue: 'ردّد: Remittances are a key source of foreign currency for the economy.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'aid-conditionality',
    term: 'Aid conditionality',
    readingText:
      'Term twenty-six. Aid conditionality. ... Requirements imposed by donors, such as policy reforms, in exchange for financial assistance or aid. ... Repeat after me: ... Aid conditionality. ... Requirements imposed by donors in exchange for aid.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Aid conditionality.' },
      {
        speaker: 'نص الورقة',
        text: 'Requirements imposed by donors, such as policy reforms, in exchange for financial assistance or aid.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Aid conditionality — requirements imposed by donors for aid.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح الستة وعشرين في الورقة هو: Aid conditionality — شروط المساعدات. والنص الأولي: Requirements imposed by donors, such as policy reforms, in exchange for financial assistance or aid.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: متطلبات يفرضها المانحون، مثل إصلاحات في السياسات، مقابل تقديم المساعدات أو الدعم المالي. In plain English, donors say: we will provide the funding if you agree to carry out specific reforms.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات المهمة: condition شرط، conditional مشروط، conditionality المشروطية أو فرض الشروط، require يتطلب، requirement متطلب، impose يفرض، وpolicy reforms إصلاحات في السياسات.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: con-di-tion-AL-i-ty الضغطة الأساسية على AL، وre-QUIRE-ments الضغطة على QUIRE، وim-POSED الضغطة على المقطع التاني. والتعبير المتلازم الشائع في الأخبار هو in exchange for يعني في مقابل.',
      },
    ],
    repeatCloseCue: 'ردّد: Donors linked the funding package to strict aid conditionality.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'public-private-partnership',
    term: 'Public–private partnership (PPP)',
    readingText:
      'Term twenty-seven. Public-private partnership, P P P. ... A cooperative arrangement between government and private companies to finance, build, or manage projects. ... Repeat after me: ... Public-private partnership. ... Cooperation between government and private companies.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Public–private partnership (PPP).' },
      {
        speaker: 'نص الورقة',
        text: 'A cooperative arrangement between government and private companies to finance, build, or manage projects.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Public–private partnership (PPP) — finance, build, or manage projects.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح السبعة وعشرين في الورقة هو: Public-private partnership واختصاره PPP — شراكة بين القطاعين العام والخاص. والتعريف بالنص: A cooperative arrangement between government and private companies to finance, build, or manage projects.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: ترتيب تعاوني بين الحكومة والشركات الخاصة لتمويل المشاريع أو بنائها أو إدارتها. In simple English, the public sector and private firms team up to deliver big projects like roads, hospitals, or power plants.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات والمفردات: cooperate يتعاون، cooperative تعاوني، arrange يرتب، arrangement ترتيب أو اتفاق، partner شريك، partnership شراكة، finance يموّل، وmanage يدير.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: PUB-lic PRI-vate PART-ner-ship، وحروف الاختصار PPP بتتنطق منفصلة P-P-P. وكلمة cooperative الضغطة على OP: co-OP-er-a-tive. ومهنياً في التقارير بنقول PPP project أو PPP framework إطار الشراكة بين القطاعين.',
      },
    ],
    repeatCloseCue: 'ردّد: The new bridge will be built through a public-private partnership.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'procurement',
    term: 'Procurement',
    readingText:
      'Term twenty-eight. Procurement. ... The official process of acquiring goods and services, especially by governments, regulated by laws and oversight rules. ... Repeat after me: ... Procurement. ... Acquiring goods and services under oversight rules.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Procurement.' },
      {
        speaker: 'نص الورقة',
        text: 'The official process of acquiring goods and services, especially by governments, regulated by laws and oversight rules.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Procurement — official process of acquiring goods and services.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح التمانية وعشرين في الورقة هو: Procurement — المشتريات أو التوريد. ونصه بالظبط: The official process of acquiring goods and services, especially by governments, regulated by laws and oversight rules.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'الترجمة الدقيقة: العملية الرسمية لشراء أو اقتناء السلع والخدمات، وخاصة من قِبل الحكومات، والتي تُنظَّم بموجب قوانين وقواعد رقابية. In simple English, it is the formal, legal way a ministry or organization buys what it needs.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات المهمة: procure يشتري رسمياً أو يؤمّن، procurement المشتريات والتوريد، acquire يقتني أو يحصل على، regulate ينظّم، oversight رقابة أو إشراف، وpublic procurement المشتريات الحكومية.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: pro-CURE-ment الضغطة على CURE في النص، وac-QUIR-ing الضغطة على QUIR، وO-ver-sight الضغطة على أول مقطع O. وفي تقارير الحوكمة دايماً بنسمع transparent procurement يعني توريد أو مشتريات شفافة.',
      },
    ],
    repeatCloseCue: 'ردّد: Public procurement must follow strict laws and oversight rules.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'transparency',
    term: 'Transparency',
    readingText:
      'Term twenty-nine. Transparency. ... The practice of conducting activities and decisions openly, allowing information access and accountability. ... Repeat after me: ... Transparency. ... Conducting decisions openly with accountability.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Transparency.' },
      {
        speaker: 'نص الورقة',
        text: 'The practice of conducting activities and decisions openly, allowing information access and accountability.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Transparency — conducting activities and decisions openly.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'ونختم الوحدة الخامسة بالمصطلح التسعة وعشرين زي ما في الورقة بالظبط: Transparency — الشفافية. يعني The practice of conducting activities and decisions openly, allowing information access and accountability.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: ممارسة تنفيذ الأنشطة واتخاذ القرارات علانية وبانفتاح، بما يتيح الوصول إلى المعلومات والمساءلة. In simple English, decisions and budgets are clear and open so the public can check how things are done.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات المهمة: transparent شفاف، transparency الشفافية، conduct يُجري أو يمارس، openly علانية وبانفتاح، access وصول أو إتاحة، وaccountability المساءلة والمحاسبة.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: trans-PAR-en-cy الضغطة على PAR، وac-count-a-BIL-i-ty الضغطة على BIL. وفي الخطاب الدولي دايماً بنجمعها مع الكلمة اللي قبلها: transparency and accountability الشفافية والمساءلة. وبكده خلّصنا الوحدة الخامسة من أربعة وعشرين لتسعة وعشرين!',
      },
    ],
    repeatCloseCue: 'ردّد: Greater transparency builds public trust and accountability.',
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

  const maxAttempts = 2;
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
      if (is429) {
        console.log(`  [fallback] generating ${term.id} dialogue line-by-line via gemini-3.8-flash-lite-tts (Puck/Kore)...`);
        return await generateDialogueLiteFallback(term, outWav);
      }
      if (attempt < maxAttempts) await sleep(2500 * attempt);
      else throw err;
    }
  }
}

async function generateDialogueLiteFallback(term, outWav) {
  const pauseWav = path.join(TMP_DIR, 'sil-0.25.wav');
  if (!fs.existsSync(pauseWav)) {
    makeSilenceWav(0.25, pauseWav);
  }
  const partFiles = [];
  for (let i = 0; i < term.dialogue.length; i++) {
    const line = term.dialogue[i];
    const voice = line.speaker === 'HostM' ? 'Puck' : 'Kore';
    const style =
      line.speaker === 'HostM'
        ? 'Warm, energetic, encouraging Egyptian Arabic male educator explaining political and economic terms naturally in Egyptian colloquial Arabic, switching smoothly to crisp clear English pronunciation for every English word and phrase. Never mention any personal name.'
        : 'Bright, friendly, articulate Egyptian Arabic female educator explaining political and economic terms naturally in Egyptian colloquial Arabic, switching smoothly to crisp clear English pronunciation for every English word and phrase. Never mention any personal name.';

    const lineWav = path.join(TMP_DIR, `${term.id}-dial-line-${i}.wav`);
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: line.text,
          annotations: [{ type: 'speech_metadata', style }],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ language: 'ar-EG', voice }],
      },
      store: false,
    });
    const audioData = interaction?.output_audio?.data;
    if (!audioData) throw new Error(`Empty output_audio.data for line ${i}`);
    const rawPath = path.join(TMP_DIR, `${term.id}-dial-line-${i}-raw.wav`);
    saveBase64Audio(audioData, rawPath);
    convertToStandardWav(rawPath, lineWav);
    partFiles.push(lineWav);
    if (i < term.dialogue.length - 1) partFiles.push(pauseWav);
    await sleep(400);
  }
  const listFile = path.join(TMP_DIR, `${term.id}-dial-concat.txt`);
  fs.writeFileSync(
    listFile,
    partFiles.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n')
  );
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', outWav],
    { stdio: 'ignore' }
  );
  console.log(`  OK [lite-fallback] (${getDurationSec(outWav).toFixed(2)}s)`);
  return outWav;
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
    { id: 'pe5-ls-1', termId: 'fiscal-deficit', windowSec: 8.5 },
    { id: 'pe5-ls-2', termId: 'remittances', windowSec: 8.5 },
    { id: 'pe5-ls-3', termId: 'aid-conditionality', windowSec: 8.5 },
    { id: 'pe5-ls-4', termId: 'public-private-partnership', windowSec: 8.5 },
    { id: 'pe5-ls-5', termId: 'procurement', windowSec: 8.5 },
    { id: 'pe5-ls-6', termId: 'transparency', windowSec: 8.5 },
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
    console.log('[synced] Updated Unit 5 listening clip timestamps in src/data/quizzesData.ts');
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
    audioPath: '/media/political-economy/unit5-full.mp3',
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

  const combinedWav = path.join(TMP_DIR, 'unit5-full.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', combinedWav],
    { stdio: 'ignore' }
  );

  const finalMp3 = path.join(OUT_DIR, 'unit5-full.mp3');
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
