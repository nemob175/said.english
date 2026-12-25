import rawTimings from './politicalEconomyPracticeTimings.json';

export type PracticeModelId = 'practice-nile' | 'practice-riyadh';

export interface PracticeLine {
  speaker: string;
  text: string;
  startSec: number;
  endSec: number;
}

export interface PracticeParagraph {
  id: string;
  speaker: 'الأستاذ' | 'الأستاذة';
  en: string;
  ar: string;
  startSec: number;
  endSec: number;
  isHeadline?: boolean;
}

export interface TranslationTrap {
  id: string;
  phrase: string;
  literalWrongAr: string;
  accurateJournalisticAr: string;
  noteEn: string;
  noteAr: string;
}

export interface PracticeQuestion {
  number: number;
  prompt: string;
  options: Array<{ label: string; text: string }>;
  correctLabel: string;
  clueEn: string;
  howToUnderstandAr: string;
  whyCorrectAr: string;
  audioStartSec: number;
}

export interface PracticeModel {
  id: PracticeModelId;
  badgeAr: string;
  titleAr: string;
  titleEn: string;
  byline?: string;
  summaryAr: string;
  audioPath: string;
  totalDurationSec: number;
  dualVoices: boolean;
  sections: {
    reading: { startSec: number; endSec: number };
    explanation: { startSec: number; endSec: number };
    qa?: { startSec: number; endSec: number };
  };
  paragraphs: PracticeParagraph[];
  explanationLines: PracticeLine[];
  traps: TranslationTrap[];
  questions?: PracticeQuestion[];
  qaLines?: PracticeLine[];
}

const t = rawTimings;

const nileReadLines = t.models.nile.sections.reading.lines;
const riyadhReadLines = t.models.riyadh.sections.reading.lines;
const riyadhQaStarts = t.models.riyadh.sections.qa.questionStartsSec;

export const POL_ECON_PRACTICE_MODELS: Record<PracticeModelId, PracticeModel> = {
  'practice-nile': {
    id: 'practice-nile',
    badgeAr: 'النموذج التطبيقي الأول',
    titleAr: 'لا مساومة على مياه النيل',
    titleEn: 'No compromise on Nile water',
    byline: 'Doaa El-Bey , Tuesday 29 Sep 2026',
    summaryAr:
      'قراءة متأنية ثنائية بالتبادل للمقال الكامل، ثم شرح الجمل والمقاطع بالعربية والإنجليزية مع تفكيك فخاخ الترجمة الحرفية في النصوص الدبلوماسية.',
    audioPath: t.models.nile.audioPath,
    totalDurationSec: t.models.nile.totalDurationSec,
    dualVoices: t.dualVoices,
    sections: {
      reading: {
        startSec: t.models.nile.sections.reading.startSec,
        endSec: t.models.nile.sections.reading.endSec,
      },
      explanation: {
        startSec: t.models.nile.sections.explanation.startSec,
        endSec: t.models.nile.sections.explanation.endSec,
      },
    },
    paragraphs: [
      {
        id: 'nile-p0',
        speaker: 'الأستاذ',
        isHeadline: true,
        en: 'No compromise on Nile water — Doaa El-Bey , Tuesday 29 Sep 2026',
        ar: 'لا مساومة على مياه النيل — دعاء البية، الثلاثاء ٢٩ سبتمبر ٢٠٢٦',
        startSec: nileReadLines[0]?.startSec ?? 0,
        endSec: nileReadLines[0]?.endSec ?? 8,
      },
      {
        id: 'nile-p1',
        speaker: 'الأستاذ',
        en: 'Egypt is continuing its diplomatic campaign to highlight the importance of its water security and the danger of any unilateral approach on the Grand Ethiopian Renaissance Dam.',
        ar: 'تواصل مصر حملتها الدبلوماسية لتسليط الضوء على أهمية أمنها المائي، وخطورة أي نهج أحادي الجانب فيما يتعلق بسد النهضة الإثيوبي الكبير.',
        startSec: nileReadLines[1]?.startSec ?? 8,
        endSec: nileReadLines[1]?.endSec ?? 20,
      },
      {
        id: 'nile-p2',
        speaker: 'الأستاذة',
        en: 'Prime Minister Mustafa Madbouli forcefully reiterated before the UN General Assembly last week that the Nile is “an existential issue” for the Egyptian people and one that allows no room for compromise, while calling for a binding agreement that protects the rights and interests of all the countries sharing the Nile’s water.',
        ar: 'أكّد رئيس الوزراء مصطفى مدبولي بحزم أمام الجمعية العامة للأمم المتحدة الأسبوع الماضي أن نهر النيل «قضية وجودية» للشعب المصري لا تقبل أي مجال للمساومة، داعياً إلى اتفاق قانوني مُلزم يحمي حقوق ومصالح جميع الدول المتشاطئة في مياه النيل.',
        startSec: nileReadLines[2]?.startSec ?? 20,
        endSec: nileReadLines[2]?.endSec ?? 41,
      },
      {
        id: 'nile-p3',
        speaker: 'الأستاذ',
        en: 'In his speech, he reiterated Egypt’s unwavering stand that shared water resources cannot be managed through unilateral measures or by imposing a fait accompli but instead must be done via cooperation and binding agreements that conform to international law and protect the rights of all the parties sharing the Nile.',
        ar: 'وجدّد في كلمته موقف مصر الثابت الذي لا يتزعزع بأن الموارد المائية المشتركة لا يمكن إدارتها عبر إجراءات أحادية أو بفرض الأمر الواقع، بل يجب أن تتم من خلال التعاون واتفاقات ملزمة تتماشى مع القانون الدولي وتحمي حقوق جميع الأطراف المشتركة في النيل.',
        startSec: nileReadLines[3]?.startSec ?? 41,
        endSec: nileReadLines[3]?.endSec ?? 61,
      },
      {
        id: 'nile-p4',
        speaker: 'الأستاذة',
        en: 'Madbouli was referring to the 15-year dispute with Ethiopia over the Grand Ethiopian Renaissance Dam (GERD) in order to reach an agreement on the filling and operation of the dam.',
        ar: 'وكان مدبولي يشير إلى النزاع الممتد منذ ١٥ عاماً مع إثيوبيا بشأن سد النهضة الإثيوبي الكبير (GERD) من أجل التوصل إلى اتفاق حول ملء السد وتشغيله.',
        startSec: nileReadLines[4]?.startSec ?? 61,
        endSec: nileReadLines[4]?.endSec ?? 73,
      },
      {
        id: 'nile-p5',
        speaker: 'الأستاذ',
        en: 'Egypt does not oppose Ethiopia’s right to establish development projects or utilise its resources, explained Abbas Sharaki, a professor of geology and water resources at Cairo University, but it draws a line between the right to development and the rights of downstream countries sharing the Nile.',
        ar: 'وأوضح عباس شراقي، أستاذ الجيولوجيا والموارد المائية بجامعة القاهرة، أن مصر لا تعارض حق إثيوبيا في إقامة مشروعات تنموية أو الاستفادة من مواردها، لكنها تضع حداً فاصلاً بين الحق في التنمية وحقوق دول المصب المشتركة في نهر النيل.',
        startSec: nileReadLines[5]?.startSec ?? 73,
        endSec: nileReadLines[5]?.endSec ?? 92,
      },
    ],
    explanationLines: t.models.nile.sections.explanation.lines,
    traps: [
      {
        id: 'nile-trap-1',
        phrase: 'No compromise',
        literalWrongAr: 'لا تسوية / لا حل وسط',
        accurateJournalisticAr: 'لا مساومة / لا تفريط / لا تهاون',
        noteEn: 'In diplomatic headlines, "no compromise" expresses a firm red line on a vital right.',
        noteAr: 'في العناوين السياسية والدبلوماسية تعبّر عن خط أحمر وموقف حازم لا يقبل التنازل.',
      },
      {
        id: 'nile-trap-2',
        phrase: 'An existential issue',
        literalWrongAr: 'قضية موجودة',
        accurateJournalisticAr: 'قضية وجودية (تمسّ البقاء والحياة)',
        noteEn: '"Existential" derives from existence — meaning a matter of survival.',
        noteAr: 'مشتقة من existence (الوجود)، وتُقال عن القضايا المصيرية المرتبطة ببقاء الدولة والشعب.',
      },
      {
        id: 'nile-trap-3',
        phrase: 'Allows no room for compromise',
        literalWrongAr: 'لا تسمح بغرفة للتسوية',
        accurateJournalisticAr: 'لا تقبل أي مجال للمساومة',
        noteEn: '"Room" here is uncountable and means scope, space, or margin.',
        noteAr: 'كلمة room هنا غير معدودة وتعني «مجال» أو «هامش»، وليست حجرة أو غرفة.',
      },
      {
        id: 'nile-trap-4',
        phrase: 'Imposing a fait accompli',
        literalWrongAr: 'فرض عمل مُنجَز',
        accurateJournalisticAr: 'فرض الأمر الواقع',
        noteEn: 'A French diplomatic loan phrase pronounced /ˌfeɪt əˈkɒm.pliː/.',
        noteAr: 'تعبير فرنسي شائع في الإنجليزية الدبلوماسية يعني وضع الآخرين أمام أمر واقع يصعب تغييره.',
      },
      {
        id: 'nile-trap-5',
        phrase: 'Conform to international law',
        literalWrongAr: 'يتشكل للقانون الدولي',
        accurateJournalisticAr: 'تتماشى مع / تتفق مع القانون الدولي',
        noteEn: 'Always pairs with the preposition "to" (conform to rules / law).',
        noteAr: 'لاحظ حرف الجر الدائم (to) بعد conform: يتوافق مع أو يلتزم بـ.',
      },
      {
        id: 'nile-trap-6',
        phrase: 'Draws a line between',
        literalWrongAr: 'يرسم خطاً بين',
        accurateJournalisticAr: 'يضع حداً فاصلاً بين / يميّز بوضوح بين',
        noteEn: 'An idiom meaning to set a clear boundary or distinction.',
        noteAr: 'تعبير اصطلاحي يفيد الفصل الواضح ووضع حدود بين حقين أو موقفين.',
      },
      {
        id: 'nile-trap-7',
        phrase: 'Downstream countries',
        literalWrongAr: 'دول أسفل النهر',
        accurateJournalisticAr: 'دول المصب (مقابل upstream = دول المنبع)',
        noteEn: 'Standard hydro-diplomacy term for Egypt and Sudan along the Nile.',
        noteAr: 'المصطلح الرسمي في ملفات الأنهار الدولية: downstream (المصب) وupstream (المنبع).',
      },
    ],
  },

  'practice-riyadh': {
    id: 'practice-riyadh',
    badgeAr: 'النموذج التطبيقي الثاني',
    titleAr: 'قتيل و١١ جريحاً في هجوم على مطار الرياض وحل الأسئلة التسعة',
    titleEn: 'One dead, 11 wounded in Sunday attack on Riyadh airport: Saudi authorities',
    summaryAr:
      'قراءة متأنية ثنائية بالتبادل، وشرح فخاخ الترجمة الحرفية في الأخبار العاجلة، ثم قراءة وحل الأسئلة التسعة بشكل نموذجي مع طريقة فهم كل سؤال واستخراج الدليل من النص.',
    audioPath: t.models.riyadh.audioPath,
    totalDurationSec: t.models.riyadh.totalDurationSec,
    dualVoices: t.dualVoices,
    sections: {
      reading: {
        startSec: t.models.riyadh.sections.reading.startSec,
        endSec: t.models.riyadh.sections.reading.endSec,
      },
      explanation: {
        startSec: t.models.riyadh.sections.explanation.startSec,
        endSec: t.models.riyadh.sections.explanation.endSec,
      },
      qa: {
        startSec: t.models.riyadh.sections.qa.startSec,
        endSec: t.models.riyadh.sections.qa.endSec,
      },
    },
    paragraphs: [
      {
        id: 'riyadh-p0',
        speaker: 'الأستاذة',
        isHeadline: true,
        en: 'One dead, 11 wounded in Sunday attack on Riyadh airport: Saudi authorities',
        ar: 'قتيل و١١ جريحاً في هجوم الأحد على مطار الرياض: السلطات السعودية',
        startSec: riyadhReadLines[0]?.startSec ?? 0,
        endSec: riyadhReadLines[0]?.endSec ?? 6,
      },
      {
        id: 'riyadh-p1',
        speaker: 'الأستاذة',
        en: 'A fresh Houthi strike hit Riyadh’s international airport on Sunday, killing one person and wounding 11 others, a day after another deadly attack claimed by the Yemeni group forced authorities to suspend operations there.',
        ar: 'استهدفت ضربة حوثية جديدة مطار الرياض الدولي يوم الأحد، ما أسفر عن مقتل شخص وإصابة ١١ آخرين، وذلك بعد يوم من هجوم دامٍ آخر تبنّته الجماعة اليمنية وأجبر السلطات على تعليق العمليات هناك.',
        startSec: riyadhReadLines[1]?.startSec ?? 6,
        endSec: riyadhReadLines[1]?.endSec ?? 19,
      },
      {
        id: 'riyadh-p2',
        speaker: 'الأستاذ',
        en: 'Saturday’s attack, the deadliest on Saudi soil in more than a decade, was a sharp escalation in the Yemen war, where Riyadh has long militarily supported the internationally recognized government against the Houthis.',
        ar: 'وشكّل هجوم السبت، وهو الأكثر دموية على الأراضي السعودية منذ أكثر من عقد، تصعيداً حاداً في حرب اليمن التي تدعم فيها الرياض عسكرياً منذ فترة طويلة الحكومة المعترف بها دولياً في مواجهة الحوثيين.',
        startSec: riyadhReadLines[2]?.startSec ?? 19,
        endSec: riyadhReadLines[2]?.endSec ?? 31,
      },
      {
        id: 'riyadh-p3',
        speaker: 'الأستاذة',
        en: 'The rebel group on Sunday claimed multiple attacks over the last 24 hours, including on the airport, and threatened to keep targeting the kingdom’s transit hubs, calling them "a theatre of operations for our forces".',
        ar: 'وأعلنت الجماعة المتمردة يوم الأحد مسؤوليتها عن هجمات متعددة خلال الساعات الأربع والعشرين الماضية، من بينها الهجوم على المطار، وهدّدت بمواصلة استهداف مراكز العبور في المملكة واصفةً إياها بأنها «ساحة عمليات لقواتنا».',
        startSec: riyadhReadLines[3]?.startSec ?? 31,
        endSec: riyadhReadLines[3]?.endSec ?? 44,
      },
      {
        id: 'riyadh-p4',
        speaker: 'الأستاذ',
        en: 'Hours later, the Saudi-led coalition fighting the group reported that a projectile struck King Khalid International Airport, sparking a fire.',
        ar: 'وبعد ساعات، أفاد التحالف الذي تقوده السعودية ضد الجماعة بأن مقذوفاً أصاب مطار الملك خالد الدولي، مما أدى إلى اندلاع حريق.',
        startSec: riyadhReadLines[4]?.startSec ?? 44,
        endSec: riyadhReadLines[4]?.endSec ?? 52,
      },
      {
        id: 'riyadh-p5',
        speaker: 'الأستاذة',
        en: 'Air defenses also intercepted a missile nearby, it added.',
        ar: 'وأضاف أن الدفاعات الجوية اعترضت أيضاً صاروخاً في منطقة قريبة.',
        startSec: riyadhReadLines[5]?.startSec ?? 52,
        endSec: riyadhReadLines[5]?.endSec ?? 56,
      },
      {
        id: 'riyadh-p6',
        speaker: 'الأستاذ',
        en: 'The fresh attack on the airport killed one person -- a Pakistani resident -- and wounded 11 others, Saudi Arabia’s civil aviation authority said on X.',
        ar: 'وأعلنت الهيئة العامة للطيران المدني في السعودية عبر منصة «إكس» أن الهجوم الجديد على المطار أسفر عن مقتل شخص — مقيم باكستاني — وإصابة ١١ آخرين.',
        startSec: riyadhReadLines[6]?.startSec ?? 56,
        endSec: riyadhReadLines[6]?.endSec ?? 65,
      },
    ],
    explanationLines: t.models.riyadh.sections.explanation.lines,
    traps: [
      {
        id: 'riyadh-trap-1',
        phrase: 'A fresh Houthi strike',
        literalWrongAr: 'ضربة حوثية طازجة',
        accurateJournalisticAr: 'ضربة / غارة حوثية جديدة',
        noteEn: 'In news English, "fresh" means new, latest, or renewed (fresh talks / fresh strike).',
        noteAr: 'في لغة الأخبار تعني «جديد» أو «متجدد»، مثل fresh talks (محادثات جديدة).',
      },
      {
        id: 'riyadh-trap-2',
        phrase: 'Claimed by / claimed multiple attacks',
        literalWrongAr: 'ادّعت الهجمات',
        accurateJournalisticAr: 'تبنّتها / أعلنت مسؤوليتها عنها',
        noteEn: 'In conflict reporting, "claim an attack" means taking responsibility for it.',
        noteAr: 'في تقارير النزاعات تعني إعلان المسؤولية وتبني الهجوم، وليس مجرد الادعاء الكاذب.',
      },
      {
        id: 'riyadh-trap-3',
        phrase: 'On Saudi soil',
        literalWrongAr: 'على التربة السعودية',
        accurateJournalisticAr: 'على الأراضي السعودية / داخل الأراضي السعودية',
        noteEn: '"Soil" refers to national territory in political and military news.',
        noteAr: 'تُستخدم مجازياً في الصحافة السياسية بمعنى «أراضي الدولة» أو «ترابها الوطني».',
      },
      {
        id: 'riyadh-trap-4',
        phrase: 'Transit hubs',
        literalWrongAr: 'محاور المرور',
        accurateJournalisticAr: 'مراكز العبور / منافذ النقل الدولية',
        noteEn: 'Major airports, seaports, and key connecting terminals for passengers or cargo.',
        noteAr: 'المقصود بها المطارات والموانئ ومراكز النقل والترانزيت الاستراتيجية.',
      },
      {
        id: 'riyadh-trap-5',
        phrase: 'A theatre of operations',
        literalWrongAr: 'مسرح عمليات (تمثيلي)',
        accurateJournalisticAr: 'ساحة عمليات عسكرية',
        noteEn: 'British spelling "theatre" means an active military zone in strategic language.',
        noteAr: 'مصطلح عسكري يعني منطقة أو ساحة الاشتباك والعمليات، وليس مسرحاً فنياً.',
      },
      {
        id: 'riyadh-trap-6',
        phrase: 'Sparking a fire',
        literalWrongAr: 'يُشعل شرارة نار',
        accurateJournalisticAr: 'مما أدى إلى اندلاع حريق',
        noteEn: 'Participle result clause showing immediate consequence.',
        noteAr: 'تركيب نتيجي (Verb-ing) يعبر عن النتيجة المباشرة: تسبب في اندلاع حريق.',
      },
      {
        id: 'riyadh-trap-7',
        phrase: 'A Pakistani resident',
        literalWrongAr: 'ساكن باكستاني',
        accurateJournalisticAr: 'مقيم باكستاني (وافد يحمل إقامة رسمية)',
        noteEn: 'Legal status referring to a foreign national living and working in the country.',
        noteAr: 'صفة قانونية وإخبارية للوافد الأجنبي المقيم بصورة رسمية في الدولة.',
      },
    ],
    questions: [
      {
        number: 1,
        prompt: 'Where did the attack take place?',
        options: [
          { label: 'a', text: 'Jeddah International Airport' },
          { label: 'b', text: 'King Khalid International Airport' },
          { label: 'c', text: 'Cairo International Airport' },
        ],
        correctLabel: 'b',
        clueEn: '“a projectile struck King Khalid International Airport” (Paragraph 4)',
        howToUnderstandAr: 'أداة الاستفهام Where تسأل عن المكان الدقيق للحدث.',
        whyCorrectAr: 'جاء اسم المطار حرفياً في الفقرة الرابعة: King Khalid International Airport، ولم يُذكر مطارا جدة أو القاهرة.',
        audioStartSec: riyadhQaStarts[0] ?? 163,
      },
      {
        number: 2,
        prompt: 'When did the latest attack occur?',
        options: [
          { label: 'a', text: 'Friday' },
          { label: 'b', text: 'Saturday' },
          { label: 'c', text: 'Sunday' },
        ],
        correctLabel: 'c',
        clueEn: '“One dead, 11 wounded in Sunday attack” & “A fresh Houthi strike hit… on Sunday”',
        howToUnderstandAr: 'انتبه لكلمة latest (الأحدث) لأن المقال يذكر يومين: السبت (سابق) والأحد (الأحدث).',
        whyCorrectAr: 'الفقرة الأولى تصف هجوم الأحد بأنه fresh strike بعد يوم من هجوم السبت، لذا الإجابة الصحيحة هي Sunday.',
        audioStartSec: riyadhQaStarts[1] ?? 177,
      },
      {
        number: 3,
        prompt: 'What was the nationality of the person killed?',
        options: [
          { label: 'a', text: 'Saudi' },
          { label: 'b', text: 'Egyptian' },
          { label: 'd', text: 'Pakistani' },
        ],
        correctLabel: 'd',
        clueEn: '“killed one person -- a Pakistani resident --” (Final Paragraph)',
        howToUnderstandAr: 'نبحث عن كلمة killed ثم الجنسية المذكورة بعدها مباشرة (مع ملاحظة أن الورقة قفزت من b إلى d).',
        whyCorrectAr: 'المعلومة موضوعة بوضوح بين شرطتين توضيحيتين في الفقرة الأخيرة: a Pakistani resident.',
        audioStartSec: riyadhQaStarts[2] ?? 197,
      },
      {
        number: 4,
        prompt: 'Who claimed responsibility for the attacks?',
        options: [
          { label: 'a', text: 'The Saudi government' },
          { label: 'b', text: 'The Yemeni Houthi group' },
          { label: 'c', text: 'The international coalition' },
        ],
        correctLabel: 'b',
        clueEn: '“claimed by the Yemeni group” (P1) & “The rebel group… claimed multiple attacks” (P3)',
        howToUnderstandAr: 'أداة Who تسأل عن الفاعل، والعبارة المفتاحية claimed responsibility تقابل claimed في النص.',
        whyCorrectAr: 'تنسب الفقرتان الأولى والثالثة تبنّي الهجمات صراحةً إلى جماعة الحوثي اليمنية.',
        audioStartSec: riyadhQaStarts[3] ?? 211,
      },
      {
        number: 5,
        prompt: 'What happened after Saturday’s attack?',
        options: [
          { label: 'a', text: 'The airport expanded its operations.' },
          { label: 'b', text: 'Authorities suspended airport operations.' },
          { label: 'c', text: 'The airport was permanently closed.' },
        ],
        correctLabel: 'b',
        clueEn: '“another deadly attack… forced authorities to suspend operations there.” (P1)',
        howToUnderstandAr: 'احذر من الخيارات المتطرفة أو المبالغ فيها مثل permanently closed (أُغلق نهائياً).',
        whyCorrectAr: 'النص يقول suspend operations (تعليق مؤقت للعمليات) لا إغلاق دائم ولا توسعة.',
        audioStartSec: riyadhQaStarts[4] ?? 230,
      },
      {
        number: 6,
        prompt: 'What did the Houthis threaten to continue targeting?',
        options: [
          { label: 'a', text: 'Schools and universities' },
          { label: 'b', text: 'Hospitals and residential buildings' },
          { label: 'c', text: 'The kingdom’s transit hubs' },
        ],
        correctLabel: 'c',
        clueEn: '“threatened to keep targeting the kingdom’s transit hubs” (P3)',
        howToUnderstandAr: 'المرادف اللغوي بين continue targeting وkeep targeting يقودنا فوراً للجملة المطلوبة.',
        whyCorrectAr: 'الفقرة الثالثة تذكر نصاً مراكز العبور في المملكة (the kingdom’s transit hubs).',
        audioStartSec: riyadhQaStarts[5] ?? 247,
      },
      {
        number: 7,
        prompt: 'The word “wounded” means',
        options: [
          { label: 'a', text: 'Injured' },
          { label: 'b', text: 'Arrested' },
          { label: 'c', text: 'Missing' },
        ],
        correctLabel: 'a',
        clueEn: '“killing one person and wounding 11 others” (P1 & Final Paragraph)',
        howToUnderstandAr: 'سؤال مفردات (Vocabulary in context): نستنتج المعنى من السياق المقابل لكلمة killing.',
        whyCorrectAr: 'البديل المطابق لمعنى «جريح / مصاب» هو Injured، بينما arrested (معتقل) وmissing (مفقود).',
        audioStartSec: riyadhQaStarts[6] ?? 265,
      },
      {
        number: 8,
        prompt: 'The word “escalation” refers to:',
        options: [
          { label: 'a', text: 'A reduction in tension' },
          { label: 'b', text: 'An increase in intensity or severity' },
          { label: 'c', text: 'A peaceful agreement' },
        ],
        correctLabel: 'b',
        clueEn: '“the deadliest on Saudi soil… was a sharp escalation in the Yemen war” (P2)',
        howToUnderstandAr: 'نستبعد المعاني الإيجابية/العكسية (reduction / peaceful) لأن الوصف يسبقها بكلمة deadliest.',
        whyCorrectAr: 'كلمة escalation (تصعيد) تعني زيادة في الحدة والشدة: An increase in intensity or severity.',
        audioStartSec: riyadhQaStarts[7] ?? 280,
      },
      {
        number: 9,
        prompt: 'What was the immediate result of the projectile striking the airport?',
        options: [
          { label: 'a', text: 'A fire broke out.' },
          { label: 'b', text: 'The airport was expanded.' },
          { label: 'c', text: 'The conflict ended.' },
        ],
        correctLabel: 'a',
        clueEn: '“a projectile struck King Khalid International Airport, sparking a fire.” (P4)',
        howToUnderstandAr: 'ابحث عن الكلمة المفتاحية projectile struck واقرأ النتيجة المباشرة بعدها فوراً.',
        whyCorrectAr: 'عبارة sparking a fire تساوي تماماً اندلاع حريق (A fire broke out).',
        audioStartSec: riyadhQaStarts[8] ?? 295,
      },
    ],
    qaLines: t.models.riyadh.sections.qa.lines,
  },
};
