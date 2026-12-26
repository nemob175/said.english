import rawTimings from './politicalEconomyGrammarTimings.json';

export type GrammarLessonId = 'grammar-sentence-structure' | 'grammar-sva';

export interface GrammarAudioSection {
  key: string;
  titleAr: string;
  startSec: number;
  endSec: number;
}

export interface GrammarExample {
  en: string;
  ar: string;
  tagAr?: string;
  noteAr?: string;
  isCorrect?: boolean;
}

export interface GrammarRuleCard {
  badge?: string;
  titleEn: string;
  titleAr: string;
  descEn?: string;
  descAr: string;
  examples?: GrammarExample[];
  noteAr?: string;
}

export interface GrammarConnectorCard {
  wordEn: string;
  meaningAr: string;
  roleAr?: string;
  specialUsageAr?: string;
  exampleEn: string;
  exampleAr: string;
}

export interface GrammarWordGroup {
  titleAr: string;
  noteAr?: string;
  items: Array<{ en: string; ar: string }>;
}

export interface GrammarComparisonCard {
  id: string;
  labelAr: string;
  badgeEn?: string;
  isCorrect: boolean;
  en: string;
  ar: string;
  whyAr: string;
}

export interface GrammarExerciseItem {
  id: string;
  num: number;
  en: string;
  ar: string;
  answerEn: string;
  answerAr: string;
  whyAr: string;
  noteAr?: string;
}

export interface GrammarExerciseGroup {
  id: string;
  titleAr: string;
  titleEn: string;
  items: GrammarExerciseItem[];
}

export interface GrammarContentSection {
  key: string;
  audioKey: string;
  badgeAr: string;
  titleAr: string;
  titleEn: string;
  introEn?: string;
  introAr: string;
  tipAr?: string;
  rules?: GrammarRuleCard[];
  connectorsHeadingAr?: string;
  connectors?: GrammarConnectorCard[];
  wordGroups?: GrammarWordGroup[];
  comparisons?: GrammarComparisonCard[];
  exercises?: GrammarExerciseGroup[];
}

export interface GrammarLesson {
  id: GrammarLessonId;
  badgeAr: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  audioPath: string;
  totalDurationSec: number;
  audioSections: GrammarAudioSection[];
  contentSections: GrammarContentSection[];
}

const t = rawTimings;

export const POL_ECON_GRAMMAR_LESSONS: Record<GrammarLessonId, GrammarLesson> = {
  'grammar-sentence-structure': {
    id: 'grammar-sentence-structure',
    badgeAr: 'الدرس ما قبل الأخير · القواعد ١',
    titleAr: 'تركيب وبناء الجملة',
    titleEn: 'Sentence Structure',
    summaryAr:
      'شرح شامل مع الترجمة الكاملة للنصوص والأمثلة والروابط: عناصر الجملة الأساسية، الأنواع الأربعة للجمل (Simple, Compound, Complex, Compound-Complex)، روابط FANBOYS، ظروف الربط العائمة (Floating Adverbs)، الفاصلة المنقوطة، أدوات الربط التابعة مع إبراز الاستعمالات الخاصة المهمة، وحل التمارين كاملة.',
    audioPath: t.lessons.structure.audioPath,
    totalDurationSec: t.lessons.structure.totalDurationSec,
    audioSections: t.lessons.structure.sections,
    contentSections: [
      {
        key: 'ss-intro',
        audioKey: 'ss-intro',
        badgeAr: 'الجزء الأول',
        titleAr: 'مقدمة بناء الجملة والعناصر الأساسية وأنواع الجمل',
        titleEn: 'Introduction, Basic Elements & Sentence Types',
        introEn:
          'Sentence structure is how all the parts of a sentence fit together.\nIf you want to make more advanced and interesting sentences, you first have to understand how sentence structure works.\n\nSentence structure is the order of all the parts in a sentence: subject, predicate, objects, phrases, punctuation, etc. It deals a lot with independent and dependent clauses and how they combine.',
        introAr:
          'بناء الجملة هو الطريقة التي تترابط وتنسجم بها جميع أجزاء الجملة معاً. إذا أردت كتابة جمل أكثر تقدماً وتشويقاً، فعليك أولاً أن تفهم كيف يعمل بناء الجملة. وهو يعني ترتيب كل أجزاء الجملة: الفاعل، المسند/الخبر، المفعول به، العبارات، وعلامات الترقيم، ويتعامل كثيراً مع الجمل المستقلة والتابعة وكيفية دمجها.',
        tipAr:
          'ملاحظة المحاضرة: أي جملة إنجليزية مكتملة تحتاج عنصرين أساسيين لا غنى عنهما: Subject (الفاعل) وPredicate (المسند — كل ما يُنسب إلى الفعل ويخبر عن الفاعل).',
        rules: [
          {
            badge: '1',
            titleEn: 'Subject',
            titleAr: 'الفاعل',
            descEn: 'Who or what the sentence is about.',
            descAr: 'الشخص أو الشيء الذي تدور حوله الجملة.',
            examples: [
              {
                en: 'Mary plays tennis.',
                ar: 'ماري تلعب التنس.',
                tagAr: 'الفاعل: Mary',
              },
            ],
          },
          {
            badge: '2',
            titleEn: 'Predicate',
            titleAr: 'المسند / الخبر',
            descEn:
              'The part of a sentence or clause containing a verb and stating something about the subject. It always contains a verb and expresses an action, state of being, or condition.',
            descAr:
              'الجزء من الجملة الذي يحتوي على فعل ويخبرنا بشيء عن الفاعل (ما يفعله الفاعل أو يمرّ به أو يكونه). ويحتوي دائماً على فعل يعبّر عن حدث أو حالة وجود أو وضع.',
            examples: [
              {
                en: 'Mary plays tennis.',
                ar: 'ماري تلعب التنس.',
                tagAr: 'المسند: plays tennis',
              },
            ],
          },
          {
            badge: '4',
            titleEn: 'Sentence Types',
            titleAr: 'أنواع الجمل الأربعة',
            descEn:
              '1. Simple sentence  |  2. Compound sentence  |  3. Complex sentence  |  4. Compound-complex sentence',
            descAr:
              '١. الجملة البسيطة  |  ٢. الجملة المركّبة العطفية  |  ٣. الجملة المعقّدة  |  ٤. الجملة المركّبة المعقّدة.',
          },
        ],
      },
      {
        key: 'ss-simple',
        audioKey: 'ss-simple',
        badgeAr: 'الجزء الثاني',
        titleAr: 'النوع الأول: الجملة البسيطة وقوالبها الثلاثة',
        titleEn: '1. Simple Sentence',
        introEn: 'A simple sentence has at least one subject and one predicate.',
        introAr:
          'تتكوّن الجملة البسيطة من فاعل واحد ومسند واحد على الأقل، وتعبّر عن فكرة واحدة مكتملة مستقلة.',
        rules: [
          {
            badge: 'A',
            titleEn: 'One subject + one predicate',
            titleAr: 'فاعل واحد + مسند واحد',
            descAr: 'الصيغة الأساسية الأبسط للجملة الإنجليزية.',
            examples: [
              {
                en: 'We went yesterday.',
                ar: 'ذهبنا أمس.',
                noteAr: 'Simple subject: We (ضمير) · Complete predicate: went yesterday (فعل + ظرف).',
              },
              {
                en: 'Mary plays tennis.',
                ar: 'ماري تلعب التنس.',
              },
            ],
          },
          {
            badge: 'B',
            titleEn: 'Compound subject + one predicate',
            titleAr: 'فاعل مركّب + مسند واحد',
            descAr: 'أكثر من فاعل يشتركون في نفس الفعل/المسند.',
            examples: [
              {
                en: 'Mary and John play tennis.',
                ar: 'ماري وجون يلعبان التنس.',
              },
            ],
          },
          {
            badge: 'C',
            titleEn: 'Compound subject + compound predicate',
            titleAr: 'فاعل مركّب + مسند مركّب',
            descAr: 'فاعل مركّب وفعلان أو أكثر مرتبطان به — وتظل الجملة بسيطة لأنها جملة واحدة غير مقسمة لجملتين مستقلتين.',
            examples: [
              {
                en: 'Mary and John play tennis and swim.',
                ar: 'ماري وجون يلعبان التنس ويسبحان.',
              },
            ],
          },
        ],
      },
      {
        key: 'ss-compound-fanboys',
        audioKey: 'ss-compound-fanboys',
        badgeAr: 'الجزء الثالث',
        titleAr: 'الجملة المركّبة وحروف العطف (FANBOYS) واستعمالاتها المهمة',
        titleEn: '2. Compound Sentence & Coordinating Conjunctions',
        introEn:
          'A compound sentence is a sentence made up of two or more independent clauses joined together.\nAn independent clause is a complete thought that has its own subject and verb and could stand alone as a simple sentence.\n\nIndependent clauses are connected using one of three methods:\na. coordinating conjunctions   b. conjunctive adverbs   c. semi colon',
        introAr:
          'الجملة المركّبة العطفية تتكوّن من جملتين مستقلتين أو أكثر مربوطتين معاً. والجملة المستقلة (Independent Clause) هي فكرة تامة لها فاعلها وفعلها وتصلح أن تقف وحدها كجملة بسيطة. ونربط الجمل المستقلة بثلاث طرق: حروف العطف، أو ظروف الربط الوصلية، أو الفاصلة المنقوطة.',
        tipAr:
          'مثال التوضيح في الورقة: "We went to San Juan, and most of us danced all night." — ذهبنا إلى سان خوان، ورقص معظمنا طوال الليل.',
        connectorsHeadingAr: 'روابط العطف السبعة (FANBOYS) — مع الترجمة والاستعمال الخاص',
        connectors: [
          {
            wordEn: 'For',
            meaningAr: 'لأن (رابط سببي)',
            roleAr: 'توضيح السبب بين جملتين مستقلتين (بعد فاصلة)',
            specialUsageAr:
              'لا تخلط بين for كحرف جر بمعنى "لـ / من أجل" وبين استعمالها كرابط عطف بمعنى "لأن"! وهي أسلوب رسمي وأكاديمي في الكتابة.',
            exampleEn: 'I wanted to go for a walk, for the weather was pleasant.',
            exampleAr: 'أردت أن أخرج للمشي، لأن الطقس كان لطيفاً.',
          },
          {
            wordEn: 'And',
            meaningAr: 'و (للإضافة)',
            roleAr: 'ربط فكرتين متوافقتين أو متتابعتين',
            exampleEn: 'She cooked dinner, and he washed the dishes.',
            exampleAr: 'هي طهت العشاء، وهو غسل الأطباق.',
          },
          {
            wordEn: 'Nor',
            meaningAr: 'ولا (لنفي فكرتين معاً)',
            roleAr: 'إضافة جملة منفية ثانية بعد جملة منفية أولى',
            specialUsageAr:
              'قاعدة مهمة جداً: بعد nor يحدث انقلاب (Inversion) بتقديم الفعل المساعد على الفاعل مثل صيغة السؤال: nor does he drink وليس nor he drinks!',
            exampleEn: 'He does not like coffee, nor does he drink tea.',
            exampleAr: 'هو لا يحب القهوة، ولا يشرب الشاي.',
          },
          {
            wordEn: 'But',
            meaningAr: 'لكن (للتناقض / الاستدراك)',
            roleAr: 'بيان تعارض أو فرق بين الفكرتين',
            exampleEn: 'I called her twice, but she did not answer.',
            exampleAr: 'اتصلت بها مرتين، لكنها لم ترد.',
          },
          {
            wordEn: 'Or',
            meaningAr: 'أو (للاختيار / البديل)',
            roleAr: 'تقديم خيارين أو بديلين',
            exampleEn: 'Study now, or you will miss the deadline.',
            exampleAr: 'ذاكر الآن، أو ستفوتك المهلة.',
          },
          {
            wordEn: 'Yet',
            meaningAr: 'ومع ذلك / لكن',
            roleAr: 'تناقض مفاجئ أو استدراك قوي (أكثر رسمية من but)',
            specialUsageAr:
              'انتبه للفرق بين yet هنا كحرف عطف بمعنى "ومع ذلك"، وبين yet الزمنية في نهاية النفي والسؤال بمعنى "بعد" (e.g., not yet).',
            exampleEn: 'The plan was risky, yet the leaders approved it.',
            exampleAr: 'كانت الخطة محفوفة بالمخاطر، ومع ذلك وافق عليها القادة.',
          },
          {
            wordEn: 'So',
            meaningAr: 'لذلك / لذا',
            roleAr: 'إظهار النتيجة المترتبة على الجملة الأولى',
            exampleEn: 'It rained heavily, so the meeting was delayed.',
            exampleAr: 'أمطرت بغزارة، لذلك تأجل الاجتماع.',
          },
        ],
      },
      {
        key: 'ss-compound-adverbs',
        audioKey: 'ss-compound-adverbs',
        badgeAr: 'الجزء الرابع',
        titleAr: 'ظروف الربط الوصلية والفاصلة المنقوطة',
        titleEn: 'II. Conjunctive Adverbs & III. Semicolons',
        introEn:
          'Independent clauses can be connected with a conjunctive adverb (however, therefore, meanwhile, moreover, or otherwise). A semicolon precedes the adverb, and a comma follows it.\n\nTwo related independent clauses can be joined directly using just a semicolon.',
        introAr:
          'يمكن ربط الجمل المستقلة بظرف ربط وصلي تُسبَقُه فاصلة منقوطة (;) وتتبعُه فاصلة (,). كما يمكن ربط جملتين مستقلتين شديدتَي الارتباط باستخدام الفاصلة المنقوطة فقط بدون رابط.',
        tipAr:
          'ملاحظة الورقة المهمة — الظروف العائمة (Floating Adverbs): تسمى Conjunctive adverbs أحياناً بالظروف العائمة أو المتحركة لأنها يمكن أن تأتي في بداية الجملة، أو في وسطها (بين فاصلتين)، أو في نهايتها. مثال: "However, we arrived on time." / "We arrived on time, however."',
        connectorsHeadingAr: 'ظروف الربط الخمسة في الورقة (مع الترقيم والترجمة)',
        connectors: [
          {
            wordEn: 'however',
            meaningAr: 'ومع ذلك / إلا أن',
            roleAr: 'للتناقض والاستدراك بين فكرتين (بديل رسمي لـ but)',
            specialUsageAr: 'تُكتب غالباً `; however,` عند وصل جملتين مستقلتين، ولا تُكتفى بفاصلة واحدة قبلها أبداً!',
            exampleEn: 'The traffic was terrible; however, we arrived on time.',
            exampleAr: 'كانت حركة المرور فظيعة؛ ومع ذلك، وصلنا في الوقت المحدد.',
          },
          {
            wordEn: 'therefore',
            meaningAr: 'لذلك / بناءً على ذلك',
            roleAr: 'لإظهار النتيجة المنطقية في الكتابة الأكاديمية والسياسية',
            exampleEn: 'She studied every night; therefore, she passed the exam easily.',
            exampleAr: 'كانت تذاكر كل ليلة؛ لذلك، اجتازت الامتحان بسهولة.',
          },
          {
            wordEn: 'meanwhile',
            meaningAr: 'في الأثناء / في الوقت نفسه',
            roleAr: 'للربط بين حدثين يقعان بالتزامن',
            exampleEn: 'Ministers met in Cairo; meanwhile, talks continued in Geneva.',
            exampleAr: 'اجتمع الوزراء في القاهرة؛ وفي الوقت نفسه، تواصلت المحادثات في جنيف.',
          },
          {
            wordEn: 'moreover',
            meaningAr: 'علاوة على ذلك / فضلاً عن ذلك',
            roleAr: 'لإضافة حجة أو معلومة جديدة أقوى من السابقة',
            exampleEn: 'The bill cuts taxes; moreover, it boosts local investment.',
            exampleAr: 'يخفض القانون الضرائب؛ وعلاوة على ذلك، يعزّز الاستثمار المحلي.',
          },
          {
            wordEn: 'otherwise',
            meaningAr: 'وإلا / بخلاف ذلك',
            roleAr: 'للتنبيه إلى النتيجة السلبية إن لم يتحقق الشرط الأول',
            exampleEn: 'We must act now; otherwise, the crisis will deepen.',
            exampleAr: 'يجب أن نتحرك الآن؛ وإلا، فستتعمق الأزمة.',
          },
        ],
        rules: [
          {
            badge: ';',
            titleEn: 'Semicolons Alone',
            titleAr: 'الربط بالفاصلة المنقوطة فقط',
            descEn: 'Two related independent clauses can be joined directly using just a semicolon.',
            descAr: 'تُربط جملتان مستقلتان شديدتا الارتباط مباشرة بفاصلة منقوطة دون أي رابط.',
            examples: [
              {
                en: 'The storm passed quickly; the skies cleared within an hour.',
                ar: 'مرّت العاصفة بسرعة؛ وصفت السماء خلال ساعة.',
              },
              {
                en: 'Some people prefer the beach; others love the mountains.',
                ar: 'يفضّل البعض الشاطئ؛ ويحب آخرون الجبال.',
              },
            ],
          },
        ],
      },
      {
        key: 'ss-complex',
        audioKey: 'ss-complex',
        badgeAr: 'الجزء الخامس',
        titleAr: 'الجملة المعقّدة وأدوات الربط التابعة وقاعدة الفاصلة',
        titleEn: '3. Complex Sentence & Subordinating Conjunctions',
        introEn:
          'A complex sentence has at least two parts: one that can stand alone and another one that cannot (an independent clause + a dependent clause). The part that cannot stand alone is linked to the rest of the sentence by a subordinating conjunction.',
        introAr:
          'الجملة المعقّدة تحتوي على جزأين على الأقل: جملة مستقلة (يمكنها الوقوف وحدها) وجملة تابعة (لا يمكنها الوقوف وحدها). ويربط الجزء التابع بالجملة الرئيسية أداة ربط تابعة (Subordinating Conjunction).',
        tipAr:
          'مثال الورقة: "Since my boyfriend and I wanted to have fun, we went to San Juan yesterday." — لأن صديقي وأنا أردنا أن نستمتع، ذهبنا إلى سان خوان أمس.',
        comparisons: [
          {
            id: 'dep-first',
            labelAr: 'البدء بالجملة التابعة (فاصلة واجبة ✓)',
            badgeEn: 'Comma required',
            isCorrect: true,
            en: 'Even though Bob is ugly, he is very popular.',
            ar: 'على الرغم من أن بوب قبيح، فهو محبوب جداً.',
            whyAr: 'إذا بدأت الجملة بالجملة التابعة (dependent clause)، يجب وضع فاصلة قبل الجملة المستقلة.',
          },
          {
            id: 'ind-first',
            labelAr: 'البدء بالجملة المستقلة (بدون فاصلة ✓)',
            badgeEn: 'NO comma required',
            isCorrect: true,
            en: 'Bob is popular even though he is ugly.',
            ar: 'بوب محبوب على الرغم من أنه قبيح.',
            whyAr: 'إذا بدأت الجملة بالجملة المستقلة (independent clause)، فلا نضع فاصلة قبل أداة الربط التابعة.',
          },
        ],
        connectorsHeadingAr: 'أبرز أدوات الربط التابعة ذات الاستعمال المزدوج أو الخاص',
        connectors: [
          {
            wordEn: 'since',
            meaningAr: 'لأن / منذ',
            specialUsageAr: 'في الجمل السببية (كما في مثال الورقة) تعني "لأن" وليس "منذ" الزمنية! ميّزها من السياق وزمن الفعل.',
            exampleEn: 'Since we wanted to have fun, we went to San Juan yesterday.',
            exampleAr: 'لأننا أردنا أن نستمتع، ذهبنا إلى سان خوان أمس.',
          },
          {
            wordEn: 'once',
            meaningAr: 'بمجرد أن (كرابط)',
            specialUsageAr: 'كأداة ربط تابعة تعني "بمجرد أن / حالما"، وليس معناها الشائع "مرة واحدة"!',
            exampleEn: 'Once the agreement is signed, aid will enter.',
            exampleAr: 'بمجرد توقيع الاتفاق، ستدخل المساعدات.',
          },
          {
            wordEn: 'while',
            meaningAr: 'بينما / في حين أن',
            specialUsageAr: 'تُستعمل إما للتزامن الزمني (بينما) أو للمقارنة والتناقض السياسي والإخباري (في حين أن / رغم أن).',
            exampleEn: 'While some states agreed, others rejected the draft.',
            exampleAr: 'في حين وافقت بعض الدول، رفضت أخرى المسودة.',
          },
          {
            wordEn: 'as',
            meaningAr: 'لأن / بينما / كما',
            specialUsageAr: 'رابط متعدد المعاني: يأتي للسبب (لأن)، أو للتزامن (بينما)، أو للتشبيه (كما/مثلما).',
            exampleEn: 'As talks progressed, tensions eased.',
            exampleAr: 'بينما تقدّمت المحادثات، خفّت التوترات.',
          },
          {
            wordEn: 'whether',
            meaningAr: 'سواء... (أو)',
            specialUsageAr: 'رسمية أكثر من if للبدائل والاحتمالات المزدوجة (whether ... or not).',
            exampleEn: 'Whether you agree or not, the law applies.',
            exampleAr: 'سواء وافقت أم لا، فالقانون يُطبَّق.',
          },
        ],
        wordGroups: [
          {
            titleAr: 'القائمة الكاملة لأشهر أدوات الربط التابعة في الورقة (Subordinating Conjunctions)',
            noteAr: 'كل كلمة من هذه الكلمات تحوّل الجملة التي تليها إلى جملة تابعة (Dependent Clause) لا تقف وحدها.',
            items: [
              { en: 'after', ar: 'بعد' },
              { en: 'although', ar: 'على الرغم من أن' },
              { en: 'as', ar: 'بينما / لأن / كما' },
              { en: 'because', ar: 'لأن' },
              { en: 'before', ar: 'قبل' },
              { en: 'how', ar: 'كيف' },
              { en: 'if', ar: 'إذا / لو' },
              { en: 'once', ar: 'بمجرد أن' },
              { en: 'since', ar: 'لأن / منذ' },
              { en: 'than', ar: 'من (للمقارنة)' },
              { en: 'that', ar: 'أن / الذي' },
              { en: 'though', ar: 'رغم أن' },
              { en: 'till', ar: 'حتى' },
              { en: 'until', ar: 'حتى' },
              { en: 'when', ar: 'عندما' },
              { en: 'where', ar: 'حيث' },
              { en: 'whether', ar: 'سواء' },
              { en: 'while', ar: 'بينما / في حين أن' },
            ],
          },
        ],
      },
      {
        key: 'ss-compound-complex',
        audioKey: 'ss-compound-complex',
        badgeAr: 'الجزء السادس · تطبيق عملي',
        titleAr: 'الجملة المركّبة المعقّدة وحل تمارين الدرس الأول',
        titleEn: '4. Compound-Complex Sentence & Exercises',
        introEn:
          'This type of sentence has more than one part that can stand alone, and at least one that cannot (more than one independent clause and at least one dependent clause). Conjunctions link the different parts of this sentence (Coordinating conjunctions + Subordinating conjunctions).\n\nExample: Since we wanted to have fun, my boyfriend and I went to San Juan yesterday, and we danced all night.',
        introAr:
          'تجمع الجملة المركّبة المعقّدة بين أكثر من جملة مستقلة واحدة وجملة تابعة واحدة على الأقل، وتستخدم أدوات الربط التابعة والعطفية معاً. مثال الورقة: «لأننا أردنا أن نستمتع، ذهبت أنا وصديقي إلى سان خوان أمس، ورقصنا طوال الليل».',
        exercises: [
          {
            id: 'ss-ex-class',
            titleAr: 'تمرين الشرح ١ — حدّد نوع الجملة',
            titleEn: 'Exercise 1: Identify Simple, Compound, Complex or Compound-Complex',
            items: [
              {
                id: 'ex1-1',
                num: 1,
                en: 'The bell rang.',
                ar: 'رنّ الجرس.',
                answerEn: 'Simple',
                answerAr: 'بسيطة',
                whyAr: 'فاعل واحد (The bell) وفعل واحد (rang) وفكرة مستقلة واحدة.',
              },
              {
                id: 'ex1-2',
                num: 2,
                en: 'Bridget ran the first part of the race, and Tara biked the second part.',
                ar: 'جرت بريدجت الجزء الأول من السباق، وركبت تارا الدراجة في الجزء الثاني.',
                answerEn: 'Compound',
                answerAr: 'مركّبة عطفية',
                whyAr: 'جملتان مستقلتان مربوطتان بفاصلة + أداة العطف (and).',
              },
              {
                id: 'ex1-3',
                num: 3,
                en: 'He stands at the bottom of the cliff while the climber moves up the rock.',
                ar: 'يقف عند أسفل الجرف بينما يتسلق المتسلق الصخرة.',
                answerEn: 'Complex',
                answerAr: 'معقّدة',
                whyAr: 'جملة مستقلة + جملة تابعة تبدأ بأداة الربط التابعة (while).',
              },
              {
                id: 'ex1-4',
                num: 4,
                en: 'The skier turned and jumped.',
                ar: 'استدار المتزلج وقفز.',
                answerEn: 'Simple',
                answerAr: 'بسيطة',
                whyAr: 'فاعل واحد مع فعلين (compound predicate) ولا توجد جملة مستقلة ثانية.',
              },
              {
                id: 'ex1-5',
                num: 5,
                en: 'Naoki passed the test because he studied hard and understood the material.',
                ar: 'اجتاز ناوكي الاختبار لأنه ذاكر بجد وفهم المادة.',
                answerEn: 'Printed: complex-compound (Grammatically: Complex)',
                answerAr: 'في الورقة: مركّبة-معقّدة (ونحوياً: معقّدة)',
                whyAr: 'يوجد جملة مستقلة واحدة (Naoki passed the test) وجملة تابعة واحدة تبدأ بـ (because) فيها فعلان (studied and understood).',
                noteAr: 'تنبيه دقة نحوية: نموذج الإجابة المطبوع في الورقة كتب (complex-compound)، لكن التحليل النحوي الدقيق يصنّفها (Complex) لعدم وجود جملة مستقلة ثانية.',
              },
            ],
          },
          {
            id: 'ss-ex-hw',
            titleAr: 'تمرين الواجب (H.W.) — حدّد نوع الجملة',
            titleEn: 'Homework Exercise 1',
            items: [
              {
                id: 'hw1-1',
                num: 1,
                en: 'Because Kayla has so much climbing experience, we asked her to lead our group.',
                ar: 'لأن كايلا لديها خبرة كبيرة في التسلق، طلبنا منها قيادة مجموعتنا.',
                answerEn: 'Complex',
                answerAr: 'معقّدة',
                whyAr: 'بدأت بجملة تابعة بـ (Because) ثم فاصلة ثم الجملة المستقلة.',
              },
              {
                id: 'hw1-2',
                num: 2,
                en: 'You and I need piano lessons.',
                ar: 'أنا وأنت نحتاج لدروس بيانو.',
                answerEn: 'Simple',
                answerAr: 'بسيطة',
                whyAr: 'فاعل مركّب (You and I) + مسند واحد (need piano lessons).',
              },
              {
                id: 'hw1-3',
                num: 3,
                en: "I planned to go to the hockey game, but I couldn't get tickets.",
                ar: 'خططت للذهاب لمباراة الهوكي، لكنني لم أستطع الحصول على تذاكر.',
                answerEn: 'Compound',
                answerAr: 'مركّبة عطفية',
                whyAr: 'جملتان مستقلتان مربوطتان بفاصلة + أداة العطف (but).',
              },
              {
                id: 'hw1-4',
                num: 4,
                en: 'Dorothy likes white water rafting, but she also enjoys kayaking.',
                ar: 'تحب دوروثي التجديف في المياه البيضاء، لكنها تستمتع أيضاً بالتجديف بقارب الكاياك.',
                answerEn: 'Compound',
                answerAr: 'مركّبة عطفية',
                whyAr: 'جملتان مستقلتان مربوطتان بفاصلة + أداة العطف (but).',
              },
              {
                id: 'hw1-5',
                num: 5,
                en: 'There are many problems to solve before this program can be used, but engineers believe that they will be able to solve them soon.',
                ar: 'توجد مشكلات كثيرة يجب حلّها قبل استخدام هذا البرنامج، لكن المهندسين يعتقدون أنهم سيتمكنون من حلّها قريباً.',
                answerEn: 'Compound-Complex',
                answerAr: 'مركّبة معقّدة',
                whyAr: 'تضم جملتين مستقلتين مربوطتين بـ (but) بالإضافة إلى جملتين تابعتين تبدآن بـ (before) و(that).',
              },
            ],
          },
        ],
      },
    ],
  },

  'grammar-sva': {
    id: 'grammar-sva',
    badgeAr: 'الدرس الأخير · القواعد ٢',
    titleAr: 'توافق الفعل مع الفاعل',
    titleEn: 'Subject-Verb Agreement',
    summaryAr:
      'القواعد العشر الكاملة لتوافق الفعل مع الفاعل مع الترجمة الحرفية والتفسيرية لكل قاعدة ومثال، وقوائم الأسماء الجماعية والأسماء الجمعية شكلاً المفردة معنى، مع التنبيه لقاعدة الأقرب عند الربط بـ or / nor.',
    audioPath: t.lessons.sva.audioPath,
    totalDurationSec: t.lessons.sva.totalDurationSec,
    audioSections: t.lessons.sva.sections,
    contentSections: [
      {
        key: 'sva-rules-1-3',
        audioKey: 'sva-rules-1-3',
        badgeAr: 'القواعد 1 – 3',
        titleAr: 'تطابق العدد وعبارات الجر والضمائر المفردة دائماً',
        titleEn: 'Rules 1 to 3',
        introAr:
          'يتوافق الفعل مع فاعله في العدد (مفرد أو جمع). انتبه للخدع الشائعة: حرف s في الفعل المضارع يدل على المفرد، والكلمات الواقعة بين الفاعل والفعل لا تغيّر العدد.',
        rules: [
          {
            badge: 'R1',
            titleEn: 'A verb agrees with its subject in number.',
            titleAr: 'القاعدة ١: الفعل يتوافق مع فاعله في العدد',
            descEn: 'Singular subjects take singular verbs. "Opposites attract." Both stays and smells are singular verbs.',
            descAr: 'الفاعل المفرد يأخذ فعلاً مفرداً. وتذكّر المثل الإنجليزي «الأضداد تتجاذب»: قاعدة المفرد والجمع في الأفعال عكس الأسماء! فـ stays وsmells أفعال مفردة رغم انتهائها بحرف s.',
            examples: [
              { en: 'The car stays in the garage.', ar: 'تبقى السيارة في المرآب.' },
              { en: 'The flower smells good.', ar: 'رائحة الزهرة طيبة.' },
            ],
          },
          {
            badge: 'R2',
            titleEn: 'Words between subject and verb do not change the number.',
            titleAr: 'القاعدة ٢: العبارات الفاصلة لا تغيّر عدد الفاعل',
            descEn: 'Mentally omit the prepositional phrase to make subject-verb agreement easier.',
            descAr: 'الكلمات وعبارات الجر (prepositional phrase) التي تقع بين الفاعل والفعل لا تغيّر مفرداً إلى جمع أو العكس. احذفها ذهنياً لتحديد الفاعل الحقيقي بسهولة.',
            examples: [
              {
                en: 'One of the eggs is broken.',
                ar: 'واحدة من البيض مكسورة.',
                noteAr: 'احذف "of the eggs" ذهنياً ← الفاعل "One" مفرد ← الفعل "is".',
              },
            ],
          },
          {
            badge: 'R3',
            titleEn: 'Some subjects always take a singular verb.',
            titleAr: 'القاعدة ٣: فواعل تأخذ فعلاً مفرداً دائماً',
            descEn: 'Even though the meaning may seem plural, these words always take singular verbs.',
            descAr: 'هذه الضمائر والكلمات تأخذ فعلاً مفرداً دائماً حتى لو بدا معناها للوهلة الأولى جمعاً.',
            examples: [
              {
                en: 'Someone in the game was (not were) hurt.',
                ar: 'أُصيب شخص ما في المباراة.',
              },
              {
                en: 'Neither of the men is (not are) working.',
                ar: 'لا أحد من الرجلين يعمل.',
              },
            ],
          },
        ],
        wordGroups: [
          {
            titleAr: 'الكلمات الـ ١٢ التي تأخذ فعلاً مفرداً دائماً (القاعدة ٣)',
            items: [
              { en: 'each', ar: 'كل واحد' },
              { en: 'either', ar: 'أي من الاثنين' },
              { en: 'neither', ar: 'لا هذا ولا ذاك' },
              { en: 'one', ar: 'واحد' },
              { en: 'no one', ar: 'لا أحد' },
              { en: 'everyone', ar: 'الجميع' },
              { en: 'someone', ar: 'شخص ما' },
              { en: 'anyone', ar: 'أي شخص' },
              { en: 'nobody', ar: 'لا أحد' },
              { en: 'somebody', ar: 'شخص ما' },
              { en: 'anybody', ar: 'أي شخص' },
              { en: 'everybody', ar: 'الجميع' },
            ],
          },
        ],
      },
      {
        key: 'sva-rules-4-5',
        audioKey: 'sva-rules-4-5',
        badgeAr: 'القواعد 4 – 5',
        titleAr: 'كلمات الكمية (some / any / all / most) والربط بـ and وor / nor',
        titleEn: 'Rules 4 & 5',
        introAr:
          'تتحدد صيغة الفعل مع كلمات الكمية حسب الاسم الذي تأتي معه. أما عند ربط أكثر من فاعل، فيختلف الحكم بين أداة الربط and وأداتي or / nor.',
        rules: [
          {
            badge: 'R4',
            titleEn: 'Some, any, all, most may be singular or plural.',
            titleAr: 'القاعدة ٤: قد تكون مفردة أو جمعاً حسب السياق',
            descAr: 'كلمات some (بعض)، any (أي)، all (كل)، most (معظم) تأخذ فعلاً مفرداً مع الاسم غير المعدود/المفرد، وفعلاً جمعاً مع الاسم المعدود الجمع.',
            examples: [
              { en: 'Most of the news is good.', ar: 'معظم الأخبار جيدة.', tagAr: 'مفرد' },
              { en: 'Most of the flowers were yellow.', ar: 'معظم الأزهار كانت صفراء.', tagAr: 'جمع' },
              { en: 'All of the pizza was gone.', ar: 'انتهت البيتزا كلها.', tagAr: 'مفرد' },
              { en: 'All of the children were late.', ar: 'تأخر جميع الأطفال.', tagAr: 'جمع' },
            ],
          },
          {
            badge: 'R5',
            titleEn: 'Subjects joined by and / or / nor.',
            titleAr: 'القاعدة ٥: الربط بـ and مقابل or / nor',
            descEn: 'Subjects joined by and are plural. Subjects joined by or or nor take a verb that agrees with the last subject.',
            descAr: 'الفاعلان المربوطان بـ and يُعاملان كجمع دائماً. أما مع or أو nor فتُطبَّق «قاعدة الأقرب للفعل»: الفعل يتبع الفاعل الأخير مباشرة.',
            examples: [
              {
                en: 'Bob or his friends are leaving.',
                ar: 'بوب أو أصدقاؤه سيغادرون.',
                noteAr: 'الفاعل الأخير (his friends) جمع ← are.',
              },
              {
                en: 'Neither Bob nor George is leaving.',
                ar: 'لا بوب ولا جورج سيغادر.',
                noteAr: 'الفاعل الأخير (George) مفرد ← is.',
              },
              {
                en: 'Neither Bob nor his friends are leaving.',
                ar: 'لا بوب ولا أصدقاؤه سيغادرون.',
                noteAr: 'الفاعل الأخير (his friends) جمع ← are.',
              },
            ],
          },
        ],
        connectorsHeadingAr: 'مقارنة مهمة بين الروابط في توافق الفعل مع الفاعل',
        connectors: [
          {
            wordEn: 'and',
            meaningAr: 'و (تجمع الفواعل)',
            specialUsageAr: 'تجعل الفاعل جمعاً دائماً فيأخذ فعل الجمع.',
            exampleEn: 'Egypt and Jordan support the agreement.',
            exampleAr: 'مصر والأردن تدعمان الاتفاق.',
          },
          {
            wordEn: 'or / nor',
            meaningAr: 'أو / ولا (قاعدة الأقرب)',
            specialUsageAr: 'الفعل يتوافق دائماً مع الفاعل الأقرب له (الأخير) — ضع الجمع في الآخر لتبدو الجملة أسلس وأوضح!',
            exampleEn: 'Neither Bob nor his friends are leaving.',
            exampleAr: 'لا بوب ولا أصدقاؤه سيغادرون.',
          },
        ],
      },
      {
        key: 'sva-rules-6-8',
        audioKey: 'sva-rules-6-8',
        badgeAr: 'القواعد 6 – 8',
        titleAr: 'الجمل المبدوءة بـ There/Here، الأسماء الجماعية، ومقادير الوقت والمال',
        titleEn: 'Rules 6 to 8',
        introAr:
          'انتبه للمواضع التي يتأخر فيها الفاعل الحقيقي، وكيفية التعامل مع الأسماء التي تمثل مجموعة كاملة، والمقادير المالية أو الزمنية.',
        rules: [
          {
            badge: 'R6',
            titleEn: 'There and here are never subjects.',
            titleAr: 'القاعدة ٦: there وhere ليستا فاعلاً أبداً',
            descEn: 'In sentences that begin with these words, the subject is usually found later on in the sentence.',
            descAr: 'في الجمل التي تبدأ بـ there (هناك) أو here (هنا)، يقع الفاعل الحقيقي بعد الفعل، ولذلك يتفق الفعل مع ذلك الاسم المتأخر.',
            examples: [
              {
                en: 'There were five books on the shelf.',
                ar: 'كانت هناك خمسة كتب على الرف.',
                noteAr: 'were تتوافق مع الفاعل المتأخر five books (جمع).',
              },
              {
                en: 'Here is the report you wanted.',
                ar: 'ها هو التقرير الذي أردته.',
                noteAr: 'is تتوافق مع الفاعل المتأخر report (مفرد).',
              },
            ],
          },
          {
            badge: 'R7',
            titleEn: 'Collective nouns may be singular or plural.',
            titleAr: 'القاعدة ٧: الأسماء الجماعية (مفرد كوحدة / جمع كأفراد)',
            descEn: 'A collective noun is a noun used to name a whole group.',
            descAr: 'تُعامل كمفرد إذا نظرنا إليها كوحدة واحدة متكاملة، وتُعامل كجمع إذا قصدنا أفرادها بشكل منفصل كلٌّ على حدة.',
            examples: [
              {
                en: 'The orchestra is playing a hit song.',
                ar: 'الأوركسترا تعزف أغنية ناجحة.',
                tagAr: 'وحدة واحدة (مفرد)',
              },
              {
                en: 'The orchestra were asked to give their musical backgrounds.',
                ar: 'طُلب من أعضاء الأوركسترا ذكر خلفياتهم الموسيقية.',
                tagAr: 'أفراد منفصلون (جمع)',
              },
            ],
          },
          {
            badge: 'R8',
            titleEn: 'Expressions of time, money, measurement, and weight.',
            titleAr: 'القاعدة ٨: تعبيرات الوقت والمال والقياس والوزن',
            descEn: 'Usually singular when the amount is considered one unit. On occasion, used in the plural sense.',
            descAr: 'تكون مفردة عادةً عندما نعتبر المقدار كوحدة واحدة متكاملة، وقد تُستعمل جمعاً عند النظر للوحدات بشكل منفصل.',
            examples: [
              { en: 'Five dollars is (not are) too much to ask.', ar: 'خمسة دولارات مبلغ مبالغ فيه.', tagAr: 'مفرد' },
              { en: 'Ten days is (not are) not nearly enough time.', ar: 'عشرة أيام ليست وقتاً كافياً أبداً.', tagAr: 'مفرد' },
              { en: 'There were thirty minutes to countdown.', ar: 'كان هناك ثلاثون دقيقة حتى العدّ التنازلي.', tagAr: 'جمع (استثناء)' },
            ],
          },
        ],
        wordGroups: [
          {
            titleAr: 'أشهر الأسماء الجماعية في الورقة (Collective Nouns)',
            items: [
              { en: 'Army', ar: 'جيش' },
              { en: 'Audience', ar: 'جمهور' },
              { en: 'Class', ar: 'فصل / صف' },
              { en: 'Club', ar: 'نادٍ' },
              { en: 'Committee', ar: 'لجنة' },
              { en: 'Crowd', ar: 'حشد' },
              { en: 'Flock', ar: 'سرب طيور' },
              { en: 'Group', ar: 'مجموعة' },
              { en: 'Herd', ar: 'قطيع' },
              { en: 'Jury', ar: 'هيئة محلفين' },
              { en: 'orchestra', ar: 'أوركسترا' },
              { en: 'public', ar: 'عامة الناس' },
              { en: 'swarm', ar: 'سرب حشرات' },
              { en: 'team', ar: 'فريق' },
              { en: 'troop', ar: 'فرقة / فصيل' },
            ],
          },
        ],
      },
      {
        key: 'sva-rules-9-10',
        audioKey: 'sva-rules-9-10',
        badgeAr: 'القواعد 9 – 10',
        titleAr: 'الأسماء الجمعية شكلاً المفردة معنى وقاعدة Don\'t / Doesn\'t',
        titleEn: 'Rules 9 & 10',
        introAr:
          'لا تنخدع بحرف s في نهاية بعض التخصصات العلمية أو الأمراض؛ فمعناها مفرد. وأخيراً تأكد من مطابقة don\'t وdoesn\'t مع الضمير أو الفاعل.',
        rules: [
          {
            badge: 'R9',
            titleEn: 'Plural in form, singular in meaning.',
            titleAr: 'القاعدة ٩: أسماء شكلها جمع ومعناها مفرد',
            descEn: 'Some nouns, while plural in form, are actually singular in meaning.',
            descAr: 'بعض الأسماء تنتهي بـ s فتبدو كالجمع، لكنها في المعنى والنحو مفردة وتأخذ فعلاً مفرداً.',
            examples: [
              { en: 'Mathematics is (not are) an easy subject for some people.', ar: 'الرياضيات مادة سهلة لبعض الناس.' },
              { en: 'Physics is (not are) taught by Prof. Baldwin.', ar: 'الفيزياء يدرّسها البروفيسور بالدوين.' },
            ],
          },
          {
            badge: 'R10',
            titleEn: "Don't and Doesn't must agree with the subject.",
            titleAr: "القاعدة ١٠: توافق don't وdoesn't مع الفاعل",
            descEn: "Use doesn't after he, she, it.",
            descAr: "نستخدم doesn't مع الضمائر المفردة الغائبة (he, she, it) والاسم المفرد، ونستخدم don't مع (I, we, you, they) والجمع.",
            examples: [
              { en: "Doesn't he (not don't) know how to sail?", ar: 'ألا يعرف كيف يبحر؟' },
              { en: "They don't (not doesn't) make movies like that anymore.", ar: 'لم يعودوا يصنعون أفلاماً مثل ذلك بعد الآن.' },
            ],
          },
        ],
        wordGroups: [
          {
            titleAr: 'قائمة الورقة: أسماء تنتهي بـ s وتُعامل كمفرد دائماً (القاعدة ٩)',
            items: [
              { en: 'mumps', ar: 'النكاف' },
              { en: 'measles', ar: 'الحصبة' },
              { en: 'physics', ar: 'الفيزياء' },
              { en: 'acrobatics', ar: 'الألعاب البهلوانية' },
              { en: 'home economics', ar: 'الاقتصاد المنزلي' },
              { en: 'calisthenics', ar: 'تمارين اللياقة' },
              { en: 'gymnastics', ar: 'الجمباز' },
              { en: 'aesthetics', ar: 'علم الجمال' },
              { en: 'social studies', ar: 'الدراسات الاجتماعية' },
              { en: 'statistics', ar: 'الإحصاء' },
              { en: 'phonics', ar: 'الصوتيات' },
              { en: 'thesis', ar: 'أطروحة / رسالة' },
              { en: 'economics', ar: 'علم الاقتصاد' },
              { en: 'civics', ar: 'التربية المدنية' },
              { en: 'news', ar: 'الأخبار' },
              { en: 'mathematics', ar: 'الرياضيات' },
            ],
          },
        ],
      },
    ],
  },
};

export const POL_ECON_GRAMMAR_ORDER: GrammarLessonId[] = [
  'grammar-sentence-structure',
  'grammar-sva',
];
