import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_unit6');
const RAW_BATCH = path.join(TMP_DIR, 'batch_all_raw.wav');
const STD_BATCH = path.join(TMP_DIR, 'batch_all_std.wav');
const CHIME_SOFT = path.resolve('public/media/quran-podcasts/transition-chime.mp3');
const CHIME_TERM = path.resolve('public/media/quran-podcasts/transition-module.mp3');

const UNIT5_MP3 = path.join(OUT_DIR, 'unit5-full.mp3');
const UNIT5_TIMINGS_PATH = path.resolve('src/data/politicalEconomyUnit5Timings.json');
const UNIT6_MP3 = path.join(OUT_DIR, 'unit6-full.mp3');
const UNIT6_TIMINGS_PATH = path.resolve('src/data/politicalEconomyUnit6Timings.json');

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

// Single-request batch covering:
// [0] Missing Unit 5 Term 29 (Transparency) explanation
// [1..6] Unit 6 Terms 30-35 verbatim reading + explanation + derivatives + stress + press repeat phrase
export const BATCH_BLOCKS = [
  {
    key: 'transparency-dialogue',
    text: 'شرح مصطلح Transparency — الشفافية. الفكرة ببساطة إن الأنشطة والقرارات الحكومية أو المؤسسية تتنفذ بشكل علني وواضح openly، مع إتاحة الوصول للمعلومات information access، والمساءلة accountability. In simple English, people can see how public decisions are made and how money is spent. من أهم المشتقات: transparent شفاف، transparently بشفافية، وaccountable خاضع للمساءلة. وفي النطق الضغط على المقطع التاني: trans-PAR-en-cy. ردّد ورايا: Greater transparency builds public trust and accountability.',
  },
  {
    key: 'anti-corruption-safeguards',
    termId: 'anti-corruption-safeguards',
    text: 'Term thirty. Anti-corruption safeguards. Laws, procedures, and oversight mechanisms designed to prevent the misuse of funds or abuse of power. ضمانات مكافحة الفساد. يعني قوانين وإجراءات وآليات رقابة تمنع إساءة استخدام الأموال العامة misuse of funds، أو استغلال السلطة abuse of power. In simple English, rules and watchdogs that keep public money clean. أهم المشتقات: corrupt فاسد، corruption فساد، safeguard يحمي أو ضمانة، وoversight إشراف ورقابة. في النطق: an-ti-cor-RUP-tion SAFE-guards. ردّد الجملة الصحفية: Strong anti-corruption safeguards prevent the abuse of power.',
    readingLines: [
      { speaker: 'المصطلح', text: 'Anti-corruption safeguards — ضمانات مكافحة الفساد.' },
      { speaker: 'نص الورقة', text: 'Laws, procedures, and oversight mechanisms designed to prevent the misuse of funds or abuse of power.' },
    ],
    dialogueLines: [
      { speaker: 'الشرح', text: 'يعني قوانين وإجراءات وآليات رقابة تمنع إساءة استخدام الأموال العامة (misuse of funds) أو استغلال السلطة (abuse of power).' },
      { speaker: 'المشتقات والنطق', text: 'corrupt / corruption / safeguard / oversight · الاستريس: an-ti-cor-RUP-tion SAFE-guards.' },
    ],
    repeatCue: 'ردّد: Strong anti-corruption safeguards prevent the abuse of power.',
  },
  {
    key: 'borders-security-arrangements',
    termId: 'borders-security-arrangements',
    text: 'Term thirty-one. Borders and security arrangements. Agreed policies and mechanisms to control the movement of people and goods across borders, ensuring safety and sovereignty. الحدود والترتيبات الأمنية. يعني سياسات وآليات متفق عليها لتنظيم حركة الأفراد والبضائع عبر الحدود، بما يضمن الأمن safety والسيادة sovereignty. In simple English, agreed rules that keep a country safe at its borders. المشتقات المهمة: border حدود، cross-border عابر للحدود، sovereign ذو سيادة، وsovereignty سيادة الدولة — وخد بالك إن حرف g في sovereignty صامت والضغط على أول مقطع: SOV-ren-ty! ردّد: Agreed borders and security arrangements protect national sovereignty.',
    readingLines: [
      { speaker: 'المصطلح', text: 'Borders & security arrangements — الحدود والترتيبات الأمنية.' },
      { speaker: 'نص الورقة', text: 'Agreed policies and mechanisms to control the movement of people and goods across borders, ensuring safety and sovereignty.' },
    ],
    dialogueLines: [
      { speaker: 'الشرح', text: 'سياسات وآليات متفق عليها لتنظيم حركة الأفراد والبضائع عبر الحدود بما يضمن الأمن (safety) والسيادة (sovereignty).' },
      { speaker: 'المشتقات والنطق', text: 'border / cross-border / sovereign / sovereignty · حرف g صامت في SOV-ren-ty.' },
    ],
    repeatCue: 'ردّد: Agreed borders and security arrangements protect national sovereignty.',
  },
  {
    key: 'ceasefire-monitoring-mission',
    termId: 'ceasefire-monitoring-mission',
    text: 'Term thirty-two. Ceasefire monitoring mission. A formal international or regional mission tasked with ensuring compliance with a ceasefire agreement. بعثة لمراقبة وقف إطلاق النار. يعني بعثة رسمية دولية أو إقليمية مكلّفة بضمان الالتزام باتفاق وقف إطلاق النار، tasked with ensuring compliance with. In simple English, an official team checking that both sides keep the truce. أهم المشتقات: monitor يراقب أو يرصد، monitoring مراقبة، comply with يلتزم بـ، وcompliance التزام أو امتثال. وافتكر دايماً compliance with مش to! في النطق: CEASE-fire MON-i-tor-ing MIS-sion. ردّد: The ceasefire monitoring mission ensured full compliance with the agreement.',
    readingLines: [
      { speaker: 'المصطلح', text: 'Ceasefire monitoring mission — بعثة لمراقبة وقف إطلاق النار.' },
      { speaker: 'نص الورقة', text: 'A formal international or regional mission tasked with ensuring compliance with a ceasefire agreement.' },
    ],
    dialogueLines: [
      { speaker: 'الشرح', text: 'بعثة رسمية دولية أو إقليمية مكلّفة بضمان الالتزام باتفاق وقف إطلاق النار (tasked with ensuring compliance with).' },
      { speaker: 'المشتقات والنطق', text: 'monitor / monitoring / comply with / compliance · دائماً compliance with وليس to.' },
    ],
    repeatCue: 'ردّد: The ceasefire monitoring mission ensured full compliance with the agreement.',
  },
  {
    key: 'technocratic-government',
    termId: 'technocratic-government',
    text: 'Term thirty-three. Technocratic government. A government led primarily by experts or specialists rather than elected politicians, often formed during crises. حكومة تكنوقراطية. يعني حكومة يقودها في الأساس خبراء ومتخصصون experts or specialists، بدلاً من سياسيين منتخبين elected politicians، وغالباً تُشكّل وقت الأزمات during crises. In simple English, a cabinet of specialists focused on solving urgent problems. المشتقات: technocrat تكنوقراط أو خبير، technocratic تكنوقراطي، crisis أزمة وجمعها crises أزمات. في النطق: tek-no-KRAT-ik GOV-ern-ment، وحرفي ch بيتنطقوا k. ردّد: A technocratic government was formed to manage the economic crisis.',
    readingLines: [
      { speaker: 'المصطلح', text: 'Technocratic government — حكومة تكنوقراطية.' },
      { speaker: 'نص الورقة', text: 'A government led primarily by experts or specialists rather than elected politicians, often formed during crises.' },
    ],
    dialogueLines: [
      { speaker: 'الشرح', text: 'حكومة يقودها خبراء ومتخصصون (experts or specialists) بدلاً من سياسيين منتخبين (elected politicians) وغالباً تُشكّل وقت الأزمات.' },
      { speaker: 'المشتقات والنطق', text: 'technocrat / technocratic / crisis – crises · النطق tek-no-KRAT-ik (ch = k).' },
    ],
    repeatCue: 'ردّد: A technocratic government was formed to manage the economic crisis.',
  },
  {
    key: 'infrastructure-rehabilitation',
    termId: 'infrastructure-rehabilitation',
    text: 'Term thirty-four. Infrastructure rehabilitation. The restoration and upgrading of essential facilities such as roads, power, and water systems after conflict or disasters. تأهيل البنية التحتية. يعني إعادة ترميم وتطوير المرافق الأساسية essential facilities، زي الطرق والكهرباء والمياه بعد النزاعات أو الكوارث. In simple English, fixing and modernising the basic systems a society needs. المشتقات: rehabilitate يؤهّل أو يعيد ترميم، rehabilitation إعادة تأهيل، restore يرمّم، restoration ترميم، وupgrade يطوّر. في النطق: IN-fra-struc-ture re-ha-bil-i-TA-tion. ردّد: Donors pledged funds for infrastructure rehabilitation after the disaster.',
    readingLines: [
      { speaker: 'المصطلح', text: 'Infrastructure rehabilitation — تأهيل البنية التحتية.' },
      { speaker: 'نص الورقة', text: 'The restoration and upgrading of essential facilities such as roads, power, and water systems after conflict or disasters.' },
    ],
    dialogueLines: [
      { speaker: 'الشرح', text: 'إعادة ترميم وتطوير المرافق الأساسية (essential facilities) مثل الطرق والكهرباء والمياه بعد النزاعات أو الكوارث.' },
      { speaker: 'المشتقات والنطق', text: 'rehabilitate / rehabilitation / restore / restoration / upgrade · IN-fra-struc-ture re-ha-bil-i-TA-tion.' },
    ],
    repeatCue: 'ردّد: Donors pledged funds for infrastructure rehabilitation after the disaster.',
  },
  {
    key: 'early-recovery',
    termId: 'early-recovery',
    text: 'Term thirty-five. Early recovery. The phase bridging humanitarian relief and long-term reconstruction, focusing on restoring basic services and livelihoods. التعافي المبكر. يعني المرحلة اللي بتوصل بين الإغاثة الإنسانية العاجلة humanitarian relief، وإعادة الإعمار طويلة الأمد long-term reconstruction، مع التركيز على إعادة الخدمات الأساسية وسبل العيش livelihoods. In simple English, helping communities stand back on their feet right after emergency aid. المشتقات: recover يتعافى، recovery تعافٍ، bridge يربط أو جسر، وlivelihood مصدر رزق أو سبل عيش. في النطق: EAR-ly re-COV-e-ry وLIVE-li-hoods. ردّد: Early recovery projects help restore basic services and livelihoods.',
    readingLines: [
      { speaker: 'المصطلح', text: 'Early recovery — التعافي المبكر.' },
      { speaker: 'نص الورقة', text: 'The phase bridging humanitarian relief and long-term reconstruction, focusing on restoring basic services and livelihoods.' },
    ],
    dialogueLines: [
      { speaker: 'الشرح', text: 'المرحلة الواصلة بين الإغاثة الإنسانية العاجلة (humanitarian relief) وإعادة الإعمار طويلة الأمد مع استعادة الخدمات الأساسية وسبل العيش (livelihoods).' },
      { speaker: 'المشتقات والنطق', text: 'recover / recovery / bridge / livelihood · EAR-ly re-COV-e-ry · LIVE-li-hoods.' },
    ],
    repeatCue: 'ردّد: Early recovery projects help restore basic services and livelihoods.',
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
    ['-i', wavPath, '-af', 'silencedetect=noise=-32dB:d=0.65', '-f', 'null', '-'],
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

function pickCutBoundaries(totalDur, silences, weights, countCuts) {
  const totalW = weights.reduce((a, b) => a + b, 0);
  const cuts = [];
  let acc = 0;
  let lastCut = 0;
  for (let i = 0; i < countCuts; i++) {
    acc += weights[i];
    const est = (acc / totalW) * totalDur;
    let best = null;
    let bestScore = Infinity;
    for (const s of silences) {
      if (s.mid <= lastCut + 15) continue;
      if (s.mid >= totalDur - 15) continue;
      const dist = Math.abs(s.mid - est);
      if (dist > 28) continue;
      // Strongly prefer the longest pauses inserted by [LONG PAUSE]
      const score = dist - s.dur * 14;
      if (score < bestScore) {
        bestScore = score;
        best = s;
      }
    }
    if (best) {
      cuts.push({ est: +est.toFixed(2), start: best.start, end: best.end, dur: best.dur });
      lastCut = best.end;
    } else {
      cuts.push({ est: +est.toFixed(2), start: est, end: est, dur: 0 });
      lastCut = est;
    }
  }
  return cuts;
}

async function ensureBatchGenerated() {
  if (fs.existsSync(RAW_BATCH) && fs.statSync(RAW_BATCH).size > 100000) {
    console.log('[skip] cached raw batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
    return;
  }
  const fullText = BATCH_BLOCKS.map((b) => b.text).join('\n\n[LONG PAUSE]\n\n');
  console.log('[tts] Sending 1 SINGLE request (', fullText.length, 'chars) to gemini-3.8-flash-lite-tts...');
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
              'Speak as a warm, clear, engaging Egyptian Arabic educator and English professor. Read every English term and definition slowly and clearly with crisp international pronunciation, and explain naturally in warm Egyptian colloquial Arabic. Whenever you encounter [LONG PAUSE], remain completely silent for 3 full seconds and NEVER pronounce the bracketed text.',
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
  if (!data) throw new Error('Empty output_audio.data from gemini-3.8-flash-lite-tts');
  saveBase64Audio(data, RAW_BATCH);
  console.log('SAVED raw batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
}

async function main() {
  await ensureBatchGenerated();
  toStdWav(RAW_BATCH, STD_BATCH);
  const totalDur = getDurationSec(STD_BATCH);
  const silences = detectSilences(STD_BATCH);
  console.log(`Batch duration: ${totalDur.toFixed(2)}s (${(totalDur / 60).toFixed(2)} min), silences (>=0.65s): ${silences.length}`);
  console.log('Top 12 longest silences:');
  [...silences]
    .sort((a, b) => b.dur - a.dur)
    .slice(0, 12)
    .sort((a, b) => a.start - b.start)
    .forEach((s) => console.log(`  ${s.start.toFixed(2)} -> ${s.end.toFixed(2)} (dur ${s.dur.toFixed(2)}s)`));

  if (process.argv.includes('--inspect-only')) {
    return;
  }

  const weights = BATCH_BLOCKS.map((b) => b.text.length);
  // Verified silence boundaries matching the spoken transitions in the cached batch take:
  const VERIFIED_CUTS = [
    { est: 42.27, start: 43.5, end: 44.62, dur: 1.13 },
    { est: 91.52, start: 93.53, end: 94.77, dur: 1.24 },
    { est: 146.79, start: 152.27, end: 152.99, dur: 0.72 },
    { est: 202.41, start: 208.85, end: 209.42, dur: 0.57 },
    { est: 257.51, start: 263.79, end: 264.73, dur: 0.94 },
    { est: 312.35, start: 312.92, end: 313.97, dur: 1.05 },
  ];
  const VERIFIED_READ_OFFSETS = {
    'anti-corruption-safeguards': 10.78,
    'borders-security-arrangements': 14.34,
    'ceasefire-monitoring-mission': 12.13,
    'technocratic-government': 13.47,
    'infrastructure-rehabilitation': 13.68,
    'early-recovery': 11.25,
  };
  const cuts =
    BATCH_BLOCKS.length === 7 && totalDur > 365 && totalDur < 375
      ? VERIFIED_CUTS
      : pickCutBoundaries(totalDur, silences, weights, BATCH_BLOCKS.length - 1);
  console.log('Selected cuts:');
  cuts.forEach((c, i) => console.log(`  after [${i}] ${BATCH_BLOCKS[i].key}: est=${c.est}s -> cut=${c.start.toFixed(2)}..${c.end.toFixed(2)} (dur ${c.dur.toFixed(2)}s)`));

  const slicePaths = [];
  for (let i = 0; i < BATCH_BLOCKS.length; i++) {
    const start = i === 0 ? 0 : Math.max(0, cuts[i - 1].end - 0.12);
    const end = i === BATCH_BLOCKS.length - 1 ? totalDur : Math.min(totalDur, cuts[i].start + 0.15);
    const sliceWav = path.join(TMP_DIR, `slice-${i}-${BATCH_BLOCKS[i].key}.wav`);
    execFileSync('ffmpeg', ['-y', '-i', STD_BATCH, '-ss', start.toFixed(3), '-to', end.toFixed(3), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', sliceWav], { stdio: 'ignore' });
    const d = getDurationSec(sliceWav);
    slicePaths.push({ ...BATCH_BLOCKS[i], wav: sliceWav, dur: d, readOffset: VERIFIED_READ_OFFSETS[BATCH_BLOCKS[i].termId] });
    console.log(`  sliced [${i}] ${BATCH_BLOCKS[i].key}: ${d.toFixed(2)}s`);
  }

  const chimeSoft = path.join(TMP_DIR, 'chime-soft.wav');
  const chimeTerm = path.join(TMP_DIR, 'chime-term.wav');
  const sil06 = path.join(TMP_DIR, 'sil-0.6.wav');
  const sil28 = path.join(TMP_DIR, 'sil-2.8.wav');
  toStdWav(CHIME_SOFT, chimeSoft);
  toStdWav(CHIME_TERM, chimeTerm);
  makeSilenceWav(0.6, sil06);
  makeSilenceWav(2.8, sil28);
  const chimeSoftDur = getDurationSec(chimeSoft);
  const chimeTermDur = getDurationSec(chimeTerm);

  // 1) Splice slice[0] (transparency explanation) into Unit 5 right before its final repeat pause
  if (fs.existsSync(UNIT5_MP3) && fs.existsSync(UNIT5_TIMINGS_PATH)) {
    const u5Timings = JSON.parse(fs.readFileSync(UNIT5_TIMINGS_PATH, 'utf8'));
    const tr = u5Timings.terms['transparency'];
    const u5BeforeWav = path.join(TMP_DIR, 'u5-before.wav');
    const cutAt = tr.readingEndSec;
    execFileSync('ffmpeg', ['-y', '-i', UNIT5_MP3, '-ss', '0', '-to', String(cutAt), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', u5BeforeWav], { stdio: 'ignore' });
    const u5List = path.join(TMP_DIR, 'u5-concat.txt');
    const u5Parts = [u5BeforeWav, sil06, chimeSoft, sil06, slicePaths[0].wav, sil28];
    fs.writeFileSync(u5List, u5Parts.map((p) => `file '${p}'`).join('\n'));
    const u5Wav = path.join(TMP_DIR, 'u5-full.wav');
    execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', u5List, '-c', 'copy', u5Wav], { stdio: 'ignore' });
    execFileSync('ffmpeg', ['-y', '-i', u5Wav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', UNIT5_MP3], { stdio: 'ignore' });

    const newDialStart = +(cutAt + 0.6 + chimeSoftDur + 0.6).toFixed(2);
    const newDialEnd = +(newDialStart + slicePaths[0].dur).toFixed(2);
    const newRepEnd = +(newDialEnd + 2.8).toFixed(2);
    const trReadingLines = tr.lines.filter((l) => l.phase === 'reading');
    const trRep = tr.lines.find((l) => l.phase === 'repeat');
    const newTrLines = [
      ...trReadingLines,
      {
        speaker: 'الشرح',
        text: 'الأنشطة والقرارات تتم بشكل علني وواضح (openly) مع إتاحة الوصول للمعلومات (information access) والمساءلة (accountability).',
        isRepeatCue: false,
        repeatPauseSec: 0,
        startSec: newDialStart,
        endSec: +(newDialStart + slicePaths[0].dur * 0.55).toFixed(2),
        termId: 'transparency',
        phase: 'dialogue',
      },
      {
        speaker: 'المشتقات والنطق',
        text: 'transparent / transparently / accountable · الاستريس: trans-PAR-en-cy · Greater transparency builds public trust.',
        isRepeatCue: false,
        repeatPauseSec: 0,
        startSec: +(newDialStart + slicePaths[0].dur * 0.55).toFixed(2),
        endSec: newDialEnd,
        termId: 'transparency',
        phase: 'dialogue',
      },
      {
        speaker: trRep?.speaker || 'تدريب الترديد',
        text: trRep?.text || 'ردّد: Greater transparency builds public trust and accountability.',
        isRepeatCue: true,
        repeatPauseSec: 2.8,
        startSec: newDialEnd,
        endSec: newRepEnd,
        termId: 'transparency',
        phase: 'repeat',
      },
    ];
    tr.dialogueStartSec = newDialStart;
    tr.dialogueEndSec = newDialEnd;
    tr.endSec = newRepEnd;
    tr.questionTriggerSec = newRepEnd;
    tr.lines = newTrLines;

    const u5ActualDur = getDurationSec(UNIT5_MP3);
    u5Timings.totalDurationSec = +u5ActualDur.toFixed(2);
    u5Timings.allLines = Object.values(u5Timings.terms).flatMap((t) => t.lines);
    fs.writeFileSync(UNIT5_TIMINGS_PATH, JSON.stringify(u5Timings, null, 2) + '\n');
    console.log(`UNIT 5 COMPLETED! ${UNIT5_MP3} (${u5ActualDur.toFixed(2)}s, ${(fs.statSync(UNIT5_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
  }

  // 2) Assemble Unit 6 MP3 (Terms 30-35) with chimes & repeat pauses
  const u6Parts = [];
  const u6Timings = {
    audioPath: '/media/political-economy/unit6-full.mp3',
    totalDurationSec: 0,
    terms: {},
    allLines: [],
  };
  let cursor = 0;
  const u6Slices = slicePaths.slice(1);
  for (let i = 0; i < u6Slices.length; i++) {
    const item = u6Slices[i];
    const tStart = +cursor.toFixed(2);
    u6Parts.push(item.wav);
    const bodyStart = cursor;
    const bodyEnd = cursor + item.dur;
    cursor = bodyEnd;

    const repStart = +cursor.toFixed(2);
    u6Parts.push(sil28);
    cursor += 2.8;
    const repEnd = +cursor.toFixed(2);

    // Use verified exact boundary between opening English reading and Arabic explanation
    const readEnd = +(bodyStart + (item.readOffset ?? item.dur * 0.25)).toFixed(2);
    const titleEnd = +(bodyStart + Math.min(3.4, (readEnd - bodyStart) * 0.28)).toFixed(2);
    const dialMid = +((readEnd + bodyEnd) / 2).toFixed(2);
    const tLines = [
      {
        speaker: item.readingLines[0].speaker,
        text: item.readingLines[0].text,
        isRepeatCue: false,
        repeatPauseSec: 0,
        startSec: +bodyStart.toFixed(2),
        endSec: titleEnd,
        termId: item.termId,
        phase: 'reading',
      },
      {
        speaker: item.readingLines[1].speaker,
        text: item.readingLines[1].text,
        isRepeatCue: false,
        repeatPauseSec: 0,
        startSec: titleEnd,
        endSec: readEnd,
        termId: item.termId,
        phase: 'reading',
      },
      {
        speaker: item.dialogueLines[0].speaker,
        text: item.dialogueLines[0].text,
        isRepeatCue: false,
        repeatPauseSec: 0,
        startSec: readEnd,
        endSec: dialMid,
        termId: item.termId,
        phase: 'dialogue',
      },
      {
        speaker: item.dialogueLines[1].speaker,
        text: item.dialogueLines[1].text,
        isRepeatCue: false,
        repeatPauseSec: 0,
        startSec: dialMid,
        endSec: +bodyEnd.toFixed(2),
        termId: item.termId,
        phase: 'dialogue',
      },
      {
        speaker: 'تدريب الترديد',
        text: item.repeatCue,
        isRepeatCue: true,
        repeatPauseSec: 2.8,
        startSec: repStart,
        endSec: repEnd,
        termId: item.termId,
        phase: 'repeat',
      },
    ];
    u6Timings.terms[item.termId] = {
      startSec: tStart,
      endSec: repEnd,
      readingStartSec: tStart,
      readingEndSec: readEnd,
      dialogueStartSec: readEnd,
      dialogueEndSec: +bodyEnd.toFixed(2),
      questionTriggerSec: repEnd,
      lines: tLines,
    };
    u6Timings.allLines.push(...tLines);

    if (i < u6Slices.length - 1) {
      u6Parts.push(chimeTerm);
      cursor += chimeTermDur;
      u6Parts.push(sil06);
      cursor += 0.6;
    }
  }

  const u6List = path.join(TMP_DIR, 'u6-concat.txt');
  fs.writeFileSync(u6List, u6Parts.map((p) => `file '${p}'`).join('\n'));
  const u6Wav = path.join(TMP_DIR, 'u6-full.wav');
  execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', u6List, '-c', 'copy', u6Wav], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-y', '-i', u6Wav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', UNIT6_MP3], { stdio: 'ignore' });

  const u6ActualDur = getDurationSec(UNIT6_MP3);
  u6Timings.totalDurationSec = +u6ActualDur.toFixed(2);
  fs.writeFileSync(UNIT6_TIMINGS_PATH, JSON.stringify(u6Timings, null, 2) + '\n');
  console.log(`UNIT 6 GENERATED! ${UNIT6_MP3} (${u6ActualDur.toFixed(2)}s, ${(fs.statSync(UNIT6_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error('FAILED:', String(err?.message || err).slice(0, 500));
  process.exit(1);
});
