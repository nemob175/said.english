import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
// Fresh temp directory so no stale clips from the previous Unit 2 run are reused
const TMP_DIR = path.resolve('/tmp/pol_econ_unit2_v2_audio');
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

// Unit 2 — Terms 6 to 11, strictly starting with the exact wording from the photographed glossary sheet.
const TERMS = [
  {
    id: 'de-escalation',
    term: 'De-escalation',
    readingText:
      'Unit two, term six. De-escalation. ... Steps to reduce the level of conflict or tension, such as temporary truces or reducing military presence. ... Repeat after me: ... De-escalation. ... Steps to reduce the level of conflict or tension.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'De-escalation.' },
      {
        speaker: 'نص الورقة',
        text: 'Steps to reduce the level of conflict or tension, such as temporary truces or reducing military presence.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: De-escalation — steps to reduce the level of conflict or tension.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'أهلاً بيكم في الوحدة التانية من قاموس المصطلحات السياسية والاقتصادية، المصطلحات من ستة لإحدى عشر! نبدأ بالمصطلح السادس زي ما جه في الورقة بالظبط: De-escalation — خفض التصعيد. يعني Steps to reduce the level of conflict or tension, such as temporary truces or reducing military presence.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'والترجمة المباشرة للتعريف: خطوات لخفض مستوى الصراع أو التوتر، مثل الهدن المؤقتة temporary truces أو تقليل الوجود العسكري reducing military presence. In simple English, it means cooling things down before fighting grows.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'تعالوا نشوف المشتقات المهمة في الأخبار: الفعل escalate يعني يصعّد، والاسم escalation تصعيد، وعكسها de-escalate يخفض التصعيد وde-escalation خفض التصعيد. وعندنا truce هُدنة، وجمعها truces، وعبارة military presence الوجود العسكري.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق والاستريس ركّز: dee-es-ca-LA-tion، الضغطة الأساسية قبل tion، وحرفَي الـ e بين de وescalation يُنطقان بوضوح دون دمج. ومهنياً في البيانات بنقول call for de-escalation أو urge de-escalation.',
      },
    ],
    repeatCloseCue: 'ردّد: Leaders called for temporary truces and urgent de-escalation.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'demilitarisation',
    term: 'Demilitarisation',
    readingText:
      'Term seven. Demilitarisation. ... The removal or restriction of military forces and weapons in a specific area, usually part of peace agreements. ... Repeat after me: ... Demilitarisation. ... Removal or restriction of military forces and weapons.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Demilitarisation.' },
      {
        speaker: 'نص الورقة',
        text: 'The removal or restriction of military forces and weapons in a specific area, usually part of peace agreements.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Demilitarisation — removal or restriction of military forces and weapons.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح السابع في الورقة هو: Demilitarisation — نزع السلاح، أو إخلاء المنطقة من الطابع العسكري. والتعريف بالنص: The removal or restriction of military forces and weapons in a specific area, usually part of peace agreements.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة الدقيقة: إزالة أو تقييد القوات العسكرية والأسلحة في منطقة محددة، ويكون ذلك عادةً جزءاً من اتفاقيات السلام. Notice the spelling note: بالبريطانية Demilitarisation بحرف s، وبالأمريكية Demilitarization بحرف z، والاتنين صح!',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'أهم المشتقات: military عسكري، demilitarise أو demilitarize ينزع السلاح أو يخلي من القوات العسكرية، والصفة demilitarised زي demilitarised zone منطقة منزوعة السلاح والاختصار بتاعها DMZ. وكمان removal إزالة، وrestriction تقييد، وweapons أسلحة.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: dee-MIL-i-tar-i-ZA-tion، الضغطة الأساسية قبل tion، مع نبرة ثانوية على MIL. وفي الأخبار هتسمع دايماً enforce demilitarisation أو establish a demilitarised zone.',
      },
    ],
    repeatCloseCue: 'ردّد: The peace agreement requires the demilitarisation of the border area.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'humanitarian-corridor',
    term: 'Humanitarian corridor',
    readingText:
      'Term eight. Humanitarian corridor. ... A designated safe route or zone created during conflict for civilians or aid to move without threat. ... Repeat after me: ... Humanitarian corridor. ... A designated safe route or zone.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Humanitarian corridor.' },
      {
        speaker: 'نص الورقة',
        text: 'A designated safe route or zone created during conflict for civilians or aid to move without threat.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Humanitarian corridor — a designated safe route or zone.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المصطلح الثامن في الورقة هو: Humanitarian corridor — ممر إنساني. ونص الورقة بيقول: A designated safe route or zone created during conflict for civilians or aid to move without threat.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'يعني بالعربية: مسار أو منطقة آمنة ومخصصة تُنشأ أثناء الصراع لكي يتحرك المدنيون أو المساعدات دون تهديد. In simple English, it is a safe road agreed on during fighting so people and aid can pass safely.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'مفردات ومشتقات مهمة من التعريف: designate يخصّص أو يعيّن رسمياً، designated مخصّص، safe route مسار آمن، civilians مدنيون، aid مساعدات إنسانية، وwithout threat دون تهديد.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'في النطق: hu-man-i-TAR-i-an الضغطة على TAR، وCOR-ri-dor الضغطة على أول مقطع مش الأخير! وكلمة route ممكن تتنطق root أو rowt. وفي البيانات الرسمية بنقول open a humanitarian corridor أو secure a humanitarian corridor.',
      },
    ],
    repeatCloseCue: 'ردّد: Officials opened a humanitarian corridor for civilians and aid to move safely.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'reconstruction',
    term: 'Reconstruction',
    readingText:
      'Term nine. Reconstruction. ... Rebuilding infrastructure, housing, and services in a post-war society, often supported by donors and aid agencies. ... Repeat after me: ... Reconstruction. ... Rebuilding infrastructure, housing, and services.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Reconstruction.' },
      {
        speaker: 'نص الورقة',
        text: 'Rebuilding infrastructure, housing, and services in a post-war society, often supported by donors and aid agencies.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Reconstruction — rebuilding infrastructure, housing, and services.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المصطلح التاسع من الورقة هو: Reconstruction — إعادة الإعمار. ونص التعريف الأولي: Rebuilding infrastructure, housing, and services in a post-war society, often supported by donors and aid agencies.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'الترجمة العربية: إعادة بناء البنية التحتية والإسكان والخدمات في مجتمع ما بعد الحرب، وغالباً ما تدعمها الجهات المانحة ووكالات الإغاثة. Notice how infrastructure means roads, electricity, water, and telecoms — not just buildings.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'مشتقات العائلة: construct يبني، reconstruct يعيد بناء، construction البناء والتشييد، constructive بنّاء. وكمان post-war society مجتمع ما بعد الحرب، وdonor مانح، وaid agencies وكالات الإغاثة والمساعدات.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق والاستريس: re-con-STRUC-tion الضغطة قبل tion، وكلمة IN-fra-struc-ture الضغطة على أول مقطع IN! وفي التقارير بنستخدم post-war reconstruction وpost-conflict reconstruction.',
      },
    ],
    repeatCloseCue: 'ردّد: Aid agencies supported reconstruction in the post-war society.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'donors-conference',
    term: "Donors' conference",
    readingText:
      "Term ten. Donors' conference. ... An international meeting where governments and organizations pledge financial and technical assistance for recovery. ... Repeat after me: ... Donors' conference. ... Pledge financial and technical assistance for recovery.",
    readingLines: [
      { speaker: 'نص الورقة', text: "Donors' conference." },
      {
        speaker: 'نص الورقة',
        text: 'An international meeting where governments and organizations pledge financial and technical assistance for recovery.',
      },
      {
        speaker: 'القراءة',
        text: "ردّد معي: Donors' conference — pledge financial and technical assistance for recovery.",
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: "المصطلح العاشر في الورقة هو: Donors' conference — مؤتمر للمانحين. ونصه بالظبط: An international meeting where governments and organizations pledge financial and technical assistance for recovery.",
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'بالعربية: اجتماع دولي تتعهد فيه الحكومات والمنظمات بتقديم مساعدات مالية وفنية من أجل التعافي. Notice the key verb pledge: معناه يتعهد رسمياً بدعم أو مبلغ مالي في مؤتمر دولي.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'المشتقات المهمة: donate يتبرع أو يمنح، donation تبرع أو منحة، donor مانح أو جهة مانحة، وpledge تعهّد أو يتعهّد. وفرّق بين financial assistance المساعدة المالية وtechnical assistance المساعدة الفنية والخبرات.',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: "في النطق: DO-nors' CON-fer-ence — انتبه إن conference تلات مقاطع سريعة غالباً CON-frence، والفاصلة العليا بعد الـ s لأن المؤتمر يضم عدة مانحين مش مانح واحد! وفي الصحافة بنقول host a donors' conference أو convene a donors' conference.",
      },
    ],
    repeatCloseCue: "ردّد: Governments pledged assistance for recovery at the donors' conference.",
    repeatPauseSec: 2.8,
  },
  {
    id: 'concessional-finance',
    term: 'Concessional finance',
    readingText:
      'Term eleven. Concessional finance. ... Loans or grants provided on terms more favorable than the market, with low interest rates and long repayment periods. ... Repeat after me: ... Concessional finance. ... Low interest rates and long repayment periods.',
    readingLines: [
      { speaker: 'نص الورقة', text: 'Concessional finance.' },
      {
        speaker: 'نص الورقة',
        text: 'Loans or grants provided on terms more favorable than the market, with low interest rates and long repayment periods.',
      },
      {
        speaker: 'القراءة',
        text: 'ردّد معي: Concessional finance — low interest rates and long repayment periods.',
        isRepeatCue: true,
        repeatPauseSec: 2.6,
      },
    ],
    dialogue: [
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'ونختم الوحدة التانية بالمصطلح الحادي عشر زي ما في الورقة بالظبط: Concessional finance — تمويل ميسّر. والنص الأولي: Loans or grants provided on terms more favorable than the market, with low interest rates and long repayment periods.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'يعني بالعربية: قروض أو منح تُقدَّم بشروط أكثر ملاءمة وتيسيراً من السوق، وبأسعار فائدة منخفضة وفترات سداد طويلة. Notice the paper includes both loans قروض تُردّ وgrants منح لا تُردّ!',
      },
      {
        speaker: 'HostF',
        display: 'الفتاة',
        text: 'المشتقات المهمة: finance يموّل أو تمويل، financial مالي، concession امتياز أو تنازل، favorable مؤاتٍ أو ملاءم، interest rate سعر الفائدة، وrepay يسدّد وrepayment السداد.',
      },
      {
        speaker: 'HostM',
        display: 'الشاب',
        text: 'في النطق: con-CES-sion-al حرفَا ss يُنطقان /ʃ/ ناعم والضغطة على CES، وFI-nance أو fi-NANCE الاتنين صح، وFA-vor-a-ble الضغطة على المقطع الأول. وبكده نكون خلّصنا مصطلحات الوحدة التانية من ستة لإحدى عشر كاملة!',
      },
    ],
    repeatCloseCue: 'ردّد: Concessional finance offers low interest rates and long repayment periods.',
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
    { id: 'pe2-ls-1', termId: 'de-escalation', windowSec: 8.5 },
    { id: 'pe2-ls-2', termId: 'demilitarisation', windowSec: 8.5 },
    { id: 'pe2-ls-3', termId: 'humanitarian-corridor', windowSec: 8.5 },
    { id: 'pe2-ls-4', termId: 'reconstruction', windowSec: 8.5 },
    { id: 'pe2-ls-5', termId: 'donors-conference', windowSec: 8.5 },
    { id: 'pe2-ls-6', termId: 'concessional-finance', windowSec: 8.5 },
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

  const combinedWav = path.join(TMP_DIR, 'unit2-full.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', combinedWav],
    { stdio: 'ignore' }
  );

  const finalMp3 = path.join(OUT_DIR, 'unit2-full.mp3');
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
