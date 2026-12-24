export type QuizQuestion =
  | {
      id: string;
      type: 'true-false';
      prompt: string;
      correctAnswer: boolean;
      explanation: string;
    }
  | {
      id: string;
      type: 'multiple-choice';
      prompt: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }
  | {
      id: string;
      type: 'matching';
      prompt: string;
      pairs: Array<{ left: string; right: string }>;
      explanation: string;
    }
  | {
      id: string;
      type: 'listening';
      prompt: string;
      audioPath: string;
      clipStart?: number;
      clipEnd?: number;
      options: string[];
      correctIndex: number;
      explanation: string;
    };

export interface ModuleQuiz {
  id: string;
  title: string;
  subtitle: string;
  forms: QuizQuestion[][];
}

interface QuestionBank {
  tf: Array<Extract<QuizQuestion, { type: 'true-false' }>>;
  mc: Array<Extract<QuizQuestion, { type: 'multiple-choice' }>>;
  match: Array<Extract<QuizQuestion, { type: 'matching' }>>;
  listen: Array<Extract<QuizQuestion, { type: 'listening' }>>;
}

/**
 * Builds 5 distinct quiz forms per module from its rich question bank.
 * Every form mixes true/false, multiple-choice, matching, and audio-listening questions
 * so clicking "إعادة الاختبار" delivers a genuinely different test each time.
 */
function buildFiveForms(bank: QuestionBank): QuizQuestion[][] {
  const forms: QuizQuestion[][] = [];
  for (let i = 0; i < 5; i++) {
    const tf1 = bank.tf[i % bank.tf.length];
    const mc1 = bank.mc[i % bank.mc.length];
    const listen1 = bank.listen[i % bank.listen.length];
    const match1 = bank.match[i % bank.match.length];
    const tf2 = bank.tf[(i + 2) % bank.tf.length];

    const list: QuizQuestion[] = [tf1, mc1, listen1, match1];
    if (tf2 && tf2.id !== tf1.id) {
      list.push(tf2);
    }
    forms.push(list);
  }
  return forms;
}

const QUIZ_BANKS: Record<string, { title: string; subtitle: string; bank: QuestionBank }> = {
  // ================= COURSE 2: QURAN TEACHERS TOOLKIT =================
  'quran-outcomes': {
    title: 'اختبر استيعابك — المحور 01: المخرجات والمنطلقات',
    subtitle: 'مراجعة شاملة لمخرجات التعلم ودور اللغة الوظيفية (Functional English)',
    bank: {
      tf: [
        {
          id: 'qo-tf-1',
          type: 'true-false',
          prompt: 'يحتاج معلم القرآن للناطقين بغير العربية إلى طلاقة أدبية معقدة مثل المتحدثين الأصليين في الأفلام قبل البدء بالتدريس.',
          correctAnswer: false,
          explanation: 'المعلم لا يحتاج إلى طلاقة أدبية معقدة، بل يحتاج إلى «لغة وظيفية مسددة» (Functional English) لإدارة حصته وتوجيه طالبه بوضوح.',
        },
        {
          id: 'qo-tf-2',
          type: 'true-false',
          prompt: 'إتقان لغة تواصل متماسكة يرفع ثقة ولي الأمر ويزيد من فرص الترقي الإشرافي داخل المؤسسة.',
          correctAnswer: true,
          explanation: 'القدرة على إدارة الحصة بلغة واضحة تحمي الأحكام من سوء الفهم وتفتح أبواب إسناد الحالات المتميزة والترقي المهني.',
        },
        {
          id: 'qo-tf-3',
          type: 'true-false',
          prompt: 'تُعد اللغة الثانية بديلاً عن اللغة العربية داخل حلقة القرآن الكريم.',
          correctAnswer: false,
          explanation: 'اللغة الثانية ليست بديلاً عن العربية، بل هي «الجسر والوعاء التواصلي» الذي ينقل به المعلم الأحكام والتوجيهات.',
        },
        {
          id: 'qo-tf-4',
          type: 'true-false',
          prompt: 'نظام المهمة المحددة (Mission-First) يقدم نتائج عملية أسرع من الدراسة الأكاديمية الفضفاضة.',
          correctAnswer: true,
          explanation: 'تحديد مهمة صغيرة قابلة للتنفيذ في الجلسة القادمة يحقق إنجازاً فورياً ودافعية للاستمرار.',
        },
        {
          id: 'qo-tf-5',
          type: 'true-false',
          prompt: 'العبارات الشفهية في الجلسات الفورية السريعة (10–15 دقيقة) يُفضل أن تكون ضمن مستوى A1–B1 الواضح.',
          correctAnswer: true,
          explanation: 'اللغة البسيطة والواضحة تضمن فهم الطالب فوراً وتوفر وقت التلاوة الفعلي.',
        },
      ],
      mc: [
        {
          id: 'qo-mc-1',
          type: 'multiple-choice',
          prompt: 'ما المدة اليومية المنضبطة الموصى بها في الخطة الشخصية للنمو اللغوي (IDP)؟',
          options: ['ساعتان يومياً', '20 دقيقة فقط يومياً', '5 ساعات أسبوعياً دفعة واحدة', 'دقيقتان قبل النوم'],
          correctIndex: 1,
          explanation: 'تركز الحقيبة على بناء روتين يومي منضبط ومستمر بـ 20 دقيقة فقط لتحقيق أثر تراكمي حقيقي.',
        },
        {
          id: 'qo-mc-2',
          type: 'multiple-choice',
          prompt: 'ما المقصود باللغة الوظيفية المسددة (Functional English) لمعلم القرآن؟',
          options: [
            'كتابة مقالات أدبية طويلة بالإنجليزية',
            'حفظ القاموس الإنجليزي كاملاً',
            'العبارات العملية المحددة التي تدير الحلقة وتوجه الطالب بدقة',
            'الترجمة الحرفية لجميع كتب النحو',
          ],
          correctIndex: 2,
          explanation: 'اللغة الوظيفية تركز فقط على ما يحتاجه المعلم لإدارة التلاوة والتشجيع والتوجيه بوضوح.',
        },
        {
          id: 'qo-mc-3',
          type: 'multiple-choice',
          prompt: 'أي من التالي يُعد أثراً مهنياً مباشراً لإجادة المعلم للغة ثانية داخل المؤسسة؟',
          options: [
            'إلغاء جميع الحصص المباشرة',
            'إسناد الحالات المتقدمة والطلاب المتميزين له وفتح فرص الإشراف',
            'الاستغناء عن مراجعة القرآن',
            'إطالة مدة الشرح النظري',
          ],
          correctIndex: 1,
          explanation: 'تمكن المعلم اللغوي يرفع وزنه النسبي ويؤهله لتدريس الطلاب المتميزين والمهام الإشرافية.',
        },
        {
          id: 'qo-mc-4',
          type: 'multiple-choice',
          prompt: 'كم تستغرق الجلسات الفورية السريعة التي تستهدفها الحقيبة بالتوجيهات البسيطة؟',
          options: ['10 إلى 15 دقيقة', 'ساعتين متواصلتين', '45 ثانية فقط', 'ثلاث ساعات'],
          correctIndex: 0,
          explanation: 'الجلسات الفورية تتراوح بين 10 و15 دقيقة وتتطلب عبارات مباشرة وموجزة (A1–B1).',
        },
        {
          id: 'qo-mc-5',
          type: 'multiple-choice',
          prompt: 'كيف تساعد اللغة الثانية المعلم على «إقامة الحجة وتبليغ الرسالة بوضوح»؟',
          options: [
            'تمنع الفهم الخاطئ أو التوصيل المشوه لأحكام التجويد',
            'تحول الحلقة إلى حصة ترجمة أدبية',
            'تُلغي دور التلاوة باللغة العربية',
            'تقلل التواصل مع ولي الأمر',
          ],
          correctIndex: 0,
          explanation: 'وضوح اللغة يحمي الأحكام الشرعية والتجويدية من أي التباس لدى الطالب غير العربي.',
        },
      ],
      match: [
        {
          id: 'qo-mt-1',
          type: 'matching',
          prompt: 'وصّل كل مفهوم بدوره الصحيح كما ورد في المحور الأول:',
          pairs: [
            { left: 'اللسان العربي', right: 'شعار كتاب الله وأصل المادة التعليمية' },
            { left: 'اللغة الثانية', right: 'الجسر والوعاء التواصلي لنقل الأحكام' },
            { left: 'المستوى المستهدف للجلسات السريعة', right: 'عبارات واضحة وبسيطة (A1–B1)' },
          ],
          explanation: 'العربية هي الأصل والغاية، والإنجليزية الوظيفية هي الجسر الموصل للأحكام وتوجيهات الحصة.',
        },
        {
          id: 'qo-mt-2',
          type: 'matching',
          prompt: 'وصّل كل أثر مهني بوصفه المناسب:',
          pairs: [
            { left: 'بناء الثقة والمهابة المهنية', right: 'احترام الطالب وولي أمره لتنظيم المعلم' },
            { left: 'الضبط والسيطرة على الحصة', right: 'إدارة الوقت وإيقاف التشتت دون ارتباك' },
            { left: 'النمو المهني والأكاديمي', right: 'فرص الترقي لوظائف إشرافية وتدريبية' },
          ],
          explanation: 'اللغة الواضحة تضبط الحلقة وتصنع حضوراً مهنياً متميزاً داخل المؤسسة.',
        },
        {
          id: 'qo-mt-3',
          type: 'matching',
          prompt: 'وصّل كل مخرج تعلم بمساره العملي:',
          pairs: [
            { left: 'Mission-First', right: 'تطوير اللغة بمهام محددة بدلاً من الدراسة التقليدية' },
            { left: 'خطة IDP', right: 'روتين يومي منضبط بـ 20 دقيقة فقط' },
            { left: 'الظهور الرقمي المهني', right: 'قواعد الشاشة والمايك والبشاشة مع الطلاب' },
          ],
          explanation: 'تتكامل المخرجات لتجهيز المعلم لغوياً وتربوياً وتقنياً في آنٍ واحد.',
        },
      ],
      listen: [
        {
          id: 'qo-ls-1',
          type: 'listening',
          prompt: 'استمع إلى المقطع الصوتي القصير واختر النص الإنجليزي المطابق لما سمعته:',
          audioPath: '/media/quran-tts/op-1.mp3',
          options: [
            'Assalamu Alaikum! How are you doing today? Can you hear and see me clearly?',
            'Take a deep breath and recite the Quran at your own comfortable pace.',
            'Before we start the new lesson, let us review the last five verses.',
            'We have five minutes left, so let us recite together.',
          ],
          correctIndex: 0,
          explanation: 'هذا المقطع يبدأ بالتحية الإسلامية والاطمئنان على وضوح الصوت والصورة في أول الحلقة.',
        },
        {
          id: 'qo-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع الصوتي واختر العبارة الصحيحة:',
          audioPath: '/media/quran-tts/op-3.mp3',
          options: [
            'Please open your Mushaf to Surah Al-Mulk, verse one.',
            'Take a deep breath and recite the Quran at your own comfortable pace. There is no rush.',
            'Your Quran recitation today is noticeably smoother than last week.',
            'For homework, please listen to the audio three times daily.',
          ],
          correctIndex: 1,
          explanation: 'العبارة تهدئ الطالب المتوتر وتشجعه على التلاوة بالسرعة التي تريحه.',
        },
        {
          id: 'qo-ls-3',
          type: 'listening',
          prompt: 'استمع للعبارة الترحيبية ثم حدد النص الصحيح:',
          audioPath: '/media/quran-tts/pr-4.mp3',
          options: [
            'Could we kindly ensure a quiet spot for the next class?',
            'Notice the Makharij between Haa from the throat and Haa from the chest.',
            'BarakAllahu feek for your focus today! I look forward to seeing you in our next session.',
            'Listen to my voice and copy the sound.',
          ],
          correctIndex: 2,
          explanation: 'عبارة ختام دافئة ومهنية تجمع بين الدعاء والتشجيع للقاء القادم.',
        },
        {
          id: 'qo-ls-4',
          type: 'listening',
          prompt: 'استمع للمقطع واختر النص المطابق:',
          audioPath: '/media/quran-tts/op-4.mp3',
          options: [
            'Before we start the new lesson, let us quickly review the last five verses you memorized.',
            'Apply Idgham smoothly here and hold the Ghunnah gently.',
            'Read it again slowly, please.',
            'I am in the session room waiting for you.',
          ],
          correctIndex: 0,
          explanation: 'عبارة منظِّمة تربط مراجعة الحفظ السابق بالدرس الجديد.',
        },
        {
          id: 'qo-ls-5',
          type: 'listening',
          prompt: 'استمع واختر النص الإنجليزي الذي قيل في المقطع:',
          audioPath: '/media/quran-tts/op-2.mp3',
          options: [
            'Watch the Ikhfa and Qalqalah carefully when stopping.',
            'Please open your Mushaf to Surah Al-Mulk, verse one, and let us begin with Isti’adhah and Basmalah.',
            'Your child showed wonderful focus today.',
            'The connection is a bit slow right now.',
          ],
          correctIndex: 1,
          explanation: 'توجيه افتتاحي واضح يذكر المصحف وسورة الملك والاستعاذة والبسملة بالعربية الفصيحة.',
        },
      ],
    },
  },

  'quran-strategies': {
    title: 'اختبر استيعابك — المحور 02: الاستراتيجيات العشر',
    subtitle: 'راجع نظام المهمة المحددة (Mission-First) وتقنيات الحفظ والتظليل والتدريب',
    bank: {
      tf: [
        {
          id: 'qs-tf-1',
          type: 'true-false',
          prompt: 'الـ 1000 كلمة الأكثر شيوعاً في أي لغة تشكل قرابة 80% من المحادثات اليومية.',
          correctAnswer: true,
          explanation: 'التركيز على الكلمات الأساسية داخل جمل قصيرة ومفيدة يوفر الوقت ويبني قدرة تواصل فورية.',
        },
        {
          id: 'qs-tf-2',
          type: 'true-false',
          prompt: 'حفظ الكلمات منفردة في قوائم جامدة أفضل من تعلمها داخل جمل قصيرة وقوالب جاهزة.',
          correctAnswer: false,
          explanation: 'تعلم الكلمة داخل سياق أو قالب جاهز يضمن تذكرها واستخدامها فورياً داخل الحلقة.',
        },
        {
          id: 'qs-tf-3',
          type: 'true-false',
          prompt: 'تقنية التظليل (Shadowing) تدرب عضلات النطق والإيقاع الطبيعي عبر المحاكاة الفورية.',
          correctAnswer: true,
          explanation: 'ترديد مقطع 30 ثانية في نفس لحظة سماعه يطور السلاسة واللكنة الطبيعية.',
        },
        {
          id: 'qs-tf-4',
          type: 'true-false',
          prompt: 'الهدف الضخم الفضفاض مثل «أريد أن أكون طليقاً» يساعد على سرعة الإنجاز ويمنع الإحباط.',
          correctAnswer: false,
          explanation: 'الأهداف الفضفاضة تصيب بالإحباط؛ الأفضل تحديد مهمة صغيرة واضحة تحقق «فوزاً صغيراً».',
        },
        {
          id: 'qs-tf-5',
          type: 'true-false',
          prompt: 'فقاعة الانغماس (i+1) تعني الاستماع لمحتوى مفهوم أعلى قليلاً من مستواك الحالي.',
          correctAnswer: true,
          explanation: 'هذه النسبة تحفز الفهم التدريجي دون أن تسبب إحباطاً أو مللاً.',
        },
      ],
      mc: [
        {
          id: 'qs-mc-1',
          type: 'multiple-choice',
          prompt: 'لماذا نتعثر غالباً في تعلم اللغة الثانية وفق منهجية «المهمة المحددة»؟',
          options: [
            'لأن اللغة الإنجليزية أصعب من كل اللغات',
            'لأننا نتعامل معها كمادة دراسية تقليدية لا كمهمة عملية',
            'لأننا لا نحفظ القاموس كاملاً',
            'لأننا نمارس التحدث مبكراً',
          ],
          correctIndex: 1,
          explanation: 'التعامل مع اللغة كهدف ضخم ومادة أكاديمية يسبب الإحباط، بينما تقسيمها إلى مهام عملية صغيرة يحقق الفوز السريع.',
        },
        {
          id: 'qs-mc-2',
          type: 'multiple-choice',
          prompt: 'أي من التالي يُعد تطبيقاً صحيحاً لمبدأ «المهمة الواقعية الصغيرة»؟',
          options: [
            'أريد أن أتقن الإنجليزية كاملة هذا الشهر',
            'أريد أن أشرح مراتب القلقلة في دقيقتين الجلسة القادمة',
            'أريد أن أحفظ 500 كلمة نادرة من الروايات',
            'أريد دراسة كتاب قواعد ضخم قبل أول حصة',
          ],
          correctIndex: 1,
          explanation: 'المهمة الواضحة الصغيرة محددة زمنياً وعملية وقابلة للتحقيق لمنحك «فوزاً صغيراً» (Small Win).',
        },
        {
          id: 'qs-mc-3',
          type: 'multiple-choice',
          prompt: 'ما فائدة «القوالب الجاهزة» (Sentence Templates) لمعلم القرآن؟',
          options: [
            'تُغني عن نطق القرآن بالعربية',
            'تتيح تركيب عشرات الجمل بسرعة بتبديل كلمة واحدة في الفراغ',
            'تتطلب حفظ 10 كتب قواعد أولاً',
            'تُستخدم للكتابة الرسمية فقط',
          ],
          correctIndex: 1,
          explanation: 'قالب واحد ثابت مثل "Watch out for the ___ in this word" يغطي عشرات أحكام التجويد.',
        },
        {
          id: 'qs-mc-4',
          type: 'multiple-choice',
          prompt: 'ما الترتيب الزمني المثالي للتكرار المتباعد لتثبيت العبارة في الذاكرة طويلة المدى؟',
          options: [
            'مرة واحدة فقط قبل الامتحان',
            'بعد ساعة ثم يوم ثم أسبوع ثم شهر',
            'عشر ساعات متواصلة في يوم واحد',
            'بعد سنة من الحفظ',
          ],
          correctIndex: 1,
          explanation: 'توزيع المراجعة على فترات متباعدة يمنع النسيان ويرسخ العبارة دون إجهاد.',
        },
        {
          id: 'qs-mc-5',
          type: 'multiple-choice',
          prompt: 'ما أفضل طريقة لتوظيف كلمة Review لمعلم القرآن حسب قاعدة الكلمات الأساسية؟',
          options: [
            'حفظها وحدها في دفتر الكلمات',
            'تعلمها داخل جملة: "Please review Surah Al-Mulk for next time."',
            'الانتقال فوراً لمرادفات نادرة لها',
            'عدم استخدامها داخل الحلقة',
          ],
          correctIndex: 1,
          explanation: 'ربط الكلمة بجملة جاهزة من بيئة الحصة يجعلها قابلة للاستدعاء الفوري.',
        },
      ],
      match: [
        {
          id: 'qs-mt-1',
          type: 'matching',
          prompt: 'وصّل كل استراتيجية بوصفها الصحيح:',
          pairs: [
            { left: 'التظليل (Shadowing)', right: 'محاكاة السرعة والنبرة لمقطع 30 ثانية في نفس اللحظة' },
            { left: 'التكرار المتباعد', right: 'المراجعة بعد ساعة ثم يوم ثم أسبوع ثم شهر' },
            { left: 'القوالب الجاهزة', right: 'جملة ثابتة بفراغ واحد لتبديل الكلمات بسرعة' },
            { left: 'فقاعة الانغماس (i+1)', right: 'الاستماع لمحتوى مفهوم أعلى قليلاً من مستواك الحالي' },
          ],
          explanation: 'تكامل هذه الاستراتيجيات يغطي الاستماع، عضلات النطق، التركيب السريع، والتثبيت طويل المدى.',
        },
        {
          id: 'qs-mt-2',
          type: 'matching',
          prompt: 'وصّل كل خطوة بمثالها العملي في حلقة القرآن:',
          pairs: [
            { left: 'اختيار مهمة (Mission)', right: 'شرح القلقلة في دقيقتين الجلسة القادمة' },
            { left: 'الكلمات الأساسية', right: 'Recite, Repeat, Heavy, Light, Pause' },
            { left: 'الفوز الصغير (Small Win)', right: 'إنجاز مهمة قصيرة يرفع الحماس للاستمرار' },
          ],
          explanation: 'التطبيق العملي المباشر يحوّل الدراسة النظرية إلى مهارة حاضرة في الحصة.',
        },
      ],
      listen: [
        {
          id: 'qs-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع الصوتي واختر الجملة الإنجليزية الصحيحة:',
          audioPath: '/media/quran-tts/pr-3.mp3',
          options: [
            'For homework, please listen to the recitation of the Quran three times daily before memorizing.',
            'We have five minutes left, so let us stop here.',
            'Please open your Mushaf to verse one.',
            'Can you plug in earphones please?',
          ],
          correctIndex: 0,
          explanation: 'نموذج واضح لـ «جملة قالب» لتحديد الواجب المنزلي والاستماع اليومي.',
        },
        {
          id: 'qs-ls-2',
          type: 'listening',
          prompt: 'استمع للعبارة التالية واختر النص المطابق:',
          audioPath: '/media/quran-tts/sh-1.mp3',
          options: [
            'Read it again slowly, please.',
            'Listen to my voice and copy the sound.',
            'The connection is slow right now.',
            'Watch out for the heavy letter.',
          ],
          correctIndex: 1,
          explanation: 'تطبيق مباشر للتقليد والمحاكاة الصوتية داخل الحلقة.',
        },
        {
          id: 'qs-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق للمقطع:',
          audioPath: '/media/quran-tts/sh-2.mp3',
          options: [
            'Take a deep breath, there is no rush.',
            'Read it again slowly, please.',
            'Please review Surah Al-Mulk.',
            'Great effort today, keep it up!',
          ],
          correctIndex: 1,
          explanation: 'جملة قصيرة جداً ومباشرة لتنظيم سرعة التلاوة أو كسب ثوانٍ للتفكير.',
        },
        {
          id: 'qs-ls-4',
          type: 'listening',
          prompt: 'استمع ثم حدد النص الصحيح للمقطع:',
          audioPath: '/media/quran-tts/tj-1.mp3',
          options: [
            'Apply Idgham smoothly here and hold the Ghunnah gently.',
            'MashaAllah! Great effort! Let us repeat this word slowly and stretch the Madd for two counts.',
            'Just five minutes of daily listening will help.',
            'Apologies for the brief internet interruption.',
          ],
          correctIndex: 1,
          explanation: 'تجمع بين الثناء الفوري والتصحيح المحدد لمقدار المدّ.',
        },
      ],
    },
  },

  'quran-guidance': {
    title: 'اختبر استيعابك — المحور 03: التوجيهات والظهور المهني',
    subtitle: 'اختبر إتقانك لقواعد الكاميرا والمايك، بناء العلاقة، ومبدأ المخرج الآمن',
    bank: {
      tf: [
        {
          id: 'qg-tf-1',
          type: 'true-false',
          prompt: 'عند التعامل مع الطلاب الكبار يُنصح بالنقد المباشر الحاد حتى يتعلموا بسرعة.',
          correctAnswer: false,
          explanation: 'مع الكبار يجب إظهار الاحترام وتقدير الوقت واجتناب الأسلوب المباشر في النقد حفاظاً على ثقتهم.',
        },
        {
          id: 'qg-tf-2',
          type: 'true-false',
          prompt: 'التركيز على خدمة الطالب وتجويده بدلاً من مراقبة النفس يخفف رهبة البداية بشكل كبير.',
          correctAnswer: true,
          explanation: 'إخلاص النية والدعاء وتحويل التركيز نحو نفع الطالب يبدد القلق والتوتر أمام الشاشة.',
        },
        {
          id: 'qg-tf-3',
          type: 'true-false',
          prompt: 'البشاشة والابتسامة الهادئة أمام الكاميرا لا تؤثر على تفاعل الطالب في التعليم عن بعد.',
          correctAnswer: false,
          explanation: 'نبرة الصوت البشوشة ولغة الوجه المريحة تبني ألفة سريعة وتكسر حاجز الشاشة.',
        },
        {
          id: 'qg-tf-4',
          type: 'true-false',
          prompt: 'وضع الكاميرا أسفل الذقن أو في زاوية جانبية حادة يُظهر المعلم بمظهر مهني متوازن.',
          correctAnswer: false,
          explanation: 'الوضع الصحيح أن تكون الكاميرا في مستوى العين لإظهار الرأس وأعلى الصدر باحترافية.',
        },
      ],
      mc: [
        {
          id: 'qg-mc-1',
          type: 'multiple-choice',
          prompt: 'ما المسافة المثالية بين الفم والميكروفون لتجنب التشويش وصوت التنفس؟',
          options: ['ملاصق للشفتين تماماً', 'مسافة قبضة يد تقريباً', 'أكثر من مترين', 'لا تهم المسافة إطلاقاً'],
          correctIndex: 1,
          explanation: 'إبعاد المايك مسافة قبضة يد يمنع تشويش الحروف الانفجارية ونقل صوت التنفس للطالب.',
        },
        {
          id: 'qg-mc-2',
          type: 'multiple-choice',
          prompt: 'ما الغرض من قوالب «المخرج الآمن» مثل (Read it again slowly, please)؟',
          options: [
            'إنهاء الحصة مبكراً',
            'كسب ثوانٍ هادئة وتنظيم الفكرة دون ارتباك أمام الطالب',
            'الاعتذار عن استكمال الدرس',
            'تجنب الاستماع لتلاوة الطالب',
          ],
          correctIndex: 1,
          explanation: 'تحفظ للمعلم هدوءه وهيبته المهنية وتغنيه عن الشرح النظري الطويل.',
        },
        {
          id: 'qg-mc-3',
          type: 'multiple-choice',
          prompt: 'كيف تتعامل مع الإضاءة عند فتح الكاميرا للحلقة؟',
          options: [
            'وضع مصدر إضاءة قوي خلف ظهر المعلم فقط',
            'توفير إضاءة واضحة مواجهة للوجه وخلفية هادئة',
            'إطفاء جميع الأنوار في الغرفة',
            'استخدام إضاءة متغيرة ملونة',
          ],
          correctIndex: 1,
          explanation: 'الإضاءة المواجهة تُبرز ملامح الوجه ووضوح مخارج الحروف بصرياً للطالب.',
        },
        {
          id: 'qg-mc-4',
          type: 'multiple-choice',
          prompt: 'متى يُنصح بالدخول إلى غرفة الحلقة المباشرة؟',
          options: [
            'بعد موعد الطالب بـ 10 دقائق',
            'قبل الموعد بـ 3 إلى 5 دقائق لفحص الصوت والمصحف',
            'في منتصف الحصة',
            'عند إرسال الطالب رسالة شكوى',
          ],
          correctIndex: 1,
          explanation: 'الدخول المبكر يعكس الانضباط ويسمح بحل أي تحديث تقني قبل وصول الطالب.',
        },
      ],
      match: [
        {
          id: 'qg-mt-1',
          type: 'matching',
          prompt: 'وصّل كل قاعدة ظهور أو عبارة مخرج آمن بغرضها:',
          pairs: [
            { left: 'الكاميرا في مستوى العين', right: 'إظهار الرأس وأعلى الصدر بمظهر مهني متوازن' },
            { left: 'Listen to my voice and copy the sound.', right: 'مخرج آمن للهروب من الشرح النظري مع المبتدئ' },
            { left: 'Read it again slowly, please.', right: 'مخرج آمن لكسب ثوانٍ وتنظيم الفكرة بلباقة' },
          ],
          explanation: 'الجمع بين الإعداد المهني للصورة والصوت وقوالب المخرج الآمن يحفظ هيبة المعلم.',
        },
        {
          id: 'qg-mt-2',
          type: 'matching',
          prompt: 'وصّل كل فئة أو عنصر بأسلوب التعامل الأنسب:',
          pairs: [
            { left: 'الطلاب الصغار', right: 'بشاشة واضحة وتنويع سريع للأنشطة' },
            { left: 'الطلاب الكبار', right: 'احترام الوقت ولطف في التصحيح دون إحراج' },
            { left: 'الميكروفون', right: 'مسافة قبضة يد وعزل الضوضاء' },
          ],
          explanation: 'مراعاة عمر الطالب وجودة الصوت يصنعان تجربة تعلم مريحة وفعالة.',
        },
      ],
      listen: [
        {
          id: 'qg-ls-1',
          type: 'listening',
          prompt: 'استمع للمخرج الآمن التالي واختر نصه الصحيح:',
          audioPath: '/media/quran-tts/sh-1.mp3',
          options: [
            'Listen to my voice and copy the sound.',
            'I hear a slight echo on the line.',
            'Could we ensure a quiet spot for class?',
            'We covered Surah Al-Mulk verses 1 to 5.',
          ],
          correctIndex: 0,
          explanation: 'أفضل مخرج آمن مع المبتدئ لأن المحاكاة أسرع من الشرح النظري.',
        },
        {
          id: 'qg-ls-2',
          type: 'listening',
          prompt: 'استمع لطلب تجهيز بيئة هادئة واختر النص المطابق:',
          audioPath: '/media/quran-tts/pa-3.mp3',
          options: [
            'Please open your Mushaf to Surah Al-Mulk.',
            'Could we kindly ensure a quiet spot and a stable headphone connection for the next class?',
            'Read it again slowly, please.',
            'BarakAllahu feek for your focus today.',
          ],
          correctIndex: 1,
          explanation: 'صياغة مهذبة لطلب مكان هادئ وسماعة مستقرة دون إحراج ولي الأمر.',
        },
        {
          id: 'qg-ls-3',
          type: 'listening',
          prompt: 'استمع للمقطع الصوتي واختر العبارة الصحيحة:',
          audioPath: '/media/quran-tts/sh-2.mp3',
          options: [
            'Take a deep breath and recite comfortably.',
            'Apply Idgham smoothly here.',
            'Read it again slowly, please.',
            'I am in the session room waiting for you.',
          ],
          correctIndex: 2,
          explanation: 'عبارة لبقَة تمنحك فرصة لإعادة السماع وتنظيم التوجيه.',
        },
      ],
    },
  },

  'quran-instant': {
    title: 'اختبر استيعابك — المحور 04: الجلسات الفورية والتواصل الفعال',
    subtitle: 'اختبر إتقانك للترحيب الخاطف، الانتقالات، الأوامر البسيطة (A1)، وضوابط اللباقة',
    bank: {
      tf: [
        {
          id: 'qi-tf-1',
          type: 'true-false',
          prompt: 'في الجلسات الفورية (10–15 دقيقة)، يُنصح بسؤال الكبار عن رواتبهم أو حياتهم الخاصة لكسر الجليد.',
          correctAnswer: false,
          explanation: 'الخطوط الحمراء في الجلسات الفورية: صفر حوارات جانبية وصفر أسئلة شخصية للحفاظ على الاحترام والوقت.',
        },
        {
          id: 'qi-tf-2',
          type: 'true-false',
          prompt: 'استخدام "Close! Try again" أنسب وأكثر تربوية من قول "No! Wrong!" بصوت حاد.',
          correctAnswer: true,
          explanation: 'التشجيع اللطيف يحفظ ثقة الطالب ويمنع الإحراج مع الأطفال والكبار.',
        },
        {
          id: 'qi-tf-3',
          type: 'true-false',
          prompt: 'ينبغي أن يستغرق الترحيب وكسر الجليد في الجلسة الفورية 10 إلى 15 ثانية فقط.',
          correctAnswer: true,
          explanation: 'لأن زمن الجلسة قصير (10–15 دقيقة)، يجب الدخول السريع والمنظم للمصحف والتلاوة.',
        },
      ],
      mc: [
        {
          id: 'qi-mc-1',
          type: 'multiple-choice',
          prompt: 'ما الترحيب الأنسب والمختصر (10 ثوانٍ) للطالب البالغ من الذكور؟',
          options: [
            'Hi buddy! Give me a big smile!',
            'Assalamu Alaikum brother! Recitation or Memorization today?',
            'You look tired today. Why?',
            'Where do you work and how much do you earn?',
          ],
          correctIndex: 1,
          explanation: 'استخدام "brother" وتحديد هدف الجلسة فوراً يحقق الاحترام واستغلال الوقت.',
        },
        {
          id: 'qi-mc-2',
          type: 'multiple-choice',
          prompt: 'أي عبارة تُستخدم لإيقاف الطالب بلطف للتصحيح الخاطف أثناء القراءة؟',
          options: [
            'No! Wrong! Stop!',
            'Wait a moment... listen to this word again.',
            'Time is up for today.',
            'Please unmute your mic.',
          ],
          correctIndex: 1,
          explanation: 'توقف هادئ ومباشر ينبّه الطالب دون توتر أو إحراج.',
        },
        {
          id: 'qi-mc-3',
          type: 'multiple-choice',
          prompt: 'ماذا تقول بعد تصحيح كلمة للعودة السريعة إلى التلاوة؟',
          options: [
            'Much better! Next Ayah.',
            'Do you like your job?',
            'Good night, goodbye.',
            'Look at my background.',
          ],
          correctIndex: 0,
          explanation: 'عبارة قصيرة تشيد بالتحسن وتنتقل فوراً للآية التالية.',
        },
      ],
      match: [
        {
          id: 'qi-mt-1',
          type: 'matching',
          prompt: 'وصّل كل فئة باللقب أو الأسلوب الأنسب لها:',
          pairs: [
            { left: 'الأطفال واليافعون', right: 'Buddy · نبرة حيوية ومبتسمة جداً' },
            { left: 'الرجال البالغون', right: 'Brother · نبرة هادئة ومحترفة' },
            { left: 'النساء (من المعلمات)', right: 'Sister · احترام ووضوح مباشر' },
          ],
          explanation: 'اختيار الخطاب المناسب لكل فئة يصنع ألفة فورية واحتراماً متبادلاً.',
        },
        {
          id: 'qi-mt-2',
          type: 'matching',
          prompt: 'وصّل كل أمر بسيط (A1) بمعناه الصحيح:',
          pairs: [
            { left: 'Please unmute your mic.', right: 'إلغاء كتم المايك' },
            { left: 'Look at my lips.', right: 'انظر إلى شفتي' },
            { left: 'Check the Harakah / Vowel.', right: 'تأكد من الحركة' },
            { left: 'One more time, slowly.', right: 'مرة أخرى ببطء' },
          ],
          explanation: 'الأوامر القصيرة المباشرة أسرع فهماً في الجلسات السريعة.',
        },
      ],
      listen: [
        {
          id: 'qi-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع الافتتاحي للجلسة واختر النص المطابق:',
          audioPath: '/media/quran-tts/op-1.mp3',
          options: [
            'Assalamu Alaikum! How are you doing today? Can you hear and see me clearly?',
            'Time is up for today.',
            'Stop here for a second.',
            'Look at my lips.',
          ],
          correctIndex: 0,
          explanation: 'بداية سريعة تجمع بين التحية والاطمئنان على وضوح الصوت والصورة.',
        },
        {
          id: 'qi-ls-2',
          type: 'listening',
          prompt: 'استمع للأمر المباشر واختر النص الصحيح:',
          audioPath: '/media/quran-tts/sh-1.mp3',
          options: [
            'Read it again slowly, please.',
            'Listen to my voice and copy the sound.',
            'Great job! Time is up for today.',
            'Please unmute your mic.',
          ],
          correctIndex: 1,
          explanation: 'أمر عملي قصير ومباشر يوجّه الطالب للتقليد الفوري.',
        },
        {
          id: 'qi-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق للمقطع:',
          audioPath: '/media/quran-tts/sh-2.mp3',
          options: [
            'Read it again slowly, please.',
            'From the beginning of the Ayah.',
            'Check the Harakah / Vowel.',
            'Much better! Next Ayah.',
          ],
          correctIndex: 0,
          explanation: 'جملة إنقاذ وتصحيح هادئة وبسيطة من مستوى A1.',
        },
      ],
    },
  },

  'quran-linguistic': {
    title: 'اختبر استيعابك — المحور 05: الأداء اللغوي والتجويد',
    subtitle: 'تثبيت العبارات الإنجليزية والمصطلحات العربية الفصيحة داخل الحلقة',
    bank: {
      tf: [
        {
          id: 'ql-tf-1',
          type: 'true-false',
          prompt: 'يُفضل نطق مصطلحات مثل (المصحف، الاستعاذة، الإدغام، الغنة) بالعربية السليمة وسط الجمل الإنجليزية.',
          correctAnswer: true,
          explanation: 'نطق المصطلحات القرآنية بالعربية الفصيحة يرسخها في سمع الطالب كما سيسمعها دائماً.',
        },
        {
          id: 'ql-tf-2',
          type: 'true-false',
          prompt: 'بدء التصحيح بالثناء اللطيف ثم تحديد الخطأ يحافظ على دافعية الطالب وحماسه.',
          correctAnswer: true,
          explanation: 'طريقة الثناء ثم التوجيه المحدد تخفف الخجل وتسرّع استجابة الطالب.',
        },
        {
          id: 'ql-tf-3',
          type: 'true-false',
          prompt: 'يُفضل استبدال كلمة «المصحف» بكلمة كتاب عادي أو ترجمة كلمة «الاستعاذة» ترجمة طويلة في كل مرة.',
          correctAnswer: false,
          explanation: 'الأفضل تعليم المصطلح العربي نفسه وسط جملة إنجليزية بسيطة لتسهيل التعود عليه.',
        },
      ],
      mc: [
        {
          id: 'ql-mc-1',
          type: 'multiple-choice',
          prompt: 'عند تصحيح خطأ تجويدي لطالب، ما الترتيب التربوي الأفضل في العبارة؟',
          options: [
            'إيقاف الطالب بغضب ثم ذكر الخطأ',
            'البدء بالثناء اللطيف ثم التصحيح المحدد بوضوح',
            'تجاهل الخطأ تماماً وعدم ذكره',
            'إعطاء محاضرة نظرية طويلة باللغة الإنجليزية',
          ],
          correctIndex: 1,
          explanation: 'البدء بعبارة مشجعة مثل (MashaAllah, great effort!) ثم تحديد المطلوب بدقة يحافظ على الدافعية.',
        },
        {
          id: 'ql-mc-2',
          type: 'multiple-choice',
          prompt: 'ما العبارة الأنسب لتنبيه الطالب بلطف إلى تبقي 5 دقائق على نهاية الحصة؟',
          options: [
            'Time finished, goodbye!',
            'We have five minutes left, so let us recite the full passage from the Mushaf together.',
            'You are too slow today.',
            'Close your book now.',
          ],
          correctIndex: 1,
          explanation: 'التنبيه الهادئ ينظم إيقاع الختام دون قطع مفاجئ للتلاوة.',
        },
        {
          id: 'ql-mc-3',
          type: 'multiple-choice',
          prompt: 'أي مصطلح يرتبط بتمديد الصوت حركتين في «Stretch ... for two counts»؟',
          options: ['المد (Madd)', 'الوقف اللازم', 'الإظهار', 'التكبير'],
          correctIndex: 0,
          explanation: 'Stretch ... for two counts يُستخدم لتوجيه الطالب لضبط مقدار المد الطبيعي حركتين.',
        },
      ],
      match: [
        {
          id: 'ql-mt-1',
          type: 'matching',
          prompt: 'وصّل كل عبارة إنجليزية بوظيفتها داخل الحلقة:',
          pairs: [
            { left: 'Stretch the Madd for two counts.', right: 'توجيه لمقدار المد الطبيعي حركتين' },
            { left: 'Apply Idgham smoothly with Ghunnah.', right: 'دمج الحرفين مع إظهار الغنة برفق' },
            { left: 'We have five minutes left.', right: 'التنبيه اللطيف بالوقت المتبقي' },
            { left: 'Take a deep breath, there is no rush.', right: 'تهدئة الطالب الجديد أو المتوتر' },
          ],
          explanation: 'حفظ هذه العبارات القصيرة يمكّن المعلم من إدارة التلاوة والتشجيع دون تردد.',
        },
        {
          id: 'ql-mt-2',
          type: 'matching',
          prompt: 'وصّل كل رسالة أو توجيه بجمهوره المناسب:',
          pairs: [
            { left: 'Your child showed wonderful focus today.', right: 'إشعار ولي الأمر بتقدم الطفل' },
            { left: 'Notice the Makharij between Haa and Haa.', right: 'التفريق بين الحروف المتقاربة للطالب' },
            { left: 'Watch the Ikhfa and Qalqalah when stopping.', right: 'توجيه تجويدي عند الوقف على الآية' },
          ],
          explanation: 'لكل موقف داخل الحلقة وخارجها صيغة مناسبة ومختصرة.',
        },
      ],
      listen: [
        {
          id: 'ql-ls-1',
          type: 'listening',
          prompt: 'استمع لتوجيه التجويد التالي واختر النص المطابق:',
          audioPath: '/media/quran-tts/tj-2.mp3',
          options: [
            'Let us apply Idgham smoothly here, blending the letters together, and hold the Ghunnah gently for two counts.',
            'Watch Ikhfa here and give Qalqalah a crisp bounce.',
            'Please open your Mushaf to Surah Al-Mulk.',
            'I hear a slight echo on the line.',
          ],
          correctIndex: 0,
          explanation: 'نموذج واضح لنطق الإدغام والغنّة بالعربية الفصيحة داخل توجيه إنجليزي سلس.',
        },
        {
          id: 'ql-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع الصوتي واختر النص الذي سمعته:',
          audioPath: '/media/quran-tts/tj-3.mp3',
          options: [
            'Your recitation today is noticeably smoother than last week.',
            'Pay attention to the Makharij between Haa from the middle of the throat and Haa. Listen and repeat after me.',
            'Just five minutes of daily listening will help.',
            'I have shared today’s lesson summary in the chat.',
          ],
          correctIndex: 1,
          explanation: 'توجيه مباشر لمخارج الحروف بالتقليد العملي بعد المعلم.',
        },
        {
          id: 'ql-ls-3',
          type: 'listening',
          prompt: 'استمع ثم اختر النص الصحيح:',
          audioPath: '/media/quran-tts/tj-4.mp3',
          options: [
            'MashaAllah, stretch the Madd for two counts.',
            'We have five minutes left.',
            'Watch Ikhfa here and give Qalqalah a crisp bounce only when stopping at the end of the ayah.',
            'BarakAllahu feek for your focus today.',
          ],
          correctIndex: 2,
          explanation: 'توجيه دقيق للإخفاء والقلقلة عند الوقف على نهاية الآية.',
        },
        {
          id: 'ql-ls-4',
          type: 'listening',
          prompt: 'استمع لعبارة التحفيز التالية واختر النص المطابق:',
          audioPath: '/media/quran-tts/pr-1.mp3',
          options: [
            'For homework, please listen three times daily.',
            'Your recitation of the Quran today is noticeably smoother than last week. Keep up the wonderful consistency!',
            'Let us turn off video so audio stays clear.',
            'Assalamu Alaikum! Welcome to our Quran class.',
          ],
          correctIndex: 1,
          explanation: 'مدح محدد مرتبط بتقدم حقيقي ملموس في التلاوة.',
        },
      ],
    },
  },

  'quran-pedagogical': {
    title: 'اختبر استيعابك — المحور 06: الأداء التربوي وأساليب التدريس',
    subtitle: 'راجع التدرج في المخارج، التجزئة التراكمية، ومراعاة الفروق العمرية',
    bank: {
      tf: [
        {
          id: 'qp-tf-1',
          type: 'true-false',
          prompt: 'مع المبتدئ غير العربي، يجب شرح تعريفات المخارج النظرية كاملة قبل أن يسمع صوت الحرف ويقلّده.',
          correctAnswer: false,
          explanation: 'القاعدة التربوية هي التلقين بالمحاكاة العملية أولاً (يسمع ويكرر 3 مرات) ثم الربط البسيط.',
        },
        {
          id: 'qp-tf-2',
          type: 'true-false',
          prompt: 'لا يُنصح بتصحيح أكثر من خطأين في الآية الواحدة أثناء القراءة الأولى حتى لا ينكسر حماس الطالب.',
          correctAnswer: true,
          explanation: 'البدء باللحن الجلي والأهم يحفظ ثقة الطالب ويمنحه تقدماً متدرجاً.',
        },
        {
          id: 'qp-tf-3',
          type: 'true-false',
          prompt: 'ربط المعنى الإجمالي للآيات في جملة واحدة يمنح الطالب البالغ ارتباطاً وجدانياً يعين على الحفظ.',
          correctAnswer: true,
          explanation: 'الكبار يحتاجون للفهم الإجمالي والمعنى لتقوية الصلة بالآيات.',
        },
      ],
      mc: [
        {
          id: 'qp-mc-1',
          type: 'multiple-choice',
          prompt: 'ما المقصود بقاعدة (30/70) في إدارة وقت الحلقة القرآنية؟',
          options: [
            '30% للتحية و70% للنصائح العامة',
            'أول 30% لمراجعة المحفوظ، و70% للدرس الجديد',
            '30% للقرآن و70% لقواعد الإنجليزية',
            'إلغاء المراجعة والتركيز على الجديد فقط',
          ],
          correctIndex: 1,
          explanation: 'تخصيص الثلث الأول للمراجعة القريبة والبعيدة يثبت المحفوظ قبل بناء آيات جديدة.',
        },
        {
          id: 'qp-mc-2',
          type: 'multiple-choice',
          prompt: 'ما أفضل إيقاع لتقسيم الأنشطة أثناء تدريس الأطفال؟',
          options: [
            'محاضرة واحدة متصلة 45 دقيقة',
            'تغيير النشاط كل 8 إلى 10 دقائق (ترديد، سؤال بسيط، مسابقة)',
            'ترك الطفل يقرأ بمفرده دون تفاعل',
            'إعطاء قواعد نظرية مطولة',
          ],
          correctIndex: 1,
          explanation: 'التنويع السريع يحافظ على انتباه الطفل ويحول الحلقة إلى تجربة محببة.',
        },
        {
          id: 'qp-mc-3',
          type: 'multiple-choice',
          prompt: 'ما الهدف من «التلميح قبل التصحيح المباشر»؟',
          options: [
            'إضاعة وقت الجلسة',
            'تدريب أذن الطالب على اكتشاف خطئه بنفسه وبناء الاستقلالية',
            'إحراج الطالب أمام أسرته',
            'تجنب تصحيح الخطأ',
          ],
          correctIndex: 1,
          explanation: 'التلميح اللطيف ينمي الوعي السمعي للطالب ويجعله يصحح ذاته.',
        },
      ],
      match: [
        {
          id: 'qp-mt-1',
          type: 'matching',
          prompt: 'وصّل كل أسلوب تعليمي بالفئة أو الهدف المناسب:',
          pairs: [
            { left: 'تقسيم الجلسة لأنشطة كل 8–10 دقائق', right: 'الحفاظ على تركيز الأطفال' },
            { left: 'شرح المعنى الإجمالي في جملة واحدة', right: 'بناء ارتباط وجداني مع الكبار' },
            { left: 'التلميح قبل التصحيح المباشر', right: 'تدريب أذن الطالب على الاستقلالية' },
          ],
          explanation: 'مراعاة عمر الطالب وتنمية وعيه السمعي يضاعف سرعة الإتقان والاستمرار.',
        },
        {
          id: 'qp-mt-2',
          type: 'matching',
          prompt: 'وصّل كل خطوة من الحفظ التراكمي بدورها:',
          pairs: [
            { left: 'الربط السمعي', right: 'قراءة الآية كاملة أولاً ليستشعر الطالب إيقاعها' },
            { left: 'التجزئة التراكمية', right: 'حفظ الجملة الأولى ثم الثانية ثم دمجهما' },
            { left: 'قاعدة 30/70', right: 'ثلث الوقت للمراجعة والثلثان للجديد' },
          ],
          explanation: 'تقسيم الآيات إلى وحدات مترابطة يسهل الحفظ كثيراً لغير العرب.',
        },
      ],
      listen: [
        {
          id: 'qp-ls-1',
          type: 'listening',
          prompt: 'استمع لرسالة المتابعة مع ولي الأمر واختر النص المطابق:',
          audioPath: '/media/quran-tts/pa-1.mp3',
          options: [
            'MashaAllah, your child showed wonderful focus today and mastered four new verses with accurate Tajweed.',
            'Apologies for the brief internet interruption.',
            'Watch the Ikhfa and Qalqalah carefully.',
            'We have five minutes left.',
          ],
          correctIndex: 0,
          explanation: 'إبراز الإنجاز المحدد يرفع ثقة الأسرة ويحفز الطفل.',
        },
        {
          id: 'qp-ls-2',
          type: 'listening',
          prompt: 'استمع للنصيحة المنزلية واختر النص الصحيح:',
          audioPath: '/media/quran-tts/pa-2.mp3',
          options: [
            'Read it again slowly, please.',
            'Just five minutes of daily Quran listening at home will make a huge difference in fluency.',
            'Let us share the Mushaf full-screen.',
            'I am in the session room waiting for you.',
          ],
          correctIndex: 1,
          explanation: 'تكليف منزلي يسير وواقعي يضمن استمرارية الأسرة.',
        },
        {
          id: 'qp-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق للمقطع:',
          audioPath: '/media/quran-tts/pr-2.mp3',
          options: [
            'Could you please plug in earphones?',
            'We have five minutes left, so let us recite the full passage from the Mushaf together one last time.',
            'Pay attention to Makharij between Haa and Haa.',
            'Congratulations on completing the Surah!',
          ],
          correctIndex: 1,
          explanation: 'ختام تربوي منظم يجمع الآيات معاً قبل إنهاء الجلسة.',
        },
      ],
    },
  },

  'quran-technical': {
    title: 'اختبر استيعابك — المحور 07: الدعم الفني وختام الجلسة',
    subtitle: 'اختبر سرعة تصرفك أمام أعطال الصوت والإنترنت وإدارة الجلسة السريعة',
    bank: {
      tf: [
        {
          id: 'qt-tf-1',
          type: 'true-false',
          prompt: 'عند بطء الإنترنت وتقطع التلاوة، يُستحسن إغلاق الفيديو مؤقتاً للحفاظ على نقاء الصوت.',
          correctAnswer: true,
          explanation: 'الصوت هو الأولوية القصوى في حلقة القرآن، وإغلاق الكاميرا يخفف الضغط على الاتصال فوراً.',
        },
        {
          id: 'qt-tf-2',
          type: 'true-false',
          prompt: 'إذا تأخر الطالب دقيقة واحدة يجب إغلاق الغرفة فوراً ومغادرة الجلسة.',
          correctAnswer: false,
          explanation: 'الصواب الانتظار 5 دقائق داخل الغرفة مع إرسال رسالة تذكير مهذبة وتوثيق وقت الدخول.',
        },
        {
          id: 'qt-tf-3',
          type: 'true-false',
          prompt: 'تجهيز نافذة المصحف التفاعلي قبل الموعد بـ 5 دقائق يوفر وقت الحلقة ويظهر الاحترافية.',
          correctAnswer: true,
          explanation: 'الاستعداد التقني المسبق يمنع ضياع الدقائق الأولى من الجلسة السريعة.',
        },
      ],
      mc: [
        {
          id: 'qt-mc-1',
          type: 'multiple-choice',
          prompt: 'ما أول إجراء عملي إذا سمعت صدى متكرراً في صوت الطالب؟',
          options: [
            'إنهاء الحصة فوراً وإلغاء الموعد',
            'الطلب من الطالب استخدام سماعة أذن أو خفض صوت السماعة الخارجية',
            'رفع صوت المايكروفون لأقصى درجة',
            'تجاهل الصدى حتى تنتهي الحصة',
          ],
          correctIndex: 1,
          explanation: 'استخدام سماعة الأذن أو خفض الصوت الخارجي يزيل ارتداد الصوت للمايك ويحل الصدى فوراً.',
        },
        {
          id: 'qt-mc-2',
          type: 'multiple-choice',
          prompt: 'عند وجود ضوضاء في محيط الطالب أثناء الشرح النموذجي، ماذا تفعل؟',
          options: [
            'مشاركة المصحف بملء الشاشة والطلب بلطف كتم المايك أثناء الشرح ثم فتحه للتلاوة',
            'رفع الصوت للصراخ فوق الضوضاء',
            'إلغاء الدرس بالكامل',
            'إغلاق الشاشة تماماً',
          ],
          correctIndex: 0,
          explanation: 'مشاركة المصحف مع كتم مؤقت أثناء القراءة النموذجية تحافظ على تركيز الطالب ونقاء الصوت.',
        },
        {
          id: 'qt-mc-3',
          type: 'multiple-choice',
          prompt: 'ماذا يُفضل إرساله بعد انتهاء الحصة مباشرة عبر الشات؟',
          options: [
            'رسالة فارغة',
            'ملخص الآيات التي تمت دراستها والواجب المنزلي',
            'قائمة أخطاء طويلة محبطة',
            'عدم إرسال أي متابعة',
          ],
          correctIndex: 1,
          explanation: 'إرسال الملخص والواجب يوثق التقدم ويرفع احترافية المعلم.',
        },
      ],
      match: [
        {
          id: 'qt-mt-1',
          type: 'matching',
          prompt: 'وصّل كل عطل أو موقف بالعبارة الإنجليزية الأنسب:',
          pairs: [
            { left: 'وجود صدى في الصوت', right: 'Could you please plug in earphones?' },
            { left: 'بطء الإنترنت وتقطع الصورة', right: 'Let us turn off video so audio stays clear.' },
            { left: 'تأخر الطالب عن الجلسة', right: 'I am in the session room waiting for you.' },
            { left: 'انقطاع اتصال المعلم للحظة', right: 'Apologies for the brief interruption, reconnecting now.' },
          ],
          explanation: 'التصرف الهادئ واستخدام جملة إنجليزية واضحة يحافظان على احترافية الحلقة.',
        },
        {
          id: 'qt-mt-2',
          type: 'matching',
          prompt: 'وصّل كل قالب رسالة بغرضه الصحيح:',
          pairs: [
            { left: 'msg-welcome', right: 'ترحيب وتذكير بتجهيز المصحف والسماعة قبل الحصة' },
            { left: 'msg-summary', right: 'توثيق الآيات والتجويد والواجب بعد الجلسة' },
            { left: 'msg-milestone', right: 'تهنئة بإتمام سورة أو جزء جديد' },
          ],
          explanation: 'القوالب الجاهزة تختصر الوقت وتوحد جودة التواصل المهني.',
        },
      ],
      listen: [
        {
          id: 'qt-ls-1',
          type: 'listening',
          prompt: 'استمع لعبارة الدعم الفني واختر النص المطابق:',
          audioPath: '/media/quran-tts/tr-echo.mp3',
          options: [
            'I hear a slight echo on the line. Could you please plug in earphones or lower your speaker volume slightly?',
            'The connection is a bit slow right now. Let us turn off video.',
            'Assalamu Alaikum! I am in the session room waiting for you.',
            'Let me share the Mushaf full-screen for you.',
          ],
          correctIndex: 0,
          explanation: 'العبارة المناسبة للتعامل الفوري والهادئ مع صدى الصوت.',
        },
        {
          id: 'qt-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع الصوتي واختر النص الصحيح:',
          audioPath: '/media/quran-tts/tr-lag.mp3',
          options: [
            'I hear a slight echo on the line.',
            'The connection is a bit slow right now. Let us turn off video for two minutes so the audio stays crystal clear.',
            'Apologies for the brief internet interruption.',
            'Great work today! We covered Surah Al-Mulk.',
          ],
          correctIndex: 1,
          explanation: 'توجيه عملي للحفاظ على جودة الصوت عند ضعف الاتصال.',
        },
        {
          id: 'qt-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق للمقطع:',
          audioPath: '/media/quran-tts/tr-late.mp3',
          options: [
            'Let me share the Mushaf full-screen for you.',
            'Assalamu Alaikum! I am in the session room waiting for you whenever you are ready to join.',
            'For homework, please listen to the audio three times daily.',
            'MashaAllah! Congratulations on completing the Surah!',
          ],
          correctIndex: 1,
          explanation: 'رسالة تذكير هادئة ومهذبة عند تأخر الطالب عن الدخول.',
        },
        {
          id: 'qt-ls-4',
          type: 'listening',
          prompt: 'استمع للعبارة ثم حدد النص الصحيح:',
          audioPath: '/media/quran-tts/msg-tech.mp3',
          options: [
            'Please have your Mushaf and earphones ready 5 minutes before our session.',
            'Apologies for the brief internet interruption. I am reconnecting right now—please stay in the room for one minute.',
            'I have shared today’s lesson summary in the chat.',
            'Just five minutes of daily listening will make a difference.',
          ],
          correctIndex: 1,
          explanation: 'عبارة احترافية لطمأنة الطالب عند انقطاع الاتصال للحظة.',
        },
        {
          id: 'qt-ls-5',
          type: 'listening',
          prompt: 'استمع لرسالة الختام/التهنئة واختر النص المطابق:',
          audioPath: '/media/quran-tts/msg-milestone.mp3',
          options: [
            'MashaAllah! Congratulations on completing the Surah with strong memorization and clear Tajweed. May Allah bless your dedication!',
            'Could you please plug in earphones?',
            'Read it again slowly, please.',
            'We have five minutes left.',
          ],
          correctIndex: 0,
          explanation: 'رسالة تشجيعية دافئة تعزز استمرار الطالب عند إنجاز سورة جديدة.',
        },
      ],
    },
  },

  // ================= COURSE 1: KITCHEN MODULE (A1–C2) =================
  'camp-A1': {
    title: 'اختبر استيعابك — محور المطبخ (المستوى A1)',
    subtitle: 'مراجعة سريعة لمفردات واستماع محادثات المطبخ الأساسية في A1',
    bank: {
      tf: [
        {
          id: 'a1-tf-1',
          type: 'true-false',
          prompt: 'كلمة "cooler" في محادثات المعسكر يُقصد بها الآيس بوكس / حافظة الثلج.',
          correctAnswer: true,
          explanation: 'تُستخدم كلمة cooler يومياً للإشارة إلى صندوق حفظ البرودة والثلج في السكن أو المعسكر.',
        },
        {
          id: 'a1-tf-2',
          type: 'true-false',
          prompt: 'عبارة "It\'s my turn today" تعني أنك لا تريد المشاركة في المطبخ.',
          correctAnswer: false,
          explanation: 'المعنى الصحيح هو: «اليوم دوري أنا» لتنفيذ المهمة.',
        },
        {
          id: 'a1-tf-3',
          type: 'true-false',
          prompt: 'عبارة "on the side" تُستخدم لطلب وضع شيء مثل الشطة أو الصوص بشكل منفصل.',
          correctAnswer: true,
          explanation: 'on the side معناها «على جنب» ليتحكم كل شخص في حصته.',
        },
      ],
      mc: [
        {
          id: 'a1-mc-1',
          type: 'multiple-choice',
          prompt: 'ماذا تعني عبارة "Whose turn is it to wash the dishes?"',
          options: ['أين توجد الصحون النظيفة؟', 'الدور على مين في غسل الصحون؟', 'هل اشتريت صابون غسيل؟', 'متى سنتناول العشاء؟'],
          correctIndex: 1,
          explanation: '"Whose turn is it?" تُستخدم للسؤال المباشر عن صاحب الدور في مهمة يومية.',
        },
        {
          id: 'a1-mc-2',
          type: 'multiple-choice',
          prompt: 'أي جملة تسأل بها عن وجود حليب بارد في المعسكر؟',
          options: [
            'Where is the heating coil?',
            'Do we have any cold milk?',
            'Whose turn is it?',
            'Breakfast is ready.',
          ],
          correctIndex: 1,
          explanation: 'Do we have any ...? هي الصيغة البسيطة والأكثر استخداماً للسؤال عن توفر طعام أو شراب.',
        },
        {
          id: 'a1-mc-3',
          type: 'multiple-choice',
          prompt: 'ماذا يعني السؤال القصير "Do you like spicy food?"',
          options: ['هل تحب الأكل الحار؟', 'هل تريد ماءً بارداً؟', 'متى نطبخ العشاء؟', 'أين الملعقة؟'],
          correctIndex: 0,
          explanation: 'spicy تعني حار / متبّل بالفلفل.',
        },
      ],
      match: [
        {
          id: 'a1-mt-1',
          type: 'matching',
          prompt: 'وصّل كل عبارة بمعناها الصحيح:',
          pairs: [
            { left: "It's my turn today.", right: 'النهارده دوري أنا.' },
            { left: 'in the cooler', right: 'داخل الآيس بوكس.' },
            { left: 'heating coil', right: 'حجر / سلك السخان.' },
            { left: 'on the side', right: 'على جنب / بشكل منفصل.' },
          ],
          explanation: 'هذه التعبيرات القصيرة تشكل الأساس اليومي للتواصل داخل مطبخ المعسكر.',
        },
        {
          id: 'a1-mt-2',
          type: 'matching',
          prompt: 'وصّل السؤال بإجابته المناسبة:',
          pairs: [
            { left: 'Who cooks lunch today?', right: 'Today is my turn to cook.' },
            { left: 'Do you like spicy food?', right: 'A little bit, please.' },
            { left: 'Breakfast is ready!', right: 'Great, I am coming now!' },
          ],
          explanation: 'حفظ السؤال مع رده الطبيعي يسرّع التحدث العفوي.',
        },
      ],
      listen: [
        {
          id: 'a1-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الإنجليزي المطابق:',
          audioPath: '/media/kitchen/A1-01.mp3',
          clipStart: 0,
          clipEnd: 4.1,
          options: [
            'Hey, Sam. Whose turn is it to wash the dishes?',
            'Good morning, guys! Breakfast is ready.',
            'Hey, do we have any cold milk?',
            'Who cooks lunch today?',
          ],
          correctIndex: 0,
          explanation: 'الجملة الافتتاحية لمحادثة A1-01 حول دور غسل الصحون.',
        },
        {
          id: 'a1-ls-2',
          type: 'listening',
          prompt: 'استمع واختر النص الذي قيل في المقطع:',
          audioPath: '/media/kitchen/A1-02.mp3',
          clipStart: 0,
          clipEnd: 4.6,
          options: [
            "I'm making pasta for lunch. Do you like spicy food?",
            'Good morning, guys! Breakfast is ready.',
            'Hey, Sam. Whose turn is it to wash the dishes?',
            'Do we have any cold milk?',
          ],
          correctIndex: 1,
          explanation: 'بداية محادثة A1-02 لإبلاغ الزملاء بأن الإفطار جاهز.',
        },
        {
          id: 'a1-ls-3',
          type: 'listening',
          prompt: 'استمع للمقطع واختر الجملة الصحيحة:',
          audioPath: '/media/kitchen/A1-03.mp3',
          clipStart: 0,
          clipEnd: 4.8,
          options: [
            'Who cooks lunch today?',
            'Good morning, guys! Breakfast is ready.',
            'Hey, do we have any cold milk?',
            "It's my turn today.",
          ],
          correctIndex: 2,
          explanation: 'السؤال عن توفر حليب بارد في الآيس بوكس (محادثة A1-03).',
        },
        {
          id: 'a1-ls-4',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الصحيح:',
          audioPath: '/media/kitchen/A1-04.mp3',
          clipStart: 0,
          clipEnd: 2.5,
          options: [
            "I'm making pasta for lunch. Do you like spicy food?",
            'Hey, do we have any cold milk?',
            'Who cooks lunch today?',
            'Wash the dishes, please.',
          ],
          correctIndex: 0,
          explanation: 'جملة التنسيق السريع حول الأكل الحار (A1-04).',
        },
        {
          id: 'a1-ls-5',
          type: 'listening',
          prompt: 'استمع وحدد النص المطابق للمقطع:',
          audioPath: '/media/kitchen/A1-05.mp3',
          clipStart: 0,
          clipEnd: 4.8,
          options: [
            'Good morning, guys! Breakfast is ready.',
            'Who cooks lunch today?',
            'Hey, do we have any cold milk?',
            'Hey, Sam. Whose turn is it to wash the dishes?',
          ],
          correctIndex: 1,
          explanation: 'سؤال مباشر وبسيط عن المسؤول عن طبخ الغداء اليوم (A1-05).',
        },
      ],
    },
  },

  'camp-A2': {
    title: 'اختبر استيعابك — محور المطبخ (المستوى A2)',
    subtitle: 'راجع الطلبات المهذبة وتبديل الأدوار وتفقد الثلج والمياه',
    bank: {
      tf: [
        {
          id: 'a2-tf-1',
          type: 'true-false',
          prompt: 'عبارة "switch days" تُستخدم لطلب تبديل يوم الدور مع زميل آخر.',
          correctAnswer: true,
          explanation: 'switch تعني تبديل، فتقول Can we switch days? لطلب تبادل جدول المناوبة.',
        },
        {
          id: 'a2-tf-2',
          type: 'true-false',
          prompt: 'الفعل "wipe down" يعني كسر أو رمي أدوات المطبخ.',
          correctAnswer: false,
          explanation: 'wipe down يعني مسح وتنظيف الطاولة أو السطح.',
        },
        {
          id: 'a2-tf-3',
          type: 'true-false',
          prompt: 'عبارة "Just a heads-up" تُستخدم لتنبيه الآخرين بلطف لشيء مهم قادم.',
          correctAnswer: true,
          explanation: 'heads-up تنبيه ودي وسريع مثل «بس حبيت أنبّهك».',
        },
      ],
      mc: [
        {
          id: 'a2-mc-1',
          type: 'multiple-choice',
          prompt: 'أي صيغة هي الأنسب والأكثر تهذيباً لطلب تعبئة المياه من زميلك؟',
          options: ['Fill water now!', 'Could you refill the water jug, please?', 'Water empty. You do.', 'Give jug me.'],
          correctIndex: 1,
          explanation: 'استخدام Could you ... please? يجعل الطلب لطيفاً وطبيعياً في اللغة الأمريكية اليومية.',
        },
        {
          id: 'a2-mc-2',
          type: 'multiple-choice',
          prompt: 'ماذا يعني السؤال "Does this soup have any meat in it?"',
          options: ['هل الشوربة باردة؟', 'هل هذه الشوربة تحتوي على لحم؟', 'أين الملح؟', 'هل انتهى الغداء؟'],
          correctIndex: 1,
          explanation: 'سؤال مهم للتحقق من مكونات الطعام أو التفضيلات الغذائية.',
        },
        {
          id: 'a2-mc-3',
          type: 'multiple-choice',
          prompt: 'عندما تقول "The ice packs in the cooler are melting" فهذا يعني أن:',
          options: ['أكياس الثلج في الآيس بوكس تذوب', 'السخان لا يعمل', 'الطعام احترق', 'الطاولة متسخة'],
          correctIndex: 0,
          explanation: 'melting تعني تذوب أو تسيح.',
        },
      ],
      match: [
        {
          id: 'a2-mt-1',
          type: 'matching',
          prompt: 'وصّل العبارة الإنجليزية بمعناها اليومي:',
          pairs: [
            { left: 'water jug', right: 'قارورة / جركن المياه' },
            { left: 'ice packs', right: 'أكياس / قوالب الثلج' },
            { left: 'wipe down', right: 'يمسح وينظف السطح' },
          ],
          explanation: 'إتقان هذه الأسماء والأفعال المركبة البسيطة يسهّل تنسيق نظافة المطبخ والمياه.',
        },
        {
          id: 'a2-mt-2',
          type: 'matching',
          prompt: 'وصّل كل تعبير بوظيفته في A2:',
          pairs: [
            { left: 'Can we switch days?', right: 'طلب تبديل يوم الدور' },
            { left: 'Just a heads-up', right: 'تنبيه لطيف ومسبق' },
            { left: 'wash the pots', right: 'غسل القدور والحلل' },
          ],
          explanation: 'تسهل هذه العبارات التعاون اليومي السلس في السكن المشترك.',
        },
      ],
      listen: [
        {
          id: 'a2-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع واختر النص المطابق:',
          audioPath: '/media/kitchen/A2-01.mp3',
          clipStart: 0,
          clipEnd: 3.3,
          options: [
            'Hey Chris, I have to work late on Wednesday. Can we switch days?',
            'What are we cooking on the heater today? Everyone is hungry.',
            'Just a heads-up, the ice packs in the cooler are melting.',
            'Hey, does this soup have any meat in it?',
          ],
          correctIndex: 0,
          explanation: 'محادثة A2-01 لطلب تبديل يوم الدور بأسلوب مهذب.',
        },
        {
          id: 'a2-ls-2',
          type: 'listening',
          prompt: 'استمع وحدد الجملة التي قيلت في المقطع:',
          audioPath: '/media/kitchen/A2-02.mp3',
          clipStart: 0,
          clipEnd: 3.4,
          options: [
            'Hey, does this soup have any meat in it?',
            'What are we cooking on the heater today? Everyone is hungry.',
            "Lunch is all done. I'll wash the pots if you wipe down the table.",
            'Just a heads-up, the ice packs in the cooler are melting.',
          ],
          correctIndex: 1,
          explanation: 'سؤال يومي حول وجبة السخان (A2-02).',
        },
        {
          id: 'a2-ls-3',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الصحيح:',
          audioPath: '/media/kitchen/A2-03.mp3',
          clipStart: 0,
          clipEnd: 5.3,
          options: [
            'Can we switch days?',
            'Just a heads-up, the ice packs in the cooler are melting.',
            'Does this soup have any meat in it?',
            'I will wipe down the table.',
          ],
          correctIndex: 1,
          explanation: 'تنبيه لطيف حول ذوبان أكياس الثلج (A2-03).',
        },
        {
          id: 'a2-ls-4',
          type: 'listening',
          prompt: 'استمع ثم اختر النص المطابق:',
          audioPath: '/media/kitchen/A2-04.mp3',
          clipStart: 0,
          clipEnd: 5.1,
          options: [
            'Hey, does this soup have any meat in it?',
            'What are we cooking on the heater today?',
            'Can we switch days?',
            'Breakfast is ready.',
          ],
          correctIndex: 0,
          explanation: 'سؤال مهذب عن مكونات الشوربة (A2-04).',
        },
        {
          id: 'a2-ls-5',
          type: 'listening',
          prompt: 'استمع واختر النص الصحيح:',
          audioPath: '/media/kitchen/A2-05.mp3',
          clipStart: 0,
          clipEnd: 3.6,
          options: [
            'Just a heads-up, the ice packs are melting.',
            "Lunch is all done. I'll wash the pots if you wipe down the table.",
            'Hey Chris, I have to work late on Wednesday.',
            'Does this soup have any meat in it?',
          ],
          correctIndex: 1,
          explanation: 'توزيع ذكي لعملية التنظيف بعد الغداء (A2-05).',
        },
      ],
    },
  },

  'camp-B1': {
    title: 'اختبر استيعابك — محور المطبخ (المستوى B1)',
    subtitle: 'اختبر فهمك للأفعال المركبة الدارجة (Phrasal Verbs) في مطبخ المعسكر',
    bank: {
      tf: [
        {
          id: 'b1-tf-1',
          type: 'true-false',
          prompt: 'عبارة "plug in the heater" تعني فصل السخان من الكهرباء.',
          correctAnswer: false,
          explanation: 'plug in تعني توصيل الفيشة بالكهرباء، بينما unplug تعني فصلها.',
        },
        {
          id: 'b1-tf-2',
          type: 'true-false',
          prompt: 'تعبير "you look beat" في الإنجليزية الأمريكية يعني «يبدو عليك التعب/الإرهاق».',
          correctAnswer: true,
          explanation: 'كلمة beat بالعامية الأمريكية تساوي very tired.',
        },
        {
          id: 'b1-tf-3',
          type: 'true-false',
          prompt: 'عندما نسأل "Is that leftover chicken fair game?" فنقصد: هل مسموح لنا أكله؟',
          correctAnswer: true,
          explanation: 'fair game تعني شيء متاح ومسموح لأي شخص أخذه أو استخدامه.',
        },
      ],
      mc: [
        {
          id: 'b1-mc-1',
          type: 'multiple-choice',
          prompt: 'إذا أردت أن تعرض أن تغطي دور زميلك اليوم، ماذا تقول؟',
          options: ['I can cover for you today.', 'I will go easy on you.', 'I forgot to plug in.', 'Let us wipe down later.'],
          correctIndex: 0,
          explanation: 'cover for someone تعبير عملي وطبيعي جداً للتطوع بأداء مهمة زميلك.',
        },
        {
          id: 'b1-mc-2',
          type: 'multiple-choice',
          prompt: 'ما معنى "go easy on the salt"؟',
          options: ['أضف كثيراً من الملح', 'خفّف الملح ولا تكثر منه', 'لا تطبخ اليوم', 'اشترِ كيس ملح جديداً'],
          correctIndex: 1,
          explanation: 'go easy on تعني الاعتدال أو تقليل الكمية.',
        },
        {
          id: 'b1-mc-3',
          type: 'multiple-choice',
          prompt: 'ما معنى الفعل المركب "stock up on groceries"؟',
          options: ['رمي البقالة الفاسدة', 'التزود وشراء مخزون من البقالة', 'ترتيب الصحون', 'غسل الخضروات'],
          correctIndex: 1,
          explanation: 'stock up on تعني شراء كمية كافية للتخزين.',
        },
      ],
      match: [
        {
          id: 'b1-mt-1',
          type: 'matching',
          prompt: 'وصّل كل فعل مركب بمعناه السياقي:',
          pairs: [
            { left: 'whip up', right: 'يحضّر وجبة بسرعة وببساطة' },
            { left: 'plug in', right: 'يوصل الجهاز بالكهرباء' },
            { left: 'cover for', right: 'ينوب عن زميله في أداء الدور' },
            { left: 'go easy on', right: 'يقلل الاستخدام أو لا يسرف في شيء' },
          ],
          explanation: 'الأفعال المركبة هي عماد المحادثة الأمريكية اليومية في المستوى المتوسط B1.',
        },
        {
          id: 'b1-mt-2',
          type: 'matching',
          prompt: 'وصّل كل تعبير عامي بمعناه:',
          pairs: [
            { left: 'look beat', right: 'يبدو مرهقاً جداً' },
            { left: 'running late', right: 'متأخر عن الموعد' },
            { left: 'fair game', right: 'متاح ومسموح للجميع' },
          ],
          explanation: 'تُضفي هذه التعبيرات طابعاً أمريكياً طبيعياً على حديثك.',
        },
      ],
      listen: [
        {
          id: 'b1-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع واختر النص المطابق:',
          audioPath: '/media/kitchen/B1-01.mp3',
          clipStart: 0,
          clipEnd: 4.3,
          options: [
            "Hey, you look beat. Aren't you supposed to cook dinner tonight?",
            "Before we stock up on groceries, let's check what's left in the cooler.",
            'Hey, is that leftover chicken in the cooler fair game?',
            'Go easy on the salt.',
          ],
          correctIndex: 0,
          explanation: 'بداية محادثة B1-01 حول تعب الزميل ومساعدته في دوره.',
        },
        {
          id: 'b1-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الصحيح:',
          audioPath: '/media/kitchen/B1-03.mp3',
          clipStart: 0,
          clipEnd: 4.3,
          options: [
            "We're running late! Do we have time to eat?",
            "Before we stock up on groceries, let's check what's left in the cooler.",
            "Hey, you look beat.",
            'Remember to plug in the heater.',
          ],
          correctIndex: 1,
          explanation: 'مراجعة محتويات الآيس بوكس قبل شراء البقالة (B1-03).',
        },
        {
          id: 'b1-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق:',
          audioPath: '/media/kitchen/B1-04.mp3',
          clipStart: 0,
          clipEnd: 4.8,
          options: [
            'Hey, is that leftover chicken in the cooler fair game?',
            "Hey, remember Abu Khaled is watching his blood pressure, so go easy on the salt.",
            "Aren't you supposed to cook dinner tonight?",
            "We're running late!",
          ],
          correctIndex: 0,
          explanation: 'السؤال بلطف عن بقايا الدجاج في الثلاجة (B1-04).',
        },
        {
          id: 'b1-ls-4',
          type: 'listening',
          prompt: 'استمع للمقطع وحدد النص الصحيح:',
          audioPath: '/media/kitchen/B1-05.mp3',
          clipStart: 0,
          clipEnd: 5.3,
          options: [
            "Hey, remember Abu Khaled is watching his blood pressure, so go easy on the salt.",
            "Let's check what's left in the cooler.",
            "Hey, you look beat.",
            'Is that leftover chicken fair game?',
          ],
          correctIndex: 0,
          explanation: 'مراعاة الحالة الصحية للزميل وتقليل الملح (B1-05).',
        },
      ],
    },
  },

  'camp-B2': {
    title: 'اختبر استيعابك — محور المطبخ (المستوى B2)',
    subtitle: 'مراجعة التفاوض اللبق والتنسيق حول الحساسية الغذائية وتقاسم المجهود',
    bank: {
      tf: [
        {
          id: 'b2-tf-1',
          type: 'true-false',
          prompt: 'عند وجود حساسية غذائية لدى أحد الزملاء، يصح استخدام تعبير "Let\'s play it safe" لفصل المكونات.',
          correctAnswer: true,
          explanation: 'play it safe يُعبر عن اختيار الحل الأكثر أماناً وتجنب أي مخاطرة غير ضرورية.',
        },
        {
          id: 'b2-tf-2',
          type: 'true-false',
          prompt: 'تعبير "piling up" في سياق الصحون يعني أنها نظيفة ومرتبة تماماً.',
          correctAnswer: false,
          explanation: 'piling up تعني تتراكم وتزداد كوماً فوق بعضها.',
        },
        {
          id: 'b2-tf-3',
          type: 'true-false',
          prompt: 'تعبير "a bit much" يُستخدم لوصف مجهود كبير أو مرهق بلباقة وهدوء.',
          correctAnswer: true,
          explanation: 'صيغة مهذبة لقول إن المهمة أصبحت أثقل من طاقة شخص واحد.',
        },
      ],
      mc: [
        {
          id: 'b2-mc-1',
          type: 'multiple-choice',
          prompt: 'ماذا يعني التعبير "pull one\'s weight" في العمل الجماعي بالمطبخ؟',
          options: ['رفع أكياس الأرز الثقيلة فقط', 'القيام بنصيبك العادل من المسؤولية والعمل', 'الاعتذار عن جميع الأدوار', 'قياس وزن المكونات بالميزان'],
          correctIndex: 1,
          explanation: 'يُستخدم للتأكيد على أن كل فرد يؤدي دوره الكامل بعدالة داخل المجموعة.',
        },
        {
          id: 'b2-mc-2',
          type: 'multiple-choice',
          prompt: 'ماذا يعني "We\'re short on fresh veggies"؟',
          options: ['الخضروات الطازجة لدينا قليلة أو ناقصة', 'نحتاج لتقطيع الخضروات قطعاً صغيرة', 'السوق قريب جداً', 'لدينا فائض كبير من الخضار'],
          correctIndex: 0,
          explanation: 'short on تعني ينقصنا أو الكمية غير كافية.',
        },
        {
          id: 'b2-mc-3',
          type: 'multiple-choice',
          prompt: 'ما معنى "meet halfway" في النقاش حول جدول الطبخ؟',
          options: ['مقابلة الزميل في الشارع', 'الاتفاق على حل وسط يرضي الطرفين', 'إلغاء الجدول تماماً', 'تغيير السكن'],
          correctIndex: 1,
          explanation: 'meet halfway تعبير تفاوضي لبق يعني التنازل المتبادل للوصول لاتفاق.',
        },
      ],
      match: [
        {
          id: 'b2-mt-1',
          type: 'matching',
          prompt: 'وصّل التعبير بمعناه العملي:',
          pairs: [
            { left: 'make do with', right: 'يتدبّر أمره بالموجود المتاح' },
            { left: 'play it safe', right: 'يتوخى الحذر (مثلاً عند الحساسية الغذائية)' },
            { left: 'meet halfway', right: 'يتفق الطرفان على حل وسط يرضي الجميع' },
          ],
          explanation: 'تعبيرات B2 تساعدك على حل الخلافات البسيطة والتفاوض بلباقة في السكن المشترك.',
        },
        {
          id: 'b2-mt-2',
          type: 'matching',
          prompt: 'وصّل العبارة بسياقها:',
          pairs: [
            { left: 'save us a ton of time', right: 'يوفر لنا وقتاً كبيراً' },
            { left: 'hate to bring this up', right: 'مقدمة لبقة لطرح موضوع حساس' },
            { left: 'severely allergic', right: 'يعاني من حساسية شديدة' },
          ],
          explanation: 'المقدمات المهذبة تصنع فرقاً كبيراً في حوارات المستوى فوق المتوسط.',
        },
      ],
      listen: [
        {
          id: 'b2-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع واختر النص المطابق:',
          audioPath: '/media/kitchen/B2-01.mp3',
          clipStart: 0,
          clipEnd: 3.5,
          options: [
            'Look, I hate to bring this up, but dirty pots are piling up in the basin again.',
            "If we prep the veggies at night, it'll save us a ton of time before lunch.",
            "Quick reminder: David is severely allergic to peanuts, so let's play it safe.",
            'Cooking for eight guys on a single heater is a bit much.',
          ],
          correctIndex: 0,
          explanation: 'افتتاحية لبقة جداً لمناقشة تراكم الأواني المتسخة (B2-01).',
        },
        {
          id: 'b2-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الصحيح:',
          audioPath: '/media/kitchen/B2-02.mp3',
          clipStart: 0,
          clipEnd: 4.5,
          options: [
            "We're short on fresh veggies, and nobody has time to walk to the canteen.",
            "If we prep the veggies at night, it'll save us a ton of time before lunch.",
            'Dirty pots are piling up in the basin again.',
            "Let's play it safe.",
          ],
          correctIndex: 1,
          explanation: 'اقتراح ذكي لتوفير الوقت بتجهيز الخضار ليلاً (B2-02).',
        },
        {
          id: 'b2-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق للمقطع:',
          audioPath: '/media/kitchen/B2-04.mp3',
          clipStart: 0,
          clipEnd: 5.6,
          options: [
            'Cooking for eight guys on a single heater and cleaning up solo is a bit much.',
            "Quick reminder: David is severely allergic to peanuts, so let's play it safe.",
            'If we prep the veggies at night, it saves time.',
            "We're short on fresh veggies.",
          ],
          correctIndex: 1,
          explanation: 'تذكير مهم بالحساسية من الفول السوداني (B2-04).',
        },
        {
          id: 'b2-ls-4',
          type: 'listening',
          prompt: 'استمع ثم حدد الجملة الصحيحة:',
          audioPath: '/media/kitchen/B2-05.mp3',
          clipStart: 0,
          clipEnd: 4.4,
          options: [
            'Dirty pots are piling up again.',
            'Cooking for eight guys on a single heater and cleaning up solo is a bit much.',
            'David is allergic to peanuts.',
            "Let's prep the veggies at night.",
          ],
          correctIndex: 1,
          explanation: 'التعبير بلباقة عن ثقل العبء عند العمل منفرداً (B2-05).',
        },
      ],
    },
  },

  'camp-C1': {
    title: 'اختبر استيعابك — محور المطبخ (المستوى C1)',
    subtitle: 'راجع التعبيرات الودودة لمعالجة السهو وإدارة ضغط الوجبات',
    bank: {
      tf: [
        {
          id: 'c1-tf-1',
          type: 'true-false',
          prompt: 'عبارة "It completely slipped my mind" تعني أنك تذكرت الموعد بدقة مسبقاً.',
          correctAnswer: false,
          explanation: 'المعنى العكسي هو الصحيح: تعني أن الأمر غاب تماماً عن ذهنك دون قصد.',
        },
        {
          id: 'c1-tf-2',
          type: 'true-false',
          prompt: 'تعبير "on short notice" يعني دون إشعار مسبق أو في وقت ضيق جداً.',
          correctAnswer: true,
          explanation: 'مثال: feeding twelve on short notice أي تجهيز طعام لـ 12 شخصاً دون سابق إنذار.',
        },
        {
          id: 'c1-tf-3',
          type: 'true-false',
          prompt: 'تعبير "seen better days" يُستخدم للدعابة اللطيفة عندما يكون الشيء قديماً أو مهترئاً.',
          correctAnswer: true,
          explanation: 'بدلاً من القول المباشر «متهالك»، يقول الأمريكيون it has seen better days.',
        },
      ],
      mc: [
        {
          id: 'c1-mc-1',
          type: 'multiple-choice',
          prompt: 'عندما يضيق الوقت وتحتاج مساعدة كل الموجودين في المطبخ معاً، تقول:',
          options: ['It is a clean sweep.', 'We need all hands on deck!', 'Cut me some slack.', 'It slipped my mind.'],
          correctIndex: 1,
          explanation: 'all hands on deck يُستخدم لطلب تضافر جهود الجميع بسرعة في اللحظات المزدحمة.',
        },
        {
          id: 'c1-mc-2',
          type: 'multiple-choice',
          prompt: 'ما معنى "a total bottleneck" في الساعة 6:30 صباحاً حول السخان؟',
          options: ['زجاجة مياه فارغة', 'اختناق وزحام شديد يعطّل الحركة', 'هدوء تام في المطبخ', 'انتهاء الغاز'],
          correctIndex: 1,
          explanation: 'bottleneck (عنق الزجاجة) يُطلق على نقطة الازدحام التي تبطئ الجميع.',
        },
        {
          id: 'c1-mc-3',
          type: 'multiple-choice',
          prompt: 'ماذا يُقصد بـ "picky eaters"؟',
          options: ['أشخاص يأكلون كل شيء بسرعة', 'أشخاص يصعب إرضاؤهم في الطعام وينتقون ما يأكلون', 'طباخون محترفون', 'العمال المسؤولون عن التنظيف'],
          correctIndex: 1,
          explanation: 'picky eater يعني شخص انتقائي أو صعب الإرضاء في أصناف الأكل.',
        },
      ],
      match: [
        {
          id: 'c1-mt-1',
          type: 'matching',
          prompt: 'وصّل كل تعبير متقدم بمعناه الدقيق:',
          pairs: [
            { left: 'slip my mind', right: 'غاب عن بالي / نسيته سهواً' },
            { left: 'cut some slack', right: 'يتساهل قليلاً ويقدر ظرف الزميل' },
            { left: 'all hands on deck', right: 'تعاون الجميع معاً في وقت الضغط' },
            { left: 'clean sweep', right: 'تنظيف وترتيب شامل وكامل' },
          ],
          explanation: 'تجمع تعبيرات C1 بين اللباقة وروح الفريق والقدرة على احتواء المواقف الضاغطة.',
        },
        {
          id: 'c1-mt-2',
          type: 'matching',
          prompt: 'وصّل التعبير بدلالته في C1:',
          pairs: [
            { left: 'on short notice', right: 'دون ترتيب مسبق وبوقت ضيق' },
            { left: 'seen better days', right: 'قديم أو مستهلك بأسلوب لطيف' },
            { left: 'bottleneck', right: 'زحام وتكدس عند نقطة واحدة' },
          ],
          explanation: 'تساعدك هذه التعبيرات على التعبير الدقيق بأسلوب عفوي ومرن.',
        },
      ],
      listen: [
        {
          id: 'c1-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع واختر النص المطابق:',
          audioPath: '/media/kitchen/C1-01.mp3',
          clipStart: 0,
          clipEnd: 4.9,
          options: [
            'Shoot, was I supposed to do the breakfast cleanup and refill the water jugs? It completely slipped my mind.',
            'Bad news—the guys from the next room are joining us for lunch.',
            'Half the containers at the bottom of the ice box have seen better days.',
            'Six-thirty AM is always a total bottleneck.',
          ],
          correctIndex: 0,
          explanation: 'الاعتراف بالسهو بأسلوب ودي وطبيعي (C1-01).',
        },
        {
          id: 'c1-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الصحيح:',
          audioPath: '/media/kitchen/C1-02.mp3',
          clipStart: 0,
          clipEnd: 4.8,
          options: [
            "Between the older guys watching their diet and a few picky eaters, cooking one fixed dish is tough.",
            "Bad news—the guys from the next room are joining us for lunch, so we're feeding twelve on short notice.",
            'It completely slipped my mind.',
            'Six-thirty AM is always a total bottleneck.',
          ],
          correctIndex: 1,
          explanation: 'إدارة ضيوف مفاجئين وزيادة العدد في اللحظة الأخيرة (C1-02).',
        },
        {
          id: 'c1-ls-3',
          type: 'listening',
          prompt: 'استمع ثم اختر النص المطابق:',
          audioPath: '/media/kitchen/C1-04.mp3',
          clipStart: 0,
          clipEnd: 4.0,
          options: [
            'Half the containers have seen better days.',
            'Between the older guys watching their diet and a few picky eaters, cooking one fixed dish is tough.',
            'Six-thirty AM is always a total bottleneck.',
            'All hands on deck!',
          ],
          correctIndex: 1,
          explanation: 'التوفيق بين الأنظمة الغذائية المختلفة والأذواق الانتقائية (C1-04).',
        },
        {
          id: 'c1-ls-4',
          type: 'listening',
          prompt: 'استمع وحدد النص الذي سمعته:',
          audioPath: '/media/kitchen/C1-05.mp3',
          clipStart: 0,
          clipEnd: 4.7,
          options: [
            'Six-thirty AM is always a total bottleneck around the heating stone and tea kettle.',
            'It completely slipped my mind.',
            "We're feeding twelve on short notice.",
            'Clean sweep!',
          ],
          correctIndex: 0,
          explanation: 'وصف ازدحام الصباح حول السخان والغلاية (C1-05).',
        },
      ],
    },
  },

  'camp-C2': {
    title: 'اختبر استيعابك — محور المطبخ (المستوى C2)',
    subtitle: 'إتقان التعبيرات الأمريكية الأصيلة والارتجال الذكي عند الطوارئ',
    bank: {
      tf: [
        {
          id: 'c2-tf-1',
          type: 'true-false',
          prompt: 'تعبير "I call dibs on the last seat" يعني التنازل عن المقعد الأخير للآخرين.',
          correctAnswer: false,
          explanation: 'call dibs يعني أنك أعلنت حقك أو حجزك المسبق لهذا الشيء أو المهمة قبل غيرك.',
        },
        {
          id: 'c2-tf-2',
          type: 'true-false',
          prompt: 'وصف المطبخ بأنه "spic and span" يعني أنه نظيف جداً ويلمع من الترتيب.',
          correctAnswer: true,
          explanation: 'spic and span تعبير أصيل يُستخدم للنظافة الفائقة.',
        },
        {
          id: 'c2-tf-3',
          type: 'true-false',
          prompt: 'عبارة "err on the side of caution" تعني المخاطرة وتجاهل الاحتياطات.',
          correctAnswer: false,
          explanation: 'المعنى العكسي: تعني تفضيل الحذر والأمان لتفادي أي خطأ محتمل.',
        },
      ],
      mc: [
        {
          id: 'c2-mc-1',
          type: 'multiple-choice',
          prompt: 'ما معنى تعبير "wing it" عندما تنقص بعض مكونات الوصفة؟',
          options: ['إلغاء الوجبة تماماً', 'الارتجال والتصرف بمرونة دون خطة جاهزة', 'الذهاب لشراء أجنحة دجاج', 'ترك المطبخ دون تنظيف'],
          correctIndex: 1,
          explanation: 'wing it تعبير أمريكي شائع جداً يعني الارتجال وإنجاز المهمة بمرونة حسب المتاح.',
        },
        {
          id: 'c2-mc-2',
          type: 'multiple-choice',
          prompt: 'ماذا يعني تعبير "Gotta hand it to us"?',
          options: ['لا بد أن نعترف لأنفسنا بالفضل والتقدير على ما أنجزناه', 'أعطني الطبق من فضلك', 'انتهى وقت الراحة', 'نحتاج لغسل الأيدي'],
          correctIndex: 0,
          explanation: 'hand it to someone تعني الاعتراف الصادق ببراعته ومجهوده.',
        },
        {
          id: 'c2-mc-3',
          type: 'multiple-choice',
          prompt: 'ما معنى أن قاع الصلصة "scorched" على السخان؟',
          options: ['برد تماماً', 'تلسّع أو شاط بسبب شدة الحرارة', 'أصبح حلواً', 'تجمّد'],
          correctIndex: 1,
          explanation: 'scorch يعني احتراق سطحي / تشييط الطعام بسبب حرارة زائدة.',
        },
      ],
      match: [
        {
          id: 'c2-mt-1',
          type: 'matching',
          prompt: 'وصّل كل تعبير اصطلاحي بدلالته:',
          pairs: [
            { left: 'firing on all cylinders', right: 'العمل بأقصى كفاءة وتناغم كامل' },
            { left: 'call dibs', right: 'حجز شيء أو مهمة لنفسك أولاً' },
            { left: 'bear the brunt', right: 'تحمّل العبء الأكبر من الموقف الصعب' },
          ],
          explanation: 'استخدام هذه التعبيرات في موضعها الطبيعي يرفع طلاقتك لمستوى المتحدث الأصيل.',
        },
        {
          id: 'c2-mt-2',
          type: 'matching',
          prompt: 'وصّل كل تعبير متقدم بمعناه السياقي:',
          pairs: [
            { left: 'spic and span', right: 'نظيف تماماً ويلمع' },
            { left: 'err on the side of caution', right: 'تفضيل جانب الحذر والأمان' },
            { left: 'gotta hand it to us', right: 'يستحق الاعتراف والتقدير' },
          ],
          explanation: 'إتقان هذه اللطائف اللغوية يميز المتحدث المتقدم في المواقف الحية.',
        },
      ],
      listen: [
        {
          id: 'c2-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع واختر النص المطابق:',
          audioPath: '/media/kitchen/C2-01.mp3',
          clipStart: 0,
          clipEnd: 5.0,
          options: [
            "Gotta hand it to us—the room's cooking rotation is finally firing on all cylinders.",
            "Heads-up—I'm calling dibs on the last bottle of cold mineral water.",
            "The coil ran too hot and the bottom of the sauce scorched.",
            'Our corner is officially spic and span.',
          ],
          correctIndex: 0,
          explanation: 'إشادة ودودة بتناغم جدول الطبخ بأعلى كفاءة (C2-01).',
        },
        {
          id: 'c2-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع القصير واختر النص الصحيح:',
          audioPath: '/media/kitchen/C2-02.mp3',
          clipStart: 0,
          clipEnd: 2.1,
          options: [
            "I'm calling dibs on the last bottle.",
            "Don't panic, but the coil ran too hot while I stepped out, and the bottom of the sauce scorched.",
            'Our corner is officially spic and span.',
            'We are firing on all cylinders.',
          ],
          correctIndex: 1,
          explanation: 'الإبلاغ الهادئ عن تشييط الصلصة بسبب حرارة السخان (C2-02).',
        },
        {
          id: 'c2-ls-3',
          type: 'listening',
          prompt: 'استمع واختر النص المطابق للمقطع:',
          audioPath: '/media/kitchen/C2-03.mp3',
          clipStart: 0,
          clipEnd: 4.2,
          options: [
            "I'd rather err on the side of caution with the menu.",
            "Heads-up—I'm calling dibs on the last bottle of cold mineral water in the ice box for my shift.",
            'The cooking rotation is firing on all cylinders.',
            "Alright, the coil's unplugged.",
          ],
          correctIndex: 1,
          explanation: 'استخدام تعبير call dibs لحجز آخر زجاجة مياه باردة (C2-03).',
        },
        {
          id: 'c2-ls-4',
          type: 'listening',
          prompt: 'استمع ثم حدد الجملة الصحيحة:',
          audioPath: '/media/kitchen/C2-04.mp3',
          clipStart: 0,
          clipEnd: 4.4,
          options: [
            "Since we have older guys and younger guys sharing the room, I'd rather err on the side of caution with the menu.",
            "Don't panic, the sauce scorched.",
            'Our corner is officially spic and span.',
            'I am calling dibs on the water.',
          ],
          correctIndex: 0,
          explanation: 'اختيار الحذر في القائمة مراعاة لاختلاف الأعمار (C2-04).',
        },
        {
          id: 'c2-ls-5',
          type: 'listening',
          prompt: 'استمع واختر النص الصحيح:',
          audioPath: '/media/kitchen/C2-05.mp3',
          clipStart: 0,
          clipEnd: 2.5,
          options: [
            'The cooking rotation is firing on all cylinders.',
            "Alright, the coil's unplugged, water jugs are topped off, and our corner is officially spic and span.",
            "I'm calling dibs on the last bottle.",
            'The sauce scorched.',
          ],
          correctIndex: 1,
          explanation: 'تأكيد إتمام جميع خطوات النظافة والأمان في المطبخ (C2-05).',
        },
      ],
    },
  },

  // ================= COURSE 3: POLITICAL & ECONOMIC TERMINOLOGY =================
  'political-economy-unit1': {
    title: 'اختبر استيعابك — المصطلحات السياسية والاقتصادية (الوحدة الأولى)',
    subtitle: '5 نماذج متجددة تشمل المصطلحات الخمسة ومشتقات التقارير الدولية والاستماع الصوتي',
    bank: {
      tf: [
        {
          id: 'pe-tf-1',
          type: 'true-false',
          prompt: 'وقف إطلاق النار (Ceasefire) يعني بالضرورة التوصل إلى سلام دائم ونهائي بين الأطراف.',
          correctAnswer: false,
          explanation: 'خطأ: هو تعليق مؤقت للقتال (temporary suspension of fighting) وليس بالضرورة permanent peace.',
        },
        {
          id: 'pe-tf-2',
          type: 'true-false',
          prompt: 'في التقارير الرسمية، يُستخدم حرف الجر with مع كلمة compliance فنقول compliance with peace deals.',
          correctAnswer: true,
          explanation: 'صحيح: التركيب المهني المعتمد دولياً هو comply with / compliance with.',
        },
        {
          id: 'pe-tf-3',
          type: 'true-false',
          prompt: 'في الوساطة (Mediation)، يفرض الطرف الثالث المحايد حلاً ملزماً على الطرفين بالقوة.',
          correctAnswer: false,
          explanation: 'خطأ: الوسيط يسهّل التواصل للوصول إلى حل وسط دون فرض حل (without imposing a solution).',
        },
        {
          id: 'pe-tf-4',
          type: 'true-false',
          prompt: 'في كلمة mechanism يقع الاستريس على المقطع الأول MEK-a-ni-zm وتُنطق ch كحرف k.',
          correctAnswer: true,
          explanation: 'صحيح: تُنطق /ˈmek.ə.nɪ.zəm/ بالاستريس على المقطع الأول وصوت k.',
        },
        {
          id: 'pe-tf-5',
          type: 'true-false',
          prompt: 'من أمثلة إجراءات بناء الثقة (CBMs): انسحاب القوات وتبادل المعلومات وإنشاء الخطوط الساخنة.',
          correctAnswer: true,
          explanation: 'صحيح: troop withdrawal, sharing information, establishing hotlines.',
        },
      ],
      mc: [
        {
          id: 'pe-mc-1',
          type: 'multiple-choice',
          prompt: 'ما معنى المصطلح الاقتصادي "fiscal consolidation" في التقارير الدولية؟',
          options: [
            'الضبط والإصلاح المالي لتقليل العجز وترسيخ الاستقرار',
            'فرض حظر تجاري شامل',
            'سحب السفراء من القمة',
            'تأجيل المفاوضات لأجل غير مسمى',
          ],
          correctIndex: 0,
          explanation: 'تأتي consolidation من consolidate وتعني التوحيد أو الترسيخ، واقتصادياً الضبط المالي.',
        },
        {
          id: 'pe-mc-2',
          type: 'multiple-choice',
          prompt: 'في عنوان خبر: "The leak could compromise national security"، ما معنى compromise؟',
          options: [
            'يقدّم حلاً وسطاً عادلاً',
            'يعرّض الأمن القومي للخطر أو يُضعفه',
            'يعزز التعاون الإنساني',
            'يؤسس خطاً ساخناً مباشراً',
          ],
          correctIndex: 1,
          explanation: 'لكلمة compromise معنيان؛ في السياسة والتقارير الأمنية قد تعني يُضعف أو يعرّض للخطر.',
        },
        {
          id: 'pe-mc-3',
          type: 'multiple-choice',
          prompt: 'أي من المشتقات التالية يعني "غير قابل للتفاوض"؟',
          options: ['negotiator', 'negotiations', 'non-negotiable', 'negotiate'],
          correctIndex: 2,
          explanation: 'negotiable تعني قابل للتفاوض، وإضافة non- تعطي العكس: non-negotiable.',
        },
        {
          id: 'pe-mc-4',
          type: 'multiple-choice',
          prompt: 'ما الترجمة الأدق لعبارة "unverified reports" في الأخبار العاجلة؟',
          options: [
            'قرارات رسمية ملزمة',
            'تقارير لم يتم التحقق من صحتها',
            'مفاوضات رفيعة المستوى',
            'مساعدات إنسانية عاجلة',
          ],
          correctIndex: 1,
          explanation: 'unverified صفة من verify وتعني غير مُتحقَّق منه أو غير مؤكّد.',
        },
        {
          id: 'pe-mc-5',
          type: 'multiple-choice',
          prompt: 'كيف يُقرأ الاستريس في كلمة conflict عندما تكون اسماً (نزاع) في عبارة "end conflict"؟',
          options: [
            'على المقطع الأول: CON-flict',
            'على المقطع الثاني: con-FLICT',
            'بدون استريس على أي مقطع',
            'تُحذف الـ t في آخرها',
          ],
          correctIndex: 0,
          explanation: 'CON-flict اسم بمعنى نزاع، بينما con-FLICT فعل بمعنى يتعارض.',
        },
      ],
      match: [
        {
          id: 'pe-mat-1',
          type: 'matching',
          prompt: 'طابق المصطلح الإنجليزي بمعناه العربي الدقيق:',
          pairs: [
            { left: 'Ceasefire', right: 'وقف إطلاق النار' },
            { left: 'Peace summit', right: 'قمة للسلام' },
            { left: 'Mediation', right: 'وساطة' },
            { left: 'Verification mechanism', right: 'آلية للتحقق' },
          ],
          explanation: 'هذه هي المصطلحات الأساسية الأولى في مسرد السياسة والاقتصاد.',
        },
        {
          id: 'pe-mat-2',
          type: 'matching',
          prompt: 'طابق عبارات إجراءات بناء الثقة (CBMs) بمعناها:',
          pairs: [
            { left: 'Troop withdrawal', right: 'انسحاب القوات' },
            { left: 'Sharing information', right: 'تبادل المعلومات' },
            { left: 'Establishing hotlines', right: 'إنشاء خطوط ساخنة' },
            { left: 'Reduce mistrust', right: 'تقليل عدم الثقة' },
          ],
          explanation: 'جميعها أمثلة عملية مأخوذة من تعريف CBMs.',
        },
        {
          id: 'pe-mat-3',
          type: 'matching',
          prompt: 'طابق المشتق الإنجليزي بدوره المهني:',
          pairs: [
            { left: 'Senior officials', right: 'كبار المسؤولين' },
            { left: 'Consumer confidence', right: 'ثقة المستهلك' },
            { left: 'Regulatory compliance', right: 'الامتثال التنظيمي' },
            { left: 'Cash withdrawal', right: 'سحب نقدي' },
          ],
          explanation: 'مشتقات تتكرر بكثرة في التقارير السياسية والاقتصادية معاً.',
        },
        {
          id: 'pe-mat-4',
          type: 'matching',
          prompt: 'طابق كل كلمة بالتركيب الصحيح:',
          pairs: [
            { left: 'Call for', right: 'a ceasefire' },
            { left: 'Reach', right: 'a compromise' },
            { left: 'Comply', right: 'with UN resolutions' },
            { left: 'Consolidate', right: 'existing agreements' },
          ],
          explanation: 'المتلازمات اللفظية (collocations) ترفع دقة أسلوبك الصحفي والدبلوماسي.',
        },
        {
          id: 'pe-mat-5',
          type: 'matching',
          prompt: 'طابق الكلمات المتشابهة في النطق أو المعنى:',
          pairs: [
            { left: 'Mediation', right: 'وساطة' },
            { left: 'Meditation', right: 'تأمّل' },
            { left: 'Confidence', right: 'ثقة' },
            { left: 'Confidential', right: 'سرّي' },
          ],
          explanation: 'الانتباه للفروق الصغيرة يمنع أخطاء فادحة في المؤتمرات الرسمية.',
        },
      ],
      listen: [
        {
          id: 'pe-ls-1',
          type: 'listening',
          prompt: 'استمع للمقطع وحدد المصطلح المذكور في البداية:',
          audioPath: '/media/political-economy/unit1-full.mp3',
          clipStart: 0,
          clipEnd: 7.5,
          options: ['Ceasefire', 'Mediation', 'Peace summit', 'Verification mechanism'],
          correctIndex: 0,
          explanation: 'يبدأ التسجيل بقراءة متأنية لمصطلح Ceasefire (وقف إطلاق النار).',
        },
        {
          id: 'pe-ls-2',
          type: 'listening',
          prompt: 'استمع للمقطع وحدد المصطلح الذي يُقرأ الآن:',
          audioPath: '/media/political-economy/unit1-full.mp3',
          clipStart: 137.75,
          clipEnd: 145.5,
          options: ['Confidence-building measures', 'Peace summit', 'Ceasefire', 'Mediation'],
          correctIndex: 1,
          explanation: 'المقطع يقرأ المصطلح الثاني: Peace summit (قمة للسلام).',
        },
        {
          id: 'pe-ls-3',
          type: 'listening',
          prompt: 'استمع للمقطع وحدد المصطلح الذي يُقرأ الآن:',
          audioPath: '/media/political-economy/unit1-full.mp3',
          clipStart: 284.18,
          clipEnd: 291.5,
          options: ['Peace summit', 'Verification mechanism', 'Mediation', 'Ceasefire'],
          correctIndex: 2,
          explanation: 'المقطع يقرأ المصطلح الثالث: Mediation (وساطة).',
        },
        {
          id: 'pe-ls-4',
          type: 'listening',
          prompt: 'استمع للمقطع وحدد المصطلح الذي يُقرأ الآن:',
          audioPath: '/media/political-economy/unit1-full.mp3',
          clipStart: 309.28,
          clipEnd: 318.0,
          options: [
            'Ceasefire',
            'Mediation',
            'Verification mechanism',
            'Confidence-building measures (CBMs)',
          ],
          correctIndex: 3,
          explanation: 'المقطع يقرأ المصطلح الرابع: Confidence-building measures (CBMs).',
        },
        {
          id: 'pe-ls-5',
          type: 'listening',
          prompt: 'استمع للمقطع وحدد المصطلح الذي يُقرأ الآن:',
          audioPath: '/media/political-economy/unit1-full.mp3',
          clipStart: 336.53,
          clipEnd: 345.0,
          options: ['Verification mechanism', 'Peace summit', 'Ceasefire', 'CBMs'],
          correctIndex: 0,
          explanation: 'المقطع يقرأ المصطلح الخامس: Verification mechanism (آلية للتحقق).',
        },
      ],
    },
  },
};

export const MODULE_QUIZZES: Record<string, ModuleQuiz> = Object.fromEntries(
  Object.entries(QUIZ_BANKS).map(([id, entry]) => [
    id,
    {
      id,
      title: entry.title,
      subtitle: entry.subtitle,
      forms: buildFiveForms(entry.bank),
    },
  ])
);
