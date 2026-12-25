import type { PoliticalTerm, PoliticalTermLine, PressTemplateItem } from './politicalEconomyData';
import rawTimings from './politicalEconomyUnit4Timings.json';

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

export const POL_ECON_U4_AUDIO_PATH = timings.audioPath;
export const POL_ECON_U4_TOTAL_DURATION = timings.totalDurationSec;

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

// Unit 4 — Terms 18 to 23, verbatim opening text from page 2 of the photographed glossary sheet.
export const POL_ECON_U4_TERMS: PoliticalTerm[] = [
  withTiming('debt-sustainability', {
    number: '18',
    term: 'Debt sustainability',
    arabic: 'استدامة الدين',
    ipa: '/ˈdet səˌsteɪ.nəˈbɪl.ə.ti/',
    stressMap: 'DET sus-tain-a-BIL-i-ty',
    panoramaPalette: { bg: '#0c1917', accent: '#10b981' },
    definitionEn:
      'A country’s ability to meet its debt obligations over time without defaulting or harming economic growth.',
    definitionAr:
      'قدرة الدولة على الوفاء بالتزامات ديونها بمرور الوقت دون التعثر عن السداد أو الإضرار بالنمو الاقتصادي.',
    keyPhrases: [
      {
        phrase: 'meet its debt obligations',
        arabic: 'الوفاء بالتزامات ديونها',
        simpleNote: 'Paying interest and principal installments on schedule.',
      },
      {
        phrase: 'over time',
        arabic: 'بمرور الوقت',
        simpleNote: 'Sustained reliably across the medium and long term.',
      },
      {
        phrase: 'without defaulting',
        arabic: 'دون التعثر عن السداد',
        simpleNote: 'Avoiding failure to repay legally owed sovereign debt.',
      },
      {
        phrase: 'harming economic growth',
        arabic: 'الإضرار بالنمو الاقتصادي',
        simpleNote: 'Managing repayments without crushing jobs, services, or investment.',
      },
    ],
    derivatives: [
      {
        word: 'sustain',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يحافظ على / يديم',
        example: 'Strong exports help sustain recovery.',
      },
      {
        word: 'sustainable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مستدام',
        example: 'The ministry targeted sustainable debt levels.',
      },
      {
        word: 'sustainability',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'استدامة',
        example: 'IMF reviews assessed debt sustainability.',
      },
      {
        word: 'obligation / obligations',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'التزام / التزامات',
        example: 'The treasury met all external obligations.',
      },
      {
        word: 'default',
        partOfSpeech: 'فعل / اسم',
        meaningAr: 'يتعثر / تعثر عن السداد',
        example: 'The country avoided a sovereign default.',
      },
      {
        word: 'economic growth',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'النمو الاقتصادي',
        example: 'Reforms supported steady economic growth.',
      },
    ],
    connectedSpeech: [
      'debt → حرف b صامت تماماً: تُنطق DET وليس deb-t!',
      'sus-tain-a-BIL-i-ty → الضغطة الأساسية على BIL.',
      'ob-li-GA-tions → الضغطة قبل -tion.',
      'meet its debt → خفّف التاء المتكررة عند الوصل السريع.',
    ],
    pressTip:
      'في تقارير صندوق النقد والبنك الدولي يتكرر: restore debt sustainability (استعادة استدامة الدين) وdebt sustainability analysis (تحليل استدامة الدين).',
    repeatPhrase: 'Reforms aim to restore debt sustainability without harming economic growth.',
    panoramaQuestion: {
      prompt: 'وفقاً لنص الصفحة، ما المقصود بـ (Debt sustainability)؟',
      options: [
        'A country’s ability to meet its debt obligations over time without defaulting or harming economic growth',
        'A sustained increase in the general level of prices',
        'Policies to control inflation only',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'استدامة الدين تعني القدرة على سداد التزامات الدين دون تعثّر أو إضرار بالنمو.',
      explanation:
        'بالضبط: Debt sustainability = A country’s ability to meet its debt obligations over time without defaulting or harming economic growth.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('fdi', {
    number: '19',
    term: 'Foreign direct investment (FDI)',
    arabic: 'الاستثمار الأجنبي المباشر',
    ipa: '/ˈfɔːr.ən dəˈrɛkt ɪnˈvɛst.mənt/',
    stressMap: 'FOR-eign di-RECT in-VEST-ment',
    panoramaPalette: { bg: '#0f172a', accent: '#38bdf8' },
    definitionEn:
      'Cross-border investment where a firm or individual gains significant influence or control over a business in another country.',
    definitionAr:
      'استثمار عابر للحدود تكتسب فيه شركة أو فرد نفوذاً أو سيطرة ملموسة على شركة أو مشروع في دولة أخرى.',
    keyPhrases: [
      {
        phrase: 'cross-border investment',
        arabic: 'استثمار عابر للحدود',
        simpleNote: 'Capital flowing from one country into an enterprise in another.',
      },
      {
        phrase: 'a firm or individual',
        arabic: 'شركة أو فرد',
        simpleNote: 'Either a multinational company or a private investor.',
      },
      {
        phrase: 'significant influence or control',
        arabic: 'نفوذ أو سيطرة ملموسة',
        simpleNote: 'A lasting ownership stake, not just short-term stock trading.',
      },
      {
        phrase: 'over a business in another country',
        arabic: 'على مشروع في دولة أخرى',
        simpleNote: 'Building plants, acquiring firms, or managing local operations abroad.',
      },
    ],
    derivatives: [
      {
        word: 'invest',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يستثمر',
        example: 'Energy firms plan to invest in solar plants.',
      },
      {
        word: 'investor / investors',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مستثمر / مستثمرون',
        example: 'Foreign investors welcomed simpler rules.',
      },
      {
        word: 'investment',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'استثمار',
        example: 'Long-term investment creates skilled jobs.',
      },
      {
        word: 'cross-border',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'عابر للحدود',
        example: 'Cross-border trade expanded this year.',
      },
      {
        word: 'firm',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'شركة / مؤسسة تجارية',
        example: 'A foreign firm acquired the local factory.',
      },
      {
        word: 'significant influence',
        partOfSpeech: 'تركيب اقتصادي',
        meaningAr: 'نفوذ كبير / مؤثر',
        example: 'The stake gave the buyer significant influence.',
      },
    ],
    connectedSpeech: [
      'foreign → حرف g صامت تماماً: تُنطق FOR-in.',
      'sig-NIF-i-cant → الضغطة على المقطع الثاني NIF.',
      'in-VEST-ment → الضغطة على VEST.',
      'FDI → انطق الحروف الثلاثة منفصلة وواضحة: F-D-I.',
    ],
    pressTip:
      'في الأخبار الاقتصادية نستخدم attract FDI (جذب الاستثمار الأجنبي المباشر)، FDI inflows (تدفقات الاستثمار الأجنبي المباشر)، وboost FDI (تعزيز الاستثمار).',
    repeatPhrase: 'Stable policies help the country attract foreign direct investment.',
    panoramaQuestion: {
      prompt: 'بماذا يتميز (FDI) وفقاً لتعريف الصفحة؟',
      options: [
        'Short-term emergency food rations',
        'Cross-border investment gaining significant influence or control over a business abroad',
        'Reducing government borrowing without tax rules',
      ],
      correctIndex: 1,
      praiseMessage: 'أحسنت! إجابة صحيحة!',
      hintText: 'هو استثمار عابر للحدود يمنح شركة أو فرداً نفوذاً أو سيطرة ملموسة في دولة أخرى.',
      explanation:
        'بالضبط: FDI = Cross-border investment where a firm or individual gains significant influence or control over a business in another country.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('rule-of-law', {
    number: '20',
    term: 'Rule of law',
    arabic: 'سيادة القانون',
    ipa: '/ˈruːl əv ˈlɔː/',
    stressMap: 'RULE of LAW',
    panoramaPalette: { bg: '#131d29', accent: '#f59e0b' },
    definitionEn:
      'The principle that all individuals and institutions are subject to laws that are fairly applied and enforced by independent authorities.',
    definitionAr:
      'المبدأ الذي ينص على خضوع جميع الأفراد والمؤسسات لقوانين تُطبَّق بعدالة وتُنفَّذ من قِبل سلطات مستقلة.',
    keyPhrases: [
      {
        phrase: 'all individuals and institutions',
        arabic: 'جميع الأفراد والمؤسسات',
        simpleNote: 'Citizens, companies, ministries, and leaders alike.',
      },
      {
        phrase: 'are subject to laws',
        arabic: 'خاضعون للقوانين',
        simpleNote: 'Bound by the same legal standards — no one is above the law.',
      },
      {
        phrase: 'fairly applied and enforced',
        arabic: 'تُطبَّق وتُنفَّذ بعدالة',
        simpleNote: 'Carried out consistently without favoritism or bias.',
      },
      {
        phrase: 'independent authorities',
        arabic: 'سلطات مستقلة',
        simpleNote: 'Courts and legal bodies free from political interference.',
      },
    ],
    derivatives: [
      {
        word: 'principle',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'مبدأ (وليس principal)',
        example: 'Equality is a core legal principle.',
      },
      {
        word: 'subject to',
        partOfSpeech: 'تركيب وصفي',
        meaningAr: 'خاضع لـ',
        example: 'All contracts are subject to local law.',
      },
      {
        word: 'enforce',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'ينفّذ / يطبّق القانون',
        example: 'Courts enforce commercial contracts fairly.',
      },
      {
        word: 'enforcement',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إنفاذ القانون / تطبيق',
        example: 'Law enforcement agencies maintained order.',
      },
      {
        word: 'independent',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مستقل',
        example: 'An independent judiciary builds investor trust.',
      },
      {
        word: 'authority / authorities',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'سلطة / سلطات',
        example: 'Independent authorities reviewed the case.',
      },
    ],
    connectedSpeech: [
      'rule of law → تُنطق متصلة وسريعة: rule‿əv‿law.',
      'in-de-PEN-dent → الضغطة على PEN.',
      'au-THOR-i-ties → الضغطة على THOR.',
      'ميّز بين principle (مبدأ) وprincipal (مدير / أصل الدين).',
    ],
    pressTip:
      'أهم الأفعال المتلازمة في الخطاب القانوني والسياسي: uphold the rule of law (صون سيادة القانون)، strengthen the rule of law (تعزيز)، وundermine the rule of law (تقويض).',
    repeatPhrase: 'Independent authorities uphold the rule of law equally for all.',
    panoramaQuestion: {
      prompt: 'ما المبدأ الأساسي في (Rule of law)؟',
      options: [
        'All individuals and institutions are subject to laws fairly applied by independent authorities',
        'Foreign companies are exempt from national courts',
        'Central banks control general price levels',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'لا أحد فوق القانون — الجميع خاضعون لقوانين تطبقها سلطات مستقلة بعدالة.',
      explanation:
        'بالضبط: Rule of law = The principle that all individuals and institutions are subject to laws that are fairly applied and enforced by independent authorities.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('balance-of-payments-support', {
    number: '21',
    term: 'Balance of payments support',
    arabic: 'دعم ميزان المدفوعات',
    ipa: '/ˈbæl.əns əv ˈpeɪ.mənts səˈpɔːrt/',
    stressMap: 'BAL-ance of PAY-ments sup-PORT',
    panoramaPalette: { bg: '#0e1d24', accent: '#14b8a6' },
    definitionEn:
      'Financial assistance provided to help a country stabilize its external accounts and manage trade or currency deficits.',
    definitionAr:
      'مساعدات مالية تُقدَّم لمساعدة الدولة على تحقيق الاستقرار في حساباتها الخارجية وإدارة عجز التجارة أو العملة.',
    keyPhrases: [
      {
        phrase: 'financial assistance provided',
        arabic: 'مساعدات مالية مُقدَّمة',
        simpleNote: 'Emergency or program funding from international lenders or partners.',
      },
      {
        phrase: 'stabilize its external accounts',
        arabic: 'تحقيق استقرار الحسابات الخارجية',
        simpleNote: 'Balancing money flowing into and out of the national economy.',
      },
      {
        phrase: 'manage trade deficits',
        arabic: 'إدارة العجز التجاري',
        simpleNote: 'Bridging gaps when imports cost more than exports earn.',
      },
      {
        phrase: 'currency deficits',
        arabic: 'عجز العملة الأجنبية',
        simpleNote: 'Shortages of hard foreign currency needed for imports and payments.',
      },
    ],
    derivatives: [
      {
        word: 'balance',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'ميزان / توازن / يوازن',
        example: 'Tourism improved the external balance.',
      },
      {
        word: 'payment / payments',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'دفعة / مدفوعات',
        example: 'Import payments strained reserves.',
      },
      {
        word: 'stabilize / stabilise',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يحقق الاستقرار',
        example: 'Support helped stabilize the currency.',
      },
      {
        word: 'external accounts',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'الحسابات الخارجية',
        example: 'External accounts narrowed the shortfall.',
      },
      {
        word: 'trade deficit',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'عجز تجاري',
        example: 'Rising exports cut the trade deficit.',
      },
      {
        word: 'deficit / deficits',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'عجز (مالي / تجاري)',
        example: 'Higher revenues reduced external deficits.',
      },
    ],
    connectedSpeech: [
      'BAL-ance of PAY-ments → الضغطة على BAL وPAY، وانطق of بخفة /əv/.',
      'DEF-i-cits → الضغطة على المقطع الأول DEF.',
      'STA-bi-lize → الضغطة على المقطع الأول STA.',
      'sup-PORT → الضغطة على المقطع الثاني PORT.',
    ],
    pressTip:
      'في أخبار البنوك المركزية وصندوق النقد يتكرر: balance of payments crisis (أزمة ميزان المدفوعات) وbalance of payments support package (حزمة دعم ميزان المدفوعات).',
    repeatPhrase: 'Balance of payments support helps stabilize external accounts.',
    panoramaQuestion: {
      prompt: 'ما الهدف الرئيسي من (Balance of payments support)؟',
      options: [
        'Monitoring compliance with a ceasefire deal',
        'Helping a country stabilize its external accounts and manage trade or currency deficits',
        'Appointing a temporary government after conflict',
      ],
      correctIndex: 1,
      praiseMessage: 'رائع! إجابة دقيقة!',
      hintText: 'يهدف لمساعدة الدولة على تثبيت حساباتها الخارجية وإدارة عجز التجارة أو العملة.',
      explanation:
        'بالضبط: Balance of payments support = Financial assistance provided to help a country stabilize its external accounts and manage trade or currency deficits.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('macroeconomic-stabilisation', {
    number: '22',
    term: 'Macroeconomic stabilisation',
    arabic: 'الاستقرار الكلي للاقتصاد',
    ipa: '/ˌmæk.roʊˌɛk.əˈnɒm.ɪk ˌsteɪ.bɪ.laɪˈzeɪ.ʃən/',
    stressMap: 'mac-ro-ec-o-NOM-ic sta-bi-li-ZA-tion',
    panoramaPalette: { bg: '#161b2e', accent: '#eab308' },
    definitionEn:
      'Policies aimed at controlling inflation, reducing deficits, and ensuring steady, sustainable economic growth.',
    definitionAr:
      'سياسات تهدف إلى السيطرة على التضخم وتقليص العجز وضمان نمو اقتصادي ثابت ومستدام. (التهجئة الأمريكية: stabilization)',
    keyPhrases: [
      {
        phrase: 'policies aimed at',
        arabic: 'سياسات تهدف إلى',
        simpleNote: 'Fiscal and monetary measures directed toward clear economic targets.',
      },
      {
        phrase: 'controlling inflation',
        arabic: 'السيطرة على التضخم',
        simpleNote: 'Keeping the pace of rising prices manageable.',
      },
      {
        phrase: 'reducing deficits',
        arabic: 'تقليص العجز',
        simpleNote: 'Bringing budget and external gaps down to safe levels.',
      },
      {
        phrase: 'steady, sustainable economic growth',
        arabic: 'نمو اقتصادي ثابت ومستدام',
        simpleNote: 'Reliable expansion that lasts without sudden boom-and-bust shocks.',
      },
    ],
    derivatives: [
      {
        word: 'macroeconomics',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'الاقتصاد الكلي',
        example: 'Macroeconomics studies inflation and growth.',
      },
      {
        word: 'microeconomics',
        partOfSpeech: 'مصطلح مقابل',
        meaningAr: 'الاقتصاد الجزئي',
        example: 'Microeconomics examines individual firms.',
      },
      {
        word: 'stabilise / stabilize',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يحقق الاستقرار',
        example: 'New policies sought to stabilise prices.',
      },
      {
        word: 'stable / stability',
        partOfSpeech: 'صفة / اسم',
        meaningAr: 'مستقر / استقرار',
        example: 'Macroeconomic stability attracts investment.',
      },
      {
        word: 'steady',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'ثابت / مطّرد',
        example: 'The economy posted steady growth.',
      },
      {
        word: 'sustainable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مستدام',
        example: 'Sustainable growth protects living standards.',
      },
    ],
    connectedSpeech: [
      'mac-ro-ec-o-NOM-ic → الضغطة الأساسية على NOM.',
      'sta-bi-li-ZA-tion → الضغطة قبل -tion.',
      'التهجئة البريطانية في الورقة بحرف s (stabilisation)، والأمريكية بحرف z (stabilization).',
      'STEAD-y, sus-TAIN-a-ble → اربط الكلمات بنبرة متدرجة واضحة.',
    ],
    pressTip:
      'في التقارير الاقتصادية الرسمية استخدم macroeconomic stability (الاستقرار الاقتصادي الكلي) وmacroeconomic stabilisation programme/program.',
    repeatPhrase: 'Macroeconomic stabilisation controls inflation and reduces deficits.',
    panoramaQuestion: {
      prompt: 'أي من الأهداف التالية مذكور في تعريف (Macroeconomic stabilisation)؟',
      options: [
        'Controlling inflation, reducing deficits, and ensuring steady, sustainable economic growth',
        'Removing heavy weapons from a border zone',
        'Opening temporary humanitarian corridors',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة موفّقة!',
      hintText: 'هي سياسات لضبط التضخم وتقليص العجز وتحقيق نمو ثابت ومستدام.',
      explanation:
        'بالضبط: Macroeconomic stabilisation = Policies aimed at controlling inflation, reducing deficits, and ensuring steady, sustainable economic growth.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('inflation', {
    number: '23',
    term: 'Inflation',
    arabic: 'التضخم',
    ipa: '/ɪnˈfleɪ.ʃən/',
    stressMap: 'in-FLA-tion',
    panoramaPalette: { bg: '#1e1b29', accent: '#f97316' },
    definitionEn:
      'A sustained increase in the general level of prices for goods and services in an economy over time.',
    definitionAr:
      'زيادة مستمرة وممتدة في المستوى العام لأسعار السلع والخدمات في اقتصاد ما بمرور الوقت.',
    keyPhrases: [
      {
        phrase: 'sustained increase',
        arabic: 'زيادة مستمرة وممتدة',
        simpleNote: 'Not a single one-day jump, but ongoing rising prices.',
      },
      {
        phrase: 'general level of prices',
        arabic: 'المستوى العام للأسعار',
        simpleNote: 'Broad price rises across the economy, not just one product.',
      },
      {
        phrase: 'goods and services',
        arabic: 'السلع والخدمات',
        simpleNote: 'Food, fuel, housing, transport, education, and healthcare.',
      },
      {
        phrase: 'in an economy over time',
        arabic: 'في اقتصاد ما بمرور الوقت',
        simpleNote: 'Measured monthly and annually across the whole country.',
      },
    ],
    derivatives: [
      {
        word: 'inflate',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يضخّم / يرفع السعر',
        example: 'Supply shortages can inflate food costs.',
      },
      {
        word: 'inflationary',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'تضخمي',
        example: 'Central banks tracked inflationary pressures.',
      },
      {
        word: 'deflation',
        partOfSpeech: 'مصطلح مقابل',
        meaningAr: 'انكماش (هبوط الأسعار)',
        example: 'Prolonged deflation can slow spending.',
      },
      {
        word: 'sustained',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'مستمر / متواصل',
        example: 'A sustained rise hurt household budgets.',
      },
      {
        word: 'increase',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'زيادة / يزداد',
        example: 'An increase in energy prices drove inflation.',
      },
      {
        word: 'goods and services',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'السلع والخدمات',
        example: 'Households spent more on goods and services.',
      },
    ],
    connectedSpeech: [
      'in-FLA-tion → الضغطة دائماً قبل -tion.',
      'sus-TAINED → الضغطة على المقطع الثاني.',
      'increase → كاسم IN-crease، وكفعل in-CREASE.',
      'goods and services → خفّف كلمة and لتصبح /ən/.',
    ],
    pressTip:
      'في الأخبار الاقتصادية نستخدم curb inflation (كبح التضخم)، control inflation (السيطرة على التضخم)، وinflation rate (معدل التضخم).',
    repeatPhrase: 'Central banks raise rates to control sustained inflation over time.',
    panoramaQuestion: {
      prompt: 'ما التعريف الدقيق لـ (Inflation) وفقاً لنص الصفحة؟',
      options: [
        'A one-time discount on imported food items',
        'A sustained increase in the general level of prices for goods and services in an economy over time',
        'A framework for resolving border disputes',
      ],
      correctIndex: 1,
      praiseMessage: 'برافو! إجابة موفّقة تماماً!',
      hintText: 'التضخم هو زيادة مستمرة في المستوى العام لأسعار السلع والخدمات بمرور الوقت.',
      explanation:
        'بالضبط: Inflation = A sustained increase in the general level of prices for goods and services in an economy over time.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),
];

export const POL_ECON_U4_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'u4-tpl-debt-sust',
    labelAr: 'استدامة الدين',
    en: 'The program aims to restore debt sustainability without defaulting or harming economic growth.',
    ar: 'يهدف البرنامج إلى استعادة استدامة الدين دون التعثر أو الإضرار بالنمو الاقتصادي.',
  },
  {
    id: 'u4-tpl-fdi',
    labelAr: 'الاستثمار الأجنبي المباشر',
    en: 'Stable regulations help attract foreign direct investment (FDI) across key sectors.',
    ar: 'تساعد التشريعات المستقرة على جذب الاستثمار الأجنبي المباشر في القطاعات الرئيسية.',
  },
  {
    id: 'u4-tpl-rol',
    labelAr: 'سيادة القانون',
    en: 'Independent authorities enforce laws fairly to uphold the rule of law.',
    ar: 'تطبّق السلطات المستقلة القوانين بعدالة لصون سيادة القانون.',
  },
  {
    id: 'u4-tpl-bop',
    labelAr: 'دعم ميزان المدفوعات',
    en: 'Balance of payments support helps stabilize external accounts and manage currency deficits.',
    ar: 'يساعد دعم ميزان المدفوعات على استقرار الحسابات الخارجية وإدارة عجز العملة.',
  },
  {
    id: 'u4-tpl-macro',
    labelAr: 'الاستقرار الاقتصادي الكلي',
    en: 'Macroeconomic stabilisation policies focus on controlling inflation and reducing deficits.',
    ar: 'تركّز سياسات الاستقرار الاقتصادي الكلي على ضبط التضخم وتقليص العجز.',
  },
  {
    id: 'u4-tpl-inflation',
    labelAr: 'كبح التضخم',
    en: 'Central banks acted to curb inflation after a sustained increase in prices.',
    ar: 'تحركت البنوك المركزية لكبح التضخم بعد زيادة مستمرة في الأسعار.',
  },
];
