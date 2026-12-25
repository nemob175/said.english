import type { PoliticalTerm, PoliticalTermLine, PressTemplateItem } from './politicalEconomyData';
import rawTimings from './politicalEconomyUnit5Timings.json';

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

export const POL_ECON_U5_AUDIO_PATH = timings.audioPath;
export const POL_ECON_U5_TOTAL_DURATION = timings.totalDurationSec;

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

// Unit 5 — Terms 24 to 29, verbatim opening text from page 2 of the photographed glossary sheet.
export const POL_ECON_U5_TERMS: PoliticalTerm[] = [
  withTiming('fiscal-deficit', {
    number: '24',
    term: 'Fiscal deficit',
    arabic: 'عجز مالي',
    ipa: '/ˈfɪs.kəl ˈdɛf.ɪ.sɪt/',
    stressMap: 'FIS-cal DEF-i-cit',
    panoramaPalette: { bg: '#1b141a', accent: '#f43f5e' },
    definitionEn:
      'The gap when a government’s total expenditures exceed its revenues, excluding borrowing.',
    definitionAr:
      'الفجوة التي تنشأ عندما تتجاوز إجمالي نفقات الحكومة إيراداتها، باستثناء الاقتراض.',
    keyPhrases: [
      {
        phrase: 'the gap when',
        arabic: 'الفجوة التي تنشأ عندما',
        simpleNote: 'The shortfall between money going out and money coming in.',
      },
      {
        phrase: 'total expenditures',
        arabic: 'إجمالي النفقات',
        simpleNote: 'All government spending on salaries, services, subsidies, and projects.',
      },
      {
        phrase: 'exceed its revenues',
        arabic: 'تتجاوز إيراداتها',
        simpleNote: 'Spending is greater than taxes, fees, and other public income.',
      },
      {
        phrase: 'excluding borrowing',
        arabic: 'باستثناء الاقتراض',
        simpleNote: 'Measured before counting new loans or bond sales.',
      },
    ],
    derivatives: [
      {
        word: 'fiscal',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مالي / متعلق بالموازنة',
        example: 'Strict fiscal discipline lowered borrowing needs.',
      },
      {
        word: 'deficit',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'عجز',
        example: 'The budget recorded a narrower deficit.',
      },
      {
        word: 'expenditure / expenditures',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'نفقات / إنفاق عام',
        example: 'Capital expenditures focused on transport.',
      },
      {
        word: 'exceed',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يتجاوز / يفوق',
        example: 'Spending should not exceed projected income.',
      },
      {
        word: 'revenue / revenues',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إيرادات',
        example: 'Tax revenues rose during the fourth quarter.',
      },
      {
        word: 'exclude / excluding',
        partOfSpeech: 'فعل / حرف جر',
        meaningAr: 'يستثني / باستثناء',
        example: 'The total excludes temporary emergency borrowing.',
      },
    ],
    connectedSpeech: [
      'FIS-cal DEF-i-cit → الضغطة على أول مقطع في الكلمتين.',
      'ex-PEN-di-tures → الضغطة على PEN.',
      'REV-e-nues → الضغطة على المقطع الأول REV.',
      'ex-CLUD-ing → الضغطة على CLUD، وعكسها including.',
    ],
    pressTip:
      'في تقارير الموازنة العامة يتكرر: narrow the fiscal deficit (تقليص العجز المالي)، widen the fiscal deficit (اتساع العجز)، وfiscal deficit as a share of GDP (كنسبة من الناتج المحلي).',
    repeatPhrase: 'The government announced plans to narrow the fiscal deficit.',
    panoramaQuestion: {
      prompt: 'وفقاً لنص الصفحة، متى يحدث (Fiscal deficit)؟',
      options: [
        'When a government’s total expenditures exceed its revenues, excluding borrowing',
        'When citizens working abroad send money to their families',
        'When government and private firms build projects together',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'يحدث العجز المالي عندما تتجاوز نفقات الحكومة إيراداتها باستثناء الاقتراض.',
      explanation:
        'بالضبط: Fiscal deficit = The gap when a government’s total expenditures exceed its revenues, excluding borrowing.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('remittances', {
    number: '25',
    term: 'Remittances',
    arabic: 'تحويلات العاملين بالخارج',
    ipa: '/rɪˈmɪt.ən.sɪz/',
    stressMap: 're-MIT-tan-ces',
    panoramaPalette: { bg: '#0c1f24', accent: '#06b6d4' },
    definitionEn:
      'Money sent by citizens working abroad to their families at home, often a key source of foreign currency.',
    definitionAr:
      'الأموال التي يرسلها المواطنون العاملون في الخارج إلى أسرهم في الوطن، وغالباً ما تكون مصدراً رئيسياً للعملة الأجنبية.',
    keyPhrases: [
      {
        phrase: 'citizens working abroad',
        arabic: 'المواطنون العاملون في الخارج',
        simpleNote: 'Expatriate workers employed outside their home country.',
      },
      {
        phrase: 'to their families at home',
        arabic: 'إلى أسرهم في الوطن',
        simpleNote: 'Supporting household expenses, education, and housing.',
      },
      {
        phrase: 'a key source of',
        arabic: 'مصدر رئيسي لـ',
        simpleNote: 'One of the most dependable national inflows.',
      },
      {
        phrase: 'foreign currency',
        arabic: 'العملة الأجنبية',
        simpleNote: 'Hard currencies like US dollars or euros used for imports and reserves.',
      },
    ],
    derivatives: [
      {
        word: 'remit',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يحوّل مالاً / يرسل',
        example: 'Workers remit part of their monthly wages.',
      },
      {
        word: 'remittance / remittances',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تحويلة / تحويلات مالية',
        example: 'Remittances strengthened foreign reserves.',
      },
      {
        word: 'citizen / citizens',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مواطن / مواطنون',
        example: 'Citizens abroad sent record transfers.',
      },
      {
        word: 'abroad',
        partOfSpeech: 'ظرف (adv.)',
        meaningAr: 'في الخارج',
        example: 'Millions of professionals work abroad.',
      },
      {
        word: 'source',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مصدر',
        example: 'Tourism is another key source of currency.',
      },
      {
        word: 'foreign currency',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'عملة أجنبية',
        example: 'Imports require steady foreign currency inflows.',
      },
    ],
    connectedSpeech: [
      're-MIT-tan-ces → الضغطة الأساسية على المقطع الثاني MIT.',
      'foreign → حرف g صامت: تُنطق FOR-in.',
      'citizens working abroad → اربط working‿abroad بسلاسة.',
      'a key source of → خفّف of لتُسمع /əv/.',
    ],
    pressTip:
      'في أخبار البنوك المركزية والاقتصاد الكلي نستخدم remittance inflows (تدفقات التحويلات)، وremittance transfers (حوالات المغتربين).',
    repeatPhrase: 'Remittances are a key source of foreign currency for the economy.',
    panoramaQuestion: {
      prompt: 'ما المقصود بمصطلح (Remittances) وفقاً لنص الصفحة؟',
      options: [
        'Official rules for government purchasing',
        'Money sent by citizens working abroad to their families at home',
        'Requirements imposed by international donors',
      ],
      correctIndex: 1,
      praiseMessage: 'أحسنت! إجابة صحيحة!',
      hintText: 'هي الأموال التي يرسلها المواطنون العاملون بالخارج إلى أسرهم في الوطن.',
      explanation:
        'بالضبط: Remittances = Money sent by citizens working abroad to their families at home, often a key source of foreign currency.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('aid-conditionality', {
    number: '26',
    term: 'Aid conditionality',
    arabic: 'شروط المساعدات',
    ipa: '/ˈeɪd kənˌdɪʃ.əˈnæl.ə.ti/',
    stressMap: 'AID con-di-tion-AL-i-ty',
    panoramaPalette: { bg: '#1e1913', accent: '#f59e0b' },
    definitionEn:
      'Requirements imposed by donors, such as policy reforms, in exchange for financial assistance or aid.',
    definitionAr:
      'متطلبات يفرضها المانحون، مثل إصلاحات في السياسات، مقابل تقديم المساعدات أو الدعم المالي.',
    keyPhrases: [
      {
        phrase: 'requirements imposed by donors',
        arabic: 'متطلبات يفرضها المانحون',
        simpleNote: 'Specific targets or obligations attached to external funding.',
      },
      {
        phrase: 'such as policy reforms',
        arabic: 'مثل إصلاحات في السياسات',
        simpleNote: 'Changes to budgets, governance, taxes, or laws required before payment.',
      },
      {
        phrase: 'in exchange for',
        arabic: 'في مقابل',
        simpleNote: 'Giving aid strictly in return for meeting agreed benchmarks.',
      },
      {
        phrase: 'financial assistance or aid',
        arabic: 'المساعدات أو الدعم المالي',
        simpleNote: 'Grants, concessional loans, or emergency support packages.',
      },
    ],
    derivatives: [
      {
        word: 'condition',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'شرط',
        example: 'Each tranche came with a clear condition.',
      },
      {
        word: 'conditional',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مشروط',
        example: 'The grant is conditional on audit checks.',
      },
      {
        word: 'conditionality',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'المشروطية / فرض الشروط',
        example: 'Debates grew over aid conditionality.',
      },
      {
        word: 'require / requirement',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يتطلب / متطلب',
        example: 'Transparency was a core requirement.',
      },
      {
        word: 'impose',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يفرض',
        example: 'Lenders may impose strict targets.',
      },
      {
        word: 'policy reforms',
        partOfSpeech: 'مصطلح سياسي واقتصادي',
        meaningAr: 'إصلاحات في السياسات',
        example: 'Aid was tied to economic policy reforms.',
      },
    ],
    connectedSpeech: [
      'con-di-tion-AL-i-ty → الضغطة الأساسية على AL.',
      're-QUIRE-ments → الضغطة على QUIRE.',
      'im-POSED → الضغطة على المقطع الثاني.',
      'in exchange for → تُنطق متصلة بسلاسة: in‿exchange for.',
    ],
    pressTip:
      'في التقارير الدولية استخدم: impose conditions on aid (فرض شروط على المساعدات)، strict conditionality (مشروطية صارمة)، وin exchange for policy reforms.',
    repeatPhrase: 'Donors linked the funding package to strict aid conditionality.',
    panoramaQuestion: {
      prompt: 'ما المقصود بـ (Aid conditionality) وفقاً للورقة؟',
      options: [
        'Requirements imposed by donors, such as policy reforms, in exchange for financial assistance or aid',
        'A cooperative project between government and private firms',
        'Conducting activities and decisions openly',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'هي متطلبات يفرضها المانحون كإصلاح السياسات مقابل الدعم المالي.',
      explanation:
        'بالضبط: Aid conditionality = Requirements imposed by donors, such as policy reforms, in exchange for financial assistance or aid.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('public-private-partnership', {
    number: '27',
    term: 'Public–private partnership (PPP)',
    arabic: 'شراكة بين القطاعين العام والخاص',
    ipa: '/ˌpʌb.lɪk ˈpraɪ.vət ˈpɑːrt.nər.ʃɪp/',
    stressMap: 'PUB-lic PRI-vate PART-ner-ship',
    panoramaPalette: { bg: '#0f1f1b', accent: '#10b981' },
    definitionEn:
      'A cooperative arrangement between government and private companies to finance, build, or manage projects.',
    definitionAr:
      'ترتيب تعاوني بين الحكومة والشركات الخاصة لتمويل المشاريع أو بنائها أو إدارتها.',
    keyPhrases: [
      {
        phrase: 'a cooperative arrangement',
        arabic: 'ترتيب تعاوني',
        simpleNote: 'A formal long-term contract sharing risks, duties, and rewards.',
      },
      {
        phrase: 'between government and private companies',
        arabic: 'بين الحكومة والشركات الخاصة',
        simpleNote: 'Combining public oversight with private capital and expertise.',
      },
      {
        phrase: 'to finance, build, or manage',
        arabic: 'لتمويل أو بناء أو إدارة',
        simpleNote: 'Covers funding, construction, and daily operation phases.',
      },
      {
        phrase: 'projects',
        arabic: 'المشاريع',
        simpleNote: 'Often roads, bridges, hospitals, water grids, or energy plants.',
      },
    ],
    derivatives: [
      {
        word: 'cooperate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يتعاون',
        example: 'Both sectors agreed to cooperate on power.',
      },
      {
        word: 'cooperative',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'تعاوني',
        example: 'They signed a cooperative infrastructure deal.',
      },
      {
        word: 'arrange / arrangement',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يرتّب / ترتيب تعاقدي',
        example: 'The arrangement covers a twenty-year lease.',
      },
      {
        word: 'partner',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'شريك',
        example: 'A private partner managed the new terminal.',
      },
      {
        word: 'partnership',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'شراكة',
        example: 'The PPP partnership reduced budget pressure.',
      },
      {
        word: 'finance',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يموّل / تمويل',
        example: 'Banks helped finance the solar project.',
      },
    ],
    connectedSpeech: [
      'PUB-lic PRI-vate PART-ner-ship → الضغطة على أول مقطع في كل كلمة.',
      'PPP → انطق الحروف الثلاثة منفصلة وواضحة: P-P-P.',
      'co-OP-er-a-tive → الضغطة على OP.',
      'finance, build, or manage → ارفع النبرة قليلاً قبل الفاصلة ثم اخفضها في النهاية.',
    ],
    pressTip:
      'في الأخبار الاقتصادية ومؤتمرات الاستثمار يتكرر: PPP framework (إطار الشراكة)، PPP projects (مشروعات الشراكة بين القطاعين العام والخاص).',
    repeatPhrase: 'The new bridge will be built through a public-private partnership.',
    panoramaQuestion: {
      prompt: 'ما الدور الذي تقوم به الشراكة (PPP) وفقاً لنص الصفحة؟',
      options: [
        'Sending money home from workers abroad',
        'A cooperative arrangement between government and private companies to finance, build, or manage projects',
        'Measuring rising prices for goods and services',
      ],
      correctIndex: 1,
      praiseMessage: 'رائع! إجابة دقيقة!',
      hintText: 'هي ترتيب تعاوني بين الحكومة والشركات الخاصة لتمويل المشاريع أو بنائها أو إدارتها.',
      explanation:
        'بالضبط: PPP = A cooperative arrangement between government and private companies to finance, build, or manage projects.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('procurement', {
    number: '28',
    term: 'Procurement',
    arabic: 'المشتريات / التوريد',
    ipa: '/prəˈkjʊər.mənt/',
    stressMap: 'pro-CURE-ment',
    panoramaPalette: { bg: '#111827', accent: '#38bdf8' },
    definitionEn:
      'The official process of acquiring goods and services, especially by governments, regulated by laws and oversight rules.',
    definitionAr:
      'العملية الرسمية لشراء أو اقتناء السلع والخدمات، وخاصة من قِبل الحكومات، والتي تُنظَّم بموجب قوانين وقواعد رقابية.',
    keyPhrases: [
      {
        phrase: 'the official process of',
        arabic: 'العملية الرسمية لـ',
        simpleNote: 'Structured tenders, bids, evaluation, and formal contracts.',
      },
      {
        phrase: 'acquiring goods and services',
        arabic: 'اقتناء / شراء السلع والخدمات',
        simpleNote: 'Buying equipment, medicines, construction work, or IT systems.',
      },
      {
        phrase: 'especially by governments',
        arabic: 'وخاصة من قِبل الحكومات',
        simpleNote: 'Public spending by ministries, agencies, and municipalities.',
      },
      {
        phrase: 'regulated by laws and oversight rules',
        arabic: 'مُنظَّمة بموجب قوانين وقواعد رقابية',
        simpleNote: 'Monitored to ensure fair competition and prevent waste.',
      },
    ],
    derivatives: [
      {
        word: 'procure',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يؤمّن / يشتري رسمياً',
        example: 'The ministry sought to procure medical supplies.',
      },
      {
        word: 'procurement',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'المشتريات / التوريد',
        example: 'Public procurement rules were updated.',
      },
      {
        word: 'acquire',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يقتني / يحصل على',
        example: 'Agencies acquire equipment via open tenders.',
      },
      {
        word: 'regulate / regulated',
        partOfSpeech: 'فعل / صفة',
        meaningAr: 'ينظّم / مُنظَّم قانونياً',
        example: 'Contracts are strictly regulated by law.',
      },
      {
        word: 'oversight',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'رقابة / إشراف',
        example: 'Strong oversight prevents contract abuse.',
      },
      {
        word: 'public procurement',
        partOfSpeech: 'مصطلح حوكمة',
        meaningAr: 'المشتريات الحكومية',
        example: 'Digital portals improve public procurement.',
      },
    ],
    connectedSpeech: [
      'pro-CURE-ment → الضغطة الأساسية على المقطع الأوسط CURE.',
      'ac-QUIR-ing → الضغطة على QUIR.',
      'O-ver-sight → الضغطة على أول مقطع O.',
      'laws and oversight → خفّف كلمة and لتصبح /ən/.',
    ],
    pressTip:
      'في تقارير الحوكمة ومكافحة الفساد يتكرر: public procurement (المشتريات الحكومية)، procurement rules (قواعد التوريد)، وtransparent procurement.',
    repeatPhrase: 'Public procurement must follow strict laws and oversight rules.',
    panoramaQuestion: {
      prompt: 'ما المقصود بـ (Procurement) في سياق الورقة؟',
      options: [
        'The official process of acquiring goods and services, regulated by laws and oversight rules',
        'A country’s ability to meet its debt obligations over time',
        'The gap between total government spending and revenue',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة موفّقة!',
      hintText: 'هي العملية الرسمية لشراء السلع والخدمات، وخاصة حكومياً، وفق قوانين ورقابة.',
      explanation:
        'بالضبط: Procurement = The official process of acquiring goods and services, especially by governments, regulated by laws and oversight rules.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('transparency', {
    number: '29',
    term: 'Transparency',
    arabic: 'الشفافية',
    ipa: '/trænsˈpær.ən.si/',
    stressMap: 'trans-PAR-en-cy',
    panoramaPalette: { bg: '#0c1a2e', accent: '#60a5fa' },
    definitionEn:
      'The practice of conducting activities and decisions openly, allowing information access and accountability.',
    definitionAr:
      'ممارسة تنفيذ الأنشطة واتخاذ القرارات علانية وبانفتاح، بما يتيح الوصول إلى المعلومات والمساءلة.',
    keyPhrases: [
      {
        phrase: 'conducting activities and decisions',
        arabic: 'تنفيذ الأنشطة واتخاذ القرارات',
        simpleNote: 'How public bodies and organizations actually operate day to day.',
      },
      {
        phrase: 'openly',
        arabic: 'علانية / بانفتاح',
        simpleNote: 'Visibly and without hidden dealings or secret exceptions.',
      },
      {
        phrase: 'allowing information access',
        arabic: 'إتاحة الوصول إلى المعلومات',
        simpleNote: 'Letting citizens, journalists, and auditors review official data.',
      },
      {
        phrase: 'accountability',
        arabic: 'المساءلة / المحاسبة',
        simpleNote: 'Ensuring decision-makers answer for their actions and budgets.',
      },
    ],
    derivatives: [
      {
        word: 'transparent',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'شفاف / واضح',
        example: 'Citizens demanded a transparent budget.',
      },
      {
        word: 'transparency',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'الشفافية',
        example: 'Greater transparency lowers corruption risks.',
      },
      {
        word: 'conduct',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يُجري / يمارس / سلوك',
        example: 'Officials must conduct reviews openly.',
      },
      {
        word: 'openly',
        partOfSpeech: 'ظرف (adv.)',
        meaningAr: 'علانية / بصراحة',
        example: 'Tenders were discussed openly in parliament.',
      },
      {
        word: 'access',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'وصول / إتاحة',
        example: 'The portal gives free access to reports.',
      },
      {
        word: 'accountability',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'المساءلة',
        example: 'Transparency strengthens public accountability.',
      },
    ],
    connectedSpeech: [
      'trans-PAR-en-cy → الضغطة الأساسية على PAR.',
      'ac-count-a-BIL-i-ty → الضغطة الأساسية على BIL.',
      'conduct → كفعل con-DUCT، وكاسم CON-duct.',
      'access → الضغطة على المقطع الأول AC-cess.',
    ],
    pressTip:
      'التركيب الأكثر شيوعاً في التقارير الدولية والأممية هو: transparency and accountability (الشفافية والمساءلة) وenhance transparency (تعزيز الشفافية).',
    repeatPhrase: 'Greater transparency builds public trust and accountability.',
    panoramaQuestion: {
      prompt: 'ما النتيجتان المرتبطتان بـ (Transparency) في تعريف الصفحة؟',
      options: [
        'Information access and accountability',
        'Defaulting and currency shortages',
        'Borrowing and policy restrictions only',
      ],
      correctIndex: 0,
      praiseMessage: 'برافو! إجابة موفّقة تماماً!',
      hintText: 'الشفافية تتيح الوصول إلى المعلومات والمساءلة.',
      explanation:
        'بالضبط: Transparency = The practice of conducting activities and decisions openly, allowing information access and accountability.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),
];

export const POL_ECON_U5_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'u5-tpl-fiscal',
    labelAr: 'تقليص العجز المالي',
    en: 'The ministry introduced reforms to narrow the fiscal deficit as expenditures exceeded revenues.',
    ar: 'قدمت الوزارة إصلاحات لتقليص العجز المالي مع تجاوز النفقات للإيرادات.',
  },
  {
    id: 'u5-tpl-remit',
    labelAr: 'تحويلات العاملين بالخارج',
    en: 'Remittances from citizens working abroad remain a key source of foreign currency.',
    ar: 'لا تزال تحويلات المواطنين العاملين في الخارج مصدراً رئيسياً للعملة الأجنبية.',
  },
  {
    id: 'u5-tpl-cond',
    labelAr: 'شروط المساعدات',
    en: 'Donors attached aid conditionality requiring policy reforms in exchange for funding.',
    ar: 'أرفق المانحون شروطاً بالمساعدات تتطلب إصلاحات في السياسات مقابل التمويل.',
  },
  {
    id: 'u5-tpl-ppp',
    labelAr: 'الشراكة بين القطاعين العام والخاص',
    en: 'A public–private partnership (PPP) will finance, build, and manage the new hospital.',
    ar: 'ستتولى شراكة بين القطاعين العام والخاص تمويل المستشفى الجديد وبناءه وإدارته.',
  },
  {
    id: 'u5-tpl-proc',
    labelAr: 'المشتريات الحكومية',
    en: 'Government procurement must follow strict laws and independent oversight rules.',
    ar: 'يجب أن تخضع المشتريات الحكومية لقوانين صارمة وقواعد رقابة مستقلة.',
  },
  {
    id: 'u5-tpl-transp',
    labelAr: 'الشفافية والمساءلة',
    en: 'Conducting decisions openly enhances transparency, information access, and accountability.',
    ar: 'يعزز اتخاذ القرارات علانية من الشفافية وإتاحة المعلومات والمساءلة.',
  },
];
