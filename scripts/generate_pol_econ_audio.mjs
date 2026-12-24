import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_audio');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyTimings.json');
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
    id: 'ceasefire',
    term: 'Ceasefire',
    readingText:
      'Term one. Ceasefire. ... A temporary suspension of fighting, agreed upon by conflicting parties, usually to allow negotiations or humanitarian aid. ... Not necessarily a permanent peace. ... Now repeat after me: ... Ceasefire. ... A temporary suspension of fighting.',
    readingLines: [
      { speaker: 'القراءة', text: 'Ceasefire.' },
      { speaker: 'القراءة', text: 'A temporary suspension of fighting agreed upon by conflicting parties, usually to allow negotiations or humanitarian aid.' },
      { speaker: 'القراءة', text: 'Not necessarily a permanent peace.' },
      { speaker: 'القراءة', text: 'ردّد معي: Ceasefire — A temporary suspension of fighting.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostF', display: 'الفتاة', text: 'أهلاً بيكم في أول مصطلح من قاموس السياسة والاقتصاد: Ceasefire — وقف إطلاق النار. الفكرة الأساسية إنه تعليق مؤقت للقتال، مش نهاية دائمة للحرب. قولها ورايا بصوت واضح: temporary suspension of fighting!' },
      { speaker: 'HostM', display: 'الشاب', text: 'ممتازين! In simple English, a ceasefire is a short pause in fighting so both sides can talk or let aid in. وخدوا بالكم من العبارات المهمة في التعريف: agreed upon يعني متفق عليه بين، conflicting parties الأطراف المتصارعة، وhumanitarian aid المساعدات الإنسانية، وكلمة negotiations يعني المفاوضات.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'خلونا نقف عند مشتقات كلمة negotiation لأنها يومياً في الأخبار: negotiate فعل بمعنى يتفاوض، negotiations مفاوضات، negotiator مفاوض، وnegotiable قابل للتفاوض وعكسها non-negotiable غير قابل للتفاوض.' },
      { speaker: 'HostM', display: 'الشاب', text: 'وكمان suspension جاية من الفعل suspend يعلّق مؤقتاً، وhumanitarian للإغاثة الإنسانية غير human بشري. في التقارير بتشوفوا كتير humanitarian crisis أزمة إنسانية وhumanitarian corridor ممر إنساني.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'دلوقتي للنطق والاستريس! الضغط على أول مقطع: CEASE-fire، والـ s حادة مش z. وفي التعريف: sus-PEN-sion، ne-go-ti-A-tions، hu-man-i-TAR-i-an. وفي الكلام المتصل بنربط: agreed upon، وsuspension of fighting بخفة، وhumanitarian aid.' },
      { speaker: 'HostM', display: 'الشاب', text: 'ونصيحة للمؤتمرات والتقارير الصحفية: استخدم الأفعال المعتمدة زي call for a ceasefire أو declare a ceasefire. يلا ردّد الجملة الصحفية دي: They called for an immediate ceasefire.' },
    ],
    repeatCloseCue: 'ردّد: They called for an immediate ceasefire.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'peace-summit',
    term: 'Peace summit',
    readingText:
      'Term two. Peace summit. ... A high-level international meeting of leaders or officials, aimed at negotiating or consolidating agreements, to end conflict and build long-term stability. ... Repeat after me: ... Peace summit. ... Consolidating agreements.',
    readingLines: [
      { speaker: 'القراءة', text: 'Peace summit.' },
      { speaker: 'القراءة', text: 'A high-level international meeting of leaders or officials aimed at negotiating or consolidating agreements to end conflict and build long-term stability.' },
      { speaker: 'القراءة', text: 'ردّد معي: Peace summit — consolidating agreements.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostM', display: 'الشاب', text: 'تاني مصطلح معانا هو Peace summit — قمة للسلام. لاحظوا وصفها بـ high-level international meeting، يعني اجتماع دولي رفيع المستوى بيحضره leaders قادة ورؤساء، أو officials مسؤولون رسميون.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'Yes, it is a top-level meeting to negotiate new deals, or to strengthen existing ones. وعبارة aimed at يعني يهدف إلى، وconsolidating agreements ترسيخ أو تثبيت الاتفاقات، وlong-term stability استقرار طويل الأمد.' },
      { speaker: 'HostM', display: 'الشاب', text: 'تعالوا نفصّل مشتقات كلمتين مهمين جداً في الصحافة الدولية: official رسمي كصفة، officials مسؤولون رسميون كاسم زي senior officials كبار المسؤولين، officially رسمياً، وعكسها unofficial غير رسمي.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'أما consolidate فهي كنز لطلبة السياسة والاقتصاد: consolidate يرسّخ أو يوحّد، consolidation ترسيخ أو ضبط — وفي الاقتصاد هتسمعوا fiscal consolidation الضبط المالي — وconsolidated report يعني تقرير موحّد. وكمان stability من stable مستقر، stabilize يثبّت الأسعار أو الاستقرار، وعكسها instability.' },
      { speaker: 'HostM', display: 'الشاب', text: 'في النطق والاستريس: PEACE SUM-mit من غير ما نكسر بين حرفَي الـ s بحرف متحرك، قولها متصلة: pea-ssummit. وخدوا بالكم من خدعة الاستريس في conflict: لو اسم يبقى CON-flict، ولو فعل يبقى con-FLICT! وفي الكلام المتصل: aimed at، وleaders or officials.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'ومهنياً في أي بيان رسمي، انزل بنبرة صوتك بهدوء عند عبارة long-term stability. ردّد ورايا الجملة كاملة: Leaders met to build long-term stability.' },
    ],
    repeatCloseCue: 'ردّد: Leaders met to build long-term stability.',
    repeatPauseSec: 2.8,
  },
  {
    id: 'mediation',
    term: 'Mediation',
    readingText:
      'Term three. Mediation. ... A process where a neutral third party facilitates talks between conflicting sides, helping them communicate and reach compromise without imposing a solution. ... Repeat after me: ... Mediation. ... Reach a compromise.',
    readingLines: [
      { speaker: 'القراءة', text: 'Mediation.' },
      { speaker: 'القراءة', text: 'A process where a neutral third party facilitates talks between conflicting sides, helping them communicate and reach compromise without imposing a solution.' },
      { speaker: 'القراءة', text: 'ردّد معي: Mediation — reach a compromise.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostF', display: 'الفتاة', text: 'المصطلح التالت أساسي في حل النزاعات: Mediation — الوساطة. يعني طرف ثالث محايد a neutral third party بيسهّل المحادثات facilitates talks بين الأطراف المتصارعة، عشان يوصلوا لحل وسط compromise من غير ما يفرض عليهم حل without imposing a solution.' },
      { speaker: 'HostM', display: 'الشاب', text: 'In simple English, a mediator opens the door for dialogue, but does not force the decision. وده الفرق المهني بين mediation الوساطة غير الملزمة، وarbitration التحكيم اللي بيصدر قرار ملزم.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'نقف بقى عند مشتقات compromise لأن لها معنيين في التقارير الدولية! كاسم تعني حل وسط أو تسوية: reach a compromise. وكفعل قد تعني يقدم تنازلات متبادلة، لكن انتبه للمعنى التاني في الصحافة: أحياناً تعني يعرّض للخطر أو يُضعف، زي compromise national security! وuncompromising يعني متشدّد لا يقبل المساومة.' },
      { speaker: 'HostM', display: 'الشاب', text: 'ومشتقات mediation نفسها: mediate يتوسط، mediator وسيط. وكمان facilitate ييسّر، facilitator ميسّر، facilitation تيسير — غير facility منشأة. وimpose يفرض، ومشتقها imposition زي imposition of tariffs فرض رسوم جمركية.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'واحذروا لخبطة النطق الشهيرة! mee-di-AY-shun هي الوساطة، غير med-i-TAY-shun اللي معناها التأمل! والقاعدة الذهبية: الاستريس دايماً قبل tion. كمان COM-pro-mise آخرها صوت z مش s، وim-POS-ing بالـ z.' },
      { speaker: 'HostM', display: 'الشاب', text: 'في الكلام المتصل نهدّي الـ d في third party، ونربط imposing a solution. قولها بصوت واثق: The neutral mediator facilitated talks to reach a compromise.' },
    ],
    repeatCloseCue: 'ردّد: The neutral mediator facilitated talks to reach a compromise.',
    repeatPauseSec: 3.0,
  },
  {
    id: 'cbms',
    term: 'Confidence-building measures (CBMs)',
    readingText:
      'Term four. Confidence-building measures, C B Ms. ... Specific actions by conflicting sides to reduce mistrust, such as troop withdrawal, sharing information, or establishing hotlines. ... Repeat after me: ... Confidence-building measures. ... Troop withdrawal.',
    readingLines: [
      { speaker: 'القراءة', text: 'Confidence-building measures (CBMs).' },
      { speaker: 'القراءة', text: 'Specific actions by conflicting sides to reduce mistrust, such as troop withdrawal, sharing information, or establishing hotlines.' },
      { speaker: 'القراءة', text: 'ردّد معي: Confidence-building measures — troop withdrawal.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostM', display: 'الشاب', text: 'لما الطرفين يكونوا فاقدين الثقة، الدبلوماسيين بيبدأوا بـ Confidence-building measures واختصارها CBMs — إجراءات لبناء الثقة. يعني specific actions خطوات محددة لتقليل عدم الثقة والريبة reduce mistrust.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'والتعريف بيدينا تلات أمثلة عملية ومهمة جداً بالعربي: أولاً troop withdrawal يعني انسحاب القوات من مناطق التماس. ثانياً sharing information يعني تبادل ومشاركة المعلومات للشفافية. وتالتاً establishing hotlines يعني إنشاء خطوط ساخنة للاتصال المباشر والسريع لمنع سوء الفهم والتصعيد!' },
      { speaker: 'HostM', display: 'الشاب', text: 'In plain English, these are practical steps that lower fear and stop misunderstandings from becoming a crisis. دلوقتي نركز على مشتقات withdrawal: الفعل withdraw يعني يسحب أو ينسحب — في السياسة withdraw troops أو withdraw an ambassador سحب سفير، وفي الاقتصاد withdraw funds سحب أموال. والاسم withdrawal انسحاب أو سحب زي cash withdrawal.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'ومشتقات confidence وmistrust: confident واثق، وconfidence ثقة — هتلاقوها في الاقتصاد consumer confidence ثقة المستهلك، وفي البرلمان vote of confidence تصويت بالثقة. ومتلخبطوهاش مع confidential يعني سرّي! وعكس الثقة mistrust ارتياب، أو distrust شك أقوى. كمان establish يؤسس أو ينشئ، وthe political establishment النخبة أو المؤسسة الحاكمة.' },
      { speaker: 'HostM', display: 'الشاب', text: 'في النطق والاستريس: CON-fidence BIL-ding ME-zhurs. الـ s في measures ناعمة زي vision مش j جامدة! والاختصار بنقوله حروف منفصلة: C - B - Ms بتشديد خفيف على M. وفي الكلام المتصل: such as بتتقال متصلة وخفيفة.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'مهنياً في أي تقرير أو مؤتمر، أول مرة تذكر المصطلح قوله كامل وبعدين الاختصار. ردّد معايا المثال ده: Both sides agreed on confidence-building measures, including establishing hotlines.' },
    ],
    repeatCloseCue: 'ردّد: Confidence-building measures, including establishing hotlines.',
    repeatPauseSec: 3.0,
  },
  {
    id: 'verification-mechanism',
    term: 'Verification mechanism',
    readingText:
      'Term five. Verification mechanism. ... A formal system, often international, for monitoring compliance with peace deals or ceasefires, such as U N observers. ... Repeat after me: ... Verification mechanism. ... Monitoring compliance with.',
    readingLines: [
      { speaker: 'القراءة', text: 'Verification mechanism.' },
      { speaker: 'القراءة', text: 'A formal system, often international, for monitoring compliance with peace deals or ceasefires, such as UN observers.' },
      { speaker: 'القراءة', text: 'ردّد معي: Verification mechanism — monitoring compliance with.', isRepeatCue: true, repeatPauseSec: 2.8 },
    ],
    dialogue: [
      { speaker: 'HostF', display: 'الفتاة', text: 'بعد الاتفاق وبناء الثقة، لازم نظام يتأكد إن الكل ملتزم. ده اسمه Verification mechanism — آلية للتحقق. يعني a formal system نظام رسمي، often international غالباً دولي، for monitoring compliance لمراقبة الالتزام بالاتفاقيات، زي UN observers مراقبي الأمم المتحدة.' },
      { speaker: 'HostM', display: 'الشاب', text: 'In simple English, it is an official system that checks if both sides are really keeping their promises. خلونا نراجع مشتقات verification: الفعل verify يتحقق أو يتثبت من، verification تحقق، verifiable قابل للتحقق زي verifiable data، وunverified غير مُتحقق منه زي unverified reports في الأخبار العاجلة.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'أما عائلة compliance فدي أساسية سياسياً واقتصادياً وقانونياً: comply with فعل بمعنى يمتثل لـ أو يلتزم بـ، compliance امتثال أو التزام — زي regulatory compliance الامتثال التنظيمي في الاقتصاد — compliant ملتزم، وnon-compliance عدم الامتثال، وهي صيغة دبلوماسية وأهدى من كلمة violation انتهاك.' },
      { speaker: 'HostM', display: 'الشاب', text: 'وكمان monitoring جاية من monitor يراقب أو يرصد زي monitor inflation رصد التضخم أو monitor elections مراقبة الانتخابات، وobservers مراقبون من الفعل observe يراقب.' },
      { speaker: 'HostF', display: 'الفتاة', text: 'في النطق والاستريس انتبهوا جيداً: ver-i-fi-CA-tion الضغط قبل tion، أما mechanism فالضغط على أول مقطع MEK-a-ni-zm وحرفَي ch بيتنطقوا k مش tsh! وكمان MON-i-tor-ing، com-PLI-ance، وob-ZER-vers بالـ z. وفي الكلام المتصل الـ t في often غالباً صامتة!' },
      { speaker: 'HostM', display: 'الشاب', text: 'والملاحظة المهنية الذهبية: compliance دايماً معاها حرف الجر with مش to! يلا اختموا الوحدة بترديد الجملة الصحفية دي بصوت واثق: An independent verification mechanism will monitor compliance with the ceasefire.' },
    ],
    repeatCloseCue: 'ردّد: An independent verification mechanism will monitor compliance with the ceasefire.',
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
  // Detect RIFF WAV vs raw L16 PCM
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    fs.writeFileSync(outPath, buf);
    return;
  }
  const sampleRate = 24000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + buf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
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

function extractWavSlice(inputPath, startSec, endSec, outWavPath) {
  execFileSync('ffmpeg', [
    '-y',
    '-i', inputPath,
    '-ss', String(startSec),
    '-to', String(endSec),
    '-ar', '24000',
    '-ac', '1',
    '-sample_fmt', 's16',
    outWavPath,
  ], { stdio: 'ignore' });
}

function seedExistingSlicesFromMaster() {
  const masterMp3 = path.join(OUT_DIR, 'unit1-full.mp3');
  if (!fs.existsSync(masterMp3) || !fs.existsSync(TIMINGS_PATH)) return;

  let existingTimings;
  try {
    existingTimings = JSON.parse(fs.readFileSync(TIMINGS_PATH, 'utf8'));
  } catch {
    return;
  }
  const termTimings = existingTimings?.terms || {};

  for (const term of TERMS) {
    const t = termTimings[term.id];
    if (!t) continue;

    const readWav = path.join(TMP_DIR, `${term.id}-reading.wav`);
    if (
      (!fs.existsSync(readWav) || fs.statSync(readWav).size <= 2000) &&
      typeof t.readingStartSec === 'number' &&
      typeof t.readingEndSec === 'number' &&
      t.readingEndSec - t.readingStartSec > 1.0
    ) {
      extractWavSlice(masterMp3, t.readingStartSec, t.readingEndSec, readWav);
      console.log(`[preserved] reading ${term.id} (${(t.readingEndSec - t.readingStartSec).toFixed(2)}s)`);
    }

    const dialWav = path.join(TMP_DIR, `${term.id}-dialogue.wav`);
    if (
      (!fs.existsSync(dialWav) || fs.statSync(dialWav).size <= 2000) &&
      typeof t.dialogueStartSec === 'number' &&
      typeof t.dialogueEndSec === 'number' &&
      t.dialogueEndSec - t.dialogueStartSec > 1.0
    ) {
      extractWavSlice(masterMp3, t.dialogueStartSec, t.dialogueEndSec, dialWav);
      console.log(`[preserved] dialogue ${term.id} (${(t.dialogueEndSec - t.dialogueStartSec).toFixed(2)}s)`);
    }
  }
}

function updateQuizClipTimings(timings) {
  const quizzesPath = path.resolve('src/data/quizzesData.ts');
  if (!fs.existsSync(quizzesPath)) return;
  const map = [
    { id: 'pe-ls-1', termId: 'ceasefire', windowSec: 7.5 },
    { id: 'pe-ls-2', termId: 'peace-summit', windowSec: 7.75 },
    { id: 'pe-ls-3', termId: 'mediation', windowSec: 7.32 },
    { id: 'pe-ls-4', termId: 'cbms', windowSec: 8.72 },
    { id: 'pe-ls-5', termId: 'verification-mechanism', windowSec: 8.47 },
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
    console.log('[synced] Updated listening clip timestamps in src/data/quizzesData.ts');
  }
}

async function main() {
  seedExistingSlicesFromMaster();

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
    audioPath: '/media/political-economy/unit1-full.mp3',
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

  const combinedWav = path.join(TMP_DIR, 'unit1-full.wav');
  execFileSync('ffmpeg', [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', listFile,
    '-c', 'copy',
    combinedWav,
  ], { stdio: 'ignore' });

  const finalMp3 = path.join(OUT_DIR, 'unit1-full.mp3');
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
