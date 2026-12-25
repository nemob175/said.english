import polEconHeroImg from '../assets/images/pol_econ_hero_1798114046239.jpg';
import ceasefireImg from '../assets/images/term_ceasefire_1798114046614.jpg';
import peaceSummitImg from '../assets/images/term_peace_summit_1798114048297.jpg';
import mediationImg from '../assets/images/term_mediation_1798114047157.jpg';
import cbmsImg from '../assets/images/term_cbms_1798114047292.jpg';
import verificationImg from '../assets/images/term_verification_1798114046443.jpg';
import rawTimings from './politicalEconomyTimings.json';

export interface PoliticalTermLine {
  speaker: string;
  text: string;
  isRepeatCue?: boolean;
  repeatPauseSec?: number;
  startSec: number;
  endSec: number;
  termId?: string;
  phase?: 'reading' | 'dialogue' | 'repeat';
}

export interface KeyPhraseItem {
  phrase: string;
  arabic: string;
  simpleNote: string;
}

export interface DerivativeItem {
  word: string;
  partOfSpeech: string;
  meaningAr: string;
  example: string;
}

export interface PanoramaQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  praiseMessage: string;
  hintText: string;
  explanation: string;
  audioPromptPath: string;
  audioPraisePath: string;
  audioHintPath: string;
}

export interface PoliticalTerm {
  id: string;
  number: string;
  term: string;
  arabic: string;
  ipa: string;
  stressMap: string;
  image?: string;
  panoramaPalette: { bg: string; accent: string };
  definitionEn: string;
  definitionAr: string;
  keyPhrases: KeyPhraseItem[];
  derivatives: DerivativeItem[];
  connectedSpeech: string[];
  pressTip: string;
  repeatPhrase: string;
  panoramaQuestion: PanoramaQuestion;
  startSec: number;
  endSec: number;
  readingStartSec: number;
  readingEndSec: number;
  dialogueStartSec: number;
  dialogueEndSec: number;
  questionTriggerSec: number;
  lines: PoliticalTermLine[];
}

export interface PressTemplateItem {
  id: string;
  labelAr: string;
  en: string;
  ar: string;
}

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

export const POL_ECON_HERO_IMAGE = polEconHeroImg;
export const POL_ECON_AUDIO_PATH = timings.audioPath;
export const POL_ECON_TOTAL_DURATION = timings.totalDurationSec;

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

export const POL_ECON_TERMS: PoliticalTerm[] = [
  withTiming('ceasefire', {
    number: '01',
    term: 'Ceasefire',
    arabic: 'وقف إطلاق النار',
    ipa: '/ˈsiːs.faɪər/',
    stressMap: 'CEASE-fire',
    image: ceasefireImg,
    panoramaPalette: { bg: '#11161f', accent: '#d97706' },
    definitionEn:
      'A temporary suspension of fighting agreed upon by conflicting parties, usually to allow negotiations or humanitarian aid. Not necessarily a permanent peace.',
    definitionAr:
      'تعليق مؤقت للقتال تتفق عليه الأطراف المتصارعة، ويكون عادةً لإتاحة المفاوضات أو إدخال المساعدات الإنسانية، وليس بالضرورة سلاماً دائماً.',
    keyPhrases: [
      {
        phrase: 'temporary suspension of fighting',
        arabic: 'تعليق مؤقت للقتال',
        simpleNote: 'يعني توقفاً محدداً بوقت أو شروط، وليس نهاية نهائية للحرب.',
      },
      {
        phrase: 'agreed upon by conflicting parties',
        arabic: 'متفق عليه بين الأطراف المتصارعة',
        simpleNote: 'A ceasefire is accepted by both sides, not declared by chance.',
      },
      {
        phrase: 'allow negotiations',
        arabic: 'إتاحة المفاوضات',
        simpleNote: 'Gives diplomats a quiet window to sit and talk.',
      },
      {
        phrase: 'humanitarian aid',
        arabic: 'المساعدات الإنسانية',
        simpleNote: 'Food, medicine, and emergency relief for civilians.',
      },
    ],
    derivatives: [
      {
        word: 'negotiate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يتفاوض',
        example: 'They agreed to negotiate a truce.',
      },
      {
        word: 'negotiations',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مفاوضات',
        example: 'Peace negotiations resumed in Geneva.',
      },
      {
        word: 'negotiator',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مُفاوِض',
        example: 'The chief negotiator met with envoys.',
      },
      {
        word: 'non-negotiable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'غير قابل للتفاوض',
        example: 'Civilian safety is non-negotiable.',
      },
      {
        word: 'suspend / suspension',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يعلّق مؤقتاً / تعليق',
        example: 'A temporary suspension of operations.',
      },
      {
        word: 'humanitarian',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'إنساني (للإغاثة والأزمات)',
        example: 'Humanitarian corridor / humanitarian crisis.',
      },
    ],
    connectedSpeech: [
      'agreed upon → تُنطق متصلة: agree-d‿upon دون فصل الكلمتين.',
      'suspension of fighting → تُخفف كلمة of إلى صوت خفيف /əv/.',
      'humanitarian aid → اربط حرف n في نهاية humanitarian ببداية aid.',
      'الاستريس: CEASE-fire (أول مقطع)، وحرف s حاد وليس z.',
    ],
    pressTip:
      'في الأخبار والبيانات الدولية استخدم الأفعال المهنية الثابتة مثل call for a ceasefire أو declare a ceasefire، وخذ وقفة صوتية قصيرة قبل "Not necessarily a permanent peace" لإبراز الفارق عن السلام الدائم.',
    repeatPhrase: 'They called for an immediate ceasefire.',
    panoramaQuestion: {
      prompt: 'وفقاً لتعريف المصطلح، ما الوصف الدقيق لـ (Ceasefire)؟',
      options: [
        'A temporary suspension of fighting to allow negotiations or humanitarian aid',
        'A permanent peace treaty that ends all political disputes forever',
        'A high-level meeting of leaders aimed at consolidating agreements',
      ],
      correctIndex: 0,
      praiseMessage: 'برافو عليك! ممتاز جداً! إجابة دقيقة وموفّقة!',
      hintText: 'تذكّر أول عبارة في التعريف: temporary suspension of fighting — أي توقف مؤقت لإتاحة المفاوضات أو المساعدات الإنسانية.',
      explanation:
        'بالضبط: Ceasefire = A temporary suspension of fighting agreed upon by conflicting parties, usually to allow negotiations or humanitarian aid.',
      audioPromptPath: '/media/political-economy/quiz-audio/ceasefire-q.mp3',
      audioPraisePath: '/media/political-economy/quiz-audio/ceasefire-praise.mp3',
      audioHintPath: '/media/political-economy/quiz-audio/ceasefire-hint.mp3',
    },
  }),

  withTiming('peace-summit', {
    number: '02',
    term: 'Peace summit',
    arabic: 'قمة للسلام',
    ipa: '/ˈpiːs ˌsʌm.ɪt/',
    stressMap: 'PEACE SUM-mit',
    image: peaceSummitImg,
    panoramaPalette: { bg: '#091826', accent: '#0d9488' },
    definitionEn:
      'A high-level international meeting of leaders or officials aimed at negotiating or consolidating agreements to end conflict and build long-term stability.',
    definitionAr:
      'اجتماع دولي رفيع المستوى للقادة أو المسؤولين يهدف إلى التفاوض على اتفاقات أو ترسيخها لإنهاء النزاع وبناء استقرار طويل الأمد.',
    keyPhrases: [
      {
        phrase: 'high-level international meeting',
        arabic: 'اجتماع دولي رفيع المستوى',
        simpleNote: 'Attended by presidents, ministers, or senior envoys.',
      },
      {
        phrase: 'aimed at',
        arabic: 'يهدف إلى',
        simpleNote: 'Always followed by verb + ing (aimed at consolidating...).',
      },
      {
        phrase: 'consolidating agreements',
        arabic: 'ترسيخ وتثبيت الاتفاقات',
        simpleNote: 'Making existing peace deals stronger and more lasting.',
      },
      {
        phrase: 'long-term stability',
        arabic: 'استقرار طويل الأمد',
        simpleNote: 'Lasting calm and predictable political/economic conditions.',
      },
    ],
    derivatives: [
      {
        word: 'official',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'رسمي',
        example: 'An official statement was released.',
      },
      {
        word: 'officials',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مسؤولون رسميون',
        example: 'Senior UN officials attended the summit.',
      },
      {
        word: 'officially / unofficial',
        partOfSpeech: 'ظرف / صفة',
        meaningAr: 'رسمياً / غير رسمي',
        example: 'The talks were officially announced.',
      },
      {
        word: 'consolidate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يرسّخ / يوحّد / يثبّت',
        example: 'Leaders sought to consolidate peace.',
      },
      {
        word: 'consolidation',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'ترسيخ / ضبط أو توحيد مالي',
        example: 'Fiscal consolidation lowered the deficit.',
      },
      {
        word: 'stable / stabilize / instability',
        partOfSpeech: 'صفة / فعل / اسم',
        meaningAr: 'مستقر / يثبّت / عدم استقرار',
        example: 'Policies to stabilize the currency.',
      },
    ],
    connectedSpeech: [
      'Peace summit → ادمج صوتَي s بنعومة (pea-ssummit) دون إدخال حرف متحرك بينهما.',
      'conflict (خدعة الاستريس): CON-flict كاسم (نزاع)، بينما con-FLICT كفعل (يتعارض).',
      'aimed at → ai-m-d‿at، وleaders or officials → leaders‿ər‿officials.',
      'officials تُنطق في 3 مقاطع فقط: of-FI-cials.',
    ],
    pressTip:
      'في ختام قراءة البيان الرسمي، اخفض نبرة صوتك بهدوء وثبات عند عبارة "build long-term stability" لمنح الخبر وقاره الدبلوماسي.',
    repeatPhrase: 'Leaders met to build long-term stability.',
    panoramaQuestion: {
      prompt: 'بحسب نص التعريف، ما الهدف الرئيسي من (Peace summit)؟',
      options: [
        'Establishing direct hotlines between frontline soldiers only',
        'Negotiating or consolidating agreements to end conflict and build long-term stability',
        'Monitoring compliance through international UN observers on the ground',
      ],
      correctIndex: 1,
      praiseMessage: 'رائع وممتاز! إجابة مظبوطة تماماً!',
      hintText: 'ركّز على هدف القادة في تعريف Peace summit: التفاوض أو ترسيخ الاتفاقات لإنهاء النزاع وبناء استقرار طويل الأمد (long-term stability).',
      explanation:
        'ممتاز: Peace summit هو اجتماع دولي رفيع المستوى يهدف إلى negotiating or consolidating agreements to end conflict and build long-term stability.',
      audioPromptPath: '/media/political-economy/quiz-audio/peace-summit-q.mp3',
      audioPraisePath: '/media/political-economy/quiz-audio/peace-summit-praise.mp3',
      audioHintPath: '/media/political-economy/quiz-audio/peace-summit-hint.mp3',
    },
  }),

  withTiming('mediation', {
    number: '03',
    term: 'Mediation',
    arabic: 'وساطة',
    ipa: '/ˌmiː.diˈeɪ.ʃən/',
    stressMap: 'mee-di-AY-shun',
    image: mediationImg,
    panoramaPalette: { bg: '#0c1d1b', accent: '#10b981' },
    definitionEn:
      'A process where a neutral third party facilitates talks between conflicting sides, helping them communicate and reach compromise without imposing a solution.',
    definitionAr:
      'عملية يسهّل فيها طرف ثالث محايد المحادثات بين الأطراف المتصارعة، ويساعدها على التواصل والوصول إلى حل وسط دون فرض حل.',
    keyPhrases: [
      {
        phrase: 'neutral third party',
        arabic: 'طرف ثالث محايد',
        simpleNote: 'Does not take side A or side B.',
      },
      {
        phrase: 'facilitates talks',
        arabic: 'يسهّل / ييسّر المحادثات',
        simpleNote: 'Helps both sides meet and communicate smoothly.',
      },
      {
        phrase: 'reach compromise',
        arabic: 'التوصل إلى حل وسط',
        simpleNote: 'Each side gives a little so both can agree.',
      },
      {
        phrase: 'without imposing a solution',
        arabic: 'دون فرض حل',
        simpleNote: 'Unlike arbitration, mediation is voluntary, not forced.',
      },
    ],
    derivatives: [
      {
        word: 'mediate / mediator',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يتوسط / وسيط',
        example: 'She served as a neutral mediator.',
      },
      {
        word: 'compromise (n./v.)',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'حل وسط / يتنازل للاتفاق',
        example: 'Both sides reached a compromise.',
      },
      {
        word: 'compromise (تحذير صحفي)',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يعرّض للخطر / يُضعف',
        example: 'The leak could compromise security.',
      },
      {
        word: 'uncompromising',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'متشدّد لا يقبل المساومة',
        example: 'An uncompromising diplomatic stance.',
      },
      {
        word: 'facilitate / facilitator',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'ييسّر / ميسّر (غير facility منشأة)',
        example: 'Facilitate regional trade and dialogue.',
      },
      {
        word: 'impose / imposition',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يفرض / فرض',
        example: 'The imposition of economic tariffs.',
      },
    ],
    connectedSpeech: [
      'احذر اللخبطة: mee-di-AY-shun (وساطة) ≠ med-i-TAY-shun (تأمل).',
      'الاستريس قبل -tion دائماً: me-di-A-tion.',
      'COM-pro-mise تنتهي بصوت /z/ وليس /s/، وim-POS-ing بالـ /z/.',
      'third party → أخرج طرف اللسان في th وهدّئ الـ d قبل p، وimposin-g‿a solution.',
    ],
    pressTip:
      'فرّق بدقة بين mediation (وساطة غير ملزمة) وarbitration (تحكيم يصدر حكماً ملزماً). في التقارير المعتمدة استخدم: "engage in mediation" أو "serve as a mediator".',
    repeatPhrase: 'The neutral mediator facilitated talks to reach a compromise.',
    panoramaQuestion: {
      prompt: 'كيف يقوم الطرف الثالث المحايد بدوره في عملية (Mediation)؟',
      options: [
        'By imposing a final binding solution on both conflicting sides',
        'By deploying troops to border areas during a ceasefire',
        'By facilitating talks to help sides reach compromise without imposing a solution',
      ],
      correctIndex: 2,
      praiseMessage: 'أحسنت جداً! إجابة دقيقة وموفّقة!',
      hintText: 'افتكر الفرق الأساسي في تعريف الوساطة: الوسيط المحايد يسهّل المحادثات للوصول إلى حل وسط دون فرض حل (without imposing a solution).',
      explanation:
        'ممتاز: في Mediation ييسّر الطرف الثالث المحايد الحوار للوصول إلى compromise دون فرض أي حل (without imposing a solution).',
      audioPromptPath: '/media/political-economy/quiz-audio/mediation-q.mp3',
      audioPraisePath: '/media/political-economy/quiz-audio/mediation-praise.mp3',
      audioHintPath: '/media/political-economy/quiz-audio/mediation-hint.mp3',
    },
  }),

  withTiming('cbms', {
    number: '04',
    term: 'Confidence-building measures (CBMs)',
    arabic: 'إجراءات لبناء الثقة',
    ipa: '/ˈkɒn.fɪ.dəns ˌbɪl.dɪŋ ˈmeʒ.ərz/',
    stressMap: 'CON-fi-dence BIL-ding ME-zhurs',
    image: cbmsImg,
    panoramaPalette: { bg: '#101526', accent: '#f59e0b' },
    definitionEn:
      'Specific actions by conflicting sides to reduce mistrust, such as troop withdrawal, sharing information, or establishing hotlines.',
    definitionAr:
      'خطوات أو إجراءات محددة تتخذها الأطراف المتصارعة لتقليل عدم الثقة، مثل انسحاب القوات، أو تبادل المعلومات، أو إنشاء خطوط ساخنة.',
    keyPhrases: [
      {
        phrase: 'specific actions to reduce mistrust',
        arabic: 'خطوات محددة لتقليل عدم الثقة والريبة',
        simpleNote: 'Practical moves that lower fear between rival sides.',
      },
      {
        phrase: 'troop withdrawal',
        arabic: 'انسحاب القوات',
        simpleNote: 'Pulling soldiers back from border or frontline areas.',
      },
      {
        phrase: 'sharing information',
        arabic: 'تبادل أو مشاركة المعلومات',
        simpleNote: 'Being open about movements or data to prevent surprises.',
      },
      {
        phrase: 'establishing hotlines',
        arabic: 'إنشاء خطوط ساخنة',
        simpleNote: 'Direct fast phone lines between leaders to stop escalation.',
      },
    ],
    derivatives: [
      {
        word: 'withdraw',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يسحب / ينسحب',
        example: 'Withdraw troops / withdraw funds.',
      },
      {
        word: 'withdrawal',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'انسحاب / سحب نقدي',
        example: 'Troop withdrawal / cash withdrawal.',
      },
      {
        word: 'confidence / confident',
        partOfSpeech: 'اسم / صفة',
        meaningAr: 'ثقة / واثق (غير confidential سرّي)',
        example: 'Consumer confidence / vote of confidence.',
      },
      {
        word: 'mistrust / distrust',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'ارتياب / شك وعدم تصديق',
        example: 'Years of deep mistrust slowed talks.',
      },
      {
        word: 'establish',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يؤسس / ينشئ',
        example: 'Establish diplomatic relations.',
      },
      {
        word: 'establishment',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تأسيس / المؤسسة الحاكمة',
        example: 'The political establishment resisted reform.',
      },
    ],
    connectedSpeech: [
      'measures → الـ s تُنطق ناعمة /ʒ/ مثل صوت s في vision، وليس /dʒ/.',
      'CBMs تُقرأ حروفاً منفصلة: C - B - Ms مع تشديد خفيف على حرف M.',
      'such as → اربطها بخفة: su-ch‿əz.',
      'الاستريس في الكلمات المفتاحية: spe-CIF-ic، with-DRAW-al، HOT-lines.',
    ],
    pressTip:
      'عند كتابة أو إلقاء خبر رسمي، اذكر المصطلح كاملاً في المرة الأولى متبوعاً بالاختصار ("confidence-building measures, or CBMs") ثم استخدم الاختصار بعد ذلك.',
    repeatPhrase: 'Confidence-building measures, including establishing hotlines.',
    panoramaQuestion: {
      prompt: 'أي من الخيارات التالية ذُكر في التعريف كمثال على (Confidence-building measures - CBMs)؟',
      options: [
        'Imposing a permanent peace agreement without talks',
        'Troop withdrawal, sharing information, or establishing hotlines',
        'Replacing diplomatic negotiators with UN observers',
      ],
      correctIndex: 1,
      praiseMessage: 'ممتاز! ذاكرتك الدقيقة حاضرة بقوة!',
      hintText: 'ارجع للأمثلة الثلاثة في تعريف CBMs: انسحاب القوات، وتبادل المعلومات، وإنشاء خطوط ساخنة (establishing hotlines).',
      explanation:
        'بالضبط: الأمثلة الثلاثة في التعريف هي troop withdrawal (انسحاب القوات)، sharing information (تبادل المعلومات)، وestablishing hotlines (إنشاء خطوط ساخنة).',
      audioPromptPath: '/media/political-economy/quiz-audio/cbms-q.mp3',
      audioPraisePath: '/media/political-economy/quiz-audio/cbms-praise.mp3',
      audioHintPath: '/media/political-economy/quiz-audio/cbms-hint.mp3',
    },
  }),

  withTiming('verification-mechanism', {
    number: '05',
    term: 'Verification mechanism',
    arabic: 'آلية للتحقق',
    ipa: '/ˌver.ɪ.fɪˈkeɪ.ʃən ˈmek.ə.nɪ.zəm/',
    stressMap: 'ver-i-fi-CA-tion MEK-a-ni-zm',
    image: verificationImg,
    panoramaPalette: { bg: '#0b1922', accent: '#c27b43' },
    definitionEn:
      'A formal system, often international, for monitoring compliance with peace deals or ceasefires, such as UN observers.',
    definitionAr:
      'نظام رسمي، غالباً دولي، لمراقبة الالتزام باتفاقيات السلام أو وقف إطلاق النار، مثل مراقبي الأمم المتحدة.',
    keyPhrases: [
      {
        phrase: 'formal system, often international',
        arabic: 'نظام رسمي وغالباً يكون دولياً',
        simpleNote: 'Structured oversight accepted by the parties.',
      },
      {
        phrase: 'monitoring compliance with',
        arabic: 'مراقبة أو رصد الالتزام بـ',
        simpleNote: 'Checking whether everyone obeys the agreed terms.',
      },
      {
        phrase: 'peace deals or ceasefires',
        arabic: 'اتفاقيات السلام أو وقف إطلاق النار',
        simpleNote: 'Written commitments that require neutral checking.',
      },
      {
        phrase: 'UN observers',
        arabic: 'مراقبو الأمم المتحدة',
        simpleNote: 'Neutral monitors deployed to verify facts on the ground.',
      },
    ],
    derivatives: [
      {
        word: 'verify',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يتحقق / يتثبت من',
        example: 'Verify the facts before publishing.',
      },
      {
        word: 'verifiable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'قابل للتحقق',
        example: 'The treaty requires verifiable data.',
      },
      {
        word: 'unverified',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'غير مُتحقَّق منه',
        example: 'Avoid citing unverified reports.',
      },
      {
        word: 'comply with',
        partOfSpeech: 'فعل + حرف جر',
        meaningAr: 'يلتزم بـ / يمتثل لـ',
        example: 'Comply with UN resolutions.',
      },
      {
        word: 'compliance / non-compliance',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'امتثال / عدم امتثال',
        example: 'Regulatory compliance in banking.',
      },
      {
        word: 'monitor / observers',
        partOfSpeech: 'فعل/اسم · اسم جمع',
        meaningAr: 'يرصد أو يراقب / مراقبون',
        example: 'Monitor inflation and elections.',
      },
    ],
    connectedSpeech: [
      'ver-i-fi-CA-tion (قبل -tion)، بينما MEK-a-ni-zm (أول مقطع، والـ ch تُنطق k).',
      'often → حرف t صامت غالباً في لغة الإعلام (/ˈɒf.ən/).',
      'UN → حرفان منفصلان واضحان مع ضغطة خفيفة على حرف N.',
      'MON-i-tor-ing، com-PLI-ance، ob-ZER-vers (بصوت z).',
    ],
    pressTip:
      'القاعدة الذهبية في التقارير الرسمية: كلمة compliance تأخذ حرف الجر with دائماً (compliance with peace deals) وليس to. واستخدم non-compliance كصيغة دبلوماسية أهدأ من violation.',
    repeatPhrase:
      'An independent verification mechanism will monitor compliance with the ceasefire.',
    panoramaQuestion: {
      prompt: 'اختر حرف الجر الصحيح مع كلمة compliance في تعريف (Verification mechanism):',
      options: [
        'compliance to peace deals',
        'compliance with peace deals',
        'compliance at peace deals',
      ],
      correctIndex: 1,
      praiseMessage: 'مبدع! أتقنت التراكيب الرسمية بامتياز!',
      hintText: 'مع compliance نستخدم حرف الجر الذي يعني "مع / بـ" — أي ليس to وليس at!',
      explanation:
        'التركيب المعتمد في التعريف والتقارير هو دائماً comply with / compliance with — مثل: monitoring compliance with peace deals or ceasefires.',
      audioPromptPath: '/media/political-economy/quiz-audio/verification-mechanism-q.mp3',
      audioPraisePath: '/media/political-economy/quiz-audio/verification-mechanism-praise.mp3',
      audioHintPath: '/media/political-economy/quiz-audio/verification-mechanism-hint.mp3',
    },
  }),
];

export const POL_ECON_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'tpl-ceasefire',
    labelAr: 'الدعوة لوقف إطلاق النار',
    en: 'The Security Council called for an immediate ceasefire to allow humanitarian aid.',
    ar: 'دعا مجلس الأمن إلى وقف فوري لإطلاق النار لإتاحة إدخال المساعدات الإنسانية.',
  },
  {
    id: 'tpl-summit',
    labelAr: 'افتتاح قمة دولية',
    en: 'Senior officials met at the peace summit to consolidate existing agreements.',
    ar: 'التقى كبار المسؤولين في قمة السلام لترسيخ الاتفاقات القائمة.',
  },
  {
    id: 'tpl-mediation',
    labelAr: 'دور الوسيط المحايد',
    en: 'A neutral mediator facilitated talks so both sides could reach a compromise.',
    ar: 'يسّر وسيط محايد المحادثات ليتمكن الطرفان من التوصل إلى حل وسط.',
  },
  {
    id: 'tpl-cbms',
    labelAr: 'إجراءات بناء الثقة (CBMs)',
    en: 'Both sides agreed on confidence-building measures, including establishing hotlines.',
    ar: 'اتفق الطرفان على إجراءات لبناء الثقة، من بينها إنشاء خطوط ساخنة.',
  },
  {
    id: 'tpl-verification',
    labelAr: 'الالتزام والتحقق الدولي',
    en: 'An independent verification mechanism will monitor compliance with the deal.',
    ar: 'ستراقب آلية تحقق مستقلة الالتزام بالاتفاق.',
  },
];
