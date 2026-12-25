import polEconHeroImg from '../assets/images/pol_econ_hero_1798114046239.jpg';
import deEscalationImg from '../assets/images/term_de_escalation_1798127988965.jpg';
import humanitarianCorridorImg from '../assets/images/term_humanitarian_corridor_1798127990237.jpg';
import reconstructionImg from '../assets/images/term_reconstruction_1798127992446.jpg';
import concessionalFinanceImg from '../assets/images/term_concessional_financing_1798127991627.jpg';
import type { PoliticalTerm, PoliticalTermLine, PressTemplateItem } from './politicalEconomyData';
import rawTimings from './politicalEconomyUnit2Timings.json';

type TimingsFile = {
  audioPath: string;
  totalDurationSec: number;
  terms: Record<
    string,
    {
      startSec: number;
      endSec: number;
      readingStartSec: number;
      readingEndSec: number;
      dialogueStartSec: number;
      dialogueEndSec: number;
      questionTriggerSec: number;
      lines: PoliticalTermLine[];
    }
  >;
};

const timings = rawTimings as TimingsFile;

export const POL_ECON_U2_AUDIO_PATH = timings.audioPath;
export const POL_ECON_U2_TOTAL_DURATION = timings.totalDurationSec;

const FALLBACK_TIMING = {
  startSec: 0,
  endSec: 60,
  readingStartSec: 0,
  readingEndSec: 15,
  dialogueStartSec: 16,
  dialogueEndSec: 57,
  questionTriggerSec: 60,
  lines: [] as PoliticalTermLine[],
};

function withTiming(
  id: string,
  base: Omit<
    PoliticalTerm,
    | 'id'
    | 'startSec'
    | 'endSec'
    | 'readingStartSec'
    | 'readingEndSec'
    | 'dialogueStartSec'
    | 'dialogueEndSec'
    | 'questionTriggerSec'
    | 'lines'
  >
): PoliticalTerm {
  const t = timings.terms[id] || FALLBACK_TIMING;
  return {
    id,
    ...base,
    startSec: t.startSec,
    endSec: t.endSec,
    readingStartSec: t.readingStartSec,
    readingEndSec: t.readingEndSec,
    dialogueStartSec: t.dialogueStartSec,
    dialogueEndSec: t.dialogueEndSec,
    questionTriggerSec: t.questionTriggerSec,
    lines: t.lines,
  };
}

// Unit 2 — Terms 06 to 11, verbatim opening text from the photographed glossary sheet.
export const POL_ECON_U2_TERMS: PoliticalTerm[] = [
  withTiming('de-escalation', {
    number: '06',
    term: 'De-escalation',
    arabic: 'خفض التصعيد',
    ipa: '/ˌdiː.es.kəˈleɪ.ʃən/',
    stressMap: 'dee-es-ca-LA-tion',
    image: deEscalationImg,
    panoramaPalette: { bg: '#0c1622', accent: '#f59e0b' },
    definitionEn:
      'Steps to reduce the level of conflict or tension, such as temporary truces or reducing military presence.',
    definitionAr:
      'خطوات لخفض مستوى الصراع أو التوتر، مثل الهدن المؤقتة أو تقليل الوجود العسكري.',
    keyPhrases: [
      {
        phrase: 'reduce the level of conflict or tension',
        arabic: 'خفض مستوى الصراع أو التوتر',
        simpleNote: 'Cooling down clashes or diplomatic anger before they expand.',
      },
      {
        phrase: 'temporary truces',
        arabic: 'هدن مؤقتة',
        simpleNote: 'Short pauses in fighting that create space for talks.',
      },
      {
        phrase: 'reducing military presence',
        arabic: 'تقليل الوجود العسكري',
        simpleNote: 'Pulling back troops, vehicles, or deployments from tense zones.',
      },
      {
        phrase: 'steps to reduce',
        arabic: 'خطوات للحد من / لتقليل',
        simpleNote: 'Concrete, deliberate actions taken by parties to ease a crisis.',
      },
    ],
    derivatives: [
      {
        word: 'escalate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يصعّد / يتفاقم',
        example: 'Escalating prices pressured households.',
      },
      {
        word: 'escalation',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تصعيد',
        example: 'Leaders warned against further escalation.',
      },
      {
        word: 'de-escalate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يخفض التصعيد / يهدّئ',
        example: 'Envoys worked to de-escalate the standoff.',
      },
      {
        word: 'truce / truces',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'هدنة / هدن',
        example: 'A temporary truce allowed aid to arrive.',
      },
      {
        word: 'tension / tensions',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'توتر / توترات',
        example: 'Border tensions eased after talks.',
      },
      {
        word: 'military presence',
        partOfSpeech: 'تركيب اسمي',
        meaningAr: 'وجود عسكري',
        example: 'Both sides discussed reducing military presence.',
      },
    ],
    connectedSpeech: [
      'dee-es-ca-LA-tion → الضغطة الأساسية قبل -tion، ولا تدمج حرفَي e بين de وescalation.',
      'steps to reduce → خفّف كلمة to لتصبح /tə/.',
      'temporary truces → اربط نهاية الكلمة الأولى بسلاسة: tem-po-ra-ry tru-ces.',
      'الاستريس: CON-flict، TEN-sion، MIL-i-tar-y PRES-ence.',
    ],
    pressTip:
      'في الأخبار والبيانات الدبلوماسية استخدم المتلازمات المعتمدة مثل call for de-escalation أو urge de-escalation أو de-escalation talks (محادثات خفض التصعيد).',
    repeatPhrase: 'Leaders called for temporary truces and urgent de-escalation.',
    panoramaQuestion: {
      prompt: 'وفقاً لنص الورقة، ما المقصود بـ (De-escalation)؟',
      options: [
        'Steps to reduce the level of conflict or tension, such as temporary truces or reducing military presence',
        'Increasing trade tariffs to pressure rival economies',
        'Holding an international conference to pledge reconstruction loans',
      ],
      correctIndex: 0,
      praiseMessage: 'برافو عليك! إجابة دقيقة!',
      hintText: 'المصطلح يعني خطوات لتقليل مستوى الصراع أو التوتر مثل الهدن المؤقتة وتقليل الوجود العسكري.',
      explanation:
        'بالضبط: De-escalation = Steps to reduce the level of conflict or tension, such as temporary truces or reducing military presence.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('demilitarisation', {
    number: '07',
    term: 'Demilitarisation',
    arabic: 'نزع السلاح',
    ipa: '/ˌdiː.mɪl.ɪ.tə.raɪˈzeɪ.ʃən/',
    stressMap: 'dee-MIL-i-ta-ri-ZA-tion',
    panoramaPalette: { bg: '#0f172a', accent: '#38bdf8' },
    definitionEn:
      'The removal or restriction of military forces and weapons in a specific area, usually part of peace agreements.',
    definitionAr:
      'إزالة أو تقييد القوات العسكرية والأسلحة في منطقة محددة، ويكون ذلك عادةً جزءاً من اتفاقيات السلام. (التهجئة الأمريكية: Demilitarization)',
    keyPhrases: [
      {
        phrase: 'removal or restriction',
        arabic: 'إزالة أو تقييد',
        simpleNote: 'Either completely pulling out or strictly limiting military strength.',
      },
      {
        phrase: 'military forces and weapons',
        arabic: 'القوات العسكرية والأسلحة',
        simpleNote: 'Soldiers, armor, artillery, and heavy armaments.',
      },
      {
        phrase: 'in a specific area',
        arabic: 'في منطقة محددة',
        simpleNote: 'Often a border strip, buffer zone, or contested territory.',
      },
      {
        phrase: 'part of peace agreements',
        arabic: 'جزء من اتفاقيات السلام',
        simpleNote: 'Usually written formally into treaties to prevent renewed fighting.',
      },
    ],
    derivatives: [
      {
        word: 'military',
        partOfSpeech: 'صفة / اسم',
        meaningAr: 'عسكري / المؤسسة العسكرية',
        example: 'Military forces withdrew from the valley.',
      },
      {
        word: 'demilitarise / demilitarize',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'ينزع السلاح / يخلي من القوات العسكرية',
        example: 'The treaty aims to demilitarise the border.',
      },
      {
        word: 'demilitarised zone (DMZ)',
        partOfSpeech: 'مصطلح سياسي',
        meaningAr: 'منطقة منزوعة السلاح',
        example: 'Observers patrolled the demilitarised zone.',
      },
      {
        word: 'removal',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إزالة / سحب',
        example: 'The removal of heavy weapons began today.',
      },
      {
        word: 'restriction / restrict',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'تقييد / يقيّد',
        example: 'Arms restrictions were monitored weekly.',
      },
      {
        word: 'weapon / weapons',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'سلاح / أسلحة',
        example: 'Inspectors verified the withdrawal of weapons.',
      },
    ],
    connectedSpeech: [
      'dee-MIL-i-ta-ri-ZA-tion → الضغطة الأساسية قبل -tion، وضغطة ثانوية على MIL.',
      'التهجئة البريطانية في الورقة بحرف s (Demilitarisation)، والأمريكية بحرف z (Demilitarization) وكلاهما صحيح.',
      'forces and weapons → خفّف كلمة and لتصبح /ən/.',
      'in a specific area → اربط in مع a بسلاسة: in‿a spe-CIF-ic AR-e-a.',
    ],
    pressTip:
      'في الأخبار والاتفاقيات الرسمية يتكرر: enforce demilitarisation (تنفيذ نزع السلاح)، establish a demilitarised zone (إنشاء منطقة منزوعة السلاح)، والاختصار DMZ.',
    repeatPhrase: 'The peace agreement requires the demilitarisation of the border area.',
    panoramaQuestion: {
      prompt: 'ما التعريف الصحيح لمصطلح (Demilitarisation)؟',
      options: [
        'Loans offered at lower interest rates than the market',
        'The removal or restriction of military forces and weapons in a specific area',
        'Rebuilding schools and power grids after a war',
      ],
      correctIndex: 1,
      praiseMessage: 'أحسنت! إجابة صحيحة تماماً!',
      hintText: 'ركز على جذر الكلمة military مسبوقاً بالبادئة de- (إزالة/عكس).',
      explanation:
        'بالضبط: Demilitarisation = The removal or restriction of military forces and weapons in a specific area, usually part of peace agreements.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('humanitarian-corridor', {
    number: '08',
    term: 'Humanitarian corridor',
    arabic: 'ممر إنساني',
    ipa: '/hjuːˌmæn.ɪˈter.i.ən ˈkɔːr.ɪ.dɔːr/',
    stressMap: 'hu-man-i-TAR-i-an COR-ri-dor',
    image: humanitarianCorridorImg,
    panoramaPalette: { bg: '#0a1c24', accent: '#14b8a6' },
    definitionEn:
      'A designated safe route or zone created during conflict for civilians or aid to move without threat.',
    definitionAr:
      'مسار أو منطقة آمنة ومخصصة تُنشأ أثناء الصراع لكي يتحرك المدنيون أو المساعدات دون تهديد.',
    keyPhrases: [
      {
        phrase: 'designated safe route or zone',
        arabic: 'مسار أو منطقة آمنة ومخصصة',
        simpleNote: 'An officially agreed road or area kept free from fighting.',
      },
      {
        phrase: 'created during conflict',
        arabic: 'تُنشأ أثناء الصراع',
        simpleNote: 'Set up specifically while active hostilities are ongoing.',
      },
      {
        phrase: 'for civilians or aid to move',
        arabic: 'لتحرك المدنيين أو المساعدات',
        simpleNote: 'Allows non-combatants to leave and food or medicine to enter.',
      },
      {
        phrase: 'without threat',
        arabic: 'دون تهديد',
        simpleNote: 'Protected from attacks, shelling, or obstruction.',
      },
    ],
    derivatives: [
      {
        word: 'designate / designation',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يخصّص أو يعيّن / تخصيص رسمي',
        example: 'The UN designated a safe route for aid trucks.',
      },
      {
        word: 'civilian / civilians',
        partOfSpeech: 'اسم / صفة',
        meaningAr: 'مدني / مدنيون',
        example: 'Safe corridors protect civilians during conflict.',
      },
      {
        word: 'aid',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مساعدات إنسانية / إغاثة',
        example: 'Emergency aid moved through the corridor.',
      },
      {
        word: 'threat / threaten',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'تهديد / يهدّد',
        example: 'Aid workers must move without threat.',
      },
      {
        word: 'safe route',
        partOfSpeech: 'تركيب اسمي',
        meaningAr: 'مسار آمن',
        example: 'Negotiators mapped out a safe route.',
      },
      {
        word: 'humanitarian',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'إنساني / إغاثي',
        example: 'Humanitarian agencies urged immediate access.',
      },
    ],
    connectedSpeech: [
      'hu-man-i-TAR-i-an → الضغطة على المقطع TAR، وCOR-ri-dor على أول مقطع.',
      'route → تُنطق /ruːt/ أو /raʊt/ وكلاهما صحيح في الإنجليزية.',
      'safe route or zone → انطق or بخفة /ər/.',
      'without threat → انتبه لنطق حرفَي th بوضوح في الكلمتين.',
    ],
    pressTip:
      'في البيانات الرسمية نستخدم open a humanitarian corridor أو secure a humanitarian corridor أو establish a safe route — وتجنّب الترجمة الحرفية make a corridor.',
    repeatPhrase: 'Officials opened a humanitarian corridor for civilians and aid to move safely.',
    panoramaQuestion: {
      prompt: 'ما الدور الرئيسي لـ (Humanitarian corridor) كما ورد في الورقة؟',
      options: [
        'Building permanent military bases along contested borders',
        'A designated safe route or zone created during conflict for civilians or aid to move without threat',
        'Negotiating long-term interest rates with international lenders',
      ],
      correctIndex: 1,
      praiseMessage: 'رائع وممتاز! إجابة مظبوطة تماماً!',
      hintText: 'الممر الإنساني هو مسار أو منطقة آمنة ومخصصة لمرور المدنيين أو المساعدات دون تهديد.',
      explanation:
        'ممتاز: Humanitarian corridor = A designated safe route or zone created during conflict for civilians or aid to move without threat.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/humanitarian-corridor-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/humanitarian-corridor-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/humanitarian-corridor-hint.mp3',
    },
  }),

  withTiming('reconstruction', {
    number: '09',
    term: 'Reconstruction',
    arabic: 'إعادة الإعمار',
    ipa: '/ˌriː.kənˈstrʌk.ʃən/',
    stressMap: 're-con-STRUC-tion',
    image: reconstructionImg,
    panoramaPalette: { bg: '#0c1b1d', accent: '#d97706' },
    definitionEn:
      'Rebuilding infrastructure, housing, and services in a post-war society, often supported by donors and aid agencies.',
    definitionAr:
      'إعادة بناء البنية التحتية والإسكان والخدمات في مجتمع ما بعد الحرب، وغالباً ما تدعمها الجهات المانحة ووكالات الإغاثة.',
    keyPhrases: [
      {
        phrase: 'rebuilding infrastructure, housing, and services',
        arabic: 'إعادة بناء البنية التحتية والإسكان والخدمات',
        simpleNote: 'Roads, power, water, homes, schools, and hospitals.',
      },
      {
        phrase: 'post-war society',
        arabic: 'مجتمع ما بعد الحرب',
        simpleNote: 'A country or community recovering after fighting ends.',
      },
      {
        phrase: 'supported by donors',
        arabic: 'مدعومة من الجهات المانحة',
        simpleNote: 'Governments and organizations funding rebuilding efforts.',
      },
      {
        phrase: 'aid agencies',
        arabic: 'وكالات الإغاثة والمساعدات',
        simpleNote: 'International and humanitarian bodies coordinating delivery.',
      },
    ],
    derivatives: [
      {
        word: 'construct / reconstruct',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يبني / يعيد بناء',
        example: 'Engineers will reconstruct the damaged bridge.',
      },
      {
        word: 'construction',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'البناء والتشييد',
        example: 'The construction sector drove new jobs.',
      },
      {
        word: 'constructive',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'بنّاء / إيجابي',
        example: 'Both delegations held constructive dialogue.',
      },
      {
        word: 'infrastructure',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'البنية التحتية',
        example: 'Modern infrastructure attracts investment.',
      },
      {
        word: 'donor / donors',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مانح / جهات مانحة',
        example: 'International donors backed the rebuilding plan.',
      },
      {
        word: 'aid agency',
        partOfSpeech: 'مصطلح دولي',
        meaningAr: 'وكالة إغاثة ومساعدات',
        example: 'Aid agencies coordinated housing repairs.',
      },
    ],
    connectedSpeech: [
      're-con-STRUC-tion → الاستريس دائماً قبل -tion.',
      'IN-fra-struc-ture → الضغطة على المقطع الأول IN، وليس على STRUC.',
      'donors and aid agencies → خفّف كلمة and لتصبح /ən/.',
      'post-war society → انطق post-WAR كوحدة واحدة واضحة.',
    ],
    pressTip:
      'في المؤتمرات الدولية يتكرر تركيبان أساسيان: post-war reconstruction وpost-conflict reconstruction (إعادة الإعمار بعد الحرب/النزاع).',
    repeatPhrase: 'Aid agencies supported reconstruction in the post-war society.',
    panoramaQuestion: {
      prompt: 'أي من العبارات التالية تعبّر بدقة عن (Reconstruction)؟',
      options: [
        'Enforcing strict border closures after a crisis',
        'Hosting an emergency ceasefire negotiation only',
        'Rebuilding infrastructure, housing, and services in a post-war society',
      ],
      correctIndex: 2,
      praiseMessage: 'أحسنت جداً! إجابة موفّقة!',
      hintText: 'كلمة reconstruction تعني إعادة بناء البنية التحتية والإسكان والخدمات بعد الحرب.',
      explanation:
        'بالضبط: Reconstruction = Rebuilding infrastructure, housing, and services in a post-war society, often supported by donors and aid agencies.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/reconstruction-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/reconstruction-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/reconstruction-hint.mp3',
    },
  }),

  withTiming('donors-conference', {
    number: '10',
    term: "Donors' conference",
    arabic: 'مؤتمر للمانحين',
    ipa: '/ˈdoʊ.nərz ˈkɒn.fər.əns/',
    stressMap: "DO-nors' CON-fer-ence",
    image: polEconHeroImg,
    panoramaPalette: { bg: '#0e1726', accent: '#f59e0b' },
    definitionEn:
      'An international meeting where governments and organizations pledge financial and technical assistance for recovery.',
    definitionAr:
      'اجتماع دولي تتعهد فيه الحكومات والمنظمات بتقديم مساعدات مالية وفنية من أجل التعافي.',
    keyPhrases: [
      {
        phrase: 'international meeting',
        arabic: 'اجتماع دولي',
        simpleNote: 'A formal summit gathering states and multilateral institutions.',
      },
      {
        phrase: 'governments and organizations',
        arabic: 'الحكومات والمنظمات',
        simpleNote: 'National capitals, UN bodies, and development banks.',
      },
      {
        phrase: 'pledge assistance',
        arabic: 'التعهّد بتقديم مساعدات',
        simpleNote: 'To make a formal public promise of funding or support.',
      },
      {
        phrase: 'financial and technical assistance',
        arabic: 'مساعدات مالية وفنية',
        simpleNote: 'Both money (funding) and expertise (engineers, training, planning).',
      },
    ],
    derivatives: [
      {
        word: 'donate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يتبرّع / يمنح',
        example: 'Several nations agreed to donate emergency funds.',
      },
      {
        word: 'donation',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تبرّع / منحة',
        example: 'The donation funded medical clinics.',
      },
      {
        word: 'donor / donors',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مانح / جهات مانحة',
        example: 'Major donors met in Geneva.',
      },
      {
        word: 'pledge',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يتعهّد / تعهّد رسمي',
        example: 'Ministers pledged billions for recovery.',
      },
      {
        word: 'technical assistance',
        partOfSpeech: 'مصطلح تنموي',
        meaningAr: 'مساعدة فنية وتقنية',
        example: 'Experts offered technical assistance for power grids.',
      },
      {
        word: 'recovery',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تعافٍ / نهوض',
        example: 'The fund targets long-term economic recovery.',
      },
    ],
    connectedSpeech: [
      "DO-nors' CON-fer-ence → الفاصلة العليا بعد حرف s لأن المؤتمر يضم عدة مانحين.",
      'conference → غالباً تُنطق بثلاثة مقاطع سريعة: CON-frence.',
      'pledge financial → لا تقف وقفة طويلة بين الكلمتين، واربط and بخفة /ən/.',
      'الاستريس: in-ter-NA-tion-al، or-ga-ni-ZA-tions، as-SIS-tance، re-COV-er-y.',
    ],
    pressTip:
      "في الأخبار الدولية نستخدم host a donors' conference (استضافة مؤتمر للمانحين) أو convene a donors' conference (عقد مؤتمر للمانحين) مع الفعل pledge (يتعهد).",
    repeatPhrase: "Governments pledged assistance for recovery at the donors' conference.",
    panoramaQuestion: {
      prompt: "ما الهدف الرئيسي من عقد (Donors' conference)؟",
      options: [
        'Restricting military weapons along a border zone',
        'Pledging financial and technical assistance for recovery',
        'Declaring a temporary suspension of fighting',
      ],
      correctIndex: 1,
      praiseMessage: 'ممتاز! إجابة دقيقة جداً!',
      hintText: 'ركز على كلمتَي pledge (يتعهد) وassistance (مساعدة) من أجل recovery (التعافي).',
      explanation:
        "بالضبط: Donors' conference = An international meeting where governments and organizations pledge financial and technical assistance for recovery.",
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/reconstruction-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/reconstruction-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/reconstruction-hint.mp3',
    },
  }),

  withTiming('concessional-finance', {
    number: '11',
    term: 'Concessional finance',
    arabic: 'تمويل ميسّر',
    ipa: '/kənˈseʃ.ən.əl ˈfaɪ.næns/',
    stressMap: 'con-CES-sion-al FI-nance',
    image: concessionalFinanceImg,
    panoramaPalette: { bg: '#0f1726', accent: '#eab308' },
    definitionEn:
      'Loans or grants provided on terms more favorable than the market, with low interest rates and long repayment periods.',
    definitionAr:
      'قروض أو منح تُقدَّم بشروط أكثر ملاءمة وتيسيراً من السوق، وبأسعار فائدة منخفضة وفترات سداد طويلة.',
    keyPhrases: [
      {
        phrase: 'loans or grants',
        arabic: 'قروض أو منح',
        simpleNote: 'Loans must be repaid; grants are non-repayable funds.',
      },
      {
        phrase: 'terms more favorable than the market',
        arabic: 'شروط أكثر ملاءمة من السوق',
        simpleNote: 'Easier and cheaper borrowing conditions than commercial banks.',
      },
      {
        phrase: 'low interest rates',
        arabic: 'أسعار فائدة منخفضة',
        simpleNote: 'Reduces the cost of borrowing over time.',
      },
      {
        phrase: 'long repayment periods',
        arabic: 'فترات سداد طويلة',
        simpleNote: 'Spreads loan repayment over many more years.',
      },
    ],
    derivatives: [
      {
        word: 'finance / financing',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يموّل / تمويل',
        example: 'Development banks provide concessional finance.',
      },
      {
        word: 'financial',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مالي',
        example: 'Financial stability encourages investment.',
      },
      {
        word: 'concession',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'امتياز اقتصادي / تنازل تفاوضي',
        example: 'Make a concession during peace talks.',
      },
      {
        word: 'favorable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مؤاتٍ / ميسّر / أكثر ملاءمة',
        example: 'The fund offered favorable loan terms.',
      },
      {
        word: 'interest rate',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'سعر الفائدة',
        example: 'Low interest rates support post-war recovery.',
      },
      {
        word: 'repay / repayment',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يسدّد / السداد',
        example: 'Long repayment periods ease budget strain.',
      },
    ],
    connectedSpeech: [
      'con-CES-sion-al → حرفَا ss يُنطقان بصوت /ʃ/ ناعم، والضغطة على CES.',
      'FI-nance أو fi-NANCE → كلا النطقين صحيح في الإنجليزية.',
      'FA-vor-a-ble → الضغطة على المقطع الأول.',
      'loans or grants → انطق or بخفة /ər/.',
    ],
    pressTip:
      'ميّز بدقة في التقارير الاقتصادية بين grants (منح لا تُردّ) وconcessional loans (قروض ميسّرة تُردّ بشروط سهلة وفائدة منخفضة).',
    repeatPhrase: 'Concessional finance offers low interest rates and long repayment periods.',
    panoramaQuestion: {
      prompt: 'بماذا يتميز التمويل الميسّر (Concessional finance) وفقاً لنص الورقة؟',
      options: [
        'Higher market interest rates with very short repayment periods',
        'Loans or grants on terms more favorable than the market, with low interest rates and long repayment periods',
        'Removing all military forces from a border strip',
      ],
      correctIndex: 1,
      praiseMessage: 'ممتاز! إتقان رائع للمصطلحات الاقتصادية!',
      hintText: 'ركّز على عبارة terms more favorable than the market (شروط أكثر ملاءمة من السوق).',
      explanation:
        'بالضبط: Concessional finance = Loans or grants provided on terms more favorable than the market, with low interest rates and long repayment periods.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/concessional-financing-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/concessional-financing-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/concessional-financing-hint.mp3',
    },
  }),
];

export const POL_ECON_U2_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'u2-tpl-deescalation',
    labelAr: 'خفض التصعيد والهدن المؤقتة',
    en: 'Leaders called for temporary truces and urgent de-escalation to reduce tension.',
    ar: 'دعا القادة إلى هدن مؤقتة وخفض عاجل للتصعيد لتقليل التوتر.',
  },
  {
    id: 'u2-tpl-demilitarisation',
    labelAr: 'نزع السلاح في اتفاق السلام',
    en: 'The peace agreement requires the demilitarisation of the border area.',
    ar: 'ينص اتفاق السلام على نزع السلاح في المنطقة الحدودية.',
  },
  {
    id: 'u2-tpl-corridor',
    labelAr: 'فتح ممر إنساني',
    en: 'Officials opened a humanitarian corridor for civilians and aid to move without threat.',
    ar: 'فتح المسؤولون ممراً إنسانياً لمرور المدنيين والمساعدات دون تهديد.',
  },
  {
    id: 'u2-tpl-reconstruction',
    labelAr: 'إعادة الإعمار بعد الحرب',
    en: 'Donors and aid agencies supported reconstruction of infrastructure, housing, and services.',
    ar: 'دعمت الجهات المانحة ووكالات الإغاثة إعادة بناء البنية التحتية والإسكان والخدمات.',
  },
  {
    id: 'u2-tpl-donors',
    labelAr: 'مؤتمر للمانحين',
    en: "Governments pledged financial and technical assistance for recovery at the donors' conference.",
    ar: 'تعهّدت الحكومات بتقديم مساعدات مالية وفنية للتعافي خلال مؤتمر المانحين.',
  },
  {
    id: 'u2-tpl-concessional',
    labelAr: 'التمويل الميسّر',
    en: 'Concessional finance offers loans or grants with low interest rates and long repayment periods.',
    ar: 'يوفّر التمويل الميسّر قروضاً أو منحاً بأسعار فائدة منخفضة وفترات سداد طويلة.',
  },
];
