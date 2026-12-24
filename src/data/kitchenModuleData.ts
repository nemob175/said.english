export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface TimedScriptLine {
  start: number;
  end: number;
  speaker: string;
  text: string;
}

export interface KitchenConversation {
  id: string;
  num: string;
  title: string;
  topic: string;
  audioPath: string;
  dialogueLines: DialogueLine[];
  scriptLines: TimedScriptLine[];
  vocabItems: string[];
}

export interface KitchenLevelSection {
  code: CefrLevel;
  title: string;
  noteHtml: string;
  defaultSpeed: number;
  shortFocus: string;
  samplePhrases: string;
  conversations: KitchenConversation[];
}

export const LEVEL_DEFAULT_SPEEDS: Record<CefrLevel, number> = {
  A1: 0.65,
  A2: 0.75,
  B1: 0.85,
  B2: 0.95,
  C1: 1.0,
  C2: 1.0,
};

const LEVEL_META: Record<CefrLevel, { shortFocus: string; samplePhrases: string }> = {
  A1: {
    shortFocus: "جمل قصيرة، أفعال الأمر المهذبة، وأسماء الأدوات الأساسية",
    samplePhrases: "my turn, in the cooler, heating coil, on the side",
  },
  A2: {
    shortFocus: "الطلبات اللطيفة، تبديل الأدوار، وتفقد الثلج والمياه",
    samplePhrases: "switch days, ice packs, water jug, wipe down",
  },
  B1: {
    shortFocus: "الأفعال المركبة الدارجة وتنسيق التسخين والمخزون",
    samplePhrases: "whip up, plug in, cover for, go easy on",
  },
  B2: {
    shortFocus: "التفاوض اللبق، التعامل مع الحساسية الغذائية، وتقسيم المجهود",
    samplePhrases: "pull one's weight, make do with, play it safe, meet halfway",
  },
  C1: {
    shortFocus: "معالجة السهو بلباقة، الدعابة الودودة، وإدارة ضغط الوجبات",
    samplePhrases: "slip my mind, cut some slack, all hands on deck, clean sweep",
  },
  C2: {
    shortFocus: "التعبيرات الأمريكية الأصيلة، الإنقاذ السريع، والتناغم الكامل",
    samplePhrases: "firing on all cylinders, wing it, call dibs, bear the brunt",
  },
};

const RAW_LEVELS = [
  {
    "code": "A1",
    "title": "المستوى A1 (المبتدئ): جمل قصيرة ومباشرة للمواقف اليومية",
    "noteHtml": "التركيز على المضارع البسيط، الطلب المباشر، وأدوات الغرفة.",
    "conversations": [
      {
        "id": "A1-01",
        "num": "A1 · 01",
        "title": "الدور على مين في غسل الصحون؟",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/A1-01.mp3",
        "dialogueLines": [
          {
            "speaker": "Omar:",
            "text": "Hey, Sam. Whose turn is it to wash the dishes?"
          },
          {
            "speaker": "Sam:",
            "text": "It's my turn today. Don't worry!"
          },
          {
            "speaker": "Omar:",
            "text": "Oh, great. Thank you!"
          },
          {
            "speaker": "Sam:",
            "text": "You're welcome. Tomorrow is your turn."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Conversation one. Whose turn is it?",
            "start": 0,
            "end": 4.03
          },
          {
            "speaker": "Omar:",
            "text": "Hey, Sam. Whose turn is it to wash the dishes?",
            "start": 4.03,
            "end": 8.68
          },
          {
            "speaker": "Sam:",
            "text": "It's my turn today. Don't worry!",
            "start": 8.68,
            "end": 11.77
          },
          {
            "speaker": "Omar:",
            "text": "Oh, great. Thank you!",
            "start": 11.77,
            "end": 14.94
          },
          {
            "speaker": "Sam:",
            "text": "You're welcome. Tomorrow is your turn.",
            "start": 14.94,
            "end": 18.87
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Whose turn is it?' means who is next. 'Wash the dishes' means clean plates by hand. 'Don't worry' means relax, I've got it.",
            "start": 18.87,
            "end": 43.51
          },
          {
            "speaker": "Sam:",
            "text": "Linking sound: 'Whose turn is it?' connects smoothly as tur-ni-zit. In 'don't worry', the T is very soft: doan worry.",
            "start": 43.51,
            "end": 57.96
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">Whose turn is it?</span> — الدور على مين؟ (تُستخدم يومياً لتوزيع الأدوار بين الزملاء).",
          "<span class=\"phrase\">wash the dishes</span> — غسل الأطباق والصحون يدوياً (ويمكن أيضاً قول <span class=\"phrase\">do the dishes</span>).",
          "<span class=\"phrase\">Don't worry!</span> — لا تقلق / متشيلش هم.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">Whose turn‿is‿it?</span> — ربط الأصوات: نربط <span dir=\"ltr\">n</span> مع <span dir=\"ltr\">is</span> ثم <span dir=\"ltr\">s</span> مع <span dir=\"ltr\">it</span> فتُنطق متصلة: <span dir=\"ltr\">tur-ni-zit</span>، وفي <span dir=\"ltr\">don't worry</span> يُخفف حرف <span dir=\"ltr\">t</span> قبل <span dir=\"ltr\">w</span>."
        ]
      },
      {
        "id": "A1-02",
        "num": "A1 · 02",
        "title": "الفطار جاهز على السخان",
        "topic": "إعداد الإفطار للمجموعة",
        "audioPath": "/media/kitchen/A1-02.mp3",
        "dialogueLines": [
          {
            "speaker": "Tarek:",
            "text": "Good morning, guys! Breakfast is ready."
          },
          {
            "speaker": "Alex:",
            "text": "Awesome! What do we have today?"
          },
          {
            "speaker": "Tarek:",
            "text": "Hot beans, bread, and cheese. Tea is on the heating coil."
          },
          {
            "speaker": "Alex:",
            "text": "Nice! I'll grab a plate and sit down."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Conversation two. Breakfast is ready.",
            "start": 0,
            "end": 4.53
          },
          {
            "speaker": "Sam:",
            "text": "Good morning, guys! Breakfast is ready.",
            "start": 4.53,
            "end": 7.78
          },
          {
            "speaker": "Omar:",
            "text": "Awesome! What do we have today?",
            "start": 7.78,
            "end": 10.84
          },
          {
            "speaker": "Sam:",
            "text": "Hot beans, bread, and cheese. Tea is on the heating coil.",
            "start": 10.84,
            "end": 16.88
          },
          {
            "speaker": "Omar:",
            "text": "Nice! I'll grab a plate and sit down.",
            "start": 16.88,
            "end": 21.18
          },
          {
            "speaker": "Sam:",
            "text": "Expressions: 'Awesome' means great. 'Heating coil' is our electric coil heater. 'Grab a plate' means take a plate.",
            "start": 21.18,
            "end": 45.77
          },
          {
            "speaker": "Omar:",
            "text": "Connected speech: 'Breakfast is ready' → breakfas-tis ready. 'Grab a plate' → gra-ba plate. 'Sit down' → si-down.",
            "start": 45.77,
            "end": 62.04
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">Breakfast is ready</span> — الفطار جاهز.",
          "<span class=\"phrase\">heating coil</span> — السوستة الحرارية / السخان الكهربائي.",
          "<span class=\"phrase\">grab a plate</span> — سآخذ طبقاً (<span class=\"phrase\">grab</span> تعني يأخذ بسرعة وبشكل غير رسمي).",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">Breakfast‿is ready / grab‿a plate</span> — ربط الأصوات: نربط <span dir=\"ltr\">t</span> في <span dir=\"ltr\">breakfast</span> مع <span dir=\"ltr\">is</span> (<span dir=\"ltr\">breakfas-tis</span>)، ونربط <span dir=\"ltr\">b</span> مع <span dir=\"ltr\">a</span> فتُنطق <span dir=\"ltr\">gra-ba</span>."
        ]
      },
      {
        "id": "A1-03",
        "num": "A1 · 03",
        "title": "هل فيه لبن بارد في الآيس بوكس؟",
        "topic": "التنسيق حول المكونات",
        "audioPath": "/media/kitchen/A1-03.mp3",
        "dialogueLines": [
          {
            "speaker": "Kareem:",
            "text": "Hey, do we have any cold milk?"
          },
          {
            "speaker": "Ben:",
            "text": "Let me check the ice box. No, we're out of milk."
          },
          {
            "speaker": "Kareem:",
            "text": "Okay. I'm going to the canteen. I can buy some."
          },
          {
            "speaker": "Ben:",
            "text": "Thanks! Please get two bottles of water too."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Conversation three. Cold milk in the ice box.",
            "start": 0,
            "end": 4.71
          },
          {
            "speaker": "Omar:",
            "text": "Hey, do we have any cold milk?",
            "start": 4.71,
            "end": 8.14
          },
          {
            "speaker": "Sam:",
            "text": "Let me check the ice box. No, we're out of milk.",
            "start": 8.14,
            "end": 13.45
          },
          {
            "speaker": "Omar:",
            "text": "Okay. I'm going to the canteen. I can buy some.",
            "start": 13.45,
            "end": 18.27
          },
          {
            "speaker": "Sam:",
            "text": "Thanks! Please get two bottles of water too.",
            "start": 18.27,
            "end": 22.92
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Ice box' is our cooler with ice packs. 'We're out of milk' means none left. 'Get two bottles' means buy two bottles.",
            "start": 22.92,
            "end": 42.31
          },
          {
            "speaker": "Sam:",
            "text": "Linking sounds: 'out of' blends with a soft D: we're ou-da milk. 'Bottles of water' → bottle-zuh water.",
            "start": 42.31,
            "end": 59.93
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">ice box</span> — الآيس بوكس / صندوق حفظ البرودة (أو <span class=\"phrase\">cooler</span>).",
          "<span class=\"phrase\">we're out of...</span> — خلص عندنا... / نفد من عندنا.",
          "<span class=\"phrase\">get two bottles</span> — هات زجاجتين (الفعل <span class=\"phrase\">get</span> يُستخدم بمعنى \"يشتري\" أو \"يحضر\").",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">out‿of milk / bottles‿of water</span> — ربط الأصوات: تُنطق <span dir=\"ltr\">out of</span> بسرعة كأنها <span dir=\"ltr\">ou-da</span> (بتحويل <span dir=\"ltr\">t</span> إلى <span dir=\"ltr\">d</span> خفيفة)، و <span dir=\"ltr\">bottles of</span> تُنطق <span dir=\"ltr\">bottle-zuh</span>."
        ]
      },
      {
        "id": "A1-04",
        "num": "A1 · 04",
        "title": "الأكل حار أم خفيف؟",
        "topic": "التأكد من مناسبة الأكل للجميع",
        "audioPath": "/media/kitchen/A1-04.mp3",
        "dialogueLines": [
          {
            "speaker": "Hassan:",
            "text": "I'm making pasta for lunch. Do you like spicy food?"
          },
          {
            "speaker": "Mike:",
            "text": "Not really. Too spicy hurts my stomach."
          },
          {
            "speaker": "Hassan:",
            "text": "No problem. I'll make it mild and put hot sauce on the side."
          },
          {
            "speaker": "Mike:",
            "text": "Perfect! Thank you so much."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Conversation four. Mild or spicy?",
            "start": 0,
            "end": 2.32
          },
          {
            "speaker": "Sam:",
            "text": "I'm making pasta for lunch. Do you like spicy food?",
            "start": 2.32,
            "end": 10.44
          },
          {
            "speaker": "Omar:",
            "text": "Not really. Too spicy hurts my stomach.",
            "start": 10.44,
            "end": 14.88
          },
          {
            "speaker": "Sam:",
            "text": "No problem. I'll make it mild and put hot sauce on the side.",
            "start": 14.88,
            "end": 20.16
          },
          {
            "speaker": "Omar:",
            "text": "Perfect! Thank you so much.",
            "start": 20.16,
            "end": 22.99
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Not really' is a polite no. 'Mild' means not spicy. 'On the side' means in a separate dish.",
            "start": 22.99,
            "end": 47.05
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'make it mild' → may-kit mild. 'Hot sauce on the side' → hot sau-son the side.",
            "start": 47.05,
            "end": 60.17
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">Not really</span> — ليس تماماً / مش أوي (طريقة مهذبة وخفيفة للرفض).",
          "<span class=\"phrase\">mild</span> — هادئ / غير حار (عكس <span class=\"phrase\">spicy</span>).",
          "<span class=\"phrase\">on the side</span> — على جنب / في طبق منفصل.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">make‿it mild / hot sauce‿on the side</span> — ربط الأصوات: نربط <span dir=\"ltr\">k</span> مع <span dir=\"ltr\">it</span> (<span dir=\"ltr\">may-kit</span>)، ونربط <span dir=\"ltr\">s</span> في نهاية <span dir=\"ltr\">sauce</span> مع <span dir=\"ltr\">on</span> (<span dir=\"ltr\">sau-son</span>)."
        ]
      },
      {
        "id": "A1-05",
        "num": "A1 · 05",
        "title": "مساعدة سريعة في تحضير الغداء",
        "topic": "توزيع الأدوار وإعداد الغداء",
        "audioPath": "/media/kitchen/A1-05.mp3",
        "dialogueLines": [
          {
            "speaker": "Youssef:",
            "text": "Who cooks lunch today?"
          },
          {
            "speaker": "Leo:",
            "text": "I do. Can you help me for five minutes?"
          },
          {
            "speaker": "Youssef:",
            "text": "Sure! What do you need?"
          },
          {
            "speaker": "Leo:",
            "text": "Please wash and cut these tomatoes."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Conversation five. Quick help with lunch.",
            "start": 0,
            "end": 4.75
          },
          {
            "speaker": "Omar:",
            "text": "Who cooks lunch today?",
            "start": 4.75,
            "end": 8.1
          },
          {
            "speaker": "Sam:",
            "text": "I do. Can you help me for five minutes?",
            "start": 8.1,
            "end": 13.53
          },
          {
            "speaker": "Omar:",
            "text": "Sure! What do you need?",
            "start": 13.53,
            "end": 17.18
          },
          {
            "speaker": "Sam:",
            "text": "Please wash and cut these tomatoes.",
            "start": 17.18,
            "end": 19.52
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'I do' is a short natural answer. 'Sure' means yes, of course.",
            "start": 19.52,
            "end": 30.45
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'What do you need?' blends into Whaddaya need? 'Wash and cut' → wash-n-cut.",
            "start": 30.45,
            "end": 49.3
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">I do</span> — أنا (رد مختصر وطبيعي بدل تكرار الجملة كاملة).",
          "<span class=\"phrase\">Sure!</span> — بالتأكيد / حاضر!",
          "<span class=\"phrase\">cut these tomatoes</span> — قطّع هذه الطماطم.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">What do you need? / wash‿and cut</span> — ربط الأصوات: تندمج <span dir=\"ltr\">What do you</span> في النطق الأمريكي لتصبح <span dir=\"ltr\">Whaddaya</span>، وتُختصر <span dir=\"ltr\">and</span> إلى صوت <span dir=\"ltr\">n</span> خفيف (<span dir=\"ltr\">wash-n-cut</span>)."
        ]
      }
    ]
  },
  {
    "code": "A2",
    "title": "المستوى A2 (ما قبل المتوسط): تبديل الأدوار والطلبات اللطيفة",
    "noteHtml": "الانتقال إلى اقتراح الوجبات، تغيير ألواح الثلج، وتعبئة قوارير المياه.",
    "conversations": [
      {
        "id": "A2-01",
        "num": "A2 · 01",
        "title": "تبديل يوم المطبخ بسبب الشغل",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/A2-01.mp3",
        "dialogueLines": [
          {
            "speaker": "Nabil:",
            "text": "Hey Chris, I have to work late on Wednesday. Can we switch days?"
          },
          {
            "speaker": "Chris:",
            "text": "So you want my Friday shift, and I take Wednesday?"
          },
          {
            "speaker": "Nabil:",
            "text": "Yes, if that's okay with you."
          },
          {
            "speaker": "Chris:",
            "text": "Sounds good to me. I'm free on Wednesday anyway."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level A2, Conversation one. Switching kitchen days.",
            "start": 0,
            "end": 3.18
          },
          {
            "speaker": "Omar:",
            "text": "Hey Chris, I have to work late on Wednesday. Can we switch days?",
            "start": 3.18,
            "end": 10.75
          },
          {
            "speaker": "Sam:",
            "text": "So you want my Friday shift, and I take Wednesday?",
            "start": 10.75,
            "end": 17.15
          },
          {
            "speaker": "Omar:",
            "text": "Yes, if that's okay with you.",
            "start": 17.15,
            "end": 20.54
          },
          {
            "speaker": "Sam:",
            "text": "Sounds good to me. I'm free on Wednesday anyway.",
            "start": 20.54,
            "end": 30.97
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Work late' means stay past normal hours. 'Switch days' means trade your day. 'Sounds good to me' means I agree.",
            "start": 30.97,
            "end": 46.96
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'that's okay' → that-sokay. 'Sounds good to me' → goo-tuh me.",
            "start": 46.96,
            "end": 54.17
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">work late</span> — أعمل لوقت متأخر.",
          "<span class=\"phrase\">switch days</span> — نبدّل الأيام.",
          "<span class=\"phrase\">Sounds good to me</span> — مناسب لي / تمام جداً (تعبير موافقة أمريكي شائع جداً).",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">if that's‿okay with you / Sounds good to me</span> — ربط الأصوات: نربط <span dir=\"ltr\">s</span> مع <span dir=\"ltr\">okay</span> (<span dir=\"ltr\">that-sokay</span>)، وفي <span dir=\"ltr\">good to</span> يختفي حرف <span dir=\"ltr\">d</span> تقريباً قبل <span dir=\"ltr\">t</span> فتُنطق <span dir=\"ltr\">goo-tə</span>."
        ]
      },
      {
        "id": "A2-02",
        "num": "A2 · 02",
        "title": "هنطبخ إيه على السخان النهاردة؟",
        "topic": "إعداد الغداء للمجموعة",
        "audioPath": "/media/kitchen/A2-02.mp3",
        "dialogueLines": [
          {
            "speaker": "Rami:",
            "text": "What are we cooking on the heater today? Everyone is hungry."
          },
          {
            "speaker": "Dan:",
            "text": "How about chicken and rice? It's fast and easy."
          },
          {
            "speaker": "Rami:",
            "text": "Great idea. How long does it take?"
          },
          {
            "speaker": "Dan:",
            "text": "It takes about forty minutes. Let's plug in the coil now."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level A2, Conversation two. Cooking on the heater.",
            "start": 0,
            "end": 3.28
          },
          {
            "speaker": "Omar:",
            "text": "What are we cooking on the heater today? Everyone is hungry.",
            "start": 3.28,
            "end": 9.24
          },
          {
            "speaker": "Sam:",
            "text": "How about chicken and rice? It's fast and easy.",
            "start": 9.24,
            "end": 13.21
          },
          {
            "speaker": "Omar:",
            "text": "Great idea. How long does it take?",
            "start": 13.21,
            "end": 16.44
          },
          {
            "speaker": "Sam:",
            "text": "It takes about forty minutes. Let's plug in the coil now.",
            "start": 16.44,
            "end": 21.79
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'How about' suggests an idea. 'How long does it take?' asks total time. 'Plug in the coil' means connect the heater.",
            "start": 21.79,
            "end": 40.42
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'What are we cooking' → Wha-dar we cooking. 'Plug in the coil' → plu-gin the coil.",
            "start": 40.42,
            "end": 57.65
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">How about...?</span> — ما رأيك في...؟ (أبسط وأشهر أسلوب للاقتراح).",
          "<span class=\"phrase\">How long does it take?</span> — كم يستغرق من الوقت؟",
          "<span class=\"phrase\">plug in the coil</span> — وصّل السخان بالكهرباء.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">What‿are we cooking? / plug‿in the coil</span> — ربط الأصوات: تتحول <span dir=\"ltr\">t</span> في <span dir=\"ltr\">What are</span> إلى <span dir=\"ltr\">d</span> خفيفة (<span dir=\"ltr\">Wha-dar</span>)، ونربط <span dir=\"ltr\">g</span> مع <span dir=\"ltr\">in</span> (<span dir=\"ltr\">plu-gin</span>)."
        ]
      },
      {
        "id": "A2-03",
        "num": "A2 · 03",
        "title": "تغيير ألواح الثلج وتعبئة قوارير المياه",
        "topic": "التنسيق حول المياه والتبريد",
        "audioPath": "/media/kitchen/A2-03.mp3",
        "dialogueLines": [
          {
            "speaker": "Ziad:",
            "text": "Just a heads-up, the ice packs in the cooler are melting."
          },
          {
            "speaker": "Jake:",
            "text": "Really? We should swap them out soon."
          },
          {
            "speaker": "Ziad:",
            "text": "Also, our two water jugs are empty. Can you fill them at the filter?"
          },
          {
            "speaker": "Jake:",
            "text": "Sure, I'll take them over to the exercise area right now."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level A2, Conversation three. Ice packs and water jugs.",
            "start": 0,
            "end": 5.22
          },
          {
            "speaker": "Omar:",
            "text": "Just a heads-up, the ice packs in the cooler are melting.",
            "start": 5.22,
            "end": 9.37
          },
          {
            "speaker": "Sam:",
            "text": "Really? We should swap them out soon.",
            "start": 9.37,
            "end": 12.52
          },
          {
            "speaker": "Omar:",
            "text": "Also, our two water jugs are empty. Can you fill them at the filter?",
            "start": 12.52,
            "end": 21.03
          },
          {
            "speaker": "Sam:",
            "text": "Sure, I'll take them over to the exercise area right now.",
            "start": 21.03,
            "end": 28.06
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Ice packs' are frozen blocks. 'Swap them out' means replace melted ones. 'Water jugs' are large refillable bottles.",
            "start": 28.06,
            "end": 44.52
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'swap them out' and 'fill them at' drop the TH in 'them': swap-um out, fill-um at.",
            "start": 44.52,
            "end": 54.98
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">ice packs</span> — ألواح الثلج الخاصة بالآيس بوكس.",
          "<span class=\"phrase\">swap them out</span> — نبدلها بأخرى جديدة/مجمدة.",
          "<span class=\"phrase\">water jugs</span> — قوارير المياه الكبيرة.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">swap them‿out / fill them‿at</span> — ربط الأصوات: غالباً ما يُخفف صوت <span dir=\"ltr\">th</span> في <span dir=\"ltr\">them</span> بعد الساكن لتُنطق <span dir=\"ltr\">swap-əm-out</span> و <span dir=\"ltr\">fill-əm-at</span>."
        ]
      },
      {
        "id": "A2-04",
        "num": "A2 · 04",
        "title": "التأكد من خلو الأكل من اللحوم",
        "topic": "التأكد من مناسبة الأكل للجميع",
        "audioPath": "/media/kitchen/A2-04.mp3",
        "dialogueLines": [
          {
            "speaker": "Noah:",
            "text": "Hey, does this soup have any meat in it?"
          },
          {
            "speaker": "Sami:",
            "text": "No, it's completely vegetarian. Just lentils and veggies."
          },
          {
            "speaker": "Noah:",
            "text": "Oh, awesome! I'm avoiding heavy meat today, so I wanted to check."
          },
          {
            "speaker": "Sami:",
            "text": "Totally understand. Grab a bowl whenever you're ready."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level A2, Conversation four. Checking for meat.",
            "start": 0,
            "end": 5.02
          },
          {
            "speaker": "Omar:",
            "text": "Hey, does this soup have any meat in it?",
            "start": 5.02,
            "end": 12.49
          },
          {
            "speaker": "Sam:",
            "text": "No, it's completely vegetarian. Just lentils and veggies.",
            "start": 12.49,
            "end": 16.98
          },
          {
            "speaker": "Omar:",
            "text": "Oh, awesome! I'm avoiding heavy meat today, so I wanted to check.",
            "start": 16.98,
            "end": 26.74
          },
          {
            "speaker": "Sam:",
            "text": "Totally understand. Grab a bowl whenever you're ready.",
            "start": 26.74,
            "end": 29.98
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Veggies' is short for vegetables. 'Totally understand' means I get it. 'Whenever you're ready' means eat when it suits you.",
            "start": 29.98,
            "end": 44.53
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'have any meat' → ha-veny meat. 'Meat in it' → mea-di-nit.",
            "start": 44.53,
            "end": 52.13
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">veggies</span> — اختصار دارج ولطيف لكلمة <span class=\"phrase\">vegetables</span> (خضروات).",
          "<span class=\"phrase\">Totally understand</span> — متفهم تماماً.",
          "<span class=\"phrase\">whenever you're ready</span> — في أي وقت تكون جاهزاً فيه.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">have‿any meat / whenever you're ready</span> — ربط الأصوات: نربط <span dir=\"ltr\">v</span> في <span dir=\"ltr\">have</span> مع <span dir=\"ltr\">any</span> (<span dir=\"ltr\">ha-veny</span>)، ونربط <span dir=\"ltr\">r</span> في <span dir=\"ltr\">whenever</span> مع <span dir=\"ltr\">you're</span> بسلاسة."
        ]
      },
      {
        "id": "A2-05",
        "num": "A2 · 05",
        "title": "تنظيف الطاولة وركن الأكل بعد الغداء",
        "topic": "توزيع الأدوار والنظافة",
        "audioPath": "/media/kitchen/A2-05.mp3",
        "dialogueLines": [
          {
            "speaker": "Adel:",
            "text": "Lunch is all done. I'll wash the pots if you wipe down the table."
          },
          {
            "speaker": "Matt:",
            "text": "Deal. Where is the clean sponge?"
          },
          {
            "speaker": "Adel:",
            "text": "Right next to the water jugs, under the rack."
          },
          {
            "speaker": "Matt:",
            "text": "Got it. Let's get this area looking clean."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level A2, Conversation five. Cleaning up after lunch.",
            "start": 0,
            "end": 3.46
          },
          {
            "speaker": "Omar:",
            "text": "Lunch is all done. I'll wash the pots if you wipe down the table.",
            "start": 3.46,
            "end": 10.75
          },
          {
            "speaker": "Sam:",
            "text": "Deal. Where is the clean sponge?",
            "start": 10.75,
            "end": 13.85
          },
          {
            "speaker": "Omar:",
            "text": "Right next to the water jugs, under the rack.",
            "start": 13.85,
            "end": 17.15
          },
          {
            "speaker": "Sam:",
            "text": "Got it. Let's get this area looking clean.",
            "start": 17.15,
            "end": 20.81
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Wipe down' means clean a surface with a wet cloth. 'Deal' means agreed. 'Got it' means I understand / found it.",
            "start": 20.81,
            "end": 37.99
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'Lunch is all done' → Lun-chi-zall done. In 'wipe down', keep the P light.",
            "start": 37.99,
            "end": 57.7
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">wipe down</span> — يمسح (الطاولة أو المكان) بقطعة قماش مبللة.",
          "<span class=\"phrase\">Deal</span> — اتفقنا!",
          "<span class=\"phrase\">Got it</span> — فهمت / وصلت / لقيتها.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">wipe down / looking clean</span> — ربط الأصوات: في <span dir=\"ltr\">wipe down</span> نُبقي <span dir=\"ltr\">p</span> خفيفة جداً دون انفجار هوائي، وفي الحديث السريع تتحول <span dir=\"ltr\">looking</span> أحياناً إلى <span dir=\"ltr\">lookin'</span>."
        ]
      }
    ]
  },
  {
    "code": "B1",
    "title": "المستوى B1 (المتوسط): الأفعال المركبة وتدفق الحديث اليومي",
    "noteHtml": "استخدام الأفعال المركبة الشائعة مثل <span dir=\"ltr\">whip up</span> و <span dir=\"ltr\">stock up</span> و <span dir=\"ltr\">cover for</span>.",
    "conversations": [
      {
        "id": "B1-01",
        "num": "B1 · 01",
        "title": "تغطية وردية زميل مرهق",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/B1-01.mp3",
        "dialogueLines": [
          {
            "speaker": "Fadi:",
            "text": "Hey, you look beat. Aren't you supposed to cook dinner tonight?"
          },
          {
            "speaker": "Ryan:",
            "text": "Yeah, I have a terrible headache, though."
          },
          {
            "speaker": "Fadi:",
            "text": "Go lie down on your bedding. I'll cover for you tonight."
          },
          {
            "speaker": "Ryan:",
            "text": "Seriously? Thanks, man. I owe you one!"
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B1, Conversation one. Covering a shift.",
            "start": 0,
            "end": 4.17
          },
          {
            "speaker": "Omar:",
            "text": "Hey, you look beat. Aren't you supposed to cook dinner tonight?",
            "start": 4.17,
            "end": 8.64
          },
          {
            "speaker": "Sam:",
            "text": "Yeah, I have a terrible headache, though.",
            "start": 8.64,
            "end": 11.55
          },
          {
            "speaker": "Omar:",
            "text": "Go lie down on your bedding. I'll cover for you tonight.",
            "start": 11.55,
            "end": 14.9
          },
          {
            "speaker": "Sam:",
            "text": "Seriously? Thanks, man. I owe you one!",
            "start": 14.9,
            "end": 18.84
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'You look beat' means exhausted. 'Cover for you' means take your duty. 'I owe you one' means I'll return the favor.",
            "start": 18.84,
            "end": 31.5
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'supposed to' → suppos-ta. 'Cover for you' → cover fer you.",
            "start": 31.5,
            "end": 42.96
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">you look beat</span> — شكلك مرهق جداً (<span class=\"phrase\">beat</span> هنا بمعنى متعب للغاية).",
          "<span class=\"phrase\">cover for you</span> — سأغطي مكانك / سأقوم بدورك.",
          "<span class=\"phrase\">I owe you one</span> — لك عندي جميلة / أردها لك المرة الجاية.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">supposed to / cover for you</span> — ربط الأصوات: تُنطق <span dir=\"ltr\">supposed to</span> متصلة بدون نطق <span dir=\"ltr\">d</span> فتصبح <span dir=\"ltr\">suppos-ta</span>، وتُخفف <span dir=\"ltr\">for</span> إلى <span dir=\"ltr\">fer</span>."
        ]
      },
      {
        "id": "B1-02",
        "num": "B1 · 02",
        "title": "تحضير فطار سريع قبل النزول",
        "topic": "إعداد الإفطار للمجموعة",
        "audioPath": "/media/kitchen/B1-02.mp3",
        "dialogueLines": [
          {
            "speaker": "Mazen:",
            "text": "We're running late! Do we have time to eat?"
          },
          {
            "speaker": "Luke:",
            "text": "Don't stress. I can whip up some eggs and warm up the bread on the coil in five minutes."
          },
          {
            "speaker": "Mazen:",
            "text": "That'd be awesome. I'll pour the tea while you cook."
          },
          {
            "speaker": "Luke:",
            "text": "Sounds like a plan. We can grab a bite and head out."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B1, Conversation two. A quick breakfast.",
            "start": 0,
            "end": 0.99
          },
          {
            "speaker": "Omar:",
            "text": "We're running late! Do we have time to eat?",
            "start": 0.99,
            "end": 4.12
          },
          {
            "speaker": "Sam:",
            "text": "Don't stress. I can whip up some eggs and warm up the bread on the coil in five minutes.",
            "start": 4.12,
            "end": 11.98
          },
          {
            "speaker": "Omar:",
            "text": "That'd be awesome. I'll pour the tea while you cook.",
            "start": 11.98,
            "end": 15.37
          },
          {
            "speaker": "Sam:",
            "text": "Sounds like a plan. We can grab a bite and head out.",
            "start": 15.37,
            "end": 18.54
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Whip up' means make a quick meal. 'Sounds like a plan' means let's do it. 'Grab a bite' means eat quickly.",
            "start": 18.54,
            "end": 30.07
          },
          {
            "speaker": "Sam:",
            "text": "Phrasal verb linking: 'whip up' → whi-pup, 'warm up' → war-mup, 'grab a bite' → gra-ba bite.",
            "start": 30.07,
            "end": 41.69
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">whip up</span> — يجهز أكلة بسرعة وسهولة.",
          "<span class=\"phrase\">Sounds like a plan</span> — خطة ممتازة / يلا بينا.",
          "<span class=\"phrase\">grab a bite</span> — نأكل لقمة على السريع.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">whip‿up / warm‿up / grab‿a bite</span> — ربط الأصوات: ربط الساكن بالمتحرك في الأفعال المركبة أساسي جداً: <span dir=\"ltr\">whi-pup</span> و <span dir=\"ltr\">war-mup</span> و <span dir=\"ltr\">gra-ba</span>."
        ]
      },
      {
        "id": "B1-03",
        "num": "B1 · 03",
        "title": "مراجعة الآيس بوكس قبل ما الأكل يبوظ",
        "topic": "التنسيق حول المكونات",
        "audioPath": "/media/kitchen/B1-03.mp3",
        "dialogueLines": [
          {
            "speaker": "Tamer:",
            "text": "Before we stock up on groceries, let's check what's left in the cooler."
          },
          {
            "speaker": "Kevin:",
            "text": "Good call. We bought way too much cheese last week."
          },
          {
            "speaker": "Tamer:",
            "text": "Also, those tomatoes are getting soft. We should use them today before they go bad."
          },
          {
            "speaker": "Kevin:",
            "text": "Let's make a big salad for lunch so nothing goes to waste."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B1, Conversation three. Checking the cooler.",
            "start": 0,
            "end": 4.14
          },
          {
            "speaker": "Omar:",
            "text": "Before we stock up on groceries, let's check what's left in the cooler.",
            "start": 4.14,
            "end": 8.06
          },
          {
            "speaker": "Sam:",
            "text": "Good call. We bought way too much cheese last week.",
            "start": 8.06,
            "end": 11.84
          },
          {
            "speaker": "Omar:",
            "text": "Also, those tomatoes are getting soft. We should use them today before they go bad.",
            "start": 11.84,
            "end": 16.79
          },
          {
            "speaker": "Sam:",
            "text": "Let's make a big salad for lunch so nothing goes to waste.",
            "start": 16.79,
            "end": 20.93
          },
          {
            "speaker": "Omar:",
            "text": "Phrases: 'Stock up on' means buy supplies to last. 'Good call' means smart decision. 'Go bad' means spoil.",
            "start": 20.93,
            "end": 33.87
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'stock up on' → sto-ku-pon. 'Use them today' → use-um today.",
            "start": 33.87,
            "end": 45.43
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">stock up on</span> — يشتري كمية تكفي لفترة / يموّن الغرفة.",
          "<span class=\"phrase\">Good call</span> — فكرة موفقة / قرار سليم.",
          "<span class=\"phrase\">go bad</span> — يفسد / يبوظ (للطعام).",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">stock‿up‿on / use them today</span> — ربط الأصوات: تُنطق <span dir=\"ltr\">stock up on</span> ككلمة واحدة متصلة (<span dir=\"ltr\">sto-ku-pon</span>)، وتُخفف <span dir=\"ltr\">them</span> إلى <span dir=\"ltr\">əm</span>."
        ]
      },
      {
        "id": "B1-04",
        "num": "B1 · 04",
        "title": "بواقي الأكل في الآيس بوكس للجميع أم خاصة؟",
        "topic": "التنسيق حول المكونات والمساحة",
        "audioPath": "/media/kitchen/B1-04.mp3",
        "dialogueLines": [
          {
            "speaker": "Wael:",
            "text": "Hey, is that leftover chicken in the cooler fair game?"
          },
          {
            "speaker": "Josh:",
            "text": "Yeah, go for it! I cooked it for the whole room yesterday."
          },
          {
            "speaker": "Wael:",
            "text": "Cool, I just didn't want to eat someone's personal meal."
          },
          {
            "speaker": "Josh:",
            "text": "No worries. If it's private, guys usually put their name on the container."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B1, Conversation four. Leftovers in the cooler.",
            "start": 0,
            "end": 4.71
          },
          {
            "speaker": "Omar:",
            "text": "Hey, is that leftover chicken in the cooler fair game?",
            "start": 4.71,
            "end": 8.05
          },
          {
            "speaker": "Sam:",
            "text": "Yeah, go for it! I cooked it for the whole room yesterday.",
            "start": 8.05,
            "end": 11.52
          },
          {
            "speaker": "Omar:",
            "text": "Cool, I just didn't want to eat someone's personal meal.",
            "start": 11.52,
            "end": 14.98
          },
          {
            "speaker": "Sam:",
            "text": "No worries. If it's private, guys usually put their name on the container.",
            "start": 14.98,
            "end": 19.1
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Leftover' means extra food from earlier. 'Fair game' means open for anyone. 'Go for it' means help yourself.",
            "start": 19.1,
            "end": 29.8
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'Go for it' → go fo-rit. 'Put their name on it' → nay-mo-nit.",
            "start": 29.8,
            "end": 39.58
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">leftover</span> — بواقي الأكل من وجبة سابقة.",
          "<span class=\"phrase\">fair game</span> — متاح للجميع (أي شخص يقدر ياخد منه).",
          "<span class=\"phrase\">go for it!</span> — اتفضل / خد راحتك!",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">go for‿it / put their name‿on‿it</span> — ربط الأصوات: نربط <span dir=\"ltr\">r</span> مع <span dir=\"ltr\">it</span> (<span dir=\"ltr\">fo-rit</span>)، ونربط <span dir=\"ltr\">m</span> مع <span dir=\"ltr\">on</span> ثم <span dir=\"ltr\">n</span> مع <span dir=\"ltr\">it</span> (<span dir=\"ltr\">nay-mo-nit</span>)."
        ]
      },
      {
        "id": "B1-05",
        "num": "B1 · 05",
        "title": "تخفيف الملح والتوابل عشان الكل ياكل",
        "topic": "التأكد من مناسبة الأكل للجميع",
        "audioPath": "/media/kitchen/B1-05.mp3",
        "dialogueLines": [
          {
            "speaker": "Sherif:",
            "text": "Hey, remember Abu Khaled is watching his blood pressure, so go easy on the salt."
          },
          {
            "speaker": "Adam:",
            "text": "Oh, thanks for reminding me! I almost dumped too much in."
          },
          {
            "speaker": "Sherif:",
            "text": "Everyone can just add salt to their own plate if they want more."
          },
          {
            "speaker": "Adam:",
            "text": "Smart. I'll also set some plain portions aside before adding pepper."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B1, Conversation five. Going easy on the salt.",
            "start": 0,
            "end": 5.15
          },
          {
            "speaker": "Omar:",
            "text": "Hey, remember Abu Khaled is watching his blood pressure, so go easy on the salt.",
            "start": 5.15,
            "end": 13.47
          },
          {
            "speaker": "Sam:",
            "text": "Oh, thanks for reminding me! I almost dumped too much in.",
            "start": 13.47,
            "end": 16.89
          },
          {
            "speaker": "Omar:",
            "text": "Everyone can just add salt to their own plate if they want more.",
            "start": 16.89,
            "end": 21.72
          },
          {
            "speaker": "Sam:",
            "text": "Smart. I'll also set some plain portions aside before adding pepper.",
            "start": 21.72,
            "end": 26.72
          },
          {
            "speaker": "Omar:",
            "text": "Phrases: 'Go easy on' means don't use too much. 'Set some aside' means save a portion separately.",
            "start": 26.72,
            "end": 35.52
          },
          {
            "speaker": "Sam:",
            "text": "Vowel-to-vowel linking: 'go easy on' adds a gentle Y glide → go easy-yon. 'Set some aside' → su-maside.",
            "start": 35.52,
            "end": 51
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">go easy on...</span> — خفّف من... / لا تكثر من...",
          "<span class=\"phrase\">set some aside</span> — شيل شوية على جنب.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">go easy‿on / set some‿aside</span> — ربط الأصوات: نضيف صوت <span dir=\"ltr\">y</span> خفيف للربط بين <span dir=\"ltr\">easy</span> و <span dir=\"ltr\">on</span> (<span dir=\"ltr\">easy-yon</span>)، ونربط <span dir=\"ltr\">m</span> مع <span dir=\"ltr\">aside</span> (<span dir=\"ltr\">su-maside</span>)."
        ]
      }
    ]
  },
  {
    "code": "B2",
    "title": "المستوى B2 (فوق المتوسط): التفاوض اللبق والتعبيرات الاصطلاحية",
    "noteHtml": "التعبير عن الانزعاج بأدب، إدارة الحساسية الغذائية، وتنظيم المجهود الجماعي.",
    "conversations": [
      {
        "id": "B2-01",
        "num": "B2 · 01",
        "title": "التزام الجميع بدوره في الغسيل",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/B2-01.mp3",
        "dialogueLines": [
          {
            "speaker": "Karim:",
            "text": "Look, I hate to bring this up, but dirty pots are piling up in the basin again."
          },
          {
            "speaker": "Tyler:",
            "text": "I noticed that too. A couple of guys aren't really pulling their weight."
          },
          {
            "speaker": "Karim:",
            "text": "Let's write down the rotation schedule and tape it near the door so it's crystal clear."
          },
          {
            "speaker": "Tyler:",
            "text": "Good idea. That way nobody can say they forgot."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B2, Conversation one. Pulling your weight.",
            "start": 0,
            "end": 3.41
          },
          {
            "speaker": "Omar:",
            "text": "Look, I hate to bring this up, but dirty pots are piling up in the basin again.",
            "start": 3.41,
            "end": 11.58
          },
          {
            "speaker": "Sam:",
            "text": "I noticed that too. A couple of guys aren't really pulling their weight.",
            "start": 11.58,
            "end": 15.76
          },
          {
            "speaker": "Omar:",
            "text": "Let's write down the rotation schedule and tape it near the door so it's crystal clear.",
            "start": 15.76,
            "end": 20.03
          },
          {
            "speaker": "Sam:",
            "text": "Good idea. That way nobody can say they forgot.",
            "start": 20.03,
            "end": 24.03
          },
          {
            "speaker": "Omar:",
            "text": "Idioms: 'Hate to bring this up' is a polite complaint opener. 'Piling up' means stacking up. 'Pulling their weight' means doing their fair share.",
            "start": 24.03,
            "end": 32.43
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'Piling up' → pi-lin-gup. Keep the T light in 'write down'.",
            "start": 32.43,
            "end": 40.08
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">hate to bring this up</span> — أكره أن أفتح هذا الموضوع (افتتاحية مهذبة لشكوى).",
          "<span class=\"phrase\">piling up</span> — تتراكم (للصحون أو المهام).",
          "<span class=\"phrase\">pulling their weight</span> — يقومون بنصيبهم العادل من الشغل.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">piling‿up / crystal clear</span> — ربط الأصوات: نربط <span dir=\"ltr\">ng</span> في <span dir=\"ltr\">piling</span> مع <span dir=\"ltr\">up</span> (<span dir=\"ltr\">pi-lin-gup</span>)، ونحافظ على إيقاع متساوٍ في <span dir=\"ltr\">crystal clear</span>."
        ]
      },
      {
        "id": "B2-02",
        "num": "B2 · 02",
        "title": "تجهيز مكونات الغداء مسبقاً",
        "topic": "إعداد الغداء للمجموعة",
        "audioPath": "/media/kitchen/B2-02.mp3",
        "dialogueLines": [
          {
            "speaker": "Mostafa:",
            "text": "If we prep the veggies at night, it'll save us a ton of time before lunch."
          },
          {
            "speaker": "Eric:",
            "text": "I'm in, as long as we all pitch in with the chopping and packing."
          },
          {
            "speaker": "Mostafa:",
            "text": "Definitely. We can store the chopped mix in the ice box overnight."
          },
          {
            "speaker": "Eric:",
            "text": "Deal. That beats scrambling to cook on one coil at noon."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B2, Conversation two. Prepping lunch ahead.",
            "start": 0,
            "end": 4.42
          },
          {
            "speaker": "Omar:",
            "text": "If we prep the veggies at night, it'll save us a ton of time before lunch.",
            "start": 4.42,
            "end": 9.32
          },
          {
            "speaker": "Sam:",
            "text": "I'm in, as long as we all pitch in with the chopping and packing.",
            "start": 9.32,
            "end": 13.23
          },
          {
            "speaker": "Omar:",
            "text": "Definitely. We can store the chopped mix in the ice box overnight.",
            "start": 13.23,
            "end": 17.45
          },
          {
            "speaker": "Sam:",
            "text": "Deal. That beats scrambling to cook on one coil at noon.",
            "start": 17.45,
            "end": 21.76
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Save us a ton of time' means save huge time. 'Pitch in' means contribute together. 'That beats scrambling' means much better than rushing.",
            "start": 21.76,
            "end": 36.92
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'save us a ton of time' → say-vu-sa to-nuh time.",
            "start": 36.92,
            "end": 47.57
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">save us a ton of time</span> — سيوفر علينا وقتاً ضخماً.",
          "<span class=\"phrase\">pitch in</span> — يساهم / يشارك في المجهود.",
          "<span class=\"phrase\">That beats...</span> — هذا أفضل بكثير من...",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">save‿us‿a ton‿of time / I'm‿in</span> — ربط الأصوات: تتصل أربع كلمات معاً في <span dir=\"ltr\">say-vu-sa to-nə time</span>، وتُختصر <span dir=\"ltr\">of</span> إلى <span dir=\"ltr\">ə</span> خفيفة."
        ]
      },
      {
        "id": "B2-03",
        "num": "B2 · 03",
        "title": "التصرف بالمكونات الموجودة في الغرفة",
        "topic": "التنسيق حول المكونات",
        "audioPath": "/media/kitchen/B2-03.mp3",
        "dialogueLines": [
          {
            "speaker": "Bilal:",
            "text": "We're short on fresh veggies, and nobody has time to walk to the canteen right now."
          },
          {
            "speaker": "Greg:",
            "text": "Let's just make do with what's in the dry bin. We have canned beans and tuna."
          },
          {
            "speaker": "Bilal:",
            "text": "Plus some rice and spices. We can stretch it into a solid meal for everyone."
          },
          {
            "speaker": "Greg:",
            "text": "Perfect. Let's get it on the heating stone and call it a day."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B2, Conversation three. Making do with what we have.",
            "start": 0,
            "end": 2.58
          },
          {
            "speaker": "Omar:",
            "text": "We're short on fresh veggies, and nobody has time to walk to the canteen right now.",
            "start": 2.58,
            "end": 9.97
          },
          {
            "speaker": "Sam:",
            "text": "Let's just make do with what's in the dry bin. We have canned beans and tuna.",
            "start": 9.97,
            "end": 15.16
          },
          {
            "speaker": "Omar:",
            "text": "Plus some rice and spices. We can stretch it into a solid meal for everyone.",
            "start": 15.16,
            "end": 19.84
          },
          {
            "speaker": "Sam:",
            "text": "Perfect. Let's get it on the heating stone and call it a day.",
            "start": 19.84,
            "end": 24.04
          },
          {
            "speaker": "Omar:",
            "text": "Phrases: 'Make do with' means manage with what's available. 'Stretch it into' means make it feed everyone. 'Call it a day' means finish up.",
            "start": 24.04,
            "end": 44.62
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'Short on' → shor-don. 'Stretch it into' → stret-chi-tinto.",
            "start": 44.62,
            "end": 48.98
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">make do with</span> — يتصرف بما هو متاح / يمشي حاله بالموجود.",
          "<span class=\"phrase\">stretch it into</span> — يمد الأكلة أو يزودها لتكفي المجموعة.",
          "<span class=\"phrase\">call it a day</span> — نكتفي بهذا القدر / نخلص ونرتاح.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">short‿on / stretch‿it‿into</span> — ربط الأصوات: تتحول <span dir=\"ltr\">t</span> في <span dir=\"ltr\">short on</span> إلى <span dir=\"ltr\">d</span> خفيفة (<span dir=\"ltr\">shor-don</span>)، ونربط <span dir=\"ltr\">ch</span> مع <span dir=\"ltr\">it</span> (<span dir=\"ltr\">stret-chit</span>)."
        ]
      },
      {
        "id": "B2-04",
        "num": "B2 · 04",
        "title": "منع تلامس الأطعمة بسبب الحساسية",
        "topic": "التأكد من مناسبة الأكل للجميع",
        "audioPath": "/media/kitchen/B2-04.mp3",
        "dialogueLines": [
          {
            "speaker": "Hany:",
            "text": "Quick reminder: David is severely allergic to peanuts, so let's play it safe."
          },
          {
            "speaker": "Sean:",
            "text": "Good catch. Should we use a separate cutting board and knife?"
          },
          {
            "speaker": "Hany:",
            "text": "Yes, we can't risk any cross-contamination in a shared room."
          },
          {
            "speaker": "Sean:",
            "text": "Got it. I'll keep everything nut-free on this side of the table."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B2, Conversation four. Allergies and cross-contamination.",
            "start": 0,
            "end": 5.47
          },
          {
            "speaker": "Omar:",
            "text": "Quick reminder: David is severely allergic to peanuts, so let's play it safe.",
            "start": 5.47,
            "end": 14.78
          },
          {
            "speaker": "Sam:",
            "text": "Good catch. Should we use a separate cutting board and knife?",
            "start": 14.78,
            "end": 18.98
          },
          {
            "speaker": "Omar:",
            "text": "Yes, we can't risk any cross-contamination in a shared room.",
            "start": 18.98,
            "end": 22.54
          },
          {
            "speaker": "Sam:",
            "text": "Got it. I'll keep everything nut-free on this side of the table.",
            "start": 22.54,
            "end": 31.41
          },
          {
            "speaker": "Omar:",
            "text": "Key phrases: 'Play it safe' means avoid risk. 'Good catch' means smart observation. 'Cross-contamination' means allergen transfer.",
            "start": 31.41,
            "end": 37.51
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'allergic to' → allergic tuh. 'Play it safe' → play-yit safe.",
            "start": 37.51,
            "end": 47.5
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">play it safe</span> — نأخذ حذرنا / نختار الطريق الآمن.",
          "<span class=\"phrase\">Good catch</span> — ملاحظة ذكية في وقتها.",
          "<span class=\"phrase\">cross-contamination</span> — انتقال مسببات الحساسية أو التلوث من أداة لأخرى.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">allergic to / play‿it safe</span> — ربط الأصوات: تُخفف <span dir=\"ltr\">to</span> إلى <span dir=\"ltr\">tə</span>، وفي <span dir=\"ltr\">play it</span> نضيف <span dir=\"ltr\">y</span> خفيفة (<span dir=\"ltr\">play-yit</span>) دون الوقوف على <span dir=\"ltr\">t</span>."
        ]
      },
      {
        "id": "B2-05",
        "num": "B2 · 05",
        "title": "الاتفاق على تقسيم التحضير والتنظيف",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/B2-05.mp3",
        "dialogueLines": [
          {
            "speaker": "Nader:",
            "text": "Cooking for eight guys on a single heater and cleaning up solo is a bit much."
          },
          {
            "speaker": "Cole:",
            "text": "Fair enough. How about we meet halfway: whoever cooks doesn't touch a single dish?"
          },
          {
            "speaker": "Nader:",
            "text": "Now you're talking! That's a much fairer trade."
          },
          {
            "speaker": "Cole:",
            "text": "Agreed. Two guys cook, two guys wash up, and we knock it out fast."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level B2, Conversation five. Splitting prep and cleanup.",
            "start": 0,
            "end": 4.27
          },
          {
            "speaker": "Omar:",
            "text": "Cooking for eight guys on a single heater and cleaning up solo is a bit much.",
            "start": 4.27,
            "end": 9.35
          },
          {
            "speaker": "Sam:",
            "text": "Fair enough. How about we meet halfway: whoever cooks doesn't touch a single dish?",
            "start": 9.35,
            "end": 15.1
          },
          {
            "speaker": "Omar:",
            "text": "Now you're talking! That's a much fairer trade.",
            "start": 15.1,
            "end": 18.26
          },
          {
            "speaker": "Sam:",
            "text": "Agreed. Two guys cook, two guys wash up, and we knock it out fast.",
            "start": 18.26,
            "end": 22.74
          },
          {
            "speaker": "Omar:",
            "text": "Idioms: 'Meet halfway' means compromise fairly. 'Now you're talking!' means great idea. 'Knock it out' means finish fast.",
            "start": 22.74,
            "end": 34.96
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'knock it out' flows as no-ki-dout.",
            "start": 34.96,
            "end": 43.9
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">meet halfway</span> — نتقابل في منتصف الطريق (حل وسط يرضي الطرفين).",
          "<span class=\"phrase\">Now you're talking!</span> — أيوه كده! / ده الكلام المظبوط!",
          "<span class=\"phrase\">knock it out</span> — ينجز المهمة بسرعة وكفاءة.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">meet halfway / knock‿it‿out</span> — ربط الأصوات: تُنطق <span dir=\"ltr\">knock it out</span> متصلة بالكامل بتحويل <span dir=\"ltr\">t</span> إلى <span dir=\"ltr\">d</span> خفيفة: <span dir=\"ltr\">no-ki-dout</span>."
        ]
      }
    ]
  },
  {
    "code": "C1",
    "title": "المستوى C1 (المتقدم): اللباقة، الدعابة الخفيفة، وحل الأزمات",
    "noteHtml": "التعامل مع السهو بلباقة، إدارة الضغط المفاجئ، وتقديم خيارات مرنة للجميع.",
    "conversations": [
      {
        "id": "C1-01",
        "num": "C1 · 01",
        "title": "نسيان الدور دون توتر",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/C1-01.mp3",
        "dialogueLines": [
          {
            "speaker": "Zayd:",
            "text": "Shoot, was I supposed to do the breakfast cleanup and refill the water jugs? It completely slipped my mind."
          },
          {
            "speaker": "Dylan:",
            "text": "Yeah, it was your slot, but I already washed the pot and walked over to the filter."
          },
          {
            "speaker": "Zayd:",
            "text": "Thanks for cutting me some slack. Let me square things away by taking your Sunday shift."
          },
          {
            "speaker": "Dylan:",
            "text": "Works for me! Just don't make it a habit."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C1, Conversation one. Smoothing over a missed shift.",
            "start": 0,
            "end": 4.76
          },
          {
            "speaker": "Omar:",
            "text": "Shoot, was I supposed to do the breakfast cleanup and refill the water jugs? It completely slipped my mind.",
            "start": 4.76,
            "end": 11.14
          },
          {
            "speaker": "Sam:",
            "text": "Yeah, it was your slot, but I already washed the pot and walked over to the filter.",
            "start": 11.14,
            "end": 20.51
          },
          {
            "speaker": "Omar:",
            "text": "Thanks for cutting me some slack. Let me square things away by taking your Sunday shift.",
            "start": 20.51,
            "end": 23.38
          },
          {
            "speaker": "Sam:",
            "text": "Works for me! Just don't make it a habit.",
            "start": 23.38,
            "end": 28.16
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Slipped my mind' means I forgot. 'Cut someone some slack' means give them a break. 'Square things away' means settle fairly.",
            "start": 28.16,
            "end": 41.8
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'slipped my mind' → slip-my mind. 'Square things away' → thing-zaway.",
            "start": 41.8,
            "end": 48.82
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">completely slipped my mind</span> — راح عن بالي تماماً / نسيت خالص.",
          "<span class=\"phrase\">cut someone some slack</span> — يتساهل مع شخص / يعذره المرة دي.",
          "<span class=\"phrase\">square things away</span> — يرتب الأمور / يعوض التقصير ويصفي الحساب.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">slipped my mind / square things‿away</span> — ربط الأصوات: تسقط <span dir=\"ltr\">t</span> الأخيرة في <span dir=\"ltr\">slipped</span> قبل <span dir=\"ltr\">my</span> (<span dir=\"ltr\">slip-my</span>)، ونربط <span dir=\"ltr\">z</span> في <span dir=\"ltr\">things</span> مع <span dir=\"ltr\">away</span> (<span dir=\"ltr\">thing-zaway</span>)."
        ]
      },
      {
        "id": "C1-02",
        "num": "C1 · 02",
        "title": "تجهيز غداء لمجموعة إضافية في وقت ضيق",
        "topic": "إعداد الغداء للمجموعة",
        "audioPath": "/media/kitchen/C1-02.mp3",
        "dialogueLines": [
          {
            "speaker": "Ayman:",
            "text": "Bad news—the guys from the next room are joining us for lunch, so we're feeding twelve on short notice."
          },
          {
            "speaker": "Owen:",
            "text": "Alright, it's all hands on deck then. Let's tag-team the prep."
          },
          {
            "speaker": "Ayman:",
            "text": "You get the rice started on the main coil, and I'll handle the stew on the second heater."
          },
          {
            "speaker": "Owen:",
            "text": "Done. If we stay out of each other's way, we'll pull it off by noon."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C1, Conversation two. Feeding a bigger group on short notice.",
            "start": 0,
            "end": 4.68
          },
          {
            "speaker": "Omar:",
            "text": "Bad news—the guys from the next room are joining us for lunch, so we're feeding twelve on short notice.",
            "start": 4.68,
            "end": 13.98
          },
          {
            "speaker": "Sam:",
            "text": "Alright, it's all hands on deck then. Let's tag-team the prep.",
            "start": 13.98,
            "end": 22.15
          },
          {
            "speaker": "Omar:",
            "text": "You get the rice started on the main coil, and I'll handle the stew on the second heater.",
            "start": 22.15,
            "end": 26.96
          },
          {
            "speaker": "Sam:",
            "text": "Done. If we stay out of each other's way, we'll pull it off by noon.",
            "start": 26.96,
            "end": 31.23
          },
          {
            "speaker": "Omar:",
            "text": "Key expressions: 'On short notice' means little warning. 'All hands on deck' means everyone helps. 'Tag-team' means work as a pair. 'Pull it off' means succeed.",
            "start": 31.23,
            "end": 38.47
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'All hands on deck' → hand-zon deck. 'Pull it off' → pu-li-toff.",
            "start": 38.47,
            "end": 46.44
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">on short notice</span> — قبل الموعد بوقت قصير جداً / فجأة.",
          "<span class=\"phrase\">all hands on deck</span> — حالة طوارئ تتطلب مشاركة الجميع فوراً.",
          "<span class=\"phrase\">tag-team</span> — نتناوب أو نتعاون كفريق لإنجاز المهمة معاً.",
          "<span class=\"phrase\">pull it off</span> — ينجح في تحقيق شيء صعب.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">all hands‿on deck / pull‿it‿off</span> — ربط الأصوات: نربط <span dir=\"ltr\">z</span> في <span dir=\"ltr\">hands</span> مع <span dir=\"ltr\">on</span> (<span dir=\"ltr\">hand-zon</span>)، ونربط <span dir=\"ltr\">pull it off</span> لتصبح <span dir=\"ltr\">pu-li-toff</span>."
        ]
      },
      {
        "id": "C1-03",
        "num": "C1 · 03",
        "title": "حملة تنظيف للعلب المنسية في الآيس بوكس",
        "topic": "التنسيق حول المكونات",
        "audioPath": "/media/kitchen/C1-03.mp3",
        "dialogueLines": [
          {
            "speaker": "Khaled:",
            "text": "Honestly, half the containers at the bottom of the ice box have seen better days."
          },
          {
            "speaker": "Brett:",
            "text": "Tell me about it. The ice packs are half-melted and everything's getting soggy."
          },
          {
            "speaker": "Khaled:",
            "text": "Let's do a clean sweep tonight—anything unlabeled or spoiled gets tossed out, and we drain the water."
          },
          {
            "speaker": "Brett:",
            "text": "Amen to that. Let's give the guys a quick heads-up first so nobody panics."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C1, Conversation three. Cleaning out the ice box.",
            "start": 0,
            "end": 2.16
          },
          {
            "speaker": "Omar:",
            "text": "Honestly, half the containers at the bottom of the ice box have seen better days.",
            "start": 2.16,
            "end": 6.78
          },
          {
            "speaker": "Sam:",
            "text": "Tell me about it. The ice packs are half-melted and everything's getting soggy.",
            "start": 6.78,
            "end": 10.29
          },
          {
            "speaker": "Omar:",
            "text": "Let's do a clean sweep tonight—anything unlabeled or spoiled gets tossed out, and we drain the water.",
            "start": 10.29,
            "end": 15.39
          },
          {
            "speaker": "Sam:",
            "text": "Amen to that. Let's give the guys a quick heads-up first so nobody panics.",
            "start": 15.39,
            "end": 21.28
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Has seen better days' means old or spoiled. 'Do a clean sweep' means clear everything out. 'Tossed out' means thrown away.",
            "start": 21.28,
            "end": 29.87
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'Tell me about it' → Tell me-wabou-dit. 'Tossed out' → tos-tout.",
            "start": 29.87,
            "end": 42.79
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">has seen better days</span> — قديم وتالف (تعبير مهذب وساخر عن الأكل البايظ).",
          "<span class=\"phrase\">do a clean sweep</span> — يعمل حملة جرد وتنظيف شاملة.",
          "<span class=\"phrase\">tossed out</span> — يُرمى في القمامة.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">Tell me about‿it / tossed‿out</span> — ربط الأصوات: نضيف <span dir=\"ltr\">w</span> خفيفة بين <span dir=\"ltr\">me</span> و <span dir=\"ltr\">about</span> (<span dir=\"ltr\">me-wabout</span>) ثم <span dir=\"ltr\">d</span> خفيفة (<span dir=\"ltr\">abou-dit</span>)، ونربط <span dir=\"ltr\">t</span> في <span dir=\"ltr\">tossed</span> مع <span dir=\"ltr\">out</span> (<span dir=\"ltr\">tos-tout</span>)."
        ]
      },
      {
        "id": "C1-04",
        "num": "C1 · 04",
        "title": "إرضاء الأذواق الصعبة بدون طبخ وجبتين",
        "topic": "التأكد من مناسبة الأكل للجميع",
        "audioPath": "/media/kitchen/C1-04.mp3",
        "dialogueLines": [
          {
            "speaker": "Marwan:",
            "text": "Between the older guys watching their diet and a few picky eaters, cooking one fixed dish is tough."
          },
          {
            "speaker": "Evan:",
            "text": "Why not do a build-your-own wrap spread? Everyone can customize their own plate."
          },
          {
            "speaker": "Marwan:",
            "text": "Genius. That way nobody feels left out, and we only need one round on the coil heater."
          },
          {
            "speaker": "Evan:",
            "text": "Exactly—zero complaints and minimal effort."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C1, Conversation four. Catering to picky eaters.",
            "start": 0,
            "end": 3.82
          },
          {
            "speaker": "Omar:",
            "text": "Between the older guys watching their diet and a few picky eaters, cooking one fixed dish is tough.",
            "start": 3.82,
            "end": 15.3
          },
          {
            "speaker": "Sam:",
            "text": "Why not do a build-your-own wrap spread? Everyone can customize their own plate.",
            "start": 15.3,
            "end": 20.22
          },
          {
            "speaker": "Omar:",
            "text": "Genius. That way nobody feels left out, and we only need one round on the coil heater.",
            "start": 20.22,
            "end": 24.73
          },
          {
            "speaker": "Sam:",
            "text": "Exactly—zero complaints and minimal effort.",
            "start": 24.73,
            "end": 28.25
          },
          {
            "speaker": "Omar:",
            "text": "Vocabulary: 'Picky eaters' are hard to please. 'Build-your-own' means assemble your own meal. 'Feels left out' means feels excluded.",
            "start": 28.25,
            "end": 33.12
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'build your own' → bil-jer own. 'Feels left out' → lef-tout.",
            "start": 33.12,
            "end": 44.35
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">picky eaters</span> — أشخاص يصعب إرضاؤهم في الأكل / بيتشرطوا في الأكل.",
          "<span class=\"phrase\">build-your-own</span> — نظام \"ركّب طبقك بنفسك\" (يُوضع كل مكون منفصلاً).",
          "<span class=\"phrase\">feels left out</span> — يشعر أنه مستبعد أو مهمّش.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">build-your-own / feels left‿out</span> — ربط الأصوات: تندمج <span dir=\"ltr\">build your</span> أحياناً لتصبح <span dir=\"ltr\">bil-jer</span>، ونربط <span dir=\"ltr\">t</span> في <span dir=\"ltr\">left</span> مع <span dir=\"ltr\">out</span> (<span dir=\"ltr\">lef-tout</span>)."
        ]
      },
      {
        "id": "C1-05",
        "num": "C1 · 05",
        "title": "تنظيم زحمة الصبح حول السخان والآيس بوكس",
        "topic": "إعداد الإفطار وتوزيع الأدوار",
        "audioPath": "/media/kitchen/C1-05.mp3",
        "dialogueLines": [
          {
            "speaker": "Ibrahim:",
            "text": "Six-thirty a.m. is always a total bottleneck around the heating stone and tea kettle."
          },
          {
            "speaker": "Nate:",
            "text": "True. If we stagger our breakfast times by fifteen minutes, it'll be smooth sailing."
          },
          {
            "speaker": "Ibrahim:",
            "text": "I'm an early bird anyway, so I can clear out and fold my bedding before the main rush hits."
          },
          {
            "speaker": "Nate:",
            "text": "Perfect. That frees up space in the room for the rest of us."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C1, Conversation five. Managing the morning rush.",
            "start": 0,
            "end": 4.52
          },
          {
            "speaker": "Omar:",
            "text": "Six-thirty AM is always a total bottleneck around the heating stone and tea kettle.",
            "start": 4.52,
            "end": 9.6
          },
          {
            "speaker": "Sam:",
            "text": "True. If we stagger our breakfast times by fifteen minutes, it'll be smooth sailing.",
            "start": 9.6,
            "end": 15.16
          },
          {
            "speaker": "Omar:",
            "text": "I'm an early bird anyway, so I can clear out and fold my bedding before the main rush hits.",
            "start": 15.16,
            "end": 23.76
          },
          {
            "speaker": "Sam:",
            "text": "Perfect. That frees up space in the room for the rest of us.",
            "start": 23.76,
            "end": 28.73
          },
          {
            "speaker": "Omar:",
            "text": "Expressions: 'Bottleneck' is a waiting jam. 'Stagger' means space out times. 'Smooth sailing' means easy and trouble-free.",
            "start": 28.73,
            "end": 43.16
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'clear out' → clea-rout. 'Frees up' → free-zup.",
            "start": 43.16,
            "end": 46.85
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">bottleneck</span> — عنق زجاجة / نقطة ازدحام وتعطيل.",
          "<span class=\"phrase\">stagger</span> — يوزع المواعيد بشكل متدرج لمنع التزاحم.",
          "<span class=\"phrase\">smooth sailing</span> — الأمور هتمشي بسلاسة وهدوء.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">clear‿out / frees‿up</span> — ربط الأصوات: نربط <span dir=\"ltr\">r</span> في <span dir=\"ltr\">clear</span> مع <span dir=\"ltr\">out</span> (<span dir=\"ltr\">clea-rout</span>)، ونربط <span dir=\"ltr\">z</span> في <span dir=\"ltr\">frees</span> مع <span dir=\"ltr\">up</span> (<span dir=\"ltr\">free-zup</span>)."
        ]
      }
    ]
  },
  {
    "code": "C2",
    "title": "المستوى C2 (الإتقان): طلاقة أمريكية أصيلة ومرونة تعبيرية",
    "noteHtml": "استخدام المجازات الحيوية، الإنقاذ السريع للمواقف، والتعبير الدقيق كأهل اللغة.",
    "conversations": [
      {
        "id": "C2-01",
        "num": "C2 · 01",
        "title": "تناغم الفريق في الغرفة كالساعة",
        "topic": "توزيع الأدوار في المطبخ",
        "audioPath": "/media/kitchen/C2-01.mp3",
        "dialogueLines": [
          {
            "speaker": "Yasser:",
            "text": "Gotta hand it to us—the room's cooking rotation is finally firing on all cylinders."
          },
          {
            "speaker": "Blake:",
            "text": "Right? No one's bearing the brunt of the dishwashing or water runs anymore."
          },
          {
            "speaker": "Yasser:",
            "text": "Once everyone bought into the unspoken rule of cleaning as you go, it changed everything."
          },
          {
            "speaker": "Blake:",
            "text": "Night and day difference compared to last month."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C2, Conversation one. Firing on all cylinders.",
            "start": 0,
            "end": 4.88
          },
          {
            "speaker": "Omar:",
            "text": "Gotta hand it to us—the room's cooking rotation is finally firing on all cylinders.",
            "start": 4.88,
            "end": 10.47
          },
          {
            "speaker": "Sam:",
            "text": "Right? No one's bearing the brunt of the dishwashing or water runs anymore.",
            "start": 10.47,
            "end": 15.49
          },
          {
            "speaker": "Omar:",
            "text": "Once everyone bought into the unspoken rule of cleaning as you go, it changed everything.",
            "start": 15.49,
            "end": 20.59
          },
          {
            "speaker": "Sam:",
            "text": "Night and day difference compared to last month.",
            "start": 20.59,
            "end": 23.68
          },
          {
            "speaker": "Omar:",
            "text": "Idioms: 'Firing on all cylinders' means peak efficiency. 'Bearing the brunt of' means carrying the hardest burden. 'Unspoken rule' means understood without writing.",
            "start": 23.68,
            "end": 37.2
          },
          {
            "speaker": "Sam:",
            "text": "Fast reductions: 'Got to' → Gotta, 'hand it' → han-dit, 'firing on all' → fi-rin-go-nall.",
            "start": 37.2,
            "end": 46.32
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">firing on all cylinders</span> — يعمل بأقصى كفاءة وتناغم (تشبيه مستعار من المحركات).",
          "<span class=\"phrase\">bearing the brunt of</span> — يتحمل العبء الأكبر من شيء شاق.",
          "<span class=\"phrase\">unspoken rule</span> — قاعدة متعارف عليها ضمنياً دون الحاجة لكتابتها.",
          "<span class=\"phrase\">clean as you go</span> — تنظف أولاً بأول أثناء الطبخ.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">Gotta hand‿it to us / firing‿on‿all cylinders</span> — ربط الأصوات: تُختصر <span dir=\"ltr\">Got to</span> إلى <span dir=\"ltr\">Gotta</span>، وتُربط <span dir=\"ltr\">hand it</span> (<span dir=\"ltr\">han-dit</span>)، و <span dir=\"ltr\">firing on all</span> (<span dir=\"ltr\">fi-rin-go-nall</span>)."
        ]
      },
      {
        "id": "C2-02",
        "num": "C2 · 02",
        "title": "إنقاذ الغداء بعد لسعة السخان",
        "topic": "إعداد الغداء للمجموعة",
        "audioPath": "/media/kitchen/C2-02.mp3",
        "dialogueLines": [
          {
            "speaker": "Walid:",
            "text": "Don't panic, but the coil ran too hot while I stepped out, and the bottom of the sauce scorched."
          },
          {
            "speaker": "Caleb:",
            "text": "Quick, unplug it and don't stir! Pour the top layer into a fresh pot—we can still salvage the batch."
          },
          {
            "speaker": "Walid:",
            "text": "Good thinking. We'll have to wing it with some garlic and herbs to mask any smoky taste."
          },
          {
            "speaker": "Caleb:",
            "text": "Crisis averted. Nobody will be the wiser."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C2, Conversation two. Salvaging a scorched lunch.",
            "start": 0,
            "end": 1.94
          },
          {
            "speaker": "Omar:",
            "text": "Don't panic, but the coil ran too hot while I stepped out, and the bottom of the sauce scorched.",
            "start": 1.94,
            "end": 10.12
          },
          {
            "speaker": "Sam:",
            "text": "Quick, unplug it and don't stir! Pour the top layer into a fresh pot—we can still salvage the batch.",
            "start": 10.12,
            "end": 16.53
          },
          {
            "speaker": "Omar:",
            "text": "Good thinking. We'll have to wing it with some garlic and herbs to mask any smoky taste.",
            "start": 16.53,
            "end": 21.34
          },
          {
            "speaker": "Sam:",
            "text": "Crisis averted. Nobody will be the wiser.",
            "start": 21.34,
            "end": 24.91
          },
          {
            "speaker": "Omar:",
            "text": "C2 expressions: 'Salvage the batch' means rescue the meal. 'Wing it' means improvise. 'Nobody will be the wiser' means no one will notice.",
            "start": 24.91,
            "end": 39.34
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'wing it' → win-git (soft NG). 'Stepped out' → step-tout.",
            "start": 39.34,
            "end": 47.69
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">salvage the batch</span> — ينقذ الكمية أو الطبخة قبل ما تبوظ كلها.",
          "<span class=\"phrase\">wing it</span> — يرتجل ويتصرف بدون وصفة أو خطة مسبقة.",
          "<span class=\"phrase\">Crisis averted</span> — تم تفادي الأزمة!",
          "<span class=\"phrase\">Nobody will be the wiser</span> — لن يلاحظ أحد ما حدث.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">pour the top layer / wing‿it</span> — ربط الأصوات: نحافظ على <span dir=\"ltr\">ng</span> ناعمة في <span dir=\"ltr\">wing it</span> دون نطق <span dir=\"ltr\">g</span> منفصلة قوية، مع ربطها مباشرة بـ <span dir=\"ltr\">it</span>."
        ]
      },
      {
        "id": "C2-03",
        "num": "C2 · 03",
        "title": "جرد التوابل وحجز المكونات",
        "topic": "التنسيق حول المكونات",
        "audioPath": "/media/kitchen/C2-03.mp3",
        "dialogueLines": [
          {
            "speaker": "Gamal:",
            "text": "Heads-up—I'm calling dibs on the last bottle of cold mineral water in the ice box for my shift."
          },
          {
            "speaker": "Grant:",
            "text": "Fair enough, it's yours. By the way, half these spices in the tin have totally run their course."
          },
          {
            "speaker": "Gamal:",
            "text": "Tell me about it; the cumin smells like cardboard. Let's restock the essentials from scratch."
          },
          {
            "speaker": "Grant:",
            "text": "Agreed. We'll split the bill evenly on the next canteen run."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C2, Conversation three. Calling dibs and restocking.",
            "start": 0,
            "end": 4.08
          },
          {
            "speaker": "Omar:",
            "text": "Heads-up—I'm calling dibs on the last bottle of cold mineral water in the ice box for my shift.",
            "start": 4.08,
            "end": 9.42
          },
          {
            "speaker": "Sam:",
            "text": "Fair enough, it's yours. By the way, half these spices in the tin have totally run their course.",
            "start": 9.42,
            "end": 15.1
          },
          {
            "speaker": "Omar:",
            "text": "Tell me about it; the cumin smells like cardboard. Let's restock the essentials from scratch.",
            "start": 15.1,
            "end": 20.3
          },
          {
            "speaker": "Sam:",
            "text": "Agreed. We'll split the bill evenly on the next canteen run.",
            "start": 20.3,
            "end": 23.81
          },
          {
            "speaker": "Omar:",
            "text": "Idioms: 'Calling dibs on' means claiming priority. 'Run their course' means lost flavor/usefulness. 'From scratch' means starting completely fresh.",
            "start": 23.81,
            "end": 37.35
          },
          {
            "speaker": "Sam:",
            "text": "Linking: 'calling dibs on' → dib-zon. Smooth American R glide in 'run their course'.",
            "start": 37.35,
            "end": 47.4
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">calling dibs on</span> — يحجز لنفسه أولوية أخذ شيء معين.",
          "<span class=\"phrase\">run their course</span> — انتهى عمرها الافتراضي / فقدت نكهتها.",
          "<span class=\"phrase\">from scratch</span> — من الصفر / من جديد بالكامل.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">call dibs‿on / run their course</span> — ربط الأصوات: نربط <span dir=\"ltr\">z</span> في <span dir=\"ltr\">dibs</span> مع <span dir=\"ltr\">on</span> (<span dir=\"ltr\">dib-zon</span>)، ونمد صوت <span dir=\"ltr\">r</span> في <span dir=\"ltr\">course</span> بسلاسة أمريكية."
        ]
      },
      {
        "id": "C2-04",
        "num": "C2 · 04",
        "title": "إرضاء كل الأذواق والأعمار باحترافية",
        "topic": "التأكد من مناسبة الأكل للجميع",
        "audioPath": "/media/kitchen/C2-04.mp3",
        "dialogueLines": [
          {
            "speaker": "Ashraf:",
            "text": "Since we have older guys and younger guys sharing the room, I'd rather err on the side of caution with the menu."
          },
          {
            "speaker": "Julian:",
            "text": "Smart move. Keeping it light on oil and low-sodium caters to pretty much everyone."
          },
          {
            "speaker": "Ashraf:",
            "text": "Exactly. A hearty lentil stew with warm bread always hits the spot after a long day."
          },
          {
            "speaker": "Julian:",
            "text": "Can't go wrong with a crowd-pleaser like that."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C2, Conversation four. Catering to every palate.",
            "start": 0,
            "end": 4.29
          },
          {
            "speaker": "Omar:",
            "text": "Since we have older guys and younger guys sharing the room, I'd rather err on the side of caution with the menu.",
            "start": 4.29,
            "end": 14.41
          },
          {
            "speaker": "Sam:",
            "text": "Smart move. Keeping it light on oil and low-sodium caters to pretty much everyone.",
            "start": 14.41,
            "end": 21.5
          },
          {
            "speaker": "Omar:",
            "text": "Exactly. A hearty lentil stew with warm bread always hits the spot after a long day.",
            "start": 21.5,
            "end": 29.57
          },
          {
            "speaker": "Sam:",
            "text": "Can't go wrong with a crowd-pleaser like that.",
            "start": 29.57,
            "end": 33.26
          },
          {
            "speaker": "Omar:",
            "text": "Phrases: 'Err on the side of caution' means choose the safest option. 'Caters to' means suits needs. 'Hits the spot' means satisfies completely. 'Crowd-pleaser' means universally liked.",
            "start": 33.26,
            "end": 41.65
          },
          {
            "speaker": "Sam:",
            "text": "Connected speech: 'err on' → e-ron, 'side of caution' → si-duh caution.",
            "start": 41.65,
            "end": 46.03
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">err on the side of caution</span> — يحتاط بزيادة / يختار الأحوط دائماً.",
          "<span class=\"phrase\">caters to</span> — يلبي احتياجات أو أذواق فئة معينة.",
          "<span class=\"phrase\">hits the spot</span> — يجي في الجون / يروي الجوع أو التعب تماماً.",
          "<span class=\"phrase\">crowd-pleaser</span> — طبق أو خيار مضمون يعجب الجميع.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">err‿on the side‿of caution / hits the spot</span> — ربط الأصوات: نربط <span dir=\"ltr\">r</span> في <span dir=\"ltr\">err</span> مع <span dir=\"ltr\">on</span> (<span dir=\"ltr\">e-ron</span>)، ونخفف <span dir=\"ltr\">of</span> إلى <span dir=\"ltr\">ə</span> في <span dir=\"ltr\">si-də caution</span>."
        ]
      },
      {
        "id": "C2-05",
        "num": "C2 · 05",
        "title": "تسليم الراية للمجموعة التالية",
        "topic": "توزيع الأدوار وإغلاق المطبخ",
        "audioPath": "/media/kitchen/C2-05.mp3",
        "dialogueLines": [
          {
            "speaker": "Hossam:",
            "text": "Alright, the coil's unplugged, water jugs are topped off, and our corner is officially spic and span."
          },
          {
            "speaker": "Trevor:",
            "text": "Hats off to you guys. You're setting a pretty high bar for next week's crew."
          },
          {
            "speaker": "Hossam:",
            "text": "Just handing off the baton cleanly. Keep up the momentum!"
          },
          {
            "speaker": "Trevor:",
            "text": "Will do—we're leaving it in good hands."
          }
        ],
        "scriptLines": [
          {
            "speaker": "Sam:",
            "text": "Level C2, Conversation five. Handing off the baton.",
            "start": 0,
            "end": 2.39
          },
          {
            "speaker": "Omar:",
            "text": "Alright, the coil's unplugged, water jugs are topped off, and our corner is officially spic and span.",
            "start": 2.39,
            "end": 11.28
          },
          {
            "speaker": "Sam:",
            "text": "Hats off to you guys. You're setting a pretty high bar for next week's crew.",
            "start": 11.28,
            "end": 15.06
          },
          {
            "speaker": "Omar:",
            "text": "Just handing off the baton cleanly. Keep up the momentum!",
            "start": 15.06,
            "end": 18.21
          },
          {
            "speaker": "Sam:",
            "text": "Will do—we're leaving it in good hands.",
            "start": 18.21,
            "end": 20.92
          },
          {
            "speaker": "Omar:",
            "text": "Final idioms: 'Topped off' means filled completely. 'Spic and span' means spotless. 'Hats off' means respect. 'Handing off the baton' means passing responsibility cleanly.",
            "start": 20.92,
            "end": 42.86
          },
          {
            "speaker": "Sam:",
            "text": "Crisp linking: 'topped off' → top-toff, 'hats off' → hat-soff.",
            "start": 42.86,
            "end": 44.47
          }
        ],
        "vocabItems": [
          "<span class=\"phrase\">topped off</span> — مملوءة حتى آخرها.",
          "<span class=\"phrase\">spic and span</span> — يبرق من النظافة / نظيف ومرتب تماماً.",
          "<span class=\"phrase\">Hats off to you</span> — تحية وتقدير لكم (أبدعتم).",
          "<span class=\"phrase\">handing off the baton</span> — تسليم الراية / تسليم المهمة للفريق التالي.",
          "<strong>ربط الأصوات (Connected Speech):</strong> <span class=\"phrase\">topped‿off / Hats‿off / handing‿off</span> — ربط الأصوات: نربط <span dir=\"ltr\">t</span> في <span dir=\"ltr\">topped</span> مع <span dir=\"ltr\">off</span> (<span dir=\"ltr\">top-toff</span>)، و <span dir=\"ltr\">s</span> في <span dir=\"ltr\">Hats</span> مع <span dir=\"ltr\">off</span> (<span dir=\"ltr\">hat-soff</span>)."
        ]
      }
    ]
  }
] as Array<{
  code: CefrLevel;
  title: string;
  noteHtml: string;
  conversations: KitchenConversation[];
}>;

export const KITCHEN_LEVELS: KitchenLevelSection[] = RAW_LEVELS.map((lvl) => ({
  ...lvl,
  defaultSpeed: LEVEL_DEFAULT_SPEEDS[lvl.code],
  shortFocus: LEVEL_META[lvl.code].shortFocus,
  samplePhrases: LEVEL_META[lvl.code].samplePhrases,
}));
