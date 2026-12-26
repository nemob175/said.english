import rawTimings from './politicalEconomyWritingTimings.json';

export type WritingLessonId = 'writing-paragraph' | 'writing-errors';

export interface WritingAudioSection {
  key: string;
  titleAr: string;
  startSec: number;
  endSec: number;
}

export interface WritingComparisonCard {
  id: string;
  labelAr: string;
  isCorrect: boolean;
  en: string;
  ar: string;
  whyAr: string;
  badgeEn?: string;
}

export interface WritingRuleItem {
  letter?: string;
  titleEn: string;
  titleAr: string;
  descEn?: string;
  descAr: string;
  exampleEn?: string;
  exampleAr?: string;
  exampleNoteAr?: string;
}

export interface WritingErrorExample {
  id: string;
  wrongEn: string;
  wrongTagEn?: string;
  wrongAr: string;
  rightEn: string;
  rightTagEn?: string;
  rightAr: string;
  whyAr: string;
}

export interface WritingModelPart {
  roleEn: string;
  roleAr: string;
  en: string;
  ar: string;
  analysisAr: string;
}

export interface WritingContentSection {
  key: string;
  badgeAr: string;
  titleAr: string;
  titleEn: string;
  introEn?: string;
  introAr: string;
  tipAr?: string;
  comparisons?: WritingComparisonCard[];
  rules?: WritingRuleItem[];
  examples?: WritingErrorExample[];
  modelTitleEn?: string;
  modelTitleAr?: string;
  modelParts?: WritingModelPart[];
}

export interface WritingLesson {
  id: WritingLessonId;
  badgeAr: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  audioPath: string;
  totalDurationSec: number;
  audioSections: WritingAudioSection[];
  contentSections: WritingContentSection[];
}

const t = rawTimings;

export const POL_ECON_WRITING_LESSONS: Record<WritingLessonId, WritingLesson> = {
  'writing-paragraph': {
    id: 'writing-paragraph',
    badgeAr: 'الدرس التطبيقي في الكتابة ١',
    titleAr: 'هيكل الفقرة الأكاديمية',
    titleEn: 'Paragraph Structure',
    summaryAr:
      'شرح هادئ وتفاعلي بالعربية والإنجليزية لتعريف الفقرة الأكاديمية، والفرق بين الفقرة الضعيفة والمطوّرة، والأجزاء الثلاثة (Topic, Supporting, Concluding Sentences)، مع تحليل كامل للفقرة النموذجية عن تنظيم الوقت.',
    audioPath: t.lessons.paragraph.audioPath,
    totalDurationSec: t.lessons.paragraph.totalDurationSec,
    audioSections: t.lessons.paragraph.sections,
    contentSections: [
      {
        key: 'p-intro',
        badgeAr: 'الجزء الأول',
        titleAr: 'ما هي الفقرة الأكاديمية؟',
        titleEn: 'What is a paragraph?',
        introEn:
          'A paragraph is a group of related sentences that develop one main idea. In academic writing, a paragraph should be clear, focused, logically organized and developed.',
        introAr:
          'الفقرة هي مجموعة من الجمل المترابطة التي تطوّر فكرة رئيسية واحدة فقط. في الكتابة الأكاديمية، يجب أن تكون الفقرة واضحة، مركّزة، منظّمة منطقياً ومتطورة بشكل جيد — وليست مجرد جمل موضوعة بجانب بعضها.',
        tipAr:
          'واخد بالك من الفكرة الأساسية؟ كل جملة داخل الفقرة لازم تساهم وتخدم الفكرة المركزية الواحدة (one main idea).',
        comparisons: [
          {
            id: 'poor-vs-improved-1',
            labelAr: 'فقرة ضعيفة (غير مترابطة)',
            badgeEn: 'Poor paragraph',
            isCorrect: false,
            en: 'University life is interesting. My brother likes football. The weather was cold yesterday. Students have many responsibilities.',
            ar: 'الحياة الجامعية ممتعة. أخي يحب كرة القدم. كان الجو بارداً أمس. لدى الطلاب مسؤوليات كثيرة.',
            whyAr:
              'هذه الفقرة ضعيفة لأن الجمل مشتّتة ولا تطوّر فكرة مركزية واحدة (انتقلنا من الجامعة إلى كرة القدم إلى الطقس ثم المسؤوليات).',
          },
          {
            id: 'poor-vs-improved-2',
            labelAr: 'فقرة مطوّرة (مترابطة وقوية)',
            badgeEn: 'Improved paragraph',
            isCorrect: true,
            en: 'University life offers students many opportunities to develop new skills. They learn to manage their time, work independently, and communicate with different people. They can also participate in student activities and join academic clubs. These experiences help students prepare for their future careers.',
            ar: 'تقدّم الحياة الجامعية للطلاب فرصاً كثيرة لتطوير مهارات جديدة. يتعلمون تنظيم وقتهم والعمل باستقلالية والتواصل مع أشخاص مختلفين. كما يمكنهم المشاركة في الأنشطة الطلابية والانضمام للأندية الأكاديمية. تساعد هذه الخبرات الطلاب على الاستعداد لمستقبلهم المهني.',
            whyAr:
              'تركّز كل جملة هنا على فكرة رئيسية واحدة وهي الفرص التي تقدّمها الحياة الجامعية (opportunities offered by university life).',
          },
        ],
      },
      {
        key: 'p-parts-topic',
        badgeAr: 'الجزء الثاني',
        titleAr: 'الأجزاء الثلاثة للفقرة وجملة الموضوع',
        titleEn: 'Three Main Parts & Topic Sentence',
        introEn:
          'A basic academic paragraph usually consists of three main parts: Topic Sentence, Supporting Sentences, and Concluding Sentence.',
        introAr:
          'تتكوّن الفقرة الأكاديمية الأساسية من ثلاثة أجزاء رئيسية: جملة الموضوع، الجمل الداعمة، وجملة الخاتمة. وتحتوي جملة الموضوع القوية عادةً على عنصرين: الموضوع (Topic) والفكرة الموجّهة (Controlling idea).',
        rules: [
          {
            letter: '1',
            titleEn: 'Topic Sentence',
            titleAr: 'جملة الموضوع',
            descEn: 'Introduces the main idea of the paragraph (Topic + Controlling idea). Usually the first sentence.',
            descAr: 'تقدّم الفكرة الرئيسية للفقرة وتخبر القارئ عمّا تتحدث. وتضم الموضوع + النقطة المحددة التي يريد الكاتب تناولها.',
          },
          {
            letter: '2',
            titleEn: 'Supporting Sentences',
            titleAr: 'الجمل الداعمة',
            descEn: 'Explain, develop, or illustrate the main idea with reasons, details, facts, and examples.',
            descAr: 'تشرح وتطوّر وتوضّح الفكرة الرئيسية باستخدام الأسباب والتفاصيل والحقائق والأمثلة.',
          },
          {
            letter: '3',
            titleEn: 'Concluding Sentence',
            titleAr: 'جملة الخاتمة',
            descEn: 'Brings the paragraph to a close by summarizing the main idea or presenting a final thought.',
            descAr: 'تُنهي الفقرة بتلخيص الفكرة الرئيسية أو تقديم فكرة ختامية أو نتيجة مترتبة.',
          },
        ],
        comparisons: [
          {
            id: 'ts-too-general',
            labelAr: 'عامة زيادة عن اللزوم',
            badgeEn: 'Not too general ✗',
            isCorrect: false,
            en: 'Technology is important.',
            ar: 'التكنولوجيا مهمة.',
            whyAr: 'واسعة جداً ولا توضّح كيف أو لماذا التكنولوجيا مهمة — تفتقر إلى controlling idea واضحة.',
          },
          {
            id: 'ts-effective',
            labelAr: 'أكثر فاعلية وتوازناً',
            badgeEn: 'More effective ✓',
            isCorrect: true,
            en: 'Technology helps university students access information and collaborate on academic projects.',
            ar: 'تساعد التكنولوجيا طلاب الجامعة في الوصول إلى المعلومات والتعاون في المشاريع الأكاديمية.',
            whyAr: 'هنا Topic = Technology، وControlling idea = تساعد الطلاب في الوصول للمعلومات والتعاون في المشاريع.',
          },
          {
            id: 'ts-too-specific',
            labelAr: 'ضيّقة ومحددة زيادة عن اللزوم',
            badgeEn: 'Not too specific ✗',
            isCorrect: false,
            en: 'Studying English vocabulary for twenty minutes every evening helps first-year university students remember five new words each week.',
            ar: 'مذاكرة مفردات الإنجليزية لمدة عشرين دقيقة كل مساء تساعد طلاب السنة الأولى على تذكر خمس كلمات جديدة كل أسبوع.',
            whyAr:
              'محددة للغاية لأنها تحصر الكلام في نشاط ضيّق جداً ووقت دقيق ونتيجة رقمية محددة، فلا تترك مساحة كافية لبناء فقرة كاملة.',
          },
        ],
      },
      {
        key: 'p-support',
        badgeAr: 'الجزء الثالث',
        titleAr: 'الجمل الداعمة وشرط الارتباط',
        titleEn: 'Supporting Sentences',
        introEn:
          'Supporting sentences explain and develop the topic sentence. Without them, a paragraph contains an idea but does not adequately explain it.',
        introAr:
          'تشرح الجمل الداعمة جملة الموضوع وتطوّرها. ومن دونها تحتوي الفقرة على فكرة غير مشروحة بشكل كافٍ.',
        tipAr:
          'ملاحظة مهمة: يجب أن تكون جميع الجمل الداعمة مرتبطة مباشرة بجملة الموضوع (relevant). إضافة معلومات خارج السياق يُضعف الفقرة.',
        rules: [
          {
            letter: 'A',
            titleEn: 'Explanation',
            titleAr: 'الشرح والتوضيح',
            descAr: 'تفسير المقصود بالفكرة الرئيسية وتبسيط جوانبها للقارئ.',
          },
          {
            letter: 'B',
            titleEn: 'Reasons',
            titleAr: 'الأسباب',
            descAr: 'بيان لماذا الفكرة صحيحة أو مهمة من خلال تعليلات منطقية.',
          },
          {
            letter: 'C',
            titleEn: 'Examples',
            titleAr: 'الأمثلة',
            descAr: 'تقديم مواقف عملية وتطبيقية تجعل الفكرة ملموسة وواضحة.',
          },
          {
            letter: 'D',
            titleEn: 'Facts or evidence',
            titleAr: 'الحقائق أو الأدلة',
            descAr: 'دعم الفكرة بمعلومات موثّقة أو دلائل تزيد الإقناع والمصداقية.',
          },
        ],
      },
      {
        key: 'p-conclude',
        badgeAr: 'الجزء الرابع',
        titleAr: 'جملة الخاتمة وطرق كتابتها الثلاث',
        titleEn: 'The Concluding Sentence',
        introEn:
          'The concluding sentence signals the end of the paragraph and reinforces its central idea. It should not introduce an entirely new idea or simply repeat the topic sentence word for word.',
        introAr:
          'تعلن جملة الخاتمة نهاية الفقرة وتؤكّد فكرتها المركزية. واحذر من خطأين: لا تُدخل فكرة جديدة تماماً، ولا تنسخ جملة الموضوع بالحرف.',
        rules: [
          {
            letter: 'A',
            titleEn: 'Restate the main idea using different words',
            titleAr: 'إعادة صياغة الفكرة الرئيسية بكلمات مختلفة',
            descAr: 'تقديم نفس المعنى الأساسي بصياغة ومفردات جديدة.',
            exampleEn:
              "Topic: Reading regularly improves students' language skills.\nConcluding: Therefore, making reading a habit can help students become more effective language users.",
            exampleAr: 'تحويل «القراءة بانتظام تحسّن مهارات اللغة» إلى «جعل القراءة عادة يساعد الطلاب ليصبحوا مستخدمي لغة أكثر فاعلية».',
            exampleNoteAr: 'المعنى نفسه محفوظ بدقة، لكن بكلمات وتراكيب جديدة تماماً.',
          },
          {
            letter: 'B',
            titleEn: 'Summarize the main supporting points',
            titleAr: 'تلخيص النقاط الداعمة الرئيسية',
            descAr: 'تجميع أهم المزايا أو الأفكار التي وردت داخل الفقرة في جملة واحدة.',
            exampleEn:
              'Topic: Preparing meals at home has several advantages.\nConcluding: For these reasons, home cooking can save money, provide greater control over ingredients, and encourage healthier eating habits.',
            exampleAr: 'تلخيص المزايا الثلاث (توفير المال، التحكم في المكونات، وتشجيع عادات أكل صحية) في خاتمة واحدة.',
          },
          {
            letter: 'C',
            titleEn: 'Present a final thought or implication',
            titleAr: 'تقديم فكرة ختامية أو نتيجة مترتبة',
            descAr: 'ختم الفقرة بنتيجة منطقية أو أثر مستقبلي مرتبط بما سبق (وليس موضوعاً جديداً).',
            exampleEn:
              'Extra example: If students make exercise part of their daily routine, they will carry healthier habits into the rest of their lives.',
            exampleAr: 'مثال توضيحي إضافي: إذا جعل الطلاب التمرين جزءاً من روتينهم اليومي فسيحملون عادات صحية لبقية حياتهم.',
          },
        ],
      },
      {
        key: 'p-model',
        badgeAr: 'الجزء الخامس · تطبيق عملي',
        titleAr: 'تحليل الفقرة النموذجية كاملة',
        titleEn: 'Model Paragraph Breakdown',
        introAr: 'اقرأ الفقرة النموذجية التالية ولاحظ كيف تعمل الأجزاء الثلاثة معاً في انسجام كامل.',
        modelTitleEn: 'The Importance of Time Management for University Students',
        modelTitleAr: 'أهمية تنظيم الوقت لطلاب الجامعة',
        modelParts: [
          {
            roleEn: 'Topic sentence',
            roleAr: 'جملة الموضوع',
            en: 'Time management is an essential skill for university students because it helps them balance their academic responsibilities.',
            ar: 'تنظيم الوقت مهارة أساسية لطلاب الجامعة لأنه يساعدهم على الموازنة بين مسؤولياتهم الأكاديمية.',
            analysisAr: 'الموضوع (Topic) هو Time management، والفكرة الموجّهة (Controlling idea) أنه مهارة أساسية للموازنة بين المسؤوليات الأكاديمية.',
          },
          {
            roleEn: 'Supporting sentence 1 · Explanation',
            roleAr: 'جملة داعمة ١ · شرح وتفصيل',
            en: 'Students usually have several tasks to complete, including attending lectures, preparing for examinations, and writing assignments.',
            ar: 'عادةً ما يكون لدى الطلاب عدة مهام لإنجازها، بما في ذلك حضور المحاضرات والاستعداد للامتحانات وكتابة الواجبات.',
            analysisAr: 'تشرح وتفصّل المقصود بالمسؤوليات الأكاديمية.',
          },
          {
            roleEn: 'Supporting sentence 2 · Method / Reason',
            roleAr: 'جملة داعمة ٢ · توضيح الآلية',
            en: 'By creating a weekly schedule, they can organize these tasks and decide which ones require immediate attention.',
            ar: 'من خلال إعداد جدول أسبوعي يمكنهم تنظيم هذه المهام وتحديد ما يحتاج إلى اهتمام فوري.',
            analysisAr: 'توضح كيف يطبّق الطلاب تنظيم الوقت عملياً.',
          },
          {
            roleEn: 'Supporting sentence 3 · Example',
            roleAr: 'جملة داعمة ٣ · مثال عملي',
            en: 'For example, a student who plans ahead can divide a large research assignment into smaller tasks instead of completing everything at the last minute.',
            ar: 'على سبيل المثال، يمكن للطالب الذي يخطط مسبقاً تقسيم البحث الكبير إلى مهام أصغر بدلاً من إنجاز كل شيء في اللحظة الأخيرة.',
            analysisAr: 'استخدمت عبارة For example لتقديم مثال ملموس.',
          },
          {
            roleEn: 'Supporting sentence 4 · Result',
            roleAr: 'جملة داعمة ٤ · نتيجة إضافية',
            en: 'This approach can also reduce unnecessary stress and leave more time for rest and personal activities.',
            ar: 'كما يمكن لهذا الأسلوب أن يقلل التوتر غير الضروري ويترك وقتاً أكبر للراحة والأنشطة الشخصية.',
            analysisAr: 'تضيف فائدة مرتبطة مباشرة بالموضوع نفسه.',
          },
          {
            roleEn: 'Concluding sentence',
            roleAr: 'جملة الخاتمة',
            en: 'Therefore, effective time management helps university students become more organized and better prepared for academic challenges.',
            ar: 'لذلك، يساعد تنظيم الوقت الفعّال طلاب الجامعة على أن يصبحوا أكثر تنظيماً وأكثر استعداداً للتحديات الأكاديمية.',
            analysisAr: 'بدأت بـ Therefore وأعادت صياغة الفكرة الرئيسية بكلمات جديدة دون نسخ حرفي.',
          },
        ],
      },
    ],
  },

  'writing-errors': {
    id: 'writing-errors',
    badgeAr: 'الدرس التطبيقي في الكتابة ٢',
    titleAr: 'الأخطاء الشائعة في الجملة',
    titleEn: 'Common Sentence Errors',
    summaryAr:
      'شرح عملي وهادئ لأربعة من أشهر أخطاء الجملة الإنجليزية: الجمل الناقصة (Fragments)، الجمل المتلاحقة (Run-on)، الوصل بفاصلة فقط (Comma Splices)، والتوازي النحوي (Parallelism)، مع كل الأمثلة والتصحيحات.',
    audioPath: t.lessons.errors.audioPath,
    totalDurationSec: t.lessons.errors.totalDurationSec,
    audioSections: t.lessons.errors.sections,
    contentSections: [
      {
        key: 'e-fragments',
        badgeAr: 'الخطأ الأول',
        titleAr: 'الجمل الناقصة أو المبتورة',
        titleEn: '1. Fragments',
        introEn:
          'A fragment is a common error in which an incomplete sentence is presented as if it were complete. It is either missing a subject, a verb, or it does not express a complete thought.',
        introAr:
          'الجملة الناقصة خطأ شائع نقدّم فيه جملة غير مكتملة وكأنها كاملة؛ ويكون ناقصها إما فاعل (subject)، أو فعل (verb)، أو لا تعبّر عن معنى كامل ومستقل (complete thought).',
        examples: [
          {
            id: 'frag-1',
            wrongEn: 'Because Sam is healthy.',
            wrongTagEn: 'Dependent clause only',
            wrongAr: 'لأن سام بصحة جيدة.',
            rightEn: 'Because Sam is healthy, he was able to take part in the competition.',
            rightTagEn: 'Complete thought',
            rightAr: 'لأن سام بصحة جيدة، تمكّن من المشاركة في المسابقة.',
            whyAr: 'كلمة Because تجعل الجملة تابعة وتحتاج جملة رئيسية تكمل معناها.',
          },
          {
            id: 'frag-2',
            wrongEn: 'Whether you agree or not.',
            wrongTagEn: 'Incomplete thought',
            wrongAr: 'سواء وافقت أو لا.',
            rightEn: "Whether you agree or not, you should respect other people's opinions.",
            rightTagEn: 'Complete thought',
            rightAr: 'سواء وافقت أو لا، يجب أن تحترم آراء الآخرين.',
            whyAr: 'لا يمكن للشرط (Whether…) أن يقف وحده كجملة مستقلة دون نتيجة تكمل الفكرة.',
          },
          {
            id: 'frag-3',
            wrongEn: 'The author, after many years, finally his greatest book.',
            wrongTagEn: 'Missing main verb',
            wrongAr: 'المؤلف، بعد سنوات عديدة، أخيراً كتابه الأعظم.',
            rightEn: 'The author, after many years, finally published his greatest book.',
            rightTagEn: 'Verb added',
            rightAr: 'المؤلف، بعد سنوات عديدة، نشر أخيراً كتابه الأعظم.',
            whyAr: 'يوجد فاعل (The author) ومفعول به (his greatest book) لكن ينقصها الفعل الرئيسي مثل published أو wrote.',
          },
        ],
      },
      {
        key: 'e-runon',
        badgeAr: 'الخطأ الثاني',
        titleAr: 'الجمل المتلاحقة بدون ترقيم',
        titleEn: '2. Run-on Sentences',
        introEn:
          'A run-on sentence is a common error in which two independent clauses are combined without any punctuation. Note that this error has nothing to do with the length of the sentence.',
        introAr:
          'خطأ يحدث عندما ندمج جملتين مستقلتين معاً دون أي علامة ترقيم أو أداة ربط. وانتبه: لا علاقة لهذا الخطأ بطول الجملة! فلا توجد قاعدة ضد الجمل الطويلة متى كانت مرقّمة بشكل صحيح.',
        tipAr: 'لاحظ أن جملة "It barked I ran." أربع كلمات فقط، ومع ذلك فهي Run-on sentence لأنها بلا فاصل!',
        examples: [
          {
            id: 'runon-1',
            wrongEn: 'I am afraid of that dog it looks scary.',
            wrongAr: 'أنا خائف من ذلك الكلب شكله مخيف.',
            rightEn: 'I am afraid of the dog; it looks scary.',
            rightTagEn: 'a. Semi-colon (;)',
            rightAr: 'أنا خائف من الكلب؛ شكله مخيف.',
            whyAr: 'الطريقة (a): إضافة فاصلة منقوطة (;) للفصل بين الجملتين المستقلتين المرتبطتين في المعنى.',
          },
          {
            id: 'runon-2',
            wrongEn: 'Pizza is good tacos are better.',
            wrongAr: 'البيتزا جيدة التاكوس أفضل.',
            rightEn: 'Pizza is good, but tacos are better.',
            rightTagEn: 'b. Coordinating conjunction',
            rightAr: 'البيتزا جيدة، لكن التاكوس أفضل.',
            whyAr: 'الطريقة (b): وضع فاصلة + أداة ربط تنسيقية (but) لتكوين جملة مركّبة عطفيّة.',
          },
          {
            id: 'runon-3',
            wrongEn: 'It barked I ran.',
            wrongAr: 'نبح جريت.',
            rightEn: 'It barked, so I ran.',
            rightTagEn: 'b. Coordinating conjunction',
            rightAr: 'نبح، لذا جريت.',
            whyAr: 'الطريقة (b): أداة الربط (so) مع فاصلة قبلها أوضحت علاقة السبب والنتيجة.',
          },
          {
            id: 'runon-4',
            wrongEn: 'I am afraid of that dog it looks scary.',
            wrongAr: 'أنا خائف من ذلك الكلب شكله مخيف.',
            rightEn: 'I am afraid of that dog. It looks scary.',
            rightTagEn: 'c. Full stop (.)',
            rightAr: 'أنا خائف من ذلك الكلب. شكله مخيف.',
            whyAr: 'الطريقة (c): الفصل بنقطة (.) لتحويلهما إلى جملتين مستقلتين منفصلتين تماماً.',
          },
        ],
      },
      {
        key: 'e-comma',
        badgeAr: 'الخطأ الثالث',
        titleAr: 'وصل جملتين بفاصلة فقط',
        titleEn: '3. Comma Splices',
        introEn:
          'A comma splice is a common error in which two independent clauses are combined by a comma only, without one of the necessary coordinating conjunctions.',
        introAr:
          'يحدث هذا الخطأ عند ربط جملتين مستقلتين بفاصلة (comma) فقط دون أن تتبعها أداة ربط تنسيقية ضرورية (مثل and أو but أو so). الفاصلة وحدها أضعف من أن تربط جملتين مستقلتين.',
        tipAr:
          'الاستثناء الذهبي: استخدام الفاصلة وحدها صحيح عند ربط جملة تابعة (dependent clause) بجملة مستقلة (complex sentence)، مثل: "Because I ran, the dog chased me."',
        examples: [
          {
            id: 'comma-1',
            wrongEn: "I don't like studying grammar, it's too hard.",
            wrongTagEn: 'Comma only',
            wrongAr: 'لا أحب دراسة القواعد، إنها صعبة جداً.',
            rightEn: "I don't like studying grammar; it's too hard.",
            rightTagEn: 'a. Semi-colon (;)',
            rightAr: 'لا أحب دراسة القواعد؛ إنها صعبة جداً.',
            whyAr: 'استبدال الفاصلة بفاصلة منقوطة يفصل الجملتين المستقلتين بشكل صحيح.',
          },
          {
            id: 'comma-2',
            wrongEn: 'The pizza fell on the floor, the carpet is ruined.',
            wrongTagEn: 'Comma only',
            wrongAr: 'سقطت البيتزا على الأرض، السجادة تدمّرت.',
            rightEn: 'The pizza fell on the floor, and the carpet is ruined.',
            rightTagEn: 'b. Coordinating conjunction',
            rightAr: 'سقطت البيتزا على الأرض، وتدمّرت السجادة.',
            whyAr: 'إضافة أداة الربط التنسيقية (and) بعد الفاصلة تُصلح الوصل.',
          },
          {
            id: 'comma-3',
            wrongEn: 'I ran, the dog chased me.',
            wrongTagEn: 'Comma only',
            wrongAr: 'جريت، طاردني الكلب.',
            rightEn: 'I ran; therefore, the dog chased me.',
            rightTagEn: 'c. Conjunctive adverb',
            rightAr: 'جريت؛ ولذلك طاردني الكلب.',
            whyAr: 'استخدام ظرف ربط (therefore) مسبوق بفاصلة منقوطة ومتبوع بفاصلة.',
          },
        ],
        comparisons: [
          {
            id: 'comma-exception',
            labelAr: 'استثناء صحيح (جملة تابعة + مستقلة)',
            badgeEn: 'Complex sentence ✓',
            isCorrect: true,
            en: 'Because I ran, the dog chased me.',
            ar: 'لأنني جريت، طاردني الكلب.',
            whyAr: 'الفاصلة وحدها صحيحة هنا لأن "Because I ran" جملة تابعة (dependent clause) وليست مستقلة.',
          },
        ],
      },
      {
        key: 'e-parallel',
        badgeAr: 'الخطأ الرابع',
        titleAr: 'التوازي النحوي',
        titleEn: '4. Parallelism',
        introEn:
          'Parallelism refers to matching grammatical structures. Elements in a sentence that have the same function or express similar ideas should use the exact same grammatical pattern.',
        introAr:
          'التوازي يعني مطابقة التراكيب النحوية. فالعناصر التي تؤدي نفس الوظيفة أو تعبّر عن أفكار متشابهة في الجملة يجب أن تسير جميعها على نفس النمط النحوي (كلها gerund أو كلها مصدر infinitive).',
        examples: [
          {
            id: 'par-1',
            wrongEn: 'My favorite hobbies are drawing, playing baseball, and to watch television.',
            wrongTagEn: 'gerund, gerund, infinitive ✗',
            wrongAr: 'هواياتي المفضلة هي الرسم، ولعب البيسبول، وأن أشاهد التلفاز.',
            rightEn: 'My favorite hobbies are drawing, playing baseball and watching television.',
            rightTagEn: 'gerund, gerund, gerund ✓',
            rightAr: 'هواياتي المفضلة هي الرسم، ولعب البيسبول، ومشاهدة التلفاز.',
            whyAr: 'حوّلنا to watch إلى watching لتتوازن كل العناصر الثلاثة على صيغة (gerund -ing).',
          },
          {
            id: 'par-2',
            wrongEn: 'She would rather read a book than listening to music.',
            wrongTagEn: 'bare infinitive vs. gerund ✗',
            wrongAr: 'تفضّل أن تقرأ كتاباً على الاستماع للموسيقى.',
            rightEn: 'She would rather read a book than listen to music.',
            rightTagEn: 'bare infinitive vs. bare infinitive ✓',
            rightAr: 'تفضّل أن تقرأ كتاباً على أن تستمع للموسيقى.',
            whyAr: 'بعد would rather نستخدم المصدر المجرد (read)، لذا يجب أن يقابله المصدر المجرد (listen) بعد than.',
          },
        ],
      },
    ],
  },
};

export const POL_ECON_WRITING_ORDER: WritingLessonId[] = ['writing-paragraph', 'writing-errors'];
