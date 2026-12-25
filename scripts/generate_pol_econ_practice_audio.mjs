import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_practice');
const RAW_BATCH = path.join(TMP_DIR, 'batch_all_raw.wav');
const STD_BATCH = path.join(TMP_DIR, 'batch_all_std.wav');
const CHIME_SOFT = path.resolve('public/media/quran-podcasts/transition-chime.mp3');
const CHIME_MODULE = path.resolve('public/media/quran-podcasts/transition-module.mp3');

const NILE_MP3 = path.join(OUT_DIR, 'practice-nile-full.mp3');
const RIYADH_MP3 = path.join(OUT_DIR, 'practice-riyadh-full.mp3');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyPracticeTimings.json');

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

// Single-request script for both Practical Application Models:
// [0] Article 1 (Nile water) — verbatim careful reading (alternating HostM / HostF)
// [1] Article 1 — Arabic/English sentence breakdown & literal-translation traps
// [2] Article 2 (Riyadh airport) — verbatim careful reading (alternating HostM / HostF)
// [3] Article 2 — Arabic/English sentence breakdown & literal-translation traps
// [4] Article 2 — Model Q&A walkthrough for all 9 comprehension questions
export const PRACTICE_BLOCKS = [
  {
    key: 'nile-reading',
    turns: [
      {
        speaker: 'HostM',
        text: 'Practical Model One. No compromise on Nile water. Doaa El-Bey, Tuesday twenty-ninth of September, twenty twenty-six.',
      },
      {
        speaker: 'HostM',
        text: 'Egypt is continuing its diplomatic campaign to highlight the importance of its water security and the danger of any unilateral approach on the Grand Ethiopian Renaissance Dam.',
      },
      {
        speaker: 'HostF',
        text: 'Prime Minister Mustafa Madbouli forcefully reiterated before the UN General Assembly last week that the Nile is an existential issue for the Egyptian people and one that allows no room for compromise, while calling for a binding agreement that protects the rights and interests of all the countries sharing the Nile’s water.',
      },
      {
        speaker: 'HostM',
        text: 'In his speech, he reiterated Egypt’s unwavering stand that shared water resources cannot be managed through unilateral measures or by imposing a fait accompli, but instead must be done via cooperation and binding agreements that conform to international law and protect the rights of all the parties sharing the Nile.',
      },
      {
        speaker: 'HostF',
        text: 'Madbouli was referring to the fifteen-year dispute with Ethiopia over the Grand Ethiopian Renaissance Dam, GERD, in order to reach an agreement on the filling and operation of the dam.',
      },
      {
        speaker: 'HostM',
        text: 'Egypt does not oppose Ethiopia’s right to establish development projects or utilise its resources, explained Abbas Sharaki, a professor of geology and water resources at Cairo University, but it draws a line between the right to development and the rights of downstream countries sharing the Nile.',
      },
    ],
  },
  {
    key: 'nile-explanation',
    turns: [
      {
        speaker: 'HostF',
        text: 'يلا نشرح مقال مياه النيل جملة بجملة ونركّز على فخاخ الترجمة الحرفية. في العنوان No compromise on Nile water: فخ الترجمة الحرفية هو إنك تقول لا تسوية، لكن الصح صحفياً: لا مساومة أو لا تفريط في مياه النيل. وفي الفقرة الأولى: diplomatic campaign حملة دبلوماسية، water security الأمن المائي، وunilateral approach نهج أحادي الجانب — مش طريقة من جانب واحد وبس.',
      },
      {
        speaker: 'HostM',
        text: 'الفقرة التانية فيها تراكيب تقيلة جداً ومهمة: forcefully reiterated أكد بشدة وبحزم. existential issue قضية وجودية مش قضية موجودة! allows no room for compromise لا تقبل أي مجال للمساومة أو التهاون — مش لا تسمح بغرفة! وbinding agreement اتفاق قانوني مُلزم، وsharing the Nile’s water الدول المتشاطئة أو المشتركة في مياه النيل.',
      },
      {
        speaker: 'HostF',
        text: 'الفقرة التالتة: unwavering stand موقف ثابت لا يتزعزع. shared water resources الموارد المائية المشتركة. وخد بالك من المصطلح الفرنسي في قلب الإنجليزي: imposing a fait accompli يعني فرض الأمر الواقع، ونطقه فِيت آكوم-بلي، مش تترجمه عمل منجز حرفياً! وconform to international law تتفق أو تتماشى مع القانون الدولي — ولاحظ حرف الجر to.',
      },
      {
        speaker: 'HostM',
        text: 'الفقرة الرابعة والخامسة: fifteen-year dispute النزاع الممتد لخمسة عشر عاماً حول ملء السد وتشغيله، filling and operation. وأخيراً فخ ترجمة رائع في draws a line: مش بيرسم خط بالقلم! معناها يضع حداً فاصلاً بين حق التنمية وحقوق دول المصب downstream countries، وعكسها دول المنبع upstream countries.',
      },
    ],
  },
  {
    key: 'riyadh-reading',
    turns: [
      {
        speaker: 'HostF',
        text: 'Practical Model Two. One dead, eleven wounded in Sunday attack on Riyadh airport: Saudi authorities.',
      },
      {
        speaker: 'HostF',
        text: 'A fresh Houthi strike hit Riyadh’s international airport on Sunday, killing one person and wounding eleven others, a day after another deadly attack claimed by the Yemeni group forced authorities to suspend operations there.',
      },
      {
        speaker: 'HostM',
        text: 'Saturday’s attack, the deadliest on Saudi soil in more than a decade, was a sharp escalation in the Yemen war, where Riyadh has long militarily supported the internationally recognized government against the Houthis.',
      },
      {
        speaker: 'HostF',
        text: 'The rebel group on Sunday claimed multiple attacks over the last twenty-four hours, including on the airport, and threatened to keep targeting the kingdom’s transit hubs, calling them a theatre of operations for our forces.',
      },
      {
        speaker: 'HostM',
        text: 'Hours later, the Saudi-led coalition fighting the group reported that a projectile struck King Khalid International Airport, sparking a fire.',
      },
      {
        speaker: 'HostF',
        text: 'Air defenses also intercepted a missile nearby, it added.',
      },
      {
        speaker: 'HostM',
        text: 'The fresh attack on the airport killed one person — a Pakistani resident — and wounded eleven others, Saudi Arabia’s civil aviation authority said on X.',
      },
    ],
  },
  {
    key: 'riyadh-explanation',
    turns: [
      {
        speaker: 'HostM',
        text: 'نفسّر الآن مقال هجوم مطار الرياض وفخاخ الترجمة الحرفية! في الفقرة الأولى: fresh Houthi strike مش ضربة طازجة! معناها ضربة أو غارة حوثية جديدة. وclaimed by the Yemeni group تبنّتها الجماعة اليمنية أو أعلنت مسؤوليتها عنها، مش ادّعتها حرفياً! وsuspend operations تعليق العمليات أو حركة الملاحة.',
      },
      {
        speaker: 'HostF',
        text: 'الفقرة التانية: on Saudi soil على الأراضي السعودية — مش على التربة السعودية! in more than a decade خلال أكثر من عقد أي عشر سنوات. وsharp escalation تصعيد حاد، وinternationally recognized government الحكومة المعترف بها دولياً.',
      },
      {
        speaker: 'HostM',
        text: 'الفقرة التالتة فيها فخين مشهورين: transit hubs معناها مراكز العبور أو مطارات ومنافذ النقل الدولية. وa theatre of operations أوعى تترجمها مسرح تمثيل! صحفياً معناها ساحة عمليات عسكرية، والتهجئة البريطانية theatre بننطقها ثِي-أَتَر.',
      },
      {
        speaker: 'HostF',
        text: 'الفقرات الأخيرة: projectile مقذوف، sparking a fire ما تترجمهاش شرارة نار بس، معناها مما أدى إلى اندلاع حريق. intercepted a missile اعترضت صاروخاً. وa Pakistani resident مقيم باكستاني، مش مقيم بمعنى بيت في سكن — يعني وافد مقيم في المملكة.',
      },
    ],
  },
  {
    key: 'riyadh-qa',
    turns: [
      {
        speaker: 'HostM',
        text: 'يلا نحل الأسئلة التسعة بشكل نموذجي ونتعلم إزاي نفهم السؤال ونستخرج الدليل من المقال. Question one: Where did the attack take place? Jeddah, King Khalid, or Cairo International Airport? أداة السؤال Where بتسأل عن المكان، وفي الفقرة الرابعة مكتوب نصاً: struck King Khalid International Airport. الإجابة b.',
      },
      {
        speaker: 'HostF',
        text: 'Question two: When did the latest attack occur? Friday, Saturday, or Sunday? خد بالك من كلمة latest يعني الأحدث، لأن المقال ذكر يومين: السبت والأحد. في العنوان والفقرة الأولى الهجوم الجديد كان يوم Sunday. الإجابة c.',
      },
      {
        speaker: 'HostM',
        text: 'Question three: What was the nationality of the person killed? Saudi, Egyptian, or Pakistani? لاحظ في الورقة الحرف مكتوب d. في الفقرة الأخيرة بين الشرطتين مكتوب: a Pakistani resident. الإجابة d، Pakistani.',
      },
      {
        speaker: 'HostF',
        text: 'Question four: Who claimed responsibility for the attacks? Saudi government, Yemeni Houthi group, or international coalition? الفعل المفتاحي claimed responsibility يساوي claimed في الفقرتين الأولى والتالتة. الإجابة b، The Yemeni Houthi group.',
      },
      {
        speaker: 'HostM',
        text: 'Question five: What happened after Saturday’s attack? Expanded, suspended, or permanently closed? في الفقرة الأولى بعد another deadly attack: forced authorities to suspend operations there. وبنستبعد permanently closed لأنها كلمة مبالغة غير موجودة في النص. الإجابة b.',
      },
      {
        speaker: 'HostF',
        text: 'Question six: What did the Houthis threaten to continue targeting? Schools, hospitals, or the kingdom’s transit hubs? نبحث عن الفعل threatened to keep targeting في الفقرة التالتة، هنلاقي النص الحرفي: the kingdom’s transit hubs. الإجابة c.',
      },
      {
        speaker: 'HostM',
        text: 'Question seven: The word wounded means injured, arrested, or missing? سؤال مفردات، ومعنى wounded في سياق الهجوم والقتل هو مصاب أو جريح يعني Injured. الإجابة a. Question eight: escalation refers to a reduction in tension, an increase in intensity or severity, or a peaceful agreement? من السياق وصف الهجوم بـ deadliest فالكلمة تعني تصعيد وزيادة الحدة. الإجابة b.',
      },
      {
        speaker: 'HostF',
        text: 'Question nine: What was the immediate result of the projectile striking the airport? A fire broke out, expanded, or conflict ended? ندور على projectile struck في الفقرة الرابعة، بعدها فوراً sparking a fire يعني اندلاع حريق. الإجابة a، A fire broke out. بالتوفيق في كل نماذج القراءة والترجمة!',
      },
    ],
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

function makeSilenceWav(sec, out) {
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(sec), '-sample_fmt', 's16', out],
    { stdio: 'ignore' }
  );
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
    ['-i', wavPath, '-af', 'silencedetect=noise=-32dB:d=0.55', '-f', 'null', '-'],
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

function buildMultiSpeakerInput() {
  const items = [];
  PRACTICE_BLOCKS.forEach((block, bi) => {
    block.turns.forEach((turn, ti) => {
      const isLastInBlock = ti === block.turns.length - 1;
      const pauseSuffix = isLastInBlock && bi < PRACTICE_BLOCKS.length - 1 ? ' ... ...' : '';
      items.push({
        type: 'text',
        text: `${turn.speaker}: ${turn.text}${pauseSuffix}`,
        annotations: [
          {
            type: 'speech_metadata',
            speaker: turn.speaker,
            style:
              turn.speaker === 'HostM'
                ? 'Warm, authoritative Egyptian Arabic male educator & English news professor. Read English carefully and slowly with crisp pronunciation; explain naturally in Egyptian Arabic.'
                : 'Clear, engaging Egyptian Arabic female educator & co-host. Read English slowly and distinctly with crisp pronunciation; explain warmly in Egyptian Arabic.',
          },
        ],
      });
    });
  });
  return items;
}

function buildSingleSpeakerText() {
  return PRACTICE_BLOCKS.map((block) => block.turns.map((t) => t.text).join('\n\n')).join('\n\n[LONG PAUSE]\n\n');
}

async function ensureBatchGenerated() {
  if (fs.existsSync(RAW_BATCH) && fs.statSync(RAW_BATCH).size > 100000) {
    console.log('[skip] cached raw batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
    return 'cached';
  }

  const totalChars = buildSingleSpeakerText().length;
  console.log(`[tts] Total script length: ${totalChars} chars`);

  // Attempt 1: Try dual-speaker on gemini-3.8-flash-lite-tts (1 single request!)
  // If lite rejects multi-speaker schema with HTTP 400 (no quota consumed), fall back cleanly to single-speaker on lite.
  try {
    console.log('[tts] Sending 1 SINGLE multi-speaker request to gemini-3.8-flash-lite-tts (Puck + Kore)...');
    const r = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: buildMultiSpeakerInput(),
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
    const data = r?.output_audio?.data;
    if (!data) throw new Error('Empty output_audio.data');
    saveBase64Audio(data, RAW_BATCH);
    console.log('SAVED dual-speaker batch (lite):', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
    return 'dual-lite';
  } catch (err) {
    const msg = String(err?.message || err);
    const status = err?.status || err?.statusCode || '';
    console.log('[tts] multi-speaker lite returned:', status, msg.slice(0, 220));
    if (status === 429 || /rate limit|quota|requests per day/i.test(msg)) {
      throw err;
    }
    // Single-speaker fallback (ONLY if parameter rejected — NOT on 429!)
    if (status === 400 || /speakers|INVALID_ARGUMENT|multi/i.test(msg)) {
      console.log('[tts] Falling back to 1 SINGLE single-speaker request on gemini-3.8-flash-lite-tts (Puck)...');
      const fullText = buildSingleSpeakerText();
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
                  'Warm, clear, engaging Egyptian Arabic educator and English professor. Read every English article sentence slowly and clearly with crisp international pronunciation. Explain naturally in warm Egyptian colloquial Arabic with clear emphasis on literal translation traps. Whenever you see [LONG PAUSE], stay completely silent for 3 seconds and NEVER say the bracketed words.',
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
      if (!data) throw new Error('Empty output_audio.data from fallback');
      saveBase64Audio(data, RAW_BATCH);
      console.log('SAVED single-speaker batch (lite):', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
      return 'single-lite';
    }
    throw err;
  }
}

async function analyzeBoundariesWithGemini(totalDur) {
  const checkMp3 = path.join(TMP_DIR, 'check.mp3');
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-codec:a', 'libmp3lame', '-b:a', '24k', '-ar', '16000', '-ac', '1', checkMp3],
    { stdio: 'ignore' }
  );
  const b64 = fs.readFileSync(checkMp3).toString('base64');
  const res = await audioAi.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: [
      {
        role: 'user',
        parts: [
          { inlineData: { mimeType: 'audio/mp3', data: b64 } },
          {
            text: `Listen carefully to this Arabic/English educational audio (total duration ${totalDur.toFixed(1)}s). Return JSON ONLY (no markdown fences) with exact timestamps in seconds (numbers, 1 decimal) for:\n{\n  "dualVoices": true/false,\n  "saidLongPause": true/false,\n  "blocks": [\n    {"key": "nile-reading", "startSec": 0, "endSec": ...},\n    {"key": "nile-explanation", "startSec": ..., "endSec": ...},\n    {"key": "riyadh-reading", "startSec": ..., "endSec": ...},\n    {"key": "riyadh-explanation", "startSec": ..., "endSec": ...},\n    {"key": "riyadh-qa", "startSec": ..., "endSec": ${totalDur.toFixed(1)}}\n  ],\n  "qaStarts": [sQ1, sQ2, sQ3, sQ4, sQ5, sQ6, sQ7, sQ8, sQ9]\n}\nWhere "nile-explanation" starts with the Arabic explanation of the Nile water article ("يلا نشرح مقال مياه النيل"), "riyadh-reading" starts with "Practical Model Two", "riyadh-explanation" starts with "نفسّر الآن مقال هجوم مطار الرياض", and "riyadh-qa" starts with "يلا نحل الأسئلة التسعة".`,
          },
        ],
      },
    ],
  });
  const raw = (res.text || '').replace(/```json|```/g, '').trim();
  return JSON.parse(raw);
}

function snapToNearestSilence(targetSec, silences, maxWindow = 2.5) {
  let best = null;
  let bestScore = Infinity;
  for (const s of silences) {
    const dist = Math.abs(s.mid - targetSec);
    if (dist > maxWindow) continue;
    const score = dist - s.dur * 1.8;
    if (score < bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best ? best : { start: targetSec, end: targetSec, mid: targetSec, dur: 0 };
}

function distributeTurnTimings(turns, blockStart, blockEnd) {
  const dur = Math.max(0.1, blockEnd - blockStart);
  const weights = turns.map((t) => t.text.length + 25);
  const sum = weights.reduce((a, b) => a + b, 0);
  let cur = blockStart;
  return turns.map((t, i) => {
    const d = (weights[i] / sum) * dur;
    const startSec = +cur.toFixed(2);
    cur += d;
    const endSec = +Math.min(blockEnd, cur).toFixed(2);
    return { speaker: t.speaker === 'HostM' ? 'الأستاذ' : 'الأستاذة', text: t.text, startSec, endSec };
  });
}

async function main() {
  const mode = await ensureBatchGenerated();
  toStdWav(RAW_BATCH, STD_BATCH);
  const totalDur = getDurationSec(STD_BATCH);
  const silences = detectSilences(STD_BATCH);
  console.log(`Batch duration: ${totalDur.toFixed(2)}s (${(totalDur / 60).toFixed(2)} min), silences >=0.55s: ${silences.length}, mode: ${mode}`);

  let analysis = null;
  const analysisPath = path.join(TMP_DIR, 'analysis.json');
  if (fs.existsSync(analysisPath)) {
    analysis = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
  } else {
    console.log('[analyze] Detecting exact block & Q&A timestamps via gemini-3.5-flash-lite...');
    analysis = await analyzeBoundariesWithGemini(totalDur);
    fs.writeFileSync(analysisPath, JSON.stringify(analysis, null, 2));
  }
  console.log('Analysis:', JSON.stringify(analysis));

  if (process.argv.includes('--inspect-only')) return;

  // Snap each boundary to nearest clean silence
  const b = analysis.blocks;
  const cut01 = snapToNearestSilence(b[1].startSec, silences, 4.0);
  const cut12 = snapToNearestSilence(b[2].startSec, silences, 4.0);
  const cut23 = snapToNearestSilence(b[3].startSec, silences, 4.0);
  const cut34 = snapToNearestSilence(b[4].startSec, silences, 4.0);

  const ranges = [
    { key: 'nile-reading', start: 0, end: Math.min(totalDur, cut01.start + 0.12) },
    { key: 'nile-explanation', start: Math.max(0, cut01.end - 0.1), end: Math.min(totalDur, cut12.start + 0.12) },
    { key: 'riyadh-reading', start: Math.max(0, cut12.end - 0.1), end: Math.min(totalDur, cut23.start + 0.12) },
    { key: 'riyadh-explanation', start: Math.max(0, cut23.end - 0.1), end: Math.min(totalDur, cut34.start + 0.12) },
    { key: 'riyadh-qa', start: Math.max(0, cut34.end - 0.1), end: totalDur },
  ];

  const sliceWavs = {};
  const sliceDurs = {};
  for (const r of ranges) {
    const out = path.join(TMP_DIR, `${r.key}.wav`);
    execFileSync(
      'ffmpeg',
      ['-y', '-i', STD_BATCH, '-ss', r.start.toFixed(3), '-to', r.end.toFixed(3), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', out],
      { stdio: 'ignore' }
    );
    sliceWavs[r.key] = out;
    sliceDurs[r.key] = getDurationSec(out);
    console.log(`  sliced ${r.key}: ${r.start.toFixed(2)} -> ${r.end.toFixed(2)} (${sliceDurs[r.key].toFixed(2)}s)`);
  }

  const chimeSoft = path.join(TMP_DIR, 'chime-soft.wav');
  const chimeMod = path.join(TMP_DIR, 'chime-mod.wav');
  const sil06 = path.join(TMP_DIR, 'sil-0.6.wav');
  toStdWav(CHIME_SOFT, chimeSoft);
  toStdWav(CHIME_MODULE, chimeMod);
  makeSilenceWav(0.6, sil06);
  const chimeSoftDur = getDurationSec(chimeSoft);
  const chimeModDur = getDurationSec(chimeMod);

  // Assemble Model 1: Nile water (Reading + chime + Explanation & Traps)
  const nileList = path.join(TMP_DIR, 'nile-concat.txt');
  const nileParts = [sliceWavs['nile-reading'], sil06, chimeSoft, sil06, sliceWavs['nile-explanation']];
  fs.writeFileSync(nileList, nileParts.map((p) => `file '${p}'`).join('\n'));
  const nileWav = path.join(TMP_DIR, 'nile-full.wav');
  execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', nileList, '-c', 'copy', nileWav], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-y', '-i', nileWav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', NILE_MP3], { stdio: 'ignore' });
  const nileDur = getDurationSec(NILE_MP3);

  const nileReadEnd = sliceDurs['nile-reading'];
  const nileExpStart = nileReadEnd + 0.6 + chimeSoftDur + 0.6;
  const nileExpEnd = nileExpStart + sliceDurs['nile-explanation'];

  // Assemble Model 2: Riyadh airport (Reading + chime + Explanation & Traps + chime + 9 Q&A)
  const riyadhList = path.join(TMP_DIR, 'riyadh-concat.txt');
  const riyadhParts = [
    sliceWavs['riyadh-reading'],
    sil06,
    chimeSoft,
    sil06,
    sliceWavs['riyadh-explanation'],
    sil06,
    chimeMod,
    sil06,
    sliceWavs['riyadh-qa'],
  ];
  fs.writeFileSync(riyadhList, riyadhParts.map((p) => `file '${p}'`).join('\n'));
  const riyadhWav = path.join(TMP_DIR, 'riyadh-full.wav');
  execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', riyadhList, '-c', 'copy', riyadhWav], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-y', '-i', riyadhWav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', RIYADH_MP3], { stdio: 'ignore' });
  const riyadhDur = getDurationSec(RIYADH_MP3);

  const rReadEnd = sliceDurs['riyadh-reading'];
  const rExpStart = rReadEnd + 0.6 + chimeSoftDur + 0.6;
  const rExpEnd = rExpStart + sliceDurs['riyadh-explanation'];
  const rQaStart = rExpEnd + 0.6 + chimeModDur + 0.6;
  const rQaEnd = rQaStart + sliceDurs['riyadh-qa'];

  // Offset QA start timestamps into the assembled riyadh-full.mp3
  const rawQaOrigin = ranges[4].start;
  const qaStartsOffset = (analysis.qaStarts || []).map((t, i) => {
    if (!Number.isFinite(t)) return +(rQaStart + (i / 9) * sliceDurs['riyadh-qa']).toFixed(2);
    const local = Math.max(0, t - rawQaOrigin);
    return +(Math.min(rQaEnd - 1, rQaStart + local)).toFixed(2);
  });

  const timings = {
    dualVoices: Boolean(analysis.dualVoices),
    models: {
      nile: {
        audioPath: '/media/political-economy/practice-nile-full.mp3',
        totalDurationSec: +nileDur.toFixed(2),
        sections: {
          reading: {
            startSec: 0,
            endSec: +nileReadEnd.toFixed(2),
            lines: distributeTurnTimings(PRACTICE_BLOCKS[0].turns, 0, nileReadEnd),
          },
          explanation: {
            startSec: +nileExpStart.toFixed(2),
            endSec: +nileExpEnd.toFixed(2),
            lines: distributeTurnTimings(PRACTICE_BLOCKS[1].turns, nileExpStart, nileExpEnd),
          },
        },
      },
      riyadh: {
        audioPath: '/media/political-economy/practice-riyadh-full.mp3',
        totalDurationSec: +riyadhDur.toFixed(2),
        sections: {
          reading: {
            startSec: 0,
            endSec: +rReadEnd.toFixed(2),
            lines: distributeTurnTimings(PRACTICE_BLOCKS[2].turns, 0, rReadEnd),
          },
          explanation: {
            startSec: +rExpStart.toFixed(2),
            endSec: +rExpEnd.toFixed(2),
            lines: distributeTurnTimings(PRACTICE_BLOCKS[3].turns, rExpStart, rExpEnd),
          },
          qa: {
            startSec: +rQaStart.toFixed(2),
            endSec: +rQaEnd.toFixed(2),
            questionStartsSec: qaStartsOffset,
            lines: distributeTurnTimings(PRACTICE_BLOCKS[4].turns, rQaStart, rQaEnd),
          },
        },
      },
    },
  };

  fs.writeFileSync(TIMINGS_PATH, JSON.stringify(timings, null, 2) + '\n');
  console.log(`NILE READY! ${NILE_MP3} (${nileDur.toFixed(2)}s, ${(fs.statSync(NILE_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`RIYADH READY! ${RIYADH_MP3} (${riyadhDur.toFixed(2)}s, ${(fs.statSync(RIYADH_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error('FAILED:', String(err?.message || err).slice(0, 600));
  process.exit(1);
});
