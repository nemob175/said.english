import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const OUT_DIR = path.resolve('public/media/political-economy');
const TMP_DIR = path.resolve('/tmp/pol_econ_grammar');
const RAW_BATCH = path.join(TMP_DIR, 'batch_all_raw.wav');
const STD_BATCH = path.join(TMP_DIR, 'batch_all_std.wav');

const STRUCTURE_MP3 = path.join(OUT_DIR, 'grammar-sentence-structure-full.mp3');
const SVA_MP3 = path.join(OUT_DIR, 'grammar-sva-full.mp3');
const TIMINGS_PATH = path.resolve('src/data/politicalEconomyGrammarTimings.json');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is missing');
  process.exit(1);
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// Single-request master script covering the last TWO lessons in the Politics course:
// Lesson 1: Sentence Structure (تركيب وبناء الجملة)
// Lesson 2: Subject-Verb Agreement (توافق الفعل مع الفاعل - Rules 1 to 10)
// Emphasizing verbatim English rules/examples + Arabic translations + special connector usages.
export const GRAMMAR_BLOCKS = [
  // ==================== LESSON 1: SENTENCE STRUCTURE ====================
  {
    key: 'ss-intro',
    lesson: 'structure',
    titleAr: 'مقدمة بناء الجملة والعناصر الأساسية وأنواع الجمل',
    text: `أهلاً بيك يا بطل في آخر درسين في كورس المصطلحات والكتابة السياسية: Lesson one, Sentence Structure، يعني تركيب وبناء الجملة. وLesson two, Subject-Verb Agreement، يعني توافق الفعل مع الفاعل.

نبدأ بهدوء بالدرس الأول: Sentence Structure — بناء الجملة.
المقدمة بتقول: Sentence structure is how all the parts of a sentence fit together. يعني بناء الجملة هو الطريقة التي تترابط وتنسجم بها جميع أجزاء الجملة معاً.
If you want to make more advanced and interesting sentences, you first have to understand how sentence structure works. إذا أردت أن تكتب جملاً أكثر تقدماً وتشويقاً، فعليك أولاً أن تفهم كيف يعمل بناء الجملة.

طيب What is sentence structure؟
Sentence structure is the order of all the parts in a sentence: subject, predicate, objects, phrases, punctuation, etc.
الترجمة: بناء الجملة هو ترتيب كل أجزاء الجملة: الفاعل، المسند أو الخبر، المفعول به، العبارات، علامات الترقيم، وغيرها.
It deals a lot with independent and dependent clauses and how they combine. وهي تتعامل كثيراً مع الجمل المستقلة والتابعة وكيفية ربطها معاً.

عناصر أي جملة إنجليزية اتنين: Subject الفاعل، وPredicate المسند — يعني كل ما يُنسب للفاعل بعده ويحتوي على فعل.
What is a predicate? The part of a sentence or clause containing a verb and stating something about the subject. الجزء الذي يحتوي على فعل ويخبرنا بشيء عن الفاعل.
It always contains a verb and expresses an action, state of being, or condition. يحتوي دائماً على فعل ويعبّر عن حدث، أو حالة وجود، أو وضع معين.
الخلاصة: Subject is who or what the sentence is about — من أو ما تدور حوله الجملة. Predicate is what the subject does, experiences, or is — ما يفعله الفاعل أو يمر به أو يكونه.
مثال بسيط: Mary plays tennis. ماري تلعب التنس. Mary هي الـ Subject، وplays tennis هو الـ Predicate.

وأنواع الجمل أربعة:
1. Simple sentence — الجملة البسيطة.
2. Compound sentence — الجملة المركّبة العطفية.
3. Complex sentence — الجملة المعقّدة.
4. Compound-complex sentence — الجملة المركّبة المعقّدة.`,
  },
  {
    key: 'ss-simple',
    lesson: 'structure',
    titleAr: 'النوع الأول: الجملة البسيطة (Simple Sentence) وقوالبها الثلاثة',
    text: `ندخل في أول نوع: Simple Sentence — الجملة البسيطة.
A simple sentence has at least one subject and one predicate. تحتوي على فاعل واحد ومسند واحد على الأقل.
مثال الورقة: We went yesterday. ذهبنا أمس. We هو الفاعل البسيط Simple subject، وwent yesterday هو المسند الكامل Complete predicate.

وخد بالك من التلات قوالب أو صيغ للجملة البسيطة:
واحد: One subject plus one predicate — فاعل واحد مع مسند واحد: Mary plays tennis. ماري تلعب التنس.
اتنين: Compound subject plus one predicate — فاعل مركّب مع مسند واحد: Mary and John play tennis. ماري وجون يلعبان التنس.
تلاتة: Compound subject plus compound predicate — فاعل مركّب مع مسند مركّب: Mary and John play tennis and swim. ماري وجون يلعبان التنس ويسبحان.
كل التلاتة دول Simple sentences لأن الفكرة واحدة مستقلة!`,
  },
  {
    key: 'ss-compound-fanboys',
    lesson: 'structure',
    titleAr: 'الجملة المركّبة (Compound) وحروف العطف FANBOYS واستعمالاتها المهمة',
    text: `تاني نوع: Compound Sentence — الجملة المركّبة العطفية.
A compound sentence is made up of two or more independent clauses joined together. تتكوّن من جملتين مستقلتين أو أكثر مربوطتين معاً.
يعني إيه Independent clause؟ A complete thought that has its own subject and verb and could stand alone as a simple sentence. فكرة مكتملة لها فاعلها وفعلها وتقدر تقف لوحدها كجملة بسيطة.
مثال الورقة: We went to San Juan, and most of us danced all night. ذهبنا إلى سان خوان، ورقص معظمنا طوال الليل.

بنربط الجملتين المستقلتين بتلات طرق:
a. Coordinating conjunctions — حروف العطف.
b. Conjunctive adverbs — ظروف الربط الوصلية.
c. Semicolon — الفاصلة المنقوطة.

أول طريقة: Coordinating Conjunctions أو كلمة FANBOYS:
القاعدة: نحط فاصلة comma وبعدها حرف العطف: For, And, Nor, But, Or, Yet, So.
ونترجم كل رابط ونقف بسرعة عند اللي ليه استعمال خاص مهم جداً!
For — هنا معناها لأن! خد بالك، مش حرف الجر "من أجل"، لكنها رابط سببي في وسط الجملة. المثال: I wanted to go for a walk, for the weather was pleasant. أردت أن أخرج للمشي، لأن الطقس كان لطيفاً.
And — يعني و، للإضافة. المثال: She cooked dinner, and he washed the dishes. هي طهت العشاء، وهو غسل الأطباق.
Nor — يعني ولا! وده رابط مهم جداً لأن بعده بيحصل انقلاب وتقديم للفعل المساعد على الفاعل زي السؤال! شوف المثال: He does not like coffee, nor does he drink tea. هو لا يحب القهوة، ولا يشرب الشاي. شوفت؟ قلنا nor does he drink مش nor he drinks!
But — يعني لكن، للاستدراك والتناقض. المثال: I called her twice, but she did not answer. اتصلت بها مرتين، لكنها لم ترد.
Or — يعني أو، للاختيار. مثال سريع: Study now, or you will miss the deadline. ذاكر الآن، أو ستفوتك المهلة.
Yet — رابط خاص مهم! كحرف عطف معناها ومع ذلك أو لكن في سياق رسمي، مش بمعنى "بعد" بتاعة المضارع التام! مثال: The plan was risky, yet the leaders approved it. كانت الخطة محفوفة بالمخاطر، ومع ذلك وافق عليها القادة.
So — يعني لذلك أو لذا، للنتيجة. مثال: It rained heavily, so the meeting was delayed. أمطرت بغزارة، لذلك تأجل الاجتماع.`,
  },
  {
    key: 'ss-compound-adverbs',
    lesson: 'structure',
    titleAr: 'ظروف الربط (Conjunctive Adverbs) والفاصلة المنقوطة (Semicolons)',
    text: `تاني طريقة لربط الجملتين المستقلتين: Conjunctive Adverbs — ظروف الربط مع فاصلة منقوطة semicolon قبلها، وفاصلة comma بعدها.
نترجم أشهرهم من الورقة:
however — ومع ذلك.
therefore — لذلك أو بناءً على ذلك.
meanwhile — في الأثناء أو في الوقت نفسه.
moreover — علاوة على ذلك أو فضلاً عن ذلك.
otherwise — وإلا أو بخلاف ذلك.

أمثلة الورقة:
The traffic was terrible; however, we arrived on time. كانت حركة المرور فظيعة؛ ومع ذلك، وصلنا في الوقت المحدد.
She studied every night; therefore, she passed the exam easily. كانت تذاكر كل ليلة؛ لذلك، اجتازت الامتحان بسهولة.

وملحوظة مهمة: هذه الظروف بتتسمى floating adverbs يعني ظروف عائمة أو متحركة، لأن مكانها مرن: تقدر تيجي في أول الجملة، أو في وسطها بين فاصلتين، أو في آخرها! مثلاً: However, we arrived on time. أو We arrived on time, however.

تالت طريقة: Semicolons — الفاصلة المنقوطة فقط بدون رابط، لما الجملتين يكونوا مرتبطين جداً في المعنى.
مثال واحد: The storm passed quickly; the skies cleared within an hour. مرّت العاصفة بسرعة؛ وصفت السماء خلال ساعة.
مثال اتنين: Some people prefer the beach; others love the mountains. يفضّل البعض الشاطئ؛ ويحب آخرون الجبال.`,
  },
  {
    key: 'ss-complex',
    lesson: 'structure',
    titleAr: 'الجملة المعقّدة (Complex) وأدوات الربط التابعة واستعمالاتها الخاصة',
    text: `تالت نوع: Complex Sentence — الجملة المعقّدة.
بتتكوّن من جملتين: واحدة مستقلة independent clause تقدر تقف لوحدها، والتانية تابعة dependent clause لا تقدر تقف لوحدها، وبيربطها أداة ربط تابعة subordinating conjunction.
مثال الورقة: Since my boyfriend and I wanted to have fun, we went to San Juan yesterday. لأن صديقي وأنا أردنا أن نستمتع، ذهبنا إلى سان خوان أمس.

قائمة أشهر أدوات الربط التابعة من الورقة مع ترجمتها:
after بعد، although رغم أن، as بينما أو لأن، because لأن، before قبل، how كيف، if إذا أو لو، once بمجرد أن، since لأن أو منذ، than من، that أن، though رغم أن، till وuntil حتى، when عندما، where حيث، whether سواء، while بينما أو في حين أن.

وتعال نعرّج بسرعة على أهم الروابط ذات الاستعمال المزدوج أو الخاص:
أولاً since: هنا معناها لأن مش منذ! مثل: Since we wanted to have fun, we went out.
ثانياً once: كأداة ربط زمنية معناها بمجرد أن، مش "مرة واحدة"! مثال: Once the agreement is signed, aid will enter. بمجرد توقيع الاتفاق، ستدخل المساعدات.
ثالثاً while: قد تعني بينما للزمن، أو في حين أن للمقارنة والتناقض. مثال: While some states agreed, others rejected the draft. في حين وافقت بعض الدول، رفضت أخرى المسودة.
رابعاً whether: معناها سواء... أو، وهي رسمية للبدائل. مثال: Whether you agree or not, the law applies. سواء وافقت أم لا، فالقانون يُطبَّق.

وقاعدة الفاصلة الذهبية:
لو بدأت بالجملة التابعة، الفاصلة واجبة! المثال: Even though Bob is ugly, he is very popular. رغم أن بوب قبيح، فهو محبوب جداً.
لو بدأت بالجملة المستقلة، لا نضع فاصلة! المثال: Bob is popular even though he is ugly. بوب محبوب رغم أنه قبيح.`,
  },
  {
    key: 'ss-compound-complex',
    lesson: 'structure',
    titleAr: 'الجملة المركّبة المعقّدة (Compound-Complex) وحل تمارين الدرس الأول',
    text: `رابع نوع: Compound-Complex Sentence — الجملة المركّبة المعقّدة.
فيها أكتر من جملة مستقلة واحدة، وعلى الأقل جملة تابعة واحدة، وتجمع بين أدوات الربط التابعة والعطفية.
مثال الورقة: Since we wanted to have fun, my boyfriend and I went to San Juan yesterday, and we danced all night.
الترجمة: لأننا أردنا أن نستمتع، ذهبت أنا وصديقي إلى سان خوان أمس، ورقصنا طوال الليل.
هنا Since we wanted to have fun تابعة، والباقي جملتين مستقلتين مربوطتين بـ and!

ويلا نحل Exercise one بسرعة مع الترجمة:
أولاً تمرين الشرح:
1. The bell rang. رنّ الجرس. Simple — بسيطة.
2. Bridget ran the first part of the race, and Tara biked the second part. جرت بريدجت الجزء الأول من السباق، وركبت تارا الدراجة في الجزء الثاني. Compound — مركّبة بـ and.
3. He stands at the bottom of the cliff while the climber moves up the rock. يقف عند أسفل الجرف بينما يتسلق المتسلق الصخرة. Complex — معقّدة بـ while.
4. The skier turned and jumped. استدار المتزلج وقفز. Simple — فاعل واحد وفعلان.
5. Naoki passed the test because he studied hard and understood the material. اجتاز ناوكي الاختبار لأنه ذاكر بجد وفهم المادة. خلي بالك: الورقة طبعَت الإجابة complex-compound، لكن نحوياً الجملة هنا Complex لأنها تحتوي جملة مستقلة واحدة وتابعة واحدة بفعل مركّب!

ثانياً تمرين الواجب H.W. Exercise one:
1. Because Kayla has so much climbing experience, we asked her to lead our group. لأن كايلا لديها خبرة كبيرة في التسلق، طلبنا منها قيادة مجموعتنا. Complex.
2. You and I need piano lessons. أنا وأنت نحتاج لدروس بيانو. Simple.
3. I planned to go to the hockey game, but I couldn't get tickets. خططت للذهاب لمباراة الهوكي، لكنني لم أستطع الحصول على تذاكر. Compound.
4. Dorothy likes white water rafting, but she also enjoys kayaking. تحب دوروثي التجديف في المياه البيضاء، لكنها تستمتع أيضاً بالتجديف بقارب الكاياك. Compound.
5. There are many problems to solve before this program can be used, but engineers believe that they will be able to solve them soon. توجد مشكلات كثيرة تحتاج للحل قبل استخدام هذا البرنامج، لكن المهندسين يعتقدون أنهم سيتمكنون من حلها قريباً. Compound-complex! لأن فيها جملتين مستقلتين مربوطتين بـ but ومعهما جملتان تابعتان بـ before وthat.`,
  },

  // ==================== LESSON 2: SUBJECT-VERB AGREEMENT ====================
  {
    key: 'sva-rules-1-3',
    lesson: 'sva',
    titleAr: 'القواعد 1 إلى 3: تطابق العدد وعبارات الجر والضمائر المفردة دائماً',
    text: `خد نفس هادي ويلا نبدأ الدرس التاني والأخير: Subject-Verb Agreement — توافق الفعل مع الفاعل.

Rule one: A verb agrees with its subject in number. يجب أن يتوافق الفعل مع فاعله في العدد، مفرد أو جمع.
أمثلة الورقة: The car stays in the garage. السيارة تبقى في المرآب. The flower smells good. الزهرة رائحتها طيبة.
وانتبه للمثل الإنجليزي القديم في الورقة: Opposites attract — الأضداد تتجاذب! يعني قاعدة الـ s في الأفعال عكس الأسماء: الاسم المنتهي بـ s جمع، أما الفعل المضارع المنتهي بـ s مع المفرد الغائب هو مفرد! فـ stays وsmells أفعال مفردة مش جمع!

Rule two: The number of the subject is not changed by words that come between the subject and the verb. لا يتغير عدد الفاعل بسبب الكلمات التي تقع بين الفاعل والفعل.
المثال: One of the eggs is broken. واحدة من البيض مكسورة.
عبارة of the eggs هي عبارة جر prepositional phrase، اشطبها ذهنياً فيبقى الفاعل one مفرد، فيأخذ الفعل المفرد is!

Rule three: Some subjects always take a singular verb even though the meaning may seem plural. بعض الفواعل تأخذ فعلاً مفرداً دائماً حتى لو بدا معناها جمعاً!
الكلمات هي: each كل واحد، either أي من الاثنين، neither لا هذا ولا ذاك، one واحد، no one لا أحد، everyone الجميع، someone شخص ما، anyone أي شخص، nobody لا أحد، somebody شخص ما، anybody أي شخص، everybody الجميع.
الأمثلة:
Someone in the game was hurt. أُصيب شخص ما في المباراة — نستخدم was وليس were.
Neither of the men is working. لا أحد من الرجلين يعمل — نستخدم is وليس are.`,
  },
  {
    key: 'sva-rules-4-5',
    lesson: 'sva',
    titleAr: 'القواعد 4 و5: كلمات some/any/all/most والربط بـ and وor/nor',
    text: `Rule four: الكلمات some بعض، any أي، all كل، وmost معظم، قد تكون مفردة أو جمعاً حسب الاسم الذي تشير إليه في الجملة!
شوف الأمثلة المزدوجة من الورقة:
Most of the news is good. معظم الأخبار جيدة — كلمة news لا تُعد ومفردة، فاخترنا is.
Most of the flowers were yellow. معظم الأزهار كانت صفراء — flowers جمع، فاخترنا were.
All of the pizza was gone. انتهت البيتزا كلها — pizza مفردة، فاخترنا was.
All of the children were late. تأخر جميع الأطفال — children جمع، فاخترنا were.

Rule five: قاعدة الربط المهمة جداً!
Subjects joined by and are plural. الفواعل المربوطة بـ and تُعامل كجمع دائماً.
أما Subjects joined by or or nor take a verb that agrees with the last subject. الفواعل المربوطة بـ or أو nor، يتوافق فعلها مع أقرب فاعل للفعل — يعني الفاعل الأخير! ودي بنسميها قاعدة الأقرب.
شوف أمثلة الورقة:
Bob or his friends are leaving. بوب أو أصدقاؤه سيغادرون — الأقرب للفعل friends جمع، فقلنا are.
Neither Bob nor George is leaving. لا بوب ولا جورج سيغادر — الأقرب George مفرد، فقلنا is.
Neither Bob nor his friends are leaving. لا بوب ولا أصدقاؤه سيغادرون — الأقرب friends جمع، فقلنا are.`,
  },
  {
    key: 'sva-rules-6-8',
    lesson: 'sva',
    titleAr: 'القواعد 6 إلى 8: الجمل بـ There/Here، الأسماء الجماعية، ومقادير الوقت والمال',
    text: `Rule six: There and here are never subjects. كلمتا there هناك وhere هنا ليستا فاعلاً أبداً! الفاعل الحقيقي يأتي بعد الفعل.
أمثلة الورقة:
There were five books on the shelf. كانت هناك خمسة كتب على الرف — الفاعل books جمع فالفعل were.
Here is the report you wanted. ها هو التقرير الذي أردته — الفاعل report مفرد فالفعل is.

Rule seven: Collective nouns — الأسماء الجماعية، قد تكون مفردة لو نظرنا إليها كوحدة واحدة، أو جمعاً لو قصدنا أفرادها كأشخاص منفصلين.
أهم الأمثلة من الورقة: army جيش، audience جمهور، class فصل، club نادٍ، committee لجنة، crowd حشد، flock سرب طيور، group مجموعة، herd قطيع، jury هيئة محلفين، orchestra أوركسترا، public عامة الناس، swarm سرب حشرات، team فريق، troop فرقة.
شوف الفرق:
The orchestra is playing a hit song. الأوركسترا تعزف أغنية ناجحة — كوحدة واحدة مفردة is.
The orchestra were asked to give their musical backgrounds. طُلب من أعضاء الأوركسترا ذكر خلفياتهم الموسيقية — كأفراد منفصلين جمع were.

Rule eight: Expressions of time, money, measurement, and weight are usually singular when the amount is considered one unit. تعبيرات الوقت والمال والقياس والوزن مفردة عادةً لو اعتُبرت وحدة واحدة.
Five dollars is too much to ask. خمسة دولارات مبلغ مبالغ فيه — is وليس are.
Ten days is not nearly enough time. عشرة أيام ليست وقتاً كافياً أبداً — is وليس are.
لكن أحياناً تُستعمل بالمعنى الجمعي عند التركيز على الوحدات المنفصلة، مثل مثال الورقة:
There were thirty minutes to countdown. كان هناك ثلاثون دقيقة حتى العدّ التنازلي.`,
  },
  {
    key: 'sva-rules-9-10',
    lesson: 'sva',
    titleAr: 'القواعد 9 و10: الأسماء الجمعية شكلاً والمفردة معنى، وقاعدة Don\'t / Doesn\'t',
    text: `Rule nine: Some nouns, while plural in form, are actually singular in meaning. بعض الأسماء شكلها ينتهي بـ s وكأنها جمع، لكنها في المعنى مفردة وتأخذ فعلاً مفرداً!
أمثلة الورقة:
Mathematics is an easy subject for some people. الرياضيات مادة سهلة لبعض الناس — is وليس are.
Physics is taught by Prof. Baldwin. الفيزياء يدرّسها البروفيسور بالدوين — is وليس are.

وأشهر الكلمات في جدول الورقة: mumps النكاف، measles الحصبة، physics الفيزياء، acrobatics الألعاب البهلوانية، home economics الاقتصاد المنزلي، calisthenics تمارين اللياقة، gymnastics الجمباز، aesthetics علم الجمال، social studies الدراسات الاجتماعية، statistics الإحصاء، phonics الصوتيات، thesis أطروحة أو رسالة، economics علم الاقتصاد، civics التربية المدنية، news الأخبار، mathematics الرياضيات.

وآخر قاعدة، Rule ten: Don't and Doesn't must agree with the subject. نستخدم doesn't مع he وshe وit، ونستخدم don't مع الباقي!
المثال الأول: Doesn't he know how to sail? ألا يعرف كيف يبحر؟ نستخدم doesn't وليس don't.
المثال الثاني: They don't make movies like that anymore. لم يعودوا يصنعون أفلاماً مثل ذلك بعد الآن — نستخدم don't وليس doesn't.

برافو عليك يا بطل! كده خلصنا آخر درسين في كورس السياسة بالكامل: بناء الجملة بأربعتها وكل الروابط واستعمالاتها الخاصة، وتوافق الفعل مع الفاعل بعشر قواعدها. اسمع وراجع بهدوء، وبالتوفيق دايماً!`,
  },
];

function getDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  return Number(out) || 0;
}

function toStdWav(inp, out) {
  execFileSync('ffmpeg', ['-y', '-i', inp, '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', out], { stdio: 'ignore' });
}

function saveBase64Audio(b64, outPath) {
  const buf = Buffer.from(b64, 'base64');
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    fs.writeFileSync(outPath, buf);
    return;
  }
  const sr = 24000;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + buf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sr, 24);
  header.writeUInt32LE(sr * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(buf.length, 40);
  fs.writeFileSync(outPath, Buffer.concat([header, buf]));
}

function detectSilences(wavPath) {
  const res = spawnSync(
    'ffmpeg',
    ['-i', wavPath, '-af', 'silencedetect=noise=-32dB:d=0.50', '-f', 'null', '-'],
    { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }
  );
  const silences = [];
  let start = null;
  for (const line of (res.stderr || '').split('\n')) {
    const m1 = line.match(/silence_start:\s*([\d.]+)/);
    if (m1) start = parseFloat(m1[1]);
    const m2 = line.match(/silence_end:\s*([\d.]+)\s*\|\s*silence_duration:\s*([\d.]+)/);
    if (m2 && start !== null) {
      silences.push({ start, end: parseFloat(m2[1]), dur: parseFloat(m2[2]), mid: (start + parseFloat(m2[1])) / 2 });
      start = null;
    }
  }
  return silences;
}

function parseMmSs(str) {
  if (typeof str === 'number') return str;
  const s = String(str || '').trim();
  const parts = s.split(':').map((p) => Number(p));
  if (parts.length === 2 && parts.every(Number.isFinite)) return parts[0] * 60 + parts[1];
  if (parts.length === 3 && parts.every(Number.isFinite)) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return Number(s) || 0;
}

function snapToNearestSilence(targetSec, silences, maxWindow = 6.0) {
  let best = null;
  let bestScore = Infinity;
  for (const s of silences) {
    const dist = Math.abs(s.mid - targetSec);
    if (dist > maxWindow) continue;
    const score = dist - s.dur * 2.0;
    if (score < bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best || { start: targetSec, end: targetSec, mid: targetSec, dur: 0 };
}

async function ensureBatchGenerated() {
  if (fs.existsSync(RAW_BATCH) && fs.statSync(RAW_BATCH).size > 100000) {
    console.log('[skip] cached raw batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
    return;
  }

  const fullText = GRAMMAR_BLOCKS.map((b) => b.text).join('\n\n... ... ...\n\n');
  console.log(`[tts] Total script length: ${fullText.length} chars across ${GRAMMAR_BLOCKS.length} sections`);
  console.log('[tts] Sending 1 SINGLE TTS request to gemini-3.8-flash-lite-tts (Puck, ar-EG)...');

  const r = await audioAi.interactions.create({
    model: 'gemini-3.8-flash-lite-tts',
    input: [
      {
        type: 'text',
        text: fullText,
        annotations: [
          {
            type: 'speech_metadata',
            style:
              'Speak as a calm, patient, warm, engaging Egyptian Arabic English tutor explaining grammar clearly. Read every English rule, definition, sentence, connector, and example slowly and distinctly with crisp international pronunciation, then translate and explain naturally in warm Egyptian colloquial Arabic with emphasis on special connector usages. Pause silently for 2 full seconds whenever you see ellipses (... ... ...). Never rush.',
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [{ language: 'ar-EG', voice: 'Puck' }],
    },
    store: false,
  });

  const data = r?.output_audio?.data;
  if (!data) throw new Error('Empty output_audio.data');
  saveBase64Audio(data, RAW_BATCH);
  console.log('[tts] SAVED master batch:', (fs.statSync(RAW_BATCH).size / (1024 * 1024)).toFixed(2), 'MB');
}

async function analyzeBoundariesWithGemini(totalDur) {
  const checkMp3 = path.join(TMP_DIR, 'check.mp3');
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-codec:a', 'libmp3lame', '-b:a', '24k', '-ar', '16000', '-ac', '1', checkMp3],
    { stdio: 'ignore' }
  );
  const b64 = fs.readFileSync(checkMp3).toString('base64');
  const totalMm = Math.floor(totalDur / 60);
  const totalSs = Math.floor(totalDur % 60);
  const totalStr = `${totalMm}:${String(totalSs).padStart(2, '0')}`;

  const res = await audioAi.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    config: {
      responseMimeType: 'application/json',
    },
    contents: [
      {
        role: 'user',
        parts: [
          { inlineData: { mimeType: 'audio/mp3', data: b64 } },
          {
            text: `Listen carefully to this Arabic/English tutoring audio. Its EXACT total duration is ${totalStr}.
Return JSON ONLY with exact "MM:SS" strings for where each section STARTS (strictly increasing, all less than ${totalStr}):
{
  "sections": [
    { "key": "ss-intro", "start": "0:00" },
    { "key": "ss-simple", "start": "MM:SS" },
    { "key": "ss-compound-fanboys", "start": "MM:SS" },
    { "key": "ss-compound-adverbs", "start": "MM:SS" },
    { "key": "ss-complex", "start": "MM:SS" },
    { "key": "ss-compound-complex", "start": "MM:SS" },
    { "key": "sva-rules-1-3", "start": "MM:SS" },
    { "key": "sva-rules-4-5", "start": "MM:SS" },
    { "key": "sva-rules-6-8", "start": "MM:SS" },
    { "key": "sva-rules-9-10", "start": "MM:SS" }
  ]
}
Exact Arabic/English spoken cues:
- "ss-intro": beginning ("أهلاً بيك يا بطل في آخر درسين")
- "ss-simple": "ندخل في أول نوع: Simple Sentence"
- "ss-compound-fanboys": "تاني نوع: Compound Sentence"
- "ss-compound-adverbs": "تاني طريقة لربط الجملتين المستقلتين: Conjunctive Adverbs"
- "ss-complex": "تالت نوع: Complex Sentence"
- "ss-compound-complex": "رابع نوع: Compound-Complex Sentence"
- "sva-rules-1-3": "خد نفس هادي ويلا نبدأ الدرس التاني والأخير: Subject-Verb Agreement"
- "sva-rules-4-5": "Rule four"
- "sva-rules-6-8": "Rule six"
- "sva-rules-9-10": "Rule nine"
Use strict MM:SS format (e.g. "3:45", "9:12"). Double check every timestamp is strictly less than ${totalStr}.`,
          },
        ],
      },
    ],
  });
  const raw = (res.text || '').replace(/```json|```/g, '').trim();
  console.log('[analyze] raw:', raw);
  return JSON.parse(raw);
}

async function main() {
  if (process.argv.includes('--dry-run')) {
    const fullText = GRAMMAR_BLOCKS.map((b) => b.text).join('\n\n... ... ...\n\n');
    console.log(`Dry run OK. ${GRAMMAR_BLOCKS.length} sections, ${fullText.length} chars.`);
    for (const b of GRAMMAR_BLOCKS) {
      console.log(`  - ${b.key.padEnd(20)} (${b.lesson}) ${b.text.length} chars`);
    }
    return;
  }

  await ensureBatchGenerated();
  toStdWav(RAW_BATCH, STD_BATCH);
  const totalDur = getDurationSec(STD_BATCH);
  const silences = detectSilences(STD_BATCH);
  console.log(`Master batch duration: ${totalDur.toFixed(2)}s (${(totalDur / 60).toFixed(2)} min), silences >=0.50s: ${silences.length}`);

  const analysisPath = path.join(TMP_DIR, 'analysis.json');
  let analysis = null;
  if (fs.existsSync(analysisPath)) {
    analysis = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
  } else {
    console.log('[analyze] Detecting exact MM:SS boundaries via gemini-3.5-flash-lite...');
    try {
      analysis = await analyzeBoundariesWithGemini(totalDur);
      fs.writeFileSync(analysisPath, JSON.stringify(analysis, null, 2));
    } catch (err) {
      console.warn('[analyze] fallback to silence+proportional detection:', String(err?.message || err).slice(0, 200));
      analysis = { sections: [] };
    }
  }
  console.log('Analysis:', JSON.stringify(analysis, null, 2));

  const weights = GRAMMAR_BLOCKS.map((b) => b.text.length);
  const totalW = weights.reduce((a, b) => a + b, 0);
  const propStarts = [];
  let accW = 0;
  for (let i = 0; i < GRAMMAR_BLOCKS.length; i++) {
    propStarts.push((accW / totalW) * totalDur);
    accW += weights[i];
  }

  const rawStarts = GRAMMAR_BLOCKS.map((b, i) => {
    if (i === 0) return { key: b.key, est: 0, start: 0, end: 0, sec: 0, dur: 0, source: 'start' };
    const found = (analysis.sections || []).find((s) => s.key === b.key);
    let est = found ? parseMmSs(found.start) : propStarts[i];
    let source = found ? 'gemini' : 'prop';
    if (!Number.isFinite(est) || est <= 5 || est >= totalDur - 5) {
      est = propStarts[i];
      source = 'prop-clamped';
    }
    const snapped = snapToNearestSilence(est, silences, 8.0);
    return { key: b.key, est: +est.toFixed(2), start: snapped.start, end: snapped.end, sec: snapped.end, dur: snapped.dur, source };
  });

  // Enforce monotonic order
  for (let i = 1; i < rawStarts.length; i++) {
    if (rawStarts[i].sec <= rawStarts[i - 1].sec + 10) {
      const fallbackEst = propStarts[i];
      const snapped = snapToNearestSilence(fallbackEst, silences, 10.0);
      if (snapped.end > rawStarts[i - 1].sec + 10 && snapped.end < totalDur - 5) {
        rawStarts[i] = { key: rawStarts[i].key, est: +fallbackEst.toFixed(2), start: snapped.start, end: snapped.end, sec: snapped.end, dur: snapped.dur, source: 'prop-monotonic' };
      }
    }
  }
  console.log('Snapped boundaries:', JSON.stringify(rawStarts, null, 2));

  if (process.argv.includes('--inspect-only')) return;

  const splitIdx = GRAMMAR_BLOCKS.findIndex((b) => b.key === 'sva-rules-1-3');
  const splitInfo = rawStarts[splitIdx];
  const ssEnd = Math.min(totalDur, (splitInfo.start ?? splitInfo.sec) + 0.15);
  const svaStart = Math.max(0, (splitInfo.end ?? splitInfo.sec) - 0.15);

  const ssWav = path.join(TMP_DIR, 'structure-raw.wav');
  const svaWav = path.join(TMP_DIR, 'sva-raw.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-ss', '0', '-to', ssEnd.toFixed(3), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', ssWav],
    { stdio: 'ignore' }
  );
  execFileSync(
    'ffmpeg',
    ['-y', '-i', STD_BATCH, '-ss', svaStart.toFixed(3), '-to', totalDur.toFixed(3), '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', svaWav],
    { stdio: 'ignore' }
  );

  // Encode BOTH final MP3 files at 32 kbps CBR mono 24 kHz (matches writing lessons)
  execFileSync(
    'ffmpeg',
    ['-y', '-i', ssWav, '-codec:a', 'libmp3lame', '-b:a', '32k', '-ar', '24000', '-ac', '1', STRUCTURE_MP3],
    { stdio: 'ignore' }
  );
  execFileSync(
    'ffmpeg',
    ['-y', '-i', svaWav, '-codec:a', 'libmp3lame', '-b:a', '32k', '-ar', '24000', '-ac', '1', SVA_MP3],
    { stdio: 'ignore' }
  );

  const ssDur = getDurationSec(STRUCTURE_MP3);
  const svaDur = getDurationSec(SVA_MP3);

  const ssBlocks = GRAMMAR_BLOCKS.slice(0, splitIdx);
  const svaBlocks = GRAMMAR_BLOCKS.slice(splitIdx);

  const structureSections = ssBlocks.map((b, i) => {
    const startSec = i === 0 ? 0 : +rawStarts[i].sec.toFixed(2);
    const endSec = i === ssBlocks.length - 1 ? +ssDur.toFixed(2) : +(rawStarts[i + 1].start ?? rawStarts[i + 1].sec).toFixed(2);
    return { key: b.key, titleAr: b.titleAr, startSec, endSec: Math.max(startSec + 1, Math.min(+ssDur.toFixed(2), endSec)) };
  });

  const svaSections = svaBlocks.map((b, i) => {
    const globalIdx = splitIdx + i;
    const startSec = i === 0 ? 0 : +Math.max(0, rawStarts[globalIdx].sec - svaStart).toFixed(2);
    const nextEnd =
      i === svaBlocks.length - 1
        ? +svaDur.toFixed(2)
        : +Math.max(0, (rawStarts[globalIdx + 1].start ?? rawStarts[globalIdx + 1].sec) - svaStart).toFixed(2);
    return { key: b.key, titleAr: b.titleAr, startSec, endSec: Math.max(startSec + 1, Math.min(+svaDur.toFixed(2), nextEnd)) };
  });

  const timings = {
    sourceMasterDurationSec: +totalDur.toFixed(2),
    ttsRequestsUsed: 1,
    lessons: {
      structure: {
        audioPath: '/media/political-economy/grammar-sentence-structure-full.mp3',
        totalDurationSec: +ssDur.toFixed(2),
        sections: structureSections,
      },
      sva: {
        audioPath: '/media/political-economy/grammar-sva-full.mp3',
        totalDurationSec: +svaDur.toFixed(2),
        sections: svaSections,
      },
    },
  };

  fs.writeFileSync(TIMINGS_PATH, JSON.stringify(timings, null, 2) + '\n');
  console.log(`LESSON 1 READY: ${STRUCTURE_MP3} (${ssDur.toFixed(2)}s, ${(fs.statSync(STRUCTURE_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`LESSON 2 READY: ${SVA_MP3} (${svaDur.toFixed(2)}s, ${(fs.statSync(SVA_MP3).size / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`TIMINGS SAVED: ${TIMINGS_PATH}`);
}

main().catch((err) => {
  console.error('FAILED:', String(err?.message || err).slice(0, 800));
  process.exit(1);
});
