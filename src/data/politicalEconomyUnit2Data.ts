import deEscalationImg from '../assets/images/term_de_escalation_1798127988965.jpg';
import humanitarianCorridorImg from '../assets/images/term_humanitarian_corridor_1798127990237.jpg';
import reconstructionImg from '../assets/images/term_reconstruction_1798127992446.jpg';
import concessionalFinancingImg from '../assets/images/term_concessional_financing_1798127991627.jpg';
import debtReliefImg from '../assets/images/term_debt_relief_1798127991062.jpg';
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

export const POL_ECON_U2_TERMS: PoliticalTerm[] = [
  withTiming('de-escalation', {
    number: '01',
    term: 'De-escalation',
    arabic: 'خفض التصعيد',
    ipa: '/ˌdiː.es.kəˈleɪ.ʃən/',
    stressMap: 'dee-es-ca-LA-tion',
    image: deEscalationImg,
    panoramaPalette: { bg: '#0c1622', accent: '#f59e0b' },
    definitionEn:
      'Deliberate political, diplomatic, or military steps taken to reduce tension and prevent a crisis from turning into wider armed conflict.',
    definitionAr:
      'خطوات سياسية أو دبلوماسية أو عسكرية مقصودة تُتخذ لتقليل التوتر ومنع تحول الأزمة إلى صراع مسلح أوسع.',
    keyPhrases: [
      {
        phrase: 'deliberate steps',
        arabic: 'خطوات مقصودة ومدروسة',
        simpleNote: 'Planned, intentional actions — not accidental calm.',
      },
      {
        phrase: 'reduce tension',
        arabic: 'تقليل التوتر',
        simpleNote: 'Lowering anger, fear, or hostility between sides.',
      },
      {
        phrase: 'prevent a crisis',
        arabic: 'منع تفاقم الأزمة',
        simpleNote: 'Stopping a tense moment from spinning out of control.',
      },
      {
        phrase: 'wider armed conflict',
        arabic: 'صراع مسلح أوسع نطاقاً',
        simpleNote: 'When local clashes expand into a larger regional war.',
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
        word: 'tension / tensions',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'توتر / توترات إقليمية أو تجارية',
        example: 'Trade tensions slowed global growth.',
      },
      {
        word: 'prevent / preventive',
        partOfSpeech: 'فعل / صفة',
        meaningAr: 'يمنع / وقائي',
        example: 'Preventive diplomacy avoided war.',
      },
      {
        word: 'deliberate',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مقصود / متعمّد',
        example: 'A deliberate shift in fiscal policy.',
      },
    ],
    connectedSpeech: [
      'dee-es-ca-LA-tion → لا تدمج حرفَي e بين de وescalation، والضغطة الأساسية قبل -tion.',
      'turning into → اربطها بسلاسة: tur-nin-g‿into.',
      'deliberate steps → خفّف تاء deliberate قبل حرف s.',
      'الاستريس: di-plo-MAT-ic، po-LIT-i-cal، MIL-i-tar-y.',
    ],
    pressTip:
      'في الأخبار والبيانات الدبلوماسية استخدم المتلازمات المعتمدة مثل call for de-escalation أو urge de-escalation أو de-escalation talks (محادثات خفض التصعيد).',
    repeatPhrase: 'Diplomats called for urgent de-escalation to ease regional tensions.',
    panoramaQuestion: {
      prompt: 'وفقاً لتعريف المصطلح، ما الهدف الأساسي من (De-escalation)؟',
      options: [
        'Deliberate steps to reduce tension and prevent wider armed conflict',
        'Increasing trade tariffs to pressure rival economies',
        'Canceling all sovereign debt obligations immediately',
      ],
      correctIndex: 0,
      praiseMessage: 'برافو عليك! ممتاز جداً، إجابة دقيقة!',
      hintText: 'ركّز على المعنى الأساسي لكلمة de-escalation: خطوات لتقليل التوتر (reduce tension) ومنع توسّع الصراع المسلح.',
      explanation:
        'بالضبط: De-escalation = Deliberate political, diplomatic, or military steps taken to reduce tension and prevent wider armed conflict.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('humanitarian-corridor', {
    number: '02',
    term: 'Humanitarian corridor',
    arabic: 'ممر إنساني',
    ipa: '/hjuːˌmæn.ɪˈter.i.ən ˈkɔːr.ɪ.dɔːr/',
    stressMap: 'hu-man-i-TAR-i-an COR-ri-dor',
    image: humanitarianCorridorImg,
    panoramaPalette: { bg: '#0a1c24', accent: '#14b8a6' },
    definitionEn:
      'A designated, temporary safe passage allowing civilians to evacuate conflict zones and enabling food, water, and medical supplies to enter safely.',
    definitionAr:
      'ممر آمن ومؤقت ومحدد يسمح للمدنيين بإخلاء مناطق النزاع ويتيح دخول الغذاء والماء والإمدادات الطبية بأمان.',
    keyPhrases: [
      {
        phrase: 'designated, temporary safe passage',
        arabic: 'ممر آمن ومؤقت ومحدد',
        simpleNote: 'An agreed route with clear map boundaries and timing.',
      },
      {
        phrase: 'evacuate conflict zones',
        arabic: 'إخلاء مناطق النزاع',
        simpleNote: 'Moving civilians safely away from active fighting.',
      },
      {
        phrase: 'medical supplies',
        arabic: 'إمدادات طبية',
        simpleNote: 'Medicine, bandages, and hospital equipment.',
      },
      {
        phrase: 'enter safely',
        arabic: 'الدخول بأمان',
        simpleNote: 'Guaranteed passage free from attacks or obstruction.',
      },
    ],
    derivatives: [
      {
        word: 'evacuate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يُخلي / يجلي السكان',
        example: 'Residents were told to evacuate immediately.',
      },
      {
        word: 'evacuation',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'عملية إخلاء',
        example: 'An emergency evacuation was completed.',
      },
      {
        word: 'evacuee',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'شخص تم إجلاؤه',
        example: 'Shelters opened for evacuees.',
      },
      {
        word: 'civilian',
        partOfSpeech: 'اسم / صفة',
        meaningAr: 'مدني (غير عسكري)',
        example: 'Protect civilian infrastructure during war.',
      },
      {
        word: 'supplies / supply chains',
        partOfSpeech: 'اسم جمع',
        meaningAr: 'إمدادات / سلاسل الإمداد',
        example: 'Global supply chains recovered slowly.',
      },
      {
        word: 'designate / designation',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يخصّص أو يعيّن / تخصيص رسمي',
        example: 'The UN designated a safe route.',
      },
    ],
    connectedSpeech: [
      'hu-man-i-TAR-i-an → الضغطة على المقطع TAR، وCOR-ri-dor على أول مقطع.',
      'e-VAC-u-ate → الضغطة على VAC بوضوح.',
      'safe passage → اربط الكلمتين بسلاسة دون وقفة حادة.',
      'to enter → خفّف كلمة to لتصبح /tə‿ˈen.tər/.',
    ],
    pressTip:
      'في البيانات الرسمية نستخدم open a humanitarian corridor أو secure a humanitarian corridor أو establish a safe passage — وتجنّب الترجمة الحرفية make a corridor.',
    repeatPhrase: 'Both sides agreed to open a humanitarian corridor for civilians.',
    panoramaQuestion: {
      prompt: 'ما الدور الرئيسي لـ (Humanitarian corridor)؟',
      options: [
        'Building permanent military bases along contested borders',
        'A temporary safe passage for civilian evacuation and medical or food supplies',
        'Negotiating long-term interest rates with international lenders',
      ],
      correctIndex: 1,
      praiseMessage: 'رائع وممتاز! إجابة مظبوطة تماماً!',
      hintText: 'الممر الإنساني هدفه إنساني ومؤقت لحماية المدنيين وإدخال الغذاء والدواء — أي safe passage.',
      explanation:
        'ممتاز: Humanitarian corridor هو ممر آمن ومؤقت ومحدد لإخلاء المدنيين وإدخال الغذاء والماء والإمدادات الطبية بأمان.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/humanitarian-corridor-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/humanitarian-corridor-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/humanitarian-corridor-hint.mp3',
    },
  }),

  withTiming('reconstruction', {
    number: '03',
    term: 'Reconstruction',
    arabic: 'إعادة الإعمار',
    ipa: '/ˌriː.kənˈstrʌk.ʃən/',
    stressMap: 're-con-STRUC-tion',
    image: reconstructionImg,
    panoramaPalette: { bg: '#0c1b1d', accent: '#d97706' },
    definitionEn:
      'The long-term process of rebuilding destroyed infrastructure, housing, public services, and economic institutions after armed conflict or a major disaster.',
    definitionAr:
      'العملية طويلة الأمد لإعادة بناء البنية التحتية المدمرة والمساكن والخدمات العامة والمؤسسات الاقتصادية بعد النزاع المسلح أو الكوارث الكبرى.',
    keyPhrases: [
      {
        phrase: 'rebuilding destroyed infrastructure',
        arabic: 'إعادة بناء البنية التحتية المدمرة',
        simpleNote: 'Power grids, roads, bridges, water, and telecom systems.',
      },
      {
        phrase: 'housing & public services',
        arabic: 'الإسكان والخدمات العامة',
        simpleNote: 'Homes, schools, hospitals, and municipal facilities.',
      },
      {
        phrase: 'economic institutions',
        arabic: 'المؤسسات الاقتصادية',
        simpleNote: 'Banks, ministries, customs, and regulatory agencies.',
      },
      {
        phrase: 'major disaster',
        arabic: 'كارثة كبرى',
        simpleNote: 'Earthquakes, floods, or severe crises requiring rebuilding.',
      },
    ],
    derivatives: [
      {
        word: 'construct / reconstruct',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يبني / يعيد بناء',
        example: 'Engineers will reconstruct the main bridge.',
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
        word: 'institution / institutional',
        partOfSpeech: 'اسم / صفة',
        meaningAr: 'مؤسسة / مؤسسي',
        example: 'Institutional reform supports recovery.',
      },
      {
        word: 'disaster / disastrous',
        partOfSpeech: 'اسم / صفة',
        meaningAr: 'كارثة / كارثي',
        example: 'Disastrous floods damaged coastal roads.',
      },
    ],
    connectedSpeech: [
      're-con-STRUC-tion → الاستريس دائماً قبل -tion.',
      'IN-fra-struc-ture → الضغطة على المقطع الأول IN، وليس على STRUC.',
      'in-sti-TU-tions → الضغطة على المقطع TU.',
      'after armed conflict → اربط r مع a بسلاسة: af-ter‿armed.',
    ],
    pressTip:
      'في المؤتمرات الدولية يتكرر تركيبان أساسيان: post-conflict reconstruction (إعادة الإعمار بعد النزاع) وdonor conference (مؤتمر المانحين) مع الفعل pledge (يتعهد بتمويل).',
    repeatPhrase: 'Donors pledged billions for post-conflict reconstruction.',
    panoramaQuestion: {
      prompt: 'أي من العبارات التالية تعبّر عن المعنى المقصود بـ (Reconstruction)؟',
      options: [
        'Enforcing strict border closures after a crisis',
        'Hosting an emergency ceasefire negotiation only',
        'Long-term rebuilding of infrastructure, housing, public services, and institutions',
      ],
      correctIndex: 2,
      praiseMessage: 'أحسنت جداً! إجابة موفّقة!',
      hintText: 'كلمة reconstruction مبنية على الفعل construct (يبني) — اختر الخيار الذي يصف إعادة بناء البنية التحتية والمؤسسات.',
      explanation:
        'بالضبط: Reconstruction هي العملية طويلة الأمد لإعادة بناء infrastructure وhousing وpublic services وeconomic institutions.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/reconstruction-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/reconstruction-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/reconstruction-hint.mp3',
    },
  }),

  withTiming('concessional-financing', {
    number: '04',
    term: 'Concessional financing',
    arabic: 'التمويل الميسّر',
    ipa: '/kənˈseʃ.ən.əl ˈfaɪ.næn.sɪŋ/',
    stressMap: 'con-CES-sion-al fi-NAN-cing',
    image: concessionalFinancingImg,
    panoramaPalette: { bg: '#0f1726', accent: '#eab308' },
    definitionEn:
      'Loans or financial support offered on more generous terms than market rates, featuring lower interest rates and longer grace or repayment periods.',
    definitionAr:
      'قروض أو دعم مالي يُقدَّم بشروط أكثر سخاءً من أسعار السوق، ويتميز بأسعار فائدة أقل وفترات سماح وسداد أطول.',
    keyPhrases: [
      {
        phrase: 'more generous terms than market rates',
        arabic: 'شروط أكثر سخاءً من أسعار السوق',
        simpleNote: 'Easier and cheaper borrowing than commercial banks.',
      },
      {
        phrase: 'lower interest rates',
        arabic: 'أسعار فائدة أقل',
        simpleNote: 'Reduces the total cost of borrowing over time.',
      },
      {
        phrase: 'grace period',
        arabic: 'فترة السماح',
        simpleNote: 'Extra time before principal repayments begin.',
      },
      {
        phrase: 'repayment periods',
        arabic: 'فترات السداد',
        simpleNote: 'Spreading loan payments over many more years.',
      },
    ],
    derivatives: [
      {
        word: 'finance / financing',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يموّل / تمويل',
        example: 'Multilateral banks provide development financing.',
      },
      {
        word: 'financial',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مالي',
        example: 'Financial stability encourages trade.',
      },
      {
        word: 'concession',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'امتياز اقتصادي / تنازل تفاوضي',
        example: 'Make a concession during peace talks.',
      },
      {
        word: 'interest rate',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'سعر الفائدة',
        example: 'The central bank kept the interest rate steady.',
      },
      {
        word: 'repay / repayment',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يسدّد / السداد',
        example: 'Longer repayment schedules ease deficits.',
      },
      {
        word: 'commercial financing',
        partOfSpeech: 'مصطلح مقابل',
        meaningAr: 'تمويل تجاري بأسعار السوق',
        example: 'Commercial financing carries higher costs.',
      },
    ],
    connectedSpeech: [
      'con-CES-sion-al → حرفَا ss يُنطقان بصوت /ʃ/ ناعم، والضغطة على CES.',
      'fi-NAN-cing → الضغطة على NAN (وتُنطق أيضاً FI-nancing في الأمريكية).',
      'terms than market rates → انطق than بخفة /ðən/.',
      'longer grace period → لا تفصل r عن g بسكتة حادة.',
    ],
    pressTip:
      'ميّز بدقة في التقارير الاقتصادية بين grants (منح لا تُردّ) وconcessional loans (قروض ميسّرة تُردّ بشروط سهلة وفائدة منخفضة).',
    repeatPhrase: 'Developing nations rely on concessional financing to rebuild infrastructure.',
    panoramaQuestion: {
      prompt: 'بماذا يتميز التمويل الميسّر (Concessional financing) عن القروض التجارية العادية؟',
      options: [
        'Higher market interest rates with zero grace period',
        'Lower interest rates and longer grace or repayment periods',
        'Full cancellation of all taxes for private companies',
      ],
      correctIndex: 1,
      praiseMessage: 'ممتاز ومبهر! إتقان رائع للمصطلحات الاقتصادية!',
      hintText: 'كلمة ميسّر (generous terms) تعني شروطاً أسهل من البنوك التجارية: فائدة أقل ووقت أطول للسداد.',
      explanation:
        'بالضبط: Concessional financing يقدم lower interest rates (فائدة أقل) وlonger grace or repayment periods (فترات سماح وسداد أطول).',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/concessional-financing-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/concessional-financing-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/concessional-financing-hint.mp3',
    },
  }),

  withTiming('debt-relief', {
    number: '05',
    term: 'Debt relief',
    arabic: 'تخفيف أعباء الديون',
    ipa: '/ˈdet rɪˌliːf/',
    stressMap: 'DET re-LIEF',
    image: debtReliefImg,
    panoramaPalette: { bg: '#0c1917', accent: '#10b981' },
    definitionEn:
      'The partial or full reduction, restructuring, or cancellation of a country’s sovereign debt to ease economic pressure and free up funds for recovery.',
    definitionAr:
      'الخفض الجزئي أو الكلي، أو إعادة الهيكلة، أو إلغاء الدَّين السيادي لدولة ما لتخفيف الضغط الاقتصادي وإتاحة التمويل اللازم للتعافي.',
    keyPhrases: [
      {
        phrase: 'partial or full reduction',
        arabic: 'خفض جزئي أو كلي',
        simpleNote: 'Cutting part or all of the money owed.',
      },
      {
        phrase: 'sovereign debt',
        arabic: 'الدَّين السيادي',
        simpleNote: 'Debt borrowed by a national government.',
      },
      {
        phrase: 'ease economic pressure',
        arabic: 'تخفيف الضغط الاقتصادي',
        simpleNote: 'Helping a struggling budget breathe again.',
      },
      {
        phrase: 'free up funds for recovery',
        arabic: 'إتاحة أموال للتعافي',
        simpleNote: 'Redirecting money from debt service to health, schools, and rebuilding.',
      },
    ],
    derivatives: [
      {
        word: 'debtor',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مَدين (دولة أو جهة عليها دين)',
        example: 'Debtor nations requested urgent relief.',
      },
      {
        word: 'creditor',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'دائن / مُقرِض',
        example: 'International creditors backed the plan.',
      },
      {
        word: 'restructure / restructuring',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يعيد هيكلة / إعادة هيكلة الديون',
        example: 'Debt restructuring extended maturities.',
      },
      {
        word: 'default',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'تعثّر / تخلّف عن السداد',
        example: 'The country avoided a sovereign default.',
      },
      {
        word: 'relieve / relief',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يخفف / تخفيف أو إغاثة',
        example: 'Tax relief / humanitarian relief.',
      },
      {
        word: 'recovery',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تعافٍ اقتصادي',
        example: 'Sustained policies support economic recovery.',
      },
    ],
    connectedSpeech: [
      'debt → حرف b صامت تماماً: تُنطق DET وليس deb-t!',
      'debtor → حرف b صامت أيضاً: DET-er.',
      'SOV-er-eign → حرف g صامت، والضغطة على المقطع الأول.',
      're-LIEF → الضغطة على المقطع الثاني، وfree up funds اربطها بخفة: free-y‿up funds.',
    ],
    pressTip:
      'استخدم negotiate debt relief (التفاوض على تخفيف الديون) أو qualify for debt relief (التأهل لتخفيف الديون) وميّز بين restructuring (إعادة جدولة/هيكلة) وdefault (تعثّر عن السداد).',
    repeatPhrase: 'Creditors agreed on debt relief to free up funds for economic recovery.',
    panoramaQuestion: {
      prompt: 'أي حرف في كلمة (debt) يكون صامتاً تماماً عند النطق الصحيح؟',
      options: [
        'The silent letter b, pronounced DET',
        'The silent letter t, pronounced DEB',
        'The silent letter d, pronounced EBT',
      ],
      correctIndex: 0,
      praiseMessage: 'هايل ومبدع! أتقنت أشهر قاعدة نطق في الاقتصاد!',
      hintText: 'ننطق أول حرف وآخر حرف بشكل طبيعي، بينما الحرف الموجود في المنتصف صامت تماماً!',
      explanation:
        'ممتاز: حرف b صامت تماماً في debt (/det/) وفي debtor (/ˈdet.ər/) وكذلك حرف g صامت في sovereign.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/debt-relief-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/debt-relief-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/debt-relief-hint.mp3',
    },
  }),
];

export const POL_ECON_U2_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'u2-tpl-deescalation',
    labelAr: 'الدعوة لخفض التصعيد',
    en: 'Diplomats called for urgent de-escalation to prevent a wider armed conflict.',
    ar: 'دعا الدبلوماسيون إلى خفض عاجل للتصعيد لمنع اندلاع صراع مسلح أوسع.',
  },
  {
    id: 'u2-tpl-corridor',
    labelAr: 'فتح ممر إنساني',
    en: 'Both sides agreed to open a humanitarian corridor for civilians and medical supplies.',
    ar: 'اتفق الطرفان على فتح ممر إنساني للمدنيين والإمدادات الطبية.',
  },
  {
    id: 'u2-tpl-reconstruction',
    labelAr: 'تمويل إعادة الإعمار',
    en: 'Donors pledged billions to support post-conflict reconstruction and public services.',
    ar: 'تعهّد المانحون بمليارات الدولارات لدعم إعادة الإعمار بعد النزاع والخدمات العامة.',
  },
  {
    id: 'u2-tpl-concessional',
    labelAr: 'التمويل الميسّر',
    en: 'Concessional financing offers lower interest rates and longer grace periods.',
    ar: 'يوفّر التمويل الميسّر أسعار فائدة أقل وفترات سماح أطول.',
  },
  {
    id: 'u2-tpl-debt',
    labelAr: 'تخفيف أعباء الديون',
    en: 'Creditors backed debt relief to ease economic pressure and free up funds for recovery.',
    ar: 'دعم الدائنون تخفيف أعباء الديون لتخفيف الضغط الاقتصادي وإتاحة أموال للتعافي.',
  },
];
