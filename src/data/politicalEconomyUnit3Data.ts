import type { PoliticalTerm, PoliticalTermLine, PressTemplateItem } from './politicalEconomyData';
import rawTimings from './politicalEconomyUnit3Timings.json';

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

export const POL_ECON_U3_AUDIO_PATH = timings.audioPath;
export const POL_ECON_U3_TOTAL_DURATION = timings.totalDurationSec;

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

// Unit 3 — Terms 12 to 17, verbatim opening text from the photographed glossary sheet.
export const POL_ECON_U3_TERMS: PoliticalTerm[] = [
  withTiming('governance', {
    number: '12',
    term: 'Governance',
    arabic: 'الحوكمة',
    ipa: '/ˈɡʌv.ər.nəns/',
    stressMap: 'GOV-er-nance',
    panoramaPalette: { bg: '#0f172a', accent: '#14b8a6' },
    definitionEn:
      'The framework of rules, processes, and institutions that determine how power is exercised, decisions are made, and accountability is ensured.',
    definitionAr:
      'إطار القواعد والعمليات والمؤسسات التي تحدد كيفية ممارسة السلطة واتخاذ القرارات وضمان المساءلة.',
    keyPhrases: [
      {
        phrase: 'framework of rules, processes, and institutions',
        arabic: 'إطار القواعد والعمليات والمؤسسات',
        simpleNote: 'The formal system of laws, procedures, and bodies guiding public life.',
      },
      {
        phrase: 'how power is exercised',
        arabic: 'كيفية ممارسة السلطة',
        simpleNote: 'Who holds authority and what limits regulate its use.',
      },
      {
        phrase: 'decisions are made',
        arabic: 'كيفية اتخاذ القرارات',
        simpleNote: 'Whether choices are transparent, participatory, and law-based.',
      },
      {
        phrase: 'accountability is ensured',
        arabic: 'ضمان المساءلة والمحاسبة',
        simpleNote: 'Leaders and agencies can be held answerable for their actions.',
      },
    ],
    derivatives: [
      {
        word: 'govern',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يحكم / يدير',
        example: 'Clear laws govern public spending.',
      },
      {
        word: 'government',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'حكومة',
        example: 'The government announced governance reforms.',
      },
      {
        word: 'governor',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'محافظ / حاكم',
        example: 'The central bank governor addressed the press.',
      },
      {
        word: 'accountable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'خاضع للمساءلة',
        example: 'Public officials must remain accountable.',
      },
      {
        word: 'accountability',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'المساءلة / المحاسبة',
        example: 'Strong audits strengthen accountability.',
      },
      {
        word: 'framework',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إطار عمل / منظومة',
        example: 'The new regulatory framework took effect.',
      },
    ],
    connectedSpeech: [
      'GOV-er-nance → الضغطة على المقطع الأول GOV.',
      'ac-count-a-BIL-i-ty → الضغطة الأساسية على BIL.',
      'power is exercised → اربط r مع is بسلاسة: pow-er‿is.',
      'ensured → انتبه لنطق حرف s بصوت /ʃ/: en-SHURED.',
    ],
    pressTip:
      'في التقارير السياسية والاقتصادية استخدم المتلازمات المعتمدة: good governance (الحوكمة الرشيدة)، corporate governance (حوكمة الشركات)، وstrengthen governance (تعزيز الحوكمة).',
    repeatPhrase: 'Good governance ensures transparency and accountability.',
    panoramaQuestion: {
      prompt: 'وفقاً لنص الورقة، ما العناصر الأساسية التي يشملها تعريف (Governance)؟',
      options: [
        'Rules, processes, and institutions determining power, decisions, and accountability',
        'Temporary safe routes created for civilians during active conflict',
        'Loans offered at lower interest rates than market levels',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'الحوكمة هي إطار القواعد والعمليات والمؤسسات لضبط السلطة والقرارات والمساءلة.',
      explanation:
        'بالضبط: Governance = The framework of rules, processes, and institutions that determine how power is exercised, decisions are made, and accountability is ensured.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('two-state-solution', {
    number: '13',
    term: 'Two-state solution',
    arabic: 'حل الدولتين',
    ipa: '/ˈtuː steɪt səˈluː.ʃən/',
    stressMap: 'TWO-state so-LU-tion',
    panoramaPalette: { bg: '#10202b', accent: '#38bdf8' },
    definitionEn:
      'A framework for resolving the Israeli-Palestinian conflict by creating two states, Israel and Palestine, with secure borders.',
    definitionAr:
      'إطار لحل الصراع الإسرائيلي الفلسطيني من خلال إنشاء دولتين، إسرائيل وفلسطين، بحدود آمنة.',
    keyPhrases: [
      {
        phrase: 'framework for resolving',
        arabic: 'إطار لحل / تسوية',
        simpleNote: 'An agreed structure or roadmap toward ending a dispute.',
      },
      {
        phrase: 'Israeli-Palestinian conflict',
        arabic: 'الصراع الإسرائيلي الفلسطيني',
        simpleNote: 'Long-standing political and territorial conflict in the Middle East.',
      },
      {
        phrase: 'creating two states',
        arabic: 'إنشاء دولتين',
        simpleNote: 'Establishing two independent sovereign states side by side.',
      },
      {
        phrase: 'with secure borders',
        arabic: 'بحدود آمنة',
        simpleNote: 'Recognized, protected international boundaries for both peoples.',
      },
    ],
    derivatives: [
      {
        word: 'resolve',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يحلّ نزاعاً / يسوّي',
        example: 'Talks aim to resolve the border dispute.',
      },
      {
        word: 'resolution',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'حل / قرار دولي',
        example: 'The UN Security Council adopted a resolution.',
      },
      {
        word: 'state / statehood',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'دولة / كيان الدولة',
        example: 'The proposal addressed future statehood.',
      },
      {
        word: 'secure',
        partOfSpeech: 'صفة / فعل',
        meaningAr: 'آمن / يؤمّن',
        example: 'Both nations sought secure borders.',
      },
      {
        word: 'border / borders',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'حد / حدود',
        example: 'Negotiators discussed recognized borders.',
      },
      {
        word: 'conflict',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'صراع / نزاع',
        example: 'Diplomats worked to end the conflict.',
      },
    ],
    connectedSpeech: [
      'TWO-state so-LU-tion → الضغطة الأساسية قبل -tion.',
      'se-CURE BOR-ders → الضغطة على المقطع الثاني في se-CURE.',
      'creating two states → انطق t بوضوح في بداية two.',
      'الاستريس: re-SOLV-ing، CON-flict، FRAME-work.',
    ],
    pressTip:
      'في التصريحات الدبلوماسية يتكرر: support a two-state solution، revive the two-state solution، وadvance the two-state solution.',
    repeatPhrase: 'Diplomats discussed a framework for the two-state solution with secure borders.',
    panoramaQuestion: {
      prompt: 'ما المعنى الصحيح لمصطلح (Two-state solution)؟',
      options: [
        'A temporary authority managing a city after war',
        'A framework for resolving the Israeli-Palestinian conflict by creating two states, Israel and Palestine, with secure borders',
        'Cash transfers protecting families from poverty',
      ],
      correctIndex: 1,
      praiseMessage: 'أحسنت! إجابة صحيحة!',
      hintText: 'المصطلح يشير لإطار حل الصراع بإنشاء دولتين بحدود آمنة.',
      explanation:
        'بالضبط: Two-state solution = A framework for resolving the Israeli-Palestinian conflict by creating two states, Israel and Palestine, with secure borders.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('transitional-administration', {
    number: '14',
    term: 'Transitional administration',
    arabic: 'إدارة انتقالية',
    ipa: '/trænˈzɪʃ.ən.əl ədˌmɪn.ɪˈstreɪ.ʃən/',
    stressMap: 'tran-ZI-tion-al ad-min-is-TRA-tion',
    panoramaPalette: { bg: '#131d29', accent: '#f59e0b' },
    definitionEn:
      'A temporary authority, sometimes international, that governs a territory after conflict until permanent institutions are established.',
    definitionAr:
      'سلطة مؤقتة، تكون أحياناً دولية، تحكم إقليماً بعد النزاع إلى أن يتم تأسيس مؤسسات دائمة.',
    keyPhrases: [
      {
        phrase: 'temporary authority',
        arabic: 'سلطة مؤقتة',
        simpleNote: 'Interim leadership operating for a limited period.',
      },
      {
        phrase: 'sometimes international',
        arabic: 'أحياناً دولية',
        simpleNote: 'May involve UN missions or multilateral oversight.',
      },
      {
        phrase: 'governs a territory after conflict',
        arabic: 'تحكم إقليماً بعد النزاع',
        simpleNote: 'Manages daily services, order, and rebuilding after war.',
      },
      {
        phrase: 'until permanent institutions are established',
        arabic: 'حتى يتم تأسيس مؤسسات دائمة',
        simpleNote: 'Hands over power once lasting ministries and courts are ready.',
      },
    ],
    derivatives: [
      {
        word: 'transition',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'انتقال / مرحلة انتقالية',
        example: 'The country entered a political transition.',
      },
      {
        word: 'transitional',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'انتقالي',
        example: 'A transitional council managed the recovery.',
      },
      {
        word: 'administer',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يدير / يشرف على',
        example: 'The agency helped administer basic services.',
      },
      {
        word: 'administration',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إدارة / سلطة تنفيذية',
        example: 'The interim administration lasted two years.',
      },
      {
        word: 'authority',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'سلطة / هيئة',
        example: 'A temporary authority oversaw local policing.',
      },
      {
        word: 'permanent',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'دائم (عكس temporary)',
        example: 'Permanent institutions replaced interim bodies.',
      },
    ],
    connectedSpeech: [
      'tran-ZI-tion-al → الضغطة على ZI.',
      'ad-min-is-TRA-tion → الضغطة قبل -tion.',
      'au-THOR-i-ty → الضغطة على THOR.',
      'after conflict until → اربط بسلاسة دون وقفات متقطعة.',
    ],
    pressTip:
      'استخدم establish a transitional administration (تشكيل إدارة انتقالية) وميّز بوضوح بين temporary (مؤقت) وpermanent (دائم) في النصوص القانونية والسياسية.',
    repeatPhrase:
      'A transitional administration governed the territory until permanent institutions were established.',
    panoramaQuestion: {
      prompt: 'متى ينتهي عادةً دور (Transitional administration) وفقاً لنص الورقة؟',
      options: [
        'When permanent institutions are established',
        'Before any conflict occurs',
        'When commercial interest rates rise',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! إجابة دقيقة!',
      hintText: 'هي سلطة مؤقتة تحكم بعد النزاع حتى تُؤسَّس المؤسسات الدائمة.',
      explanation:
        'بالضبط: Transitional administration = A temporary authority, sometimes international, that governs a territory after conflict until permanent institutions are established.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('normalization', {
    number: '15',
    term: 'Normalization',
    arabic: 'تطبيع',
    ipa: '/ˌnɔːr.mə.ləˈzeɪ.ʃən/',
    stressMap: 'nor-mal-i-ZA-tion',
    panoramaPalette: { bg: '#0c1d21', accent: '#10b981' },
    definitionEn:
      'The process of establishing regular diplomatic, political, and economic relations between two states previously hostile.',
    definitionAr:
      'عملية إقامة علاقات دبلوماسية وسياسية واقتصادية منتظمة بين دولتين كانتا معاديتين في السابق.',
    keyPhrases: [
      {
        phrase: 'process of establishing',
        arabic: 'عملية إقامة / تأسيس',
        simpleNote: 'A gradual series of official agreements and steps.',
      },
      {
        phrase: 'regular diplomatic, political, and economic relations',
        arabic: 'علاقات دبلوماسية وسياسية واقتصادية منتظمة',
        simpleNote: 'Embassies, trade links, flights, and official dialogue.',
      },
      {
        phrase: 'between two states',
        arabic: 'بين دولتين',
        simpleNote: 'Bilateral relationship between sovereign countries.',
      },
      {
        phrase: 'previously hostile',
        arabic: 'كانتا معاديتين في السابق',
        simpleNote: 'Replacing past enmity or lack of contact with formal ties.',
      },
    ],
    derivatives: [
      {
        word: 'normal',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'عادي / طبيعي',
        example: 'Border trade returned to normal levels.',
      },
      {
        word: 'normalize / normalise',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يطبّع / يعيد للعادي',
        example: 'Both capitals moved to normalize relations.',
      },
      {
        word: 'diplomatic relations',
        partOfSpeech: 'مصطلح دولي',
        meaningAr: 'علاقات دبلوماسية',
        example: 'They restored full diplomatic relations.',
      },
      {
        word: 'hostile',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'معادٍ / عدائي',
        example: 'Previously hostile neighbors opened embassies.',
      },
      {
        word: 'hostility',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'عداء / خصومة',
        example: 'Talks aimed to reduce mutual hostility.',
      },
      {
        word: 'establish',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يقيم / يؤسّس',
        example: 'The treaty established formal trade ties.',
      },
    ],
    connectedSpeech: [
      'nor-mal-i-ZA-tion → الضغطة الأساسية قبل -tion.',
      'التهجئة الأمريكية في الورقة بحرف z (Normalization)، والبريطانية بحرف s (Normalisation).',
      'dip-lo-MAT-ic → الضغطة على المقطع الثالث MAT.',
      'hostile → تُنطق HOS-tile (بريطاني) أو HOS-tl (أمريكي).',
    ],
    pressTip:
      'في الأخبار الدولية نستخدم normalization agreement (اتفاق تطبيع)، normalize ties/relations (تطبيع العلاقات)، أو establish diplomatic relations.',
    repeatPhrase: 'Normalization establishes regular diplomatic and economic relations.',
    panoramaQuestion: {
      prompt: 'ما المقصود بـ (Normalization) في العلاقات الدولية؟',
      options: [
        'Increasing military presence in a buffer zone',
        'Establishing regular diplomatic, political, and economic relations between two previously hostile states',
        'Providing food aid during economic shocks',
      ],
      correctIndex: 1,
      praiseMessage: 'رائع! إجابة دقيقة!',
      hintText: 'ركز على إقامة علاقات منتظمة بين دولتين كانتا معاديتين في السابق.',
      explanation:
        'بالضبط: Normalization = The process of establishing regular diplomatic, political, and economic relations between two states previously hostile.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('sanctions-relief', {
    number: '16',
    term: 'Sanctions relief',
    arabic: 'تخفيف العقوبات',
    ipa: '/ˈsæŋk.ʃənz rɪˈliːf/',
    stressMap: 'SANC-tions re-LIEF',
    panoramaPalette: { bg: '#1e1b29', accent: '#f59e0b' },
    definitionEn:
      'The lifting or easing of economic or political restrictions imposed on a country as part of negotiations.',
    definitionAr:
      'رفع أو تخفيف القيود الاقتصادية أو السياسية المفروضة على دولة ما كجزء من المفاوضات.',
    keyPhrases: [
      {
        phrase: 'lifting or easing',
        arabic: 'رفع أو تخفيف',
        simpleNote: 'Lifting removes sanctions completely; easing reduces them gradually.',
      },
      {
        phrase: 'economic or political restrictions',
        arabic: 'قيود اقتصادية أو سياسية',
        simpleNote: 'Trade bans, asset freezes, banking blocks, or travel limits.',
      },
      {
        phrase: 'imposed on a country',
        arabic: 'مفروضة على دولة',
        simpleNote: 'Formally enacted against a state by other nations or bodies.',
      },
      {
        phrase: 'as part of negotiations',
        arabic: 'كجزء من المفاوضات',
        simpleNote: 'Offered in exchange for political, security, or diplomatic commitments.',
      },
    ],
    derivatives: [
      {
        word: 'sanction / sanctions',
        partOfSpeech: 'اسم / فعل',
        meaningAr: 'عقوبة / عقوبات / يفرض عقوبة',
        example: 'Economic sanctions restricted oil exports.',
      },
      {
        word: 'impose',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يفرض (عقوبات أو قيوداً)',
        example: 'The council imposed sanctions on the regime.',
      },
      {
        word: 'lift',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يرفع (العقوبات كلياً)',
        example: 'States agreed to lift selected restrictions.',
      },
      {
        word: 'ease',
        partOfSpeech: 'فعل (v.)',
        meaningAr: 'يخفف (تدريجياً)',
        example: 'Talks sought to ease banking restrictions.',
      },
      {
        word: 'restriction / restrictions',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'قيد / قيود',
        example: 'Import restrictions drove up local prices.',
      },
      {
        word: 'relief',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'تخفيف / إعفاء / إغاثة',
        example: 'Sanctions relief followed the interim deal.',
      },
    ],
    connectedSpeech: [
      'SANC-tions → حرف c يُنطق /k/ ثم صوت /ʃ/ في -tions.',
      're-LIEF → الضغطة على المقطع الثاني LIEF.',
      'imposed on a country → اربط on مع a بسلاسة: im-POSED‿on‿a.',
      'lifting or easing → انطق or بخفة /ər/.',
    ],
    pressTip:
      'أهم الأفعال المتلازمة في الأخبار: impose sanctions on (يفرض)، lift sanctions (يرفع)، ease restrictions (يخفف)، وnegotiate sanctions relief (يتفاوض على تخفيف العقوبات).',
    repeatPhrase: 'Negotiators discussed gradual sanctions relief as part of the agreement.',
    panoramaQuestion: {
      prompt: 'ما الفرق بين (lift) و(ease) مع العقوبات والقيود؟',
      options: [
        'lift means remove completely, while ease means soften or reduce gradually',
        'Both mean imposing harsher economic penalties',
        'Neither verb is used in diplomatic negotiations',
      ],
      correctIndex: 0,
      praiseMessage: 'ممتاز! فهم دقيق!',
      hintText: 'رفع العقوبة يعني إزالتها، أما التخفيف فيعني تقليل شدتها تدريجياً.',
      explanation:
        'بالضبط: Sanctions relief = The lifting or easing of economic or political restrictions imposed on a country as part of negotiations.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),

  withTiming('social-safety-nets', {
    number: '17',
    term: 'Social safety nets',
    arabic: 'شبكات الحماية الاجتماعية',
    ipa: '/ˈsoʊ.ʃəl ˈseɪf.ti nɛts/',
    stressMap: 'SO-cial SAFE-ty NETS',
    panoramaPalette: { bg: '#0c1f1a', accent: '#22c55e' },
    definitionEn:
      'Programs designed to protect vulnerable groups from poverty or shocks, such as food aid, cash transfers, or unemployment benefits.',
    definitionAr:
      'برامج مصممة لحماية الفئات الأكثر ضعفاً وهشاشة من الفقر أو الصدمات، مثل المساعدات الغذائية، والتحويلات النقدية، أو إعانات البطالة.',
    keyPhrases: [
      {
        phrase: 'protect vulnerable groups',
        arabic: 'حماية الفئات الأكثر ضعفاً وهشاشة',
        simpleNote: 'Supporting low-income families, children, elderly, or displaced people.',
      },
      {
        phrase: 'from poverty or shocks',
        arabic: 'من الفقر أو الصدمات',
        simpleNote: 'Shielding households from crises like inflation, war, or job loss.',
      },
      {
        phrase: 'food aid & cash transfers',
        arabic: 'المساعدات الغذائية والتحويلات النقدية',
        simpleNote: 'Direct support through rations or electronic money payments.',
      },
      {
        phrase: 'unemployment benefits',
        arabic: 'إعانات البطالة',
        simpleNote: 'Temporary government payments for workers who lost their jobs.',
      },
    ],
    derivatives: [
      {
        word: 'vulnerable',
        partOfSpeech: 'صفة (adj.)',
        meaningAr: 'هشّ / ضعيف / أكثر تضرراً',
        example: 'Targeted aid reaches vulnerable households.',
      },
      {
        word: 'poverty',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'الفقر',
        example: 'New programs aim to reduce extreme poverty.',
      },
      {
        word: 'shock / economic shocks',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'صدمة / صدمات اقتصادية',
        example: 'Food subsidies cushion external shocks.',
      },
      {
        word: 'cash transfer',
        partOfSpeech: 'مصطلح اقتصادي',
        meaningAr: 'تحويل نقدي مباشر',
        example: 'Electronic cash transfers reached rural families.',
      },
      {
        word: 'unemployment',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'البطالة',
        example: 'Youth unemployment rose after the downturn.',
      },
      {
        word: 'benefit / benefits',
        partOfSpeech: 'اسم (n.)',
        meaningAr: 'إعانة / مزايا / منافع',
        example: 'Unemployment benefits support displaced workers.',
      },
    ],
    connectedSpeech: [
      'SO-cial SAFE-ty NETS → الضغطة الأولى على SO وSAFE.',
      'VUL-ner-a-ble → الضغطة على أول مقطع VUL.',
      'un-em-PLOY-ment → الضغطة على PLOY.',
      'food aid → اربط d مع a بسلاسة: food‿aid.',
    ],
    pressTip:
      'في تقارير البنك الدولي والأمم المتحدة تتكرر عبارات: expand social safety nets (توسيع شبكات الحماية الاجتماعية) وstrengthen social safety nets (تقوية شبكات الحماية).',
    repeatPhrase: 'Social safety nets protect vulnerable groups from poverty and shocks.',
    panoramaQuestion: {
      prompt: 'أي من الأمثلة التالية مذكور في الورقة ضمن (Social safety nets)؟',
      options: [
        'Food aid, cash transfers, or unemployment benefits',
        'Military troop withdrawal and hotlines',
        'High-level peace summits and border walls',
      ],
      correctIndex: 0,
      praiseMessage: 'برافو! إجابة موفّقة تماماً!',
      hintText: 'شبكات الحماية الاجتماعية تشمل المساعدات الغذائية والتحويلات النقدية وإعانات البطالة.',
      explanation:
        'بالضبط: Social safety nets = Programs designed to protect vulnerable groups from poverty or shocks, such as food aid, cash transfers, or unemployment benefits.',
      audioPromptPath: '/media/political-economy/unit2-quiz-audio/de-escalation-q.mp3',
      audioPraisePath: '/media/political-economy/unit2-quiz-audio/de-escalation-praise.mp3',
      audioHintPath: '/media/political-economy/unit2-quiz-audio/de-escalation-hint.mp3',
    },
  }),
];

export const POL_ECON_U3_PRESS_TEMPLATES: PressTemplateItem[] = [
  {
    id: 'u3-tpl-governance',
    labelAr: 'الحوكمة والمساءلة',
    en: 'Good governance ensures clear rules, transparent decisions, and public accountability.',
    ar: 'تضمن الحوكمة الرشيدة قواعد واضحة وقرارات شفافة ومساءلة عامة.',
  },
  {
    id: 'u3-tpl-two-state',
    labelAr: 'حل الدولتين',
    en: 'Envoys discussed a framework for the two-state solution with secure borders.',
    ar: 'ناقش المبعوثون إطاراً لحل الدولتين بحدود آمنة.',
  },
  {
    id: 'u3-tpl-transitional',
    labelAr: 'الإدارة الانتقالية',
    en: 'A transitional administration governed the territory until permanent institutions were established.',
    ar: 'تولت إدارة انتقالية حكم الإقليم حتى تم تأسيس مؤسسات دائمة.',
  },
  {
    id: 'u3-tpl-normalization',
    labelAr: 'تطبيع العلاقات',
    en: 'Normalization establishes regular diplomatic, political, and economic relations between states.',
    ar: 'يقيم التطبيع علاقات دبلوماسية وسياسية واقتصادية منتظمة بين الدول.',
  },
  {
    id: 'u3-tpl-sanctions',
    labelAr: 'تخفيف العقوبات',
    en: 'Negotiators considered sanctions relief by lifting or easing economic restrictions.',
    ar: 'بحث المفاوضون تخفيف العقوبات عبر رفع أو تخفيف القيود الاقتصادية.',
  },
  {
    id: 'u3-tpl-safety-nets',
    labelAr: 'شبكات الحماية الاجتماعية',
    en: 'Social safety nets protect vulnerable groups through food aid, cash transfers, and unemployment benefits.',
    ar: 'تحمي شبكات الحماية الاجتماعية الفئات الأكثر ضعفاً عبر المساعدات الغذائية والتحويلات النقدية وإعانات البطالة.',
  },
];
