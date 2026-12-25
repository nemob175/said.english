import type { PoliticalTerm, PoliticalTermLine, PressTemplateItem } from './politicalEconomyData';
import rawTimings from './politicalEconomyUnit6Timings.json';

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

export const POL_ECON_U6_AUDIO_PATH = timings.audioPath;
export const POL_ECON_U6_TOTAL_DURATION = timings.totalDurationSec;

const FALLBACK_TIMING = {
  startSec: 0,
  endSec: 55,
  readingStartSec: 0,
  readingEndSec: 12,
  dialogueStartSec: 12,
  dialogueEndSec: 52,
  questionTriggerSec: 55,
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

// Unit 6 — Terms 30 to 35, verbatim opening text from page 2 of the photographed glossary sheet.
export const POL_ECON_U6_TERMS: PoliticalTerm[] = [
  withTiming('anti-corruption-safeguards', {
    number: '30',
    term: 'Anti-corruption safeguards',
    arabic: 'ضمانات مكافحة الفساد',
    ipa: '/ˌæn.ti.kəˈrʌp.ʃən ˈseɪf.ɡɑːrdz/',
    stressMap: 'an-ti-cor-RUP-tion SAFE-guards',
    panoramaPalette: { bg: '#18181b', accent: '#f59e0b' },
    definitionEn:
      'Laws, procedures, and oversight mechanisms designed to prevent the misuse of funds or abuse of power.',
    definitionAr:
      'قوانين وإجراءات وآليات رقابة مصمَّمة لمنع إساءة استخدام الأموال أو استغلال السلطة.',
    keyPhrases: [
      {
        phrase: 'laws, procedures, and oversight mechanisms',
        arabic: 'قوانين وإجراءات وآليات رقابة',
        simpleNote: 'Legal rules, formal steps, and watchdog bodies working together.',
      },
      {
        phrase: 'designed to prevent',
        arabic: 'مصمَّمة لمنع',
        simpleNote: 'Built proactively to block wrongdoing before it happens.',
      },
      {
        phrase: 'the misuse of funds',
        arabic: 'إساءة استخدام الأموال',
        simpleNote: 'Spending public or donor money improperly or dishonestly.',
      },
      {
        phrase: 'abuse of power',
        arabic: 'استغلال السلطة',
        simpleNote: 'Using an official position for personal or unfair gain.',
      },
    ],
    derivatives: [
      {
        word: 'corrupt',
        partOfSpeech: 'صفة / فعل',
        meaningAr: 'فاسد / يُفسِد',
        example: 'Strict rules deter corrupt practices.',
      },
      {
        word: 'corruption',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'الفساد',
        example: 'Independent audits help curb corruption.',
      },
      {
        word: 'safeguard',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'ضمانة / يحمي',
        example: 'Each contract includes a financial safeguard.',
      },
      {
        word: 'oversight',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'رقابة / إشراف',
        example: 'Parliamentary oversight protects public budgets.',
      },
      {
        word: 'misuse',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'إساءة استخدام',
        example: 'Inspectors investigated the misuse of funds.',
      },
      {
        word: 'abuse of power',
        partOfSpeech: 'مصطلح حوكمة',
        meaningAr: 'استغلال السلطة',
        example: 'Accountability checks limit abuse of power.',
      },
    ],
    connectedSpeech: [
      'an-ti-cor-RUP-tion SAFE-guards → الضغطة الأساسية على RUP ثم SAFE.',
      'o-ver-SIGHT / O-ver-sight → غالباً الضغطة على المقطع الأول O.',
      'mis-USE → عند استخدامها اسماً: MIS-use، وكفعل: mis-USE.',
      'abuse of power → خفّف كلمة of لتُسمع /əv/.',
    ],
    pressTip:
      'في تقارير الشفافية وإعادة الإعمار يتكرر: enforce anti-corruption safeguards (تطبيق ضمانات مكافحة الفساد)، strong oversight mechanisms، وprevent misuse of public funds.',
    repeatPhrase: 'Strong anti-corruption safeguards prevent the abuse of power.',
    panoramaQuestion: {
      prompt: 'ما الهدف الرئيسي من (Anti-corruption safeguards) وفقاً لنص الصفحة؟',
      options: [
        'To prevent the misuse of funds or abuse of power',
        'To control the movement of goods across borders',
        'To bridge humanitarian relief and long-term reconstruction',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'هي مصممة لمنع إساءة استخدام الأموال أو استغلال السلطة.',
      explanation:
        'بالضبط: Anti-corruption safeguards = Laws, procedures, and oversight mechanisms designed to prevent the misuse of funds or abuse of power.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('borders-security-arrangements', {
    number: '31',
    term: 'Borders & security arrangements',
    arabic: 'الحدود والترتيبات الأمنية',
    ipa: '/ˈbɔːr.dərz ænd sɪˈkjʊər.ə.ti əˈreɪndʒ.mənts/',
    stressMap: 'BOR-ders & se-CU-ri-ty ar-RANGE-ments',
    panoramaPalette: { bg: '#0f172a', accent: '#38bdf8' },
    definitionEn:
      'Agreed policies and mechanisms to control the movement of people and goods across borders, ensuring safety and sovereignty.',
    definitionAr:
      'سياسات وآليات متفق عليها للتحكم في حركة الأفراد والبضائع عبر الحدود، بما يضمن الأمن والسيادة.',
    keyPhrases: [
      {
        phrase: 'agreed policies and mechanisms',
        arabic: 'سياسات وآليات متفق عليها',
        simpleNote: 'Practical rules and joint procedures negotiated between parties.',
      },
      {
        phrase: 'control the movement of people and goods',
        arabic: 'التحكم في حركة الأفراد والبضائع',
        simpleNote: 'Managing crossings, customs inspections, and entry permissions.',
      },
      {
        phrase: 'across borders',
        arabic: 'عبر الحدود',
        simpleNote: 'Between neighbouring states or jurisdictions.',
      },
      {
        phrase: 'ensuring safety and sovereignty',
        arabic: 'ضمان الأمن والسيادة',
        simpleNote: 'Protecting citizens while upholding national authority.',
      },
    ],
    derivatives: [
      {
        word: 'border / borders',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'حد / حدود',
        example: 'Border crossings reopened after new checks.',
      },
      {
        word: 'cross-border',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'عابر للحدود',
        example: 'Cross-border trade requires clear customs rules.',
      },
      {
        word: 'arrangement / arrangements',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'ترتيب / ترتيبات',
        example: 'Security arrangements took effect immediately.',
      },
      {
        word: 'sovereign',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'ذو سيادة',
        example: 'Every sovereign state manages its borders.',
      },
      {
        word: 'sovereignty',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'السيادة الوطنية',
        example: 'The deal emphasized full respect for sovereignty.',
      },
      {
        word: 'safety',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'الأمن / السلامة',
        example: 'Joint patrols improved public safety.',
      },
    ],
    connectedSpeech: [
      'SOV-ren-ty → حرف g صامت تماماً والضغطة على أول مقطع SOV.',
      'ar-RANGE-ments → الضغطة الأساسية على RANGE.',
      'people and goods → خفّف and لتصبح /ən/.',
      'across borders → الضغطة في across على المقطع الثاني a-CROSS.',
    ],
    pressTip:
      'في المفاوضات الإقليمية يتكرر: border management (إدارة الحدود)، security arrangements (الترتيبات الأمنية)، وrespect national sovereignty (احترام السيادة الوطنية).',
    repeatPhrase: 'Agreed borders and security arrangements protect national sovereignty.',
    panoramaQuestion: {
      prompt: 'ما الهدفان اللذان تضمنهما (Borders & security arrangements) في نص الصفحة؟',
      options: [
        'Safety and sovereignty',
        'Inflation and borrowing',
        'Relief and privatization',
      ],
      correctIndex: 0,
      praiseMessage: 'أحسنت! إجابة صحيحة!',
      hintText: 'تنظم حركة الأفراد والبضائع عبر الحدود لضمان الأمن والسيادة.',
      explanation:
        'بالضبط: ensuring safety and sovereignty.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('ceasefire-monitoring-mission', {
    number: '32',
    term: 'Ceasefire monitoring mission',
    arabic: 'بعثة لمراقبة وقف إطلاق النار',
    ipa: '/ˈsiːs.faɪər ˈmɒn.ɪ.tər.ɪŋ ˈmɪʃ.ən/',
    stressMap: 'CEASE-fire MON-i-tor-ing MIS-sion',
    panoramaPalette: { bg: '#0c1f24', accent: '#06b6d4' },
    definitionEn:
      'A formal international or regional mission tasked with ensuring compliance with a ceasefire agreement.',
    definitionAr:
      'بعثة رسمية دولية أو إقليمية مكلَّفة بضمان الالتزام باتفاق وقف إطلاق النار.',
    keyPhrases: [
      {
        phrase: 'a formal international or regional mission',
        arabic: 'بعثة رسمية دولية أو إقليمية',
        simpleNote: 'An authorized team deployed by the UN or a regional body.',
      },
      {
        phrase: 'tasked with',
        arabic: 'مكلَّفة بـ',
        simpleNote: 'Formally assigned a specific duty or mandate.',
      },
      {
        phrase: 'ensuring compliance with',
        arabic: 'ضمان الالتزام بـ',
        simpleNote: 'Verifying that all sides obey every term of the deal.',
      },
      {
        phrase: 'a ceasefire agreement',
        arabic: 'اتفاق وقف إطلاق النار',
        simpleNote: 'The negotiated truce halting armed hostilities.',
      },
    ],
    derivatives: [
      {
        word: 'monitor',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يراقب / مراقب',
        example: 'Observers will monitor the truce line daily.',
      },
      {
        word: 'monitoring',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مراقبة / رصد',
        example: 'Independent monitoring builds confidence.',
      },
      {
        word: 'comply with',
        partOfSpeech: 'فعل + حرف جر',
        meaningAr: 'يلتزم بـ / يمتثل لـ',
        example: 'Both parties agreed to comply with the truce.',
      },
      {
        word: 'compliance with',
        partOfSpeech: 'اسم + حرف جر',
        meaningAr: 'الالتزام بـ / الامتثال لـ',
        example: 'Reports confirmed full compliance with the terms.',
      },
      {
        word: 'mission',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'بعثة / مهمة رسمية',
        example: 'The regional mission submitted its first briefing.',
      },
      {
        word: 'tasked with',
        partOfSpeech: 'تعبير مهني',
        meaningAr: 'مكلَّف بـ',
        example: 'Envoys were tasked with verifying withdrawals.',
      },
    ],
    connectedSpeech: [
      'CEASE-fire MON-i-tor-ing MIS-sion → الضغطة على أول مقطع في كل كلمة.',
      'compliance with → دائماً حرف الجر with وليس to.',
      'tasked with → تُنطق متصلة بسلاسة /tæskt wɪð/.',
      'a formal international → خفّف a إلى /ə/.',
    ],
    pressTip:
      'انتبه لحرف الجر القياسي في الأخبار الدبلوماسية: compliance WITH a ceasefire agreement، وdeploy a ceasefire monitoring mission (نشر بعثة مراقبة).',
    repeatPhrase: 'The ceasefire monitoring mission ensured full compliance with the agreement.',
    panoramaQuestion: {
      prompt: 'ما المهمة الأساسية لـ (Ceasefire monitoring mission) حسب نص الصفحة؟',
      options: [
        'Ensuring compliance with a ceasefire agreement',
        'Raising tax revenues during a fiscal deficit',
        'Upgrading roads, power, and water grids',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة موفّقة!',
      hintText: 'هي بعثة رسمية مكلفة بضمان الالتزام باتفاق وقف إطلاق النار.',
      explanation:
        'بالضبط: tasked with ensuring compliance with a ceasefire agreement.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('technocratic-government', {
    number: '33',
    term: 'Technocratic government',
    arabic: 'حكومة تكنوقراطية',
    ipa: '/ˌtɛk.nəˈkræt.ɪk ˈɡʌv.ərn.mənt/',
    stressMap: 'tek-no-KRAT-ik GOV-ern-ment',
    panoramaPalette: { bg: '#1e1b2e', accent: '#a78bfa' },
    definitionEn:
      'A government led primarily by experts or specialists rather than elected politicians, often formed during crises.',
    definitionAr:
      'حكومة يقودها في الأساس خبراء أو متخصصون بدلاً من سياسيين منتخبين، وغالباً ما تُشكَّل أثناء الأزمات.',
    keyPhrases: [
      {
        phrase: 'led primarily by',
        arabic: 'يقودها في الأساس',
        simpleNote: 'Mostly headed and staffed by non-partisan professionals.',
      },
      {
        phrase: 'experts or specialists',
        arabic: 'خبراء أو متخصصون',
        simpleNote: 'Economists, engineers, doctors, or policy professionals.',
      },
      {
        phrase: 'rather than elected politicians',
        arabic: 'بدلاً من سياسيين منتخبين',
        simpleNote: 'Chosen for technical skill rather than party politics.',
      },
      {
        phrase: 'often formed during crises',
        arabic: 'غالباً ما تُشكَّل أثناء الأزمات',
        simpleNote: 'Used to stabilize the economy or run essential services urgently.',
      },
    ],
    derivatives: [
      {
        word: 'technocrat',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تكنوقراط / خبير فني',
        example: 'An experienced technocrat led the finance ministry.',
      },
      {
        word: 'technocratic',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'تكنوقراطي',
        example: 'Talks focused on forming a technocratic cabinet.',
      },
      {
        word: 'specialist',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'متخصص',
        example: 'Each portfolio went to a sector specialist.',
      },
      {
        word: 'elected',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'منتخَب',
        example: 'Elected politicians later resumed legislative duties.',
      },
      {
        word: 'crisis / crises',
        partOfSpeech: 'مفرد / جمع',
        meaningAr: 'أزمة / أزمات',
        example: 'The country weathered several financial crises.',
      },
      {
        word: 'primarily',
        partOfSpeech: 'ظرف (adv.)',
        meaningAr: 'في الأساس / بصورة رئيسية',
        example: 'The cabinet focuses primarily on recovery.',
      },
    ],
    connectedSpeech: [
      'tek-no-KRAT-ik → حرفا ch يُنطقان /k/ والضغطة على KRAT.',
      'GOV-ern-ment → الضغطة على أول مقطع GOV.',
      'crisis /ˈkraɪ.sɪs/ · crises /ˈkraɪ.siːz/ → انتبه للجمع الشاذ.',
      'rather than → خفّف than لتُسمع /ðən/.',
    ],
    pressTip:
      'في الأخبار السياسية يتكرر: form a technocratic government (تشكيل حكومة تكنوقراطية) وtechnocratic cabinet (حكومة كفاءات/خبراء) لإدارة المرحلة الانتقالية أو الأزمات.',
    repeatPhrase: 'A technocratic government was formed to manage the economic crisis.',
    panoramaQuestion: {
      prompt: 'من يقود (Technocratic government) في الأساس وفقاً لنص الصفحة؟',
      options: [
        'Experts or specialists rather than elected politicians',
        'Foreign donors and private banks only',
        'Regional border guards and customs agents',
      ],
      correctIndex: 0,
      praiseMessage: 'رائع! إجابة دقيقة!',
      hintText: 'هي حكومة يقودها خبراء ومتخصصون بدلاً من السياسيين المنتخبين.',
      explanation:
        'بالضبط: A government led primarily by experts or specialists rather than elected politicians, often formed during crises.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('infrastructure-rehabilitation', {
    number: '34',
    term: 'Infrastructure rehabilitation',
    arabic: 'تأهيل البنية التحتية',
    ipa: '/ˈɪn.frə.strʌk.tʃər ˌriː.həˌbɪl.ɪˈteɪ.ʃən/',
    stressMap: 'IN-fra-struc-ture re-ha-bil-i-TA-tion',
    panoramaPalette: { bg: '#0f1f1b', accent: '#10b981' },
    definitionEn:
      'The restoration and upgrading of essential facilities such as roads, power, and water systems after conflict or disasters.',
    definitionAr:
      'إعادة ترميم وتطوير المرافق الأساسية مثل الطرق والكهرباء وأنظمة المياه بعد النزاعات أو الكوارث.',
    keyPhrases: [
      {
        phrase: 'the restoration and upgrading of',
        arabic: 'إعادة ترميم وتطوير',
        simpleNote: 'Repairing damaged systems and improving their capacity.',
      },
      {
        phrase: 'essential facilities',
        arabic: 'المرافق الأساسية',
        simpleNote: 'Core networks that keep daily life and commerce running.',
      },
      {
        phrase: 'roads, power, and water systems',
        arabic: 'الطرق والكهرباء وأنظمة المياه',
        simpleNote: 'Classic examples of critical public infrastructure.',
      },
      {
        phrase: 'after conflict or disasters',
        arabic: 'بعد النزاعات أو الكوارث',
        simpleNote: 'Post-war, earthquake, or flood recovery contexts.',
      },
    ],
    derivatives: [
      {
        word: 'rehabilitate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يؤهّل / يعيد ترميم',
        example: 'Engineers worked to rehabilitate the power grid.',
      },
      {
        word: 'rehabilitation',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إعادة تأهيل',
        example: 'Water rehabilitation reached thousands of homes.',
      },
      {
        word: 'restore',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يعيد / يرمّم',
        example: 'Crews raced to restore main roads.',
      },
      {
        word: 'restoration',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'ترميم / استعادة',
        example: 'Rapid restoration lowered transport costs.',
      },
      {
        word: 'upgrade',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يطوّر / ترقية',
        example: 'Funding will upgrade ageing water pipes.',
      },
      {
        word: 'essential facilities',
        partOfSpeech: 'مصطلح إنمائي',
        meaningAr: 'المرافق الأساسية',
        example: 'Hospitals and power stations are essential facilities.',
      },
    ],
    connectedSpeech: [
      'IN-fra-struc-ture → الضغطة الأولى على IN.',
      're-ha-bil-i-TA-tion → الضغطة الأساسية على TA.',
      'roads, power, and water → وقفات قصيرة مع نغمة تصاعدية قبل آخر عنصر.',
      'res-to-RA-tion → الضغطة على RA.',
    ],
    pressTip:
      'في مؤتمرات المانحين وإعادة الإعمار يتكرر: infrastructure rehabilitation projects (مشاريع تأهيل البنية التحتية) وrestore essential services (استعادة الخدمات الأساسية).',
    repeatPhrase: 'Donors pledged funds for infrastructure rehabilitation after the disaster.',
    panoramaQuestion: {
      prompt: 'أي مما يلي ورد كمثال على المرافق الأساسية في تعريف (Infrastructure rehabilitation)؟',
      options: [
        'Roads, power, and water systems',
        'Remittances, taxes, and loans',
        'Elections, parties, and parliaments',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة صحيحة!',
      hintText: 'التعريف يذكر الطرق والكهرباء وأنظمة المياه.',
      explanation:
        'بالضبط: essential facilities such as roads, power, and water systems.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('early-recovery', {
    number: '35',
    term: 'Early recovery',
    arabic: 'التعافي المبكر',
    ipa: '/ˈɜːr.li rɪˈkʌv.ər.i/',
    stressMap: 'EAR-ly re-COV-e-ry',
    panoramaPalette: { bg: '#13201b', accent: '#34d399' },
    definitionEn:
      'The phase bridging humanitarian relief and long-term reconstruction, focusing on restoring basic services and livelihoods.',
    definitionAr:
      'المرحلة التي تربط بين الإغاثة الإنسانية وإعادة الإعمار طويلة الأمد، مع التركيز على استعادة الخدمات الأساسية وسبل العيش.',
    keyPhrases: [
      {
        phrase: 'the phase bridging',
        arabic: 'المرحلة التي تربط بين',
        simpleNote: 'A transitional stage connecting two bigger phases.',
      },
      {
        phrase: 'humanitarian relief',
        arabic: 'الإغاثة الإنسانية',
        simpleNote: 'Immediate emergency aid like food, shelter, and medicine.',
      },
      {
        phrase: 'long-term reconstruction',
        arabic: 'إعادة الإعمار طويلة الأمد',
        simpleNote: 'Multi-year rebuilding of cities, institutions, and economies.',
      },
      {
        phrase: 'restoring basic services and livelihoods',
        arabic: 'استعادة الخدمات الأساسية وسبل العيش',
        simpleNote: 'Bringing back schools, clinics, electricity, jobs, and income.',
      },
    ],
    derivatives: [
      {
        word: 'recover',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يتعافى / يستعيد',
        example: 'Local markets slowly began to recover.',
      },
      {
        word: 'recovery',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'التعافي',
        example: 'Early recovery speeds up stability.',
      },
      {
        word: 'bridge',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يربط / جسر',
        example: 'These projects bridge relief and development.',
      },
      {
        word: 'humanitarian relief',
        partOfSpeech: 'مصطلح إنساني',
        meaningAr: 'الإغاثة الإنسانية',
        example: 'Emergency teams delivered humanitarian relief first.',
      },
      {
        word: 'reconstruction',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إعادة الإعمار',
        example: 'Long-term reconstruction requires global funding.',
      },
      {
        word: 'livelihood / livelihoods',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مصدر رزق / سبل عيش',
        example: 'Small grants helped families rebuild their livelihoods.',
      },
    ],
    connectedSpeech: [
      'EAR-ly re-COV-e-ry → الضغطة على EAR ثم COV.',
      'LIVE-li-hoods → الضغطة على أول مقطع LIVE (/ˈlaɪv.li.hʊdz/).',
      're-con-STRUC-tion → الضغطة الأساسية على STRUC.',
      'hu-man-i-TAR-i-an → الضغطة الأساسية على TAR.',
    ],
    pressTip:
      'في تقارير الأمم المتحدة يتكرر: early recovery phase (مرحلة التعافي المبكر)، early recovery assistance، وsupport livelihoods (دعم سبل العيش).',
    repeatPhrase: 'Early recovery projects help restore basic services and livelihoods.',
    panoramaQuestion: {
      prompt: 'بين أي مرحلتين يربط مصطلح (Early recovery) وفقاً لنص الصفحة؟',
      options: [
        'Humanitarian relief and long-term reconstruction',
        'Borrowing and fiscal deficit',
        'Inflation and currency shortages',
      ],
      correctIndex: 0,
      praiseMessage: 'أحسنت! ختام رائع للورقة!',
      hintText: 'هي المرحلة الواصلة بين الإغاثة الإنسانية وإعادة الإعمار طويلة الأمد.',
      explanation:
        'بالضبط: The phase bridging humanitarian relief and long-term reconstruction, focusing on restoring basic services and livelihoods.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),
];

export const POL_ECON_U6_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'u6-tpl-safeguards',
    labelAr: 'ضمانات مكافحة الفساد',
    en: 'Strong anti-corruption safeguards and oversight mechanisms prevent the misuse of funds.',
    ar: 'تمنع ضمانات مكافحة الفساد القوية وآليات الرقابة إساءة استخدام الأموال.',
  },
  {
    id: 'u6-tpl-borders',
    labelAr: 'الحدود والترتيبات الأمنية',
    en: 'Agreed borders and security arrangements protect safety and national sovereignty.',
    ar: 'تحمي الحدود والترتيبات الأمنية المتفق عليها الأمن والسيادة الوطنية.',
  },
  {
    id: 'u6-tpl-mission',
    labelAr: 'بعثة مراقبة وقف إطلاق النار',
    en: 'A regional ceasefire monitoring mission was tasked with ensuring compliance with the agreement.',
    ar: 'كُلِّفت بعثة إقليمية لمراقبة وقف إطلاق النار بضمان الالتزام بالاتفاق.',
  },
  {
    id: 'u6-tpl-tech',
    labelAr: 'حكومة تكنوقراطية',
    en: 'During the crisis, leaders formed a technocratic government led by experts and specialists.',
    ar: 'أثناء الأزمة، شكّل القادة حكومة تكنوقراطية يقودها خبراء ومتخصصون.',
  },
  {
    id: 'u6-tpl-infra',
    labelAr: 'تأهيل البنية التحتية',
    en: 'Infrastructure rehabilitation restores essential roads, power, and water systems after conflict.',
    ar: 'يعيد تأهيل البنية التحتية الطرق والكهرباء وأنظمة المياه الأساسية بعد النزاع.',
  },
  {
    id: 'u6-tpl-early',
    labelAr: 'التعافي المبكر',
    en: 'Early recovery bridges humanitarian relief and long-term reconstruction by restoring livelihoods.',
    ar: 'يربط التعافي المبكر بين الإغاثة الإنسانية وإعادة الإعمار طويلة الأمد عبر استعادة سبل العيش.',
  },
];
