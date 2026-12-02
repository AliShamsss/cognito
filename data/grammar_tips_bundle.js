/* Cognito — 30 Plain-Language Concepts + 20 Hierarchical Step-by-Step Lessons */
window.COGNITO_CONCEPTS = [
  {
    "id": "subject-head",
    "termFa": "فاعل و هستهٔ گروه اسمی",
    "termEn": "Subject & Head Noun",
    "shortDefFa": "کلمهٔ اصلی و رئیسِ گروه فاعلی که مفرد یا جمع بودنِ فعلِ جمله فقط از روی آن تعیین می‌شود.",
    "simpleExplainFa": "در جملات ساده مثل «Brain cells fire»، پیدا کردن فاعل راحت است؛ اما در مقالات علوم شناختی، نویسنده یک عبارت ۱۰ کلمه‌ای مثل «The electrical **activity** of millions of neurons in the visual regions» می‌نویسد! در این شلوغی، فقط یک تک‌کلمه «رئیس» یا **هستهٔ فاعل (Head Noun)** است: کلمه‌ای که **قبل از اولین حرف اضافه** (`of, in, on, with, between, from`) ایستاده است (یعنی `activity`). تمام کلمات بعد از حرف اضافه حکم تزئینات را دارند و فعل جمله (`is`، نه `are`!) فقط از همان تک‌کلمهٔ رئیس اطاعت می‌کند.",
    "analogyFa": "گروه فاعلی را مثل یک قطار تصور کنید: کلمهٔ قبل از اولین حرف اضافه «لوکوموتیو» است و عبارت‌های بعد از `of` و `in` فقط «واگن» هستند؛ چراغِ فعل فقط به لوکوموتیو وصل است، حتی اگر صد نفر مسافر جمع داخل واگن‌ها نشسته باشند!",
    "examples": [
      {
        "en": "The **integration** of sensory signals across cortical areas **is** vital for perception.",
        "fa": "**یکپارچه‌سازیِ** سیگنال‌های حسی در نواحی قشری برای ادراک حیاتی **است** (تطابق `is` با مفرد بودن `integration`، نه `signals` یا `areas`)."
      },
      {
        "en": "**Each** of the participants in the memory trials **was** tested individually.",
        "fa": "**هر یک** از شرکت‌کنندگان در آزمایش‌های حافظه به‌صورت انفرادی آزمون **شد** (هستهٔ فاعل `Each` همیشه مفرد است)."
      }
    ],
    "relatedTopicIds": [
      "grammar-sentence-skeleton",
      "grammar-participles-vs-finite",
      "grammar-parallelism-and-clauses"
    ],
    "tests": [
      {
        "stemEn": "The precise synchronization of neural oscillations across distant cortical networks ________ underlying conscious awareness.",
        "options": [
          "are thought to be",
          "is thought to be",
          "thinking to be",
          "have been thought"
        ],
        "answer": 2,
        "explainFa": "قبل از اولین حرف اضافه (`of`) کلمهٔ مفرد **synchronization** قرار دارد که هستهٔ اصلی فاعل است. کلمات جمعِ `oscillations` و `networks` مفعول حرف اضافه‌اند و نقشی در فعل ندارند؛ بنابراین فعل مفرد **is thought to be** صحیح است."
      },
      {
        "stemEn": "Every one of the synaptic connections formed during early childhood ________ the potential to be reshaped by experience.",
        "options": [
          "retain",
          "retaining",
          "retains",
          "have retained"
        ],
        "answer": 3,
        "explainFa": "هستهٔ فاعل عبارتِ مفردساز **Every one** (قبل از `of`) است، نه `connections`! پس فعل زمان‌دار سوم‌شخص مفرد (**retains**) لازم است."
      }
    ]
  },
  {
    "id": "finite-verb",
    "termFa": "فعل زمان‌دار (اصلی)",
    "termEn": "Finite Verb",
    "shortDefFa": "فعلی که زمانِ مشخص (حال، گذشته یا آینده) دارد و با فاعلِ جمله ست می‌شود تا اسکلت جمله کامل شود.",
    "simpleExplainFa": "در زبان انگلیسی، هیچ جمله‌ای بدون **فعل زمان‌دار (Finite Verb)** حق حیات ندارد! فعل زمان‌دار یعنی فعلی که از روی قیافه‌اش بفهمیم کی رخ داده و با فاعلش هماهنگ است (مثل `seeks`، `began`، `is exhausted`، `has been` یا `can alter`). برعکس، کلماتی که فقط `-ing` دارند (بدون `am/is/are/was/were`) یا `to + فعل` هستند، فعل زمان‌دار محسوب **نمی‌شوند** و تنهایی نمی‌توانند جمله بسازند. اولین سوال شما در هر تست کلوز باید این باشد: «آیا فاعلِ من فعلِ زمان‌دارش را گرفته یا هنوز منتظر فعل اصلی است؟»",
    "analogyFa": "فعل زمان‌دار دقیقاً «موتورِ روشنِ ماشین» است؛ هرچقدر بدنه و صندلی‌های ماشین (فاعل طولانی، صفت‌ها و قیدها) کامل باشند، بدون موتورِ زمان‌دار ماشین از جایش تکان نمی‌خورد و جمله ناقص (Fragment) می‌ماند!",
    "examples": [
      {
        "en": "Chronic stress **impairs** hippocampal neurogenesis in adult mammals.",
        "fa": "استرس مزمن عصب‌زایی هیپوکامپ را در پستانداران بالغ **مختل می‌کند** (`impairs` فعل زمان‌دار در زمان حال ساده است)."
      },
      {
        "en": "Psychoanalysis as a method of treatment **seeks** to bring repressed memories to awareness.",
        "fa": "روان‌کاوی به‌عنوان یک روش درمانی **تلاش می‌کند** خاطرات سرکوب‌شده را به آگاهی بیاورد (`seeks` فعل زمان‌دار است، نه `seeking`)."
      }
    ],
    "relatedTopicIds": [
      "grammar-participles-vs-finite",
      "grammar-sentence-skeleton",
      "grammar-modals-tenses-perfect"
    ],
    "tests": [
      {
        "stemEn": "The prefrontal cortex, along with several subcortical structures, ________ executive functions such as planning and impulse control.",
        "options": [
          "regulating",
          "to regulate",
          "regulates",
          "regulated by"
        ],
        "answer": 3,
        "explainFa": "جمله فاعل دارد (`The prefrontal cortex`) اما هنوز هیچ فعل زمان‌داری نگرفته است! گزینه‌های `regulating`، `to regulate` و `regulated by` همگی غیرزمان‌دارند و جمله را بی‌فعل رها می‌کنند؛ تنها فعل زمان‌دارِ مفرد **regulates** صحیح است."
      },
      {
        "stemEn": "Neuroimaging studies conducted over the last two decades ________ how attention modulates early visual processing.",
        "options": [
          "revealing",
          "to reveal",
          "revealed by",
          "have revealed"
        ],
        "answer": 4,
        "explainFa": "عبارت `conducted over the last two decades` فقط یک توضیح وصفی (`p.p.`) برای `studies` است و فعل اصلی جمله نیست! فاعل جمع `studies` نیازمند فعل زمان‌دار **have revealed** است."
      }
    ]
  },
  {
    "id": "non-finite-verb",
    "termFa": "فعل غیرزمان‌دار",
    "termEn": "Non-finite Verb",
    "shortDefFa": "فرم‌هایی از فعل مثل `V-ing` (بدون فعل `be`)، `p.p.` تنهایی و `to + V` که معنای فعلی دارند اما زمان ندارند و فعل اصلی جمله نمی‌شوند.",
    "simpleExplainFa": "وقتی از ریشهٔ یک فعل طوری استفاده کنیم که دیگر زمانِ گذشته/حال/آینده نشان ندهد و نقش «اسم»، «صفت» یا «قید هدف» بگیرد، به آن **فعل غیرزمان‌دار** می‌گوییم. این خانواده سه عضو معروف دارد: ۱) فرم `V-ing` بدونِ `am/is/are/was/were` (مثل `allowing` یا `reading`)، ۲) اسم مفعول تنهایی `p.p.` (مثل `rules set forth by...`)، و ۳) مصدر با `to` (مثل `to remove`). قانون طلایی کنکور: هر جا جمله فعل زمان‌دارِ خودش را **دارد** و هیچ حرف ربطی (`and / which / because`) در کار نیست، حق آوردن فعل زمان‌دار دوم را ندارید و **باید** سراغ یکی از همین افعال غیرزمان‌دار بروید!",
    "analogyFa": "مثل فوتبالیستی که روی نیمکت نشسته یا لباس مربی تنش است: هنوز اهل فوتبال است (می‌تواند مفعول و قید بگیرد)، اما چون پیراهن بازیِ رسمی (زمان) تنش نیست، جای بازیکن اصلی زمین (فعل زمان‌دار) شمرده نمی‌شود!",
    "examples": [
      {
        "en": "Scuba divers carry their own gas, **allowing** them greater freedom **to move**.",
        "fa": "غواصان گاز تنفسی خودشان را حمل می‌کنند (`carry` فعل زمان‌دار)، که به آن‌ها آزادی بیشتری (`allowing` غیرزمان‌دار) برای حرکت (`to move` غیرزمان‌دار) می‌دهد."
      },
      {
        "en": "Memories **encoded** under emotional arousal fade more slowly.",
        "fa": "خاطرات **رمزگذاری‌شده** (`encoded` غیرزمان‌دار وصفی) در حالت برانگیختگی هیجانی، کندتر محو می‌شوند (`fade` فعل زمان‌دار اصلی)."
      }
    ],
    "relatedTopicIds": [
      "grammar-participles-vs-finite",
      "grammar-reduced-clauses",
      "grammar-gerund-infinitive-prepositions"
    ],
    "tests": [
      {
        "stemEn": "Dopamine neurons fire rapidly in response to unexpected rewards, ________ synaptic plasticity in the striatum.",
        "options": [
          "reinforce",
          "reinforced",
          "reinforcing",
          "they reinforce"
        ],
        "answer": 3,
        "explainFa": "بخش اول یک جملهٔ کامل با فعل زمان‌دار `fire` است و بعد از ویرگول هیچ کلمهٔ ربطی نیامده؛ پس `reinforce` و `they reinforce` غلط‌اند (دو فعل اصلی بدون ربط!). چون این رویداد به‌طور معلوم انعطاف‌پذیری سیناپسی را تقویت می‌کند (مفعول مستقیم بعد از جای خالی دارد)، فرم غیرزمان‌دار **reinforcing** صحیح است."
      },
      {
        "stemEn": "Researchers use TMS pulses ________ activity in specific cortical regions temporarily.",
        "options": [
          "disrupt",
          "disrupted",
          "are disrupting",
          "to disrupt"
        ],
        "answer": 4,
        "explainFa": "جمله فعل زمان‌دار اصلی خودش (**use**) را دارد؛ برای بیان «هدف» بدون حرف ربط، باید از فعل غیرزمان‌دارِ مصدری (**to disrupt** = به‌منظورِ مختل کردن) استفاده کنیم."
      }
    ]
  },
  {
    "id": "present-participle",
    "termFa": "وجه وصفی معلوم (V-ing)",
    "termEn": "Present Participle",
    "shortDefFa": "فرم `V-ing` فعل که مثل یک صفت یا قیدِ «انجام‌دهندهٔ کار» (معلوم)، اسمِ قبل از خود یا کل جمله را توصیف می‌کند.",
    "simpleExplainFa": "هر وقت به فعل `-ing` بچسبانیم اما نقشش «اسم» نباشد، بلکه **توصیف‌کنندهٔ معلوم** باشد، اسمش **وجه وصفی معلوم (Present Participle)** است. دو جا در کلوز تست فوق‌العاده پرکاربرد است: ۱) بلافاصله بعد از یک اسم، به‌جای `who/which + فعل معلوم` (مثلاً `experiments demonstrating that...` یعنی آزمایش‌هایی که نشان می‌دهند...)؛ ۲) بعد از ویرگول در انتهای یک جملهٔ کامل برای بیان نتیجه یا هم‌زمانیِ معلوم (`..., making education more accessible`). نشانهٔ طلایی‌اش این است که اسمی که توصیف می‌کند **خودش انجام‌دهندهٔ فعل** است و اگر فعل متعدی باشد، بعد از `V-ing` مفعول مستقیم می‌آید.",
    "analogyFa": "دقیقاً هم‌ارزِ صفت فاعلی با پسوند «ـَنده» در فارسی است: «پژوهشگرانِ مطالعه‌کنندهٔ خواب» = `researchers studying sleep`؛ خودش کار را انجام می‌دهد، نه اینکه کار رویش انجام شود!",
    "examples": [
      {
        "en": "Loftus conducted experiments **demonstrating** that eyewitness memory is fragile.",
        "fa": "لوفتوس آزمایش‌هایی انجام داد که **نشان می‌دادند** (نشان‌دهندهٔ اینکه) حافظهٔ شاهدان عینی شکننده است."
      },
      {
        "en": "Online learning is more affordable, **making** education accessible to more students.",
        "fa": "آموزش آنلاین مقرون‌به‌صرفه‌تر است و (در نتیجه) آموزش را برای دانشجویان بیشتری دسترس‌پذیر **می‌سازد**."
      }
    ],
    "relatedTopicIds": [
      "grammar-participles-vs-finite",
      "grammar-reduced-clauses"
    ],
    "tests": [
      {
        "stemEn": "Patients ________ from bilateral damage to the amygdala often fail to recognize fearful facial expressions.",
        "options": [
          "suffer",
          "suffered",
          "suffering",
          "are suffering"
        ],
        "answer": 3,
        "explainFa": "فعل اصلی جمله `fail` است، پس جای خالی بعد از `Patients` باید کوتاه‌شدهٔ `who suffer` باشد. از آنجا که `suffer from` فعل لازم و معلوم است («بیمارانِ رنج‌برنده از آسیب»)، وجه وصفی معلوم **suffering** تنها گزینهٔ درست است."
      },
      {
        "stemEn": "Selective herbicides destroy targeted weeds while ________ the surrounding crop relatively unharmed.",
        "options": [
          "leave",
          "left",
          "are leaving",
          "leaving"
        ],
        "answer": 4,
        "explainFa": "پس از `while`، فاعل یکسان حذف شده و چون علف‌کش‌ها خودشان محصول را سالم باقی می‌گذارند (معلوم + دارای مفعول مستقیم `the surrounding crop`)، وجه وصفی معلوم **leaving** صحیح است."
      }
    ]
  },
  {
    "id": "past-participle",
    "termFa": "اسم مفعول / وجه وصفی مجهول (p.p.)",
    "termEn": "Past Participle",
    "shortDefFa": "شکل سوم فعل (`V3` مثل `damaged`، `written` یا `set`) که وقتی تنهایی بعد از اسم بیاید معنای صفتِ مجهول («انجام‌شده») می‌دهد.",
    "simpleExplainFa": "شکل سوم فعل یا همان **p.p.** در افعال باقاعده `-ed` می‌گیرد (`stored`, `measured`) و در افعال بی‌قاعده شکل خاص دارد (`written`, `known`, `made`, `found`, `set`). این فرم سه کار مهم در گرامر انجام می‌دهد: ۱) با `have/has/had` زمان کامل می‌سازد، ۲) با `be` ساختار مجهول می‌سازد، و ۳) **به تنهایی بعد از یک اسم می‌آید** تا کوتاه‌شدهٔ `which is/was + p.p.` باشد! مثلاً `data collected from twins` یعنی «داده‌های جمع‌آوری‌شده از دوقلوها». حواستان جمعِ افعال بی‌قاعدهٔ بدون `-ed` مثل `set` (`set-set-set`) باشد: در `rules set forth by...` کلمهٔ `set` همان `p.p.` به معنی «وضع‌شده» است!",
    "analogyFa": "معادلِ یک‌به‌یکِ صفت مفعولی با «ـه شده» در زبان فارسی است: `the oxygen used` = «اکسیژنِ مصرف‌شده»؛ `areas set aside` = «مناطقِ کنارگذاشته‌شده»!",
    "examples": [
      {
        "en": "Athletes must follow the rules **set** forth by the Olympic Charter.",
        "fa": "ورزشکاران باید قوانینِ **وضع‌شده** توسط منشور المپیک را رعایت کنند (`set` = `[which are] set`)."
      },
      {
        "en": "The spatial enhancement **measured** by the IQ test was only temporary.",
        "fa": "تقویت فضاییِ **اندازه‌گیری‌شده** توسط تست هوش صرفاً موقتی بود."
      }
    ],
    "relatedTopicIds": [
      "grammar-reduced-clauses",
      "grammar-participles-vs-finite",
      "grammar-passive-active-voice"
    ],
    "tests": [
      {
        "stemEn": "Neural pathways ________ repeatedly during skill acquisition gradually become myelinated and more efficient.",
        "options": [
          "activate",
          "activating",
          "activated",
          "are activated"
        ],
        "answer": 3,
        "explainFa": "فعل اصلی جمله در ادامه آمده است (`become`)؛ بنابراین بعد از `Neural pathways` نیاز به صفت مفعولی کوتاه‌شده (`[which are] activated` = مسیرهای عصبیِ فعال‌شده) داریم. چون بعد از جای خالی مفعول مستقیمی هم نیست، **activated** درست است."
      },
      {
        "stemEn": "Cognitive models ________ on rigid computer metaphors often overlook the role of bodily emotion.",
        "options": [
          "basing",
          "based",
          "are based",
          "that basing"
        ],
        "answer": 2,
        "explainFa": "ساختار همیشه مجهولِ `be based on` («مبتنی بودن بر») وقتی پس از اسم `models` کوتاه شود، `which are` حذف شده و اسم مفعول **based** باقی می‌ماند (چون جمله فعل اصلی `overlook` را دارد، `are based` غلط است)."
      }
    ]
  },
  {
    "id": "transitive-intransitive",
    "termFa": "فعل متعدی (گذرا) و لازم (ناگذر)",
    "termEn": "Transitive & Intransitive Verbs",
    "shortDefFa": "فعل متعدی برای کامل شدن معنایش «مفعول مستقیم» می‌خواهد («چه چیزی را؟»)، اما فعل لازم مفعول مستقیم نمی‌گیرد و هرگز مجهول نمی‌شود.",
    "simpleExplainFa": "برای اینکه در ۲ ثانیه معلوم یا مجهول بودنِ جای خالی را تشخیص دهید، باید بدانید فعلتان **متعدی (Transitive)** است یا **لازم (Intransitive)**. از خودتان بپرسید «چه کسی را؟ / چه چیزی را؟»: فعل‌هایی مثل `exhaust` (تخلیه کردنِ چیزی)، `alter` (تغییر دادنِ چیزی) و `measure` (سنجیدنِ چیزی) **متعدی** هستند؛ پس در حالت معلوم حتماً بعدشان یک اسم (مفعول) می‌آید و اگر مفعول نداشتند مجهول می‌شوند! برعکس، فعل‌هایی مثل `occur`، `happen`، `arise`، `emerge`، `consist (of)` و `rely (on)` **لازم** هستند: نه مفعول مستقیم می‌گیرند و **نه هرگز در عمرشان مجهول (`be + p.p.`) می‌شوند**!",
    "analogyFa": "فعل متعدی مثل «پاس دادن توپ» است (حتماً باید یک گیرنده/مفعول آن طرف باشد)، ولی فعل لازم مثل «عطسه کردن یا رخ دادن» است — اتفاق خودش می‌افتد و به کسی شلیک نمی‌شود که بخواهیم مجهولش کنیم!",
    "examples": [
      {
        "en": "Spontaneous recovery **occurs** after a rest period. (Never 'is occurred'!)",
        "fa": "بازگشت خودبه‌خودی پس از یک دوره استراحت **رخ می‌دهد** (فعل لازم — هرگز مجهول نمی‌شود!)."
      },
      {
        "en": "Sleep deprivation **impairs** working memory. / Working memory **is impaired** by sleep deprivation.",
        "fa": "کم‌خوابی حافظهٔ کاری را **مختل می‌کند** (متعدی معلوم با مفعول) / حافظهٔ کاری در اثر کم‌خوابی **مختل می‌شود** (مجهول بدون مفعول)."
      }
    ],
    "relatedTopicIds": [
      "grammar-passive-active-voice",
      "grammar-participles-vs-finite"
    ],
    "tests": [
      {
        "stemEn": "Rapid synaptic pruning ________ naturally throughout adolescence as the prefrontal cortex matures.",
        "options": [
          "is occurred",
          "occurs",
          "occurring",
          "has been occurred"
        ],
        "answer": 2,
        "explainFa": "فعل **occur** (رخ دادن) یک فعلِ صددرصد **لازم (Intransitive)** است و هرگز مجهول (`is occurred` / `has been occurred`) نمی‌شود! همچنین جمله به فعل زمان‌دار نیاز دارد، پس **occurs** صحیح است."
      },
      {
        "stemEn": "The central nervous system ________ of the brain and the spinal cord.",
        "options": [
          "is consisted",
          "consisting",
          "consists",
          "has been consisted"
        ],
        "answer": 3,
        "explainFa": "فعل **consist of** («متشکل بودن از») با وجود ترجمهٔ فارسی‌اش یک فعل **لازم** در انگلیسی است و شکل مجهول (`is consisted of`) غلطِ رایج کنکوری است! تنها گزینهٔ زمان‌دار درست **consists** است."
      }
    ]
  },
  {
    "id": "passive-voice",
    "termFa": "ساختار مجهول",
    "termEn": "Passive Voice",
    "shortDefFa": "ساختاری با فرمول `be + p.p.` که نشان می‌دهد فاعلِ جمله کار را انجام نداده، بلکه کار «روی آن» انجام شده است.",
    "simpleExplainFa": "در متون علمی و آزمایشگاهی علوم شناختی، تمرکز روی «سیگنال، دارو، حافظه، گاز یا شرکت‌کنندگان» است که کاری رویشان انجام می‌شود؛ به همین خاطر **ساختار مجهول (`be + p.p.`)** پای ثابت کلوز تست است! دو شرط هم‌زمان برای مجهول لازم است: اولاً در ساختار حتماً یکی از شکل‌های `be` (`am, is, are, was, were, be, been, being`) به‌علاوهٔ شکل سوم فعل (`p.p.`) حضور داشته باشد؛ ثانیاً برای افعال متعدیِ تک‌مفعولی، **بلافاصله بعد از جای خالی مفعول مستقیم نباشد** (معمولاً حرف اضافه مثل `by, to, in, into, from` یا ویرگول/نقطه می‌آید).",
    "analogyFa": "مثل چرخاندن لنز دوربین در آزمایشگاه: به‌جای اینکه بگوییم «پژوهشگر موش‌ها را شرطی کرد» (معلوم)، دوربین روی موش‌ها زوم می‌کند و می‌گوید «موش‌ها شرطی شدند» (`The rats were conditioned`)!",
    "examples": [
      {
        "en": "In open-circuit scuba, exhaled gas **is exhausted** to the surroundings.",
        "fa": "در سیستم مدار-باز، گازِ بازدمی به محیط اطراف **تخلیه می‌شود** (مجهول `is + p.p.` + حرف اضافهٔ `to`)."
      },
      {
        "en": "During the pandemic, universities **were forced** to transition to online learning.",
        "fa": "در دوران همه‌گیری، دانشگاه‌ها **مجبور شدند** به آموزش آنلاین روی بیاورند."
      }
    ],
    "relatedTopicIds": [
      "grammar-passive-active-voice",
      "grammar-reduced-clauses"
    ],
    "tests": [
      {
        "stemEn": "Once sensory information ________ by the thalamus, it is relayed to specialized areas of the cerebral cortex.",
        "options": [
          "processes",
          "is processed",
          "processing",
          "has processed"
        ],
        "answer": 2,
        "explainFa": "اطلاعات حسی (`sensory information`) خودش چیزی را پردازش نمی‌کند، بلکه «توسط تالاموس پردازش می‌شود» (حضور `by the thalamus` و نبودِ مفعول مستقیم بعد از فعل)؛ پس ساختار مجهول **is processed** صحیح است."
      },
      {
        "stemEn": "In double-blind clinical trials, neither the patients nor the clinicians know which compound ________.",
        "options": [
          "is administering",
          "administers",
          "is being administered",
          "administering"
        ],
        "answer": 3,
        "explainFa": "ترکیب دارویی (`compound`) تجویزکننده نیست بلکه «تجویز می‌شود» و بعد از جای خالی هم هیچ مفعول مستقیمی وجود ندارد؛ بنابراین فقط گزینهٔ مجهول **is being administered** درست است."
      }
    ]
  },
  {
    "id": "modal-verb",
    "termFa": "فعل کمکی ناقص",
    "termEn": "Modal Verb",
    "shortDefFa": "فعل‌هایی مثل `can, could, may, might, must, should, will, would` که احتمال، توانایی یا ضرورت را به شکل سادهٔ فعلِ بعد از خود اضافه می‌کنند.",
    "simpleExplainFa": "افعال کمکی ناقص (**Modals**) ابزار نویسندگان علمی برای بیان درجهٔ قطعیت هستند (مثلاً `may suggest` یعنی «ممکن است نشان دهد» در برابر `must enforce` یعنی «باید اجرا کند»). سه قانون آهنین دارند که هیچ استثنایی برنمی‌دارد: ۱) هرگز `-s`، `-ed` یا `-ing` نمی‌گیرند؛ ۲) بلافاصله بعدشان (به‌جز `ought to`) **شکل سادهٔ بدون `to` (Base Verb)** می‌آید (`will share`، `can be measured`)؛ ۳) وقتی بخواهیم با یک Modal دربارهٔ **گذشته** گمانه‌زنی یا قضاوت کنیم، از فرمول طلایی **`Modal + have + p.p.`** استفاده می‌کنیم (`might have evolved` = شاید در گذشته تکامل یافته باشد).",
    "analogyFa": "فعل ناقص مثل «فیلتر رنگیِ روی لنز دوربین» است: خودش به‌تنهایی عکس نمی‌گیرد، اما روی فعلِ سادهٔ بعدش می‌نشیند و رنگِ «احتمال»، «توانایی» یا «الزام» به آن می‌دهد!",
    "examples": [
      {
        "en": "A Baroque painting **will** not necessarily **share** much with contemporary art.",
        "fa": "یک تابلوی باروک لزوماً اشتراک زیادی با هنر معاصر **نخواهد داشت** (`will + Base Verb`)."
      },
      {
        "en": "Early hominids **may have used** rhythmic vocalizations before complex syntax emerged.",
        "fa": "انسان‌تباران اولیه **ممکن است** پیش از پیدایش نحو پیچیده، از آواسازی‌های ریتمیک **استفاده کرده باشند** (`may + have + p.p.` برای احتمال در گذشته)."
      }
    ],
    "relatedTopicIds": [
      "grammar-modals-tenses-perfect",
      "grammar-passive-active-voice"
    ],
    "tests": [
      {
        "stemEn": "Misleading post-event questions can easily ________ an eyewitness's recollection of a traffic accident.",
        "options": [
          "to distort",
          "distorts",
          "distorting",
          "distort"
        ],
        "answer": 4,
        "explainFa": "پس از فعل کمکی ناقص **can** (حتی اگر قید `easily` بینشان فاصله بیندازد)، فعل حتماً باید به شکل **سادهٔ بدون `to` و بدون پسوند (Base Form)** بیاید؛ پس **distort** صحیح است."
      },
      {
        "stemEn": "Because fossilized brain tissue does not survive, paleoneurologists infer how ancestral species ________ information from skull endocasts.",
        "options": [
          "might process",
          "might have processed",
          "might be processing",
          "may to process"
        ],
        "answer": 2,
        "explainFa": "صحبت دربارهٔ گونه‌های اجدادیِ منقرض‌شده در **گذشته** است؛ برای بیان احتمال در زمان گذشته با افعال Modal از فرمول **might have + p.p.** (`might have processed`) استفاده می‌شود."
      }
    ]
  },
  {
    "id": "relative-pronoun",
    "termFa": "ضمیر موصولی",
    "termEn": "Relative Pronoun",
    "shortDefFa": "کلمات پیونددهندهٔ `who, whom, whose, which, that` که بلافاصله بعد از یک اسم می‌آیند تا یک جملهٔ توضیحی را به آن بچسبانند.",
    "simpleExplainFa": "وقتی می‌خواهیم دربارهٔ یک اسم (مثلاً `memories` یا `thinkers`) توضیح بیشتری بدهیم، با یک **ضمیر موصولی** جمله‌وارهٔ توصیفی را به آن قلاب می‌کنیم. راز مهمی که طراحان کنکور عاشق تست گرفتن از آن هستند این است که ضمیر موصولی **دو شغله** است: هم کارِ حرف ربط («که») را انجام می‌دهد و هم جای یک اسم یا ضمیر (`he / them / their`) را در جملهٔ دوم پر می‌کند! برای همین، آوردن دوبارهٔ ضمیر مفعولی مثل `it` یا `them` در ادامهٔ همان جمله‌واره (مثلاً `wishes which people have them` یا `of them people are`) در انگلیسی **خطای نابخشودنی** است!",
    "analogyFa": "ضمیر موصولی مثل یک «قلابِ دنده‌دار» است که هم دو واگن را به هم وصل می‌کند («که») و هم خودش بارِ ضمیر را حمل می‌کند؛ در فارسی محاوره می‌گوییم «کتابی که آن را خواندم»، ولی در انگلیسی `which` یعنی «که آن را» یک‌جا با هم!",
    "examples": [
      {
        "en": "There have always been thinkers **who** argue that language shapes thought.",
        "fa": "همواره متفکرانی بوده‌اند **که** استدلال می‌کنند زبان به اندیشه شکل می‌دهد (`who` برای مرجع انسان در نقش فاعل)."
      },
      {
        "en": "Patients **whose** frontal lobes are injured struggle with long-term planning.",
        "fa": "بیمارانی **که** لوب‌های پیشانیِ **آن‌ها** آسیب دیده است، در برنامه‌ریزی بلندمدت مشکل دارند (`whose` برای مالکیت انسان و غیرانسان)."
      }
    ],
    "relatedTopicIds": [
      "grammar-relative-clauses",
      "grammar-reduced-clauses",
      "grammar-noun-clauses"
    ],
    "tests": [
      {
        "stemEn": "Broca studied a patient ________ speech production was severely impaired despite intact comprehension.",
        "options": [
          "who",
          "whom",
          "whose",
          "which"
        ],
        "answer": 3,
        "explainFa": "بین اسم قبل از جای خالی (`a patient`) و اسم بدون حرف تعریفِ بعد از آن (`speech production`) رابطهٔ مالکیت برقرار است («بیماری که تولید گفتارش مختل شده بود»)؛ پس ضمیر موصولی ملکی **whose** صحیح است."
      },
      {
        "stemEn": "Unlike surface-supplied diving modes, ________ rely on air pumped from above, scuba gives divers complete mobility.",
        "options": [
          "that",
          "which",
          "they",
          "in which"
        ],
        "answer": 2,
        "explainFa": "جای خالی بعد از **ویرگول** آمده تا دربارهٔ `diving modes` توضیح غیرضروری بدهد و بعدش مستقیماً فعل `rely` آمده است (نیاز به ضمیر موصولی فاعلی برای غیرانسان). بعد از ویرگول استفاده از `that` ممنوع است و `they` هم حرف ربط ندارد؛ پس **which** صحیح است."
      }
    ]
  },
  {
    "id": "antecedent",
    "termFa": "مرجع ضمیر",
    "termEn": "Antecedent",
    "shortDefFa": "اسمی که قبلاً در متن آمده و ضمیرِ بعدی (`it, they, this, which, who, those`) به آن اشاره می‌کند و جایگزینش می‌شود.",
    "simpleExplainFa": "کلمهٔ `Antecedent` یعنی «پیش‌مرجع» یا صاحبِ اصلی ضمیر! هم در سوالات **کلوز تست** و هم در سوالات مستقیم **درک مطلب (`The word 'they' in line X refers to...`)**، پیدا کردن مرجع ضمیر کلید حل تست است. دو قانون طلایی دارد: ۱) ضمیر از نظر **مفرد/جمع بودن** و **انسان/غیرانسان بودن** دقیقاً کپیِ مرجع خودش است (`each of us who **has**...` چون مرجع `each` مفرد است؛ `those [= people] who **argue**...` چون `those` جمع است)؛ ۲) در ساختارهای مقایسه‌ای علمی، `that of` جایگزین اسم مفرد و `those of` جایگزین اسم جمعِ قبلی می‌شود تا از تکرار اسم جلوگیری شود.",
    "analogyFa": "ضمیر مثل برچسب «ایشان» یا «آن‌ها» در یک نامهٔ اداری است؛ برای فهمیدن اینکه فعلِ مفرد می‌خواهد یا جمع و اصلاً منظور کیست، باید برگردید عقب و اسمِ صاحبِ اصلی (`Antecedent`) را از خط قبلی پیدا کنید!",
    "examples": [
      {
        "en": "When **place cells** detect a familiar location, **they** fire in a distinct sequence.",
        "fa": "وقتی **سلول‌های مکانی** یک محیط آشنا را تشخیص می‌دهند، **آن‌ها** با توالی متمایزی شلیک می‌کنند (`place cells` مرجعِ `they` است)."
      },
      {
        "en": "The cortex of humans is far more convoluted than **that** of other primates.",
        "fa": "قشر مغزِ انسان بسیار پرچین‌وچروک‌تر از **قشر مغزِ** (`that` به مرجع مفرد `The cortex` اشاره دارد) سایر نخستی‌هاست."
      }
    ],
    "relatedTopicIds": [
      "grammar-relative-clauses",
      "reading-pronoun-reference",
      "grammar-conditionals-comparisons"
    ],
    "tests": [
      {
        "stemEn": "Researchers compared the reaction times of bilingual children with ________ of monolingual peers on executive-control tasks.",
        "options": [
          "that",
          "this",
          "those",
          "them"
        ],
        "answer": 3,
        "explainFa": "ضمیر اشاره‌ای باید جایگزین هستهٔ جمعِ **the reaction times** شود تا تکرار نشود؛ برای مرجع جمع از **those** (`those of` = زمان‌های واکنشِ) و برای مرجع مفرد از `that of` استفاده می‌شود."
      },
      {
        "stemEn": "Cognitive scientists have identified several neural circuits that ________ emotional regulation during social conflict.",
        "options": [
          "mediates",
          "mediating",
          "is mediating",
          "mediate"
        ],
        "answer": 4,
        "explainFa": "مرجع ضمیر موصولی `that` عبارت جمعِ **several neural circuits** است؛ بنابراین فعل درون جملهٔ موصولی نیز باید جمع (**mediate** بدون `-s`) باشد."
      }
    ]
  },
  {
    "id": "preposition",
    "termFa": "حرف اضافه",
    "termEn": "Preposition",
    "shortDefFa": "کلمات رابطِ کوتاهی مثل `in, of, on, to, with, by, from, despite` که قبل از یک اسم یا `V-ing` می‌آیند و نسبت آن را با بقیهٔ جمله نشان می‌دهند.",
    "simpleExplainFa": "حروف اضافه چسب‌های ظریف زبان انگلیسی‌اند که دو کاربرد فوق‌مهم در کنکور ارشد علوم شناختی دارند: اول، **هم‌نشینی‌های ثابت آکادمیک** که مستقیماً در کلوز تست سوال می‌شوند (مثل `effect **on**` در کنکور ۹۸، `steeped **in**` در کنکور ۹۹، `unaware **of**` در کنکور ۱۴۰۵، `capable **of**` در کنکور ۹۷ و `with the ascent **of**` در کنکور ۱۴۰۱). دوم، قانون دستوری تغییرناپذیرشان: بعد از حرف اضافه **فقط گروه اسمی، ضمیر مفعولی، اسم مصدر (`V-ing`) یا جمله‌وارهٔ اسمی (`wh-clause`)** می‌آید — هرگز بعد از حرف اضافه جملهٔ کامل با فاعل و فعل عادی یا `that + جمله` (به‌جز استثنای `in that` = از آن جهت که) نمی‌آید!",
    "analogyFa": "حرف اضافه مثل تابلوهای کوچکِ «در، به، از، با، بر روی، علی‌رغم» است: همیشه به یک «اسم» اشاره می‌کند، نه به یک «جمله»!",
    "examples": [
      {
        "en": "Researchers investigated the **effect** of Mozart's music **on** spatial reasoning.",
        "fa": "پژوهشگران **تأثیرِ** موسیقی موتسارت **بر روی** استدلال فضایی را بررسی کردند (`effect of X on Y`)."
      },
      {
        "en": "**Despite** its complexity, visual recognition occurs within milliseconds.",
        "fa": "**علی‌رغمِ** پیچیدگی‌اش، بازشناسی دیداری در عرض چند میلی‌ثانیه رخ می‌دهد (`Despite` حرف اضافه + گروه اسمی)."
      }
    ],
    "relatedTopicIds": [
      "grammar-gerund-infinitive-prepositions",
      "grammar-relative-clauses",
      "grammar-connectors-discourse"
    ],
    "tests": [
      {
        "stemEn": "Longitudinal studies have demonstrated the profound influence of early linguistic exposure ________ subsequent reading proficiency.",
        "options": [
          "in",
          "of",
          "on",
          "with"
        ],
        "answer": 3,
        "explainFa": "اسم‌های خانوادهٔ تأثیرگذاری (`effect / impact / influence`) برای بیان منبع اثر حرف اضافهٔ `of` و برای بیان پذیرندهٔ اثر («تأثیر بر رویِ...») همیشه حرف اضافهٔ **on** (یا `upon`) می‌گیرند."
      },
      {
        "stemEn": "At the dawn of the Scientific Revolution, European universities were still deeply steeped ________ Aristotelian philosophy.",
        "options": [
          "in",
          "for",
          "with",
          "of"
        ],
        "answer": 1,
        "explainFa": "هم‌نشینی آکادمیک **steeped in** (غوطه‌ور در / آمیخته با — عیناً سوال کلوز کنکور ۱۳۹۹!) همیشه با حرف اضافهٔ **in** به کار می‌رود."
      }
    ]
  },
  {
    "id": "object-of-preposition",
    "termFa": "مفعول حرف اضافه",
    "termEn": "Object of Preposition",
    "shortDefFa": "اسم، ضمیر مفعولی (`them/whom/which`) یا `V-ing`ای که بلافاصله بعد از حرف اضافه می‌نشیند و هرگز نمی‌تواند فاعلِ فعلِ جمله باشد.",
    "simpleExplainFa": "هر اسمی که بلافاصله بعد از یک حرف اضافه (`of, in, to, with, for, by`) می‌آید، دیگر آزاد نیست؛ بلکه استخدامِ آن حرف اضافه شده و به آن **مفعول حرف اضافه (Object of Preposition)** می‌گوییم. این مفهوم سه گره بزرگ کنکور را باز می‌کند: ۱) چون این کلمه مفعولِ حرف اضافه است، **هرگز نمی‌تواند فاعلِ جمله باشد** (مثلاً در `With the rise of computers, ...` هنوز هیچ فاعلی برای جمله نیامده است!)؛ ۲) اگر ضمیر باشد، حتماً باید شکل **مفعولی** بگیرد (`to **whom**` درست است، نه `to who`؛ `between you and **me**`، نه `I`)؛ ۳) اگر فعل باشد، باید لباس اسمی یعنی **`V-ing`** بپوشد (`by **measuring**`).",
    "analogyFa": "مفعول حرف اضافه مثل کسی است که بلیتِ شاگرد شوفرِ حرف اضافه را خریده و عقب نشسته است؛ تا وقتی حرف اضافه جلویش ایستاده، به هیچ قیمتی اجازه ندارد پشت فرمانِ فعلِ اصلی جمله بنشیند!",
    "examples": [
      {
        "en": "With **the ascent** of cognitive scientists, **the consensus** has shifted.",
        "fa": "با خیزشِ دانشمندان علوم شناختی (`the ascent` مفعولِ `With` است، نه فاعل!)، **اجماعِ نظر** (فاعل واقعی!) تغییر کرده است."
      },
      {
        "en": "The clinicians to **whom** the patients were referred specialized in aphasia.",
        "fa": "متخصصان بالینی‌ای که بیماران به **آن‌ها** ارجاع داده شدند (`whom` مفعول حرف اضافهٔ `to`) در زبان‌پریشی تخصص داشتند."
      }
    ],
    "relatedTopicIds": [
      "grammar-sentence-skeleton",
      "grammar-relative-clauses",
      "grammar-gerund-infinitive-prepositions"
    ],
    "tests": [
      {
        "stemEn": "The participants ________ the misleading questions were addressed recalled details that had never existed.",
        "options": [
          "who",
          "to who",
          "to whom",
          "that to them"
        ],
        "answer": 3,
        "explainFa": "فعل `address a question to somebody` نیاز به حرف اضافهٔ `to` دارد. وقتی `to` به قبل از ضمیر موصولیِ انسان منتقل شود، ضمیر در نقش **مفعول حرف اضافه** قرار می‌گیرد و حتماً باید به شکل **to whom** بیاید (`to who` در گرامر رسمی کنکور غلط است)."
      },
      {
        "stemEn": "Across nearly all cultures studied by anthropologists, ________ facial expressions for basic emotions such as fear and disgust.",
        "options": [
          "universal are",
          "are universal",
          "there are universal",
          "being universal"
        ],
        "answer": 3,
        "explainFa": "عبارت طولانیِ اول (`Across nearly all cultures...`) با حرف اضافهٔ `Across` شروع شده و `cultures` مفعول حرف اضافه است، نه فاعل! پس بعد از ویرگول جمله هنوز هم فاعل دستوری و هم فعل زمان‌دار می‌خواهد (**there are universal**)."
      }
    ]
  },
  {
    "id": "clause-vs-phrase",
    "termFa": "تفاوت جمله‌واره (Clause) و عبارت (Phrase)",
    "termEn": "Clause vs. Phrase",
    "shortDefFa": "جمله‌واره (Clause) درون خودش «فاعل + فعل زمان‌دار» دارد، اما عبارت (Phrase) فقط مجموعه‌ای از کلمات بدون فعل زمان‌دار است.",
    "simpleExplainFa": "بیش از نصف تله‌های کلوز تست کنکور ارشد روی همین یک مرز بنا شده‌اند! هر وقت به دنبالهٔ کلمات بعد از جای خالی نگاه کردید، فوراً بگردید ببینید آیا در آن بخش **فاعل + فعل زمان‌دار (`Subject + Finite Verb`)** وجود دارد یا نه: اگر وجود داشت، آن بخش یک **جمله‌واره (Clause)** است و کلمهٔ ربطی مثل `although`، `because`، `while` یا `once` می‌طلبد؛ اما اگر فقط اسم، صفت و حرف اضافه بود و هیچ فعل زمان‌داری نداشت (حتی اگر ۱۰ کلمه طول بکشد، مثل `the seemingly indefinable nature of art` در کنکور ۱۴۰۰!)، فقط یک **عبارت (Phrase)** است و باید حرف اضافه‌ای مثل `despite`، `because of` یا `during` قبلش بگذارید.",
    "analogyFa": "جمله‌واره (`Clause`) مثل یک «واحدِ مسکونیِ مستقل با کنتور برق روشن (فعل زمان‌دار)» است؛ اما عبارت (`Phrase`) مثل «چند تکه مبل شیک در راهرو بدون کنتور برق» است — ظاهرش پرکلمه است، ولی موتورِ فعلی ندارد!",
    "examples": [
      {
        "en": "**Although** the brain **consumes** huge energy [Clause], vs. **Despite** high energy **consumption** [Phrase].",
        "fa": "**اگرچه** مغز انرژی زیادی **مصرف می‌کند** [جمله‌واره با فاعل و فعل]، در برابرِ **علی‌رغمِ** مصرفِ بالای انرژی [عبارت اسمی بدون فعل]."
      },
      {
        "en": "**While** subjects **slept** [Clause] vs. **During** REM **sleep** [Phrase].",
        "fa": "**در حالی که** آزمودنی‌ها **خوابیده بودند** [جمله‌واره] در برابرِ **در طولِ** خوابِ رم [عبارت اسمی]."
      }
    ],
    "relatedTopicIds": [
      "grammar-connectors-discourse",
      "grammar-participles-vs-finite",
      "grammar-reduced-clauses"
    ],
    "tests": [
      {
        "stemEn": "________ rapid advances in neuroimaging resolution, mapping the exact neural correlates of subjective consciousness remains elusive.",
        "options": [
          "Although",
          "Whereas",
          "Despite",
          "Even though"
        ],
        "answer": 3,
        "explainFa": "بخش قبل از ویرگول (`rapid advances in neuroimaging resolution`) هیچ فعل زمان‌داری ندارد، پس یک **عبارت اسمی (Phrase)** است نه جمله‌واره! گزینه‌های `Although`، `Whereas` و `Even though` همگی حرف ربط‌اند و جملهٔ کامل می‌خواهند؛ تنها حرف اضافه **Despite** صحیح است."
      },
      {
        "stemEn": "Episodic memories are consolidated into long-term cortical networks ________ slow-wave neural oscillations predominate.",
        "options": [
          "during",
          "because of",
          "despite",
          "while"
        ],
        "answer": 4,
        "explainFa": "بعد از جای خالی فاعل (`slow-wave neural oscillations`) و فعل زمان‌دار (`predominate`) داریم، یعنی با یک **جمله‌واره (Clause)** روبه‌رو هستیم! گزینه‌های ۱، ۲ و ۳ حرف اضافه‌اند و فقط اسم می‌گیرند؛ حرف ربط **while** صحیح است."
      }
    ]
  },
  {
    "id": "subordinating-conjunction",
    "termFa": "حرف ربط پیرو",
    "termEn": "Subordinating Conjunction",
    "shortDefFa": "کلماتی مثل `although, because, since, while, whereas, if, once` که یک جمله‌وارهٔ وابسته را به جملهٔ اصلی گره می‌زنند.",
    "simpleExplainFa": "حروف ربط پیرو چسب‌های رسمیِ اتصال دو جمله‌اند. وقتی یکی از این کلمات (`although, even though, because, since, whereas, while, once, if, unless, after, before`) را جلوی یک جمله می‌گذارید، آن جمله تبدیل به **جمله‌وارهٔ پیرو (وابسته)** می‌شود که دیگر نمی‌تواند تنهایی بایستد و حتماً در ادامه (قبل یا بعد از ویرگول) به یک **جملهٔ پایهٔ کامل (`Subject + Finite Verb`)** نیاز دارد. تلهٔ مرگبارِ فارسی‌زبان‌ها: در فارسی می‌گوییم «**اگرچه** خسته بود، **ولی** ادامه داد»، اما در انگلیسی آوردنِ هم‌زمان `Although / Even though` در نیمهٔ اول و `but / yet / however` در نیمهٔ دوم **صددرصد غلط** است (یک چسب برای دو جمله کافی است!).",
    "analogyFa": "حرف ربط پیرو مثل «قلاب یدک‌کش» است: واگنِ فرعی (`Once a sport is recognized,`) را به ماشین اصلی (`it moves to IF status`) وصل می‌کند؛ اگر ماشین اصلی نباشد واگن تنها می‌ماند، و برای یک اتصال هم دو قلاب (`Although ... but`) نمی‌بندند!",
    "examples": [
      {
        "en": "**Once** a sport **is recognized**, it then **moves** to International Federation status.",
        "fa": "**به محض اینکه** ورزشی **به رسمیت شناخته شود** (جمله‌وارهٔ پیرو)، به جایگاه فدراسیون بین‌المللی **منتقل می‌شود** (جملهٔ پایه)."
      },
      {
        "en": "Implicit memory operates automatically, **whereas** explicit recall **requires** conscious effort.",
        "fa": "حافظهٔ ضمنی خودکار عمل می‌کند، **در حالی که** یادآوری آشکار به تلاش آگاهانه **نیاز دارد**."
      }
    ],
    "relatedTopicIds": [
      "grammar-connectors-discourse",
      "grammar-participles-vs-finite",
      "grammar-conditionals-comparisons"
    ],
    "tests": [
      {
        "stemEn": "________ short-term working memory has a strictly limited capacity, long-term semantic memory can store vast amounts of knowledge indefinitely.",
        "options": [
          "Despite",
          "However",
          "Whereas",
          "Moreover"
        ],
        "answer": 3,
        "explainFa": "دو جمله‌وارهٔ کامل (`S1 + V1 , S2 + V2`) فقط با یک ویرگول میانی به هم وصل شده‌اند و رابطهٔ تقابل دارند؛ بنابراین دقیقاً به یک **حرف ربط پیرو** نیاز داریم (**Whereas** = در حالی که). `Despite` گروه اسمی می‌خواهد و `However`/`Moreover` قید ربطی‌اند و در اول جمله با این ساختار دو جمله‌واره را به هم وصل نمی‌کنند."
      },
      {
        "stemEn": "Although split-brain patients appear completely normal in everyday conversation, ________ subtle deficits when stimuli are flashed to a single visual field.",
        "options": [
          "but they exhibit",
          "they exhibit",
          "however they exhibit",
          "exhibiting"
        ],
        "answer": 2,
        "explainFa": "چون ابتدای جمله حرف ربط پیرو **Although** آمده، بعد از ویرگول فقط باید **جملهٔ پایهٔ خالص (`Subject + Finite Verb`)** بیاید (**they exhibit**). آوردن `but` یا `however` همراه با `Although` خطای دوحرف‌ربطی است و `exhibiting` هم جملهٔ پایه را بی‌فعل می‌گذارد!"
      }
    ]
  },
  {
    "id": "conjunctive-adverb",
    "termFa": "قید ربطی",
    "termEn": "Conjunctive Adverb",
    "shortDefFa": "کلمات ربطِ معنایی مثل `however, nevertheless, therefore, hence, moreover, rather` که رابطهٔ منطقی دو جملهٔ مستقل را نشان می‌دهند اما از نظر دستوری «قید»اند نه حرف ربط!",
    "simpleExplainFa": "بچه‌ها در کنکور بارها سرِ تفاوت `but` و `however` یا `so` و `therefore` غافلگیر می‌شوند! گوش کنید: کلماتی مثل **`however, nevertheless, nonetheless`** (بااین‌حال)، **`therefore, thus, hence, consequently`** (بنابراین)، **`moreover, furthermore`** (علاوه بر این) و **`instead, rather`** (در عوض / بلکه) از نظر معنی دو فکر را مرتبط می‌کنند، اما از نظر گرامر **قید (Adverb)** هستند و قدرت چسباندن دو جمله با یک ویرگول ساده را **ندارند**! نشانهٔ چشمیِ ۱۰۰٪ تضمینیِ آن‌ها در کلوز تست **نقطه‌گذاری** است: قبلشان حتماً **نقطه (`.`) یا نقطه‌ویرگول (`;`)** می‌آید و بعدشان **ویرگول (`,`)** قرار می‌گیرد (مثلاً `. However,` یا `; therefore,`) — یا بین دو ویرگول وسط یک جمله می‌نشینند (`, however,`).",
    "analogyFa": "قید ربطی مثل «تابلوی جهت‌نما در تقاطع دو بزرگراه مجزا» است: به راننده می‌گوید «در ادامه مسیر برعکس می‌شود (`However`) یا به نتیجه می‌رسد (`Therefore`)»، اما خودش آسفالتِ اتصال نیست؛ پس بین دو جمله بدون نقطه یا نقطه‌ویرگول (`, however S + V`) باعث تصادف دستوری (Comma Splice) می‌شود!",
    "examples": [
      {
        "en": "Initial hopes for brain-scale simulations were high; **however**, practical results proved disappointing.",
        "fa": "امیدهای اولیه به شبیه‌سازی در مقیاس مغز بالا بود**؛ بااین‌حال،** نتایج عملی ناامیدکننده از آب درآمد."
      },
      {
        "en": "Attention is not a single spotlight. **Rather,** it comprises multiple interacting networks.",
        "fa": "توجه یک نورافکنِ واحد نیست**. بلکه،** از چندین شبکهٔ متعامل تشکیل شده است."
      }
    ],
    "relatedTopicIds": [
      "grammar-connectors-discourse",
      "reading-sentence-insertion",
      "reading-detail-paraphrase"
    ],
    "tests": [
      {
        "stemEn": "Damage to Wernicke's area leaves speech rhythm fluent; ________, the spoken sentences often lack coherent meaning.",
        "options": [
          "although",
          "despite",
          "nevertheless",
          "whereas"
        ],
        "answer": 3,
        "explainFa": "به الگوی نقطه‌گذاری دقت کنید: **نقطه‌ویرگول (`;`) قبل از جای خالی و ویرگول (`,`) بلافاصله بعد از جای خالی**! این قابِ اختصاصیِ **قید ربطی (Conjunctive Adverb)** است؛ پس **nevertheless** («بااین‌حال») تنها گزینهٔ درست است."
      },
      {
        "stemEn": "Phrenologists claimed skull bumps revealed character traits. Modern neuroscience, ________, has thoroughly discredited this view.",
        "options": [
          "although",
          "however",
          "despite",
          "whereas"
        ],
        "answer": 2,
        "explainFa": "جای خالی در جملهٔ دوم **بین دو ویرگول** (`Modern neuroscience, ________, has...`) نشسته است؛ قید ربطی **however** به‌راحتی در میانهٔ فاعل و فعلِ یک جملهٔ مستقل بین دو ویرگول جای می‌گیرد، در حالی که حروف ربط (`although/whereas`) و حرف اضافه (`despite`) هرگز چنین جایگاهی ندارند."
      }
    ]
  },
  {
    "id": "noun-clause",
    "termFa": "جمله‌وارهٔ اسمی",
    "termEn": "Noun Clause",
    "shortDefFa": "یک جمله‌وارهٔ کامل با ابتدای `that, what, whether, how, where, why` که کلِ آن یک‌جا نقش یک «اسم» (فاعل یا مفعول) را در جملهٔ بزرگ‌تر بازی می‌کند.",
    "simpleExplainFa": "تصور کنید در جملهٔ سادهٔ «Neuroscientists study **creativity**» به‌جای تک‌کلمهٔ `creativity` بخواهیم بگوییم «اینکه خلاقیت کجا و چگونه پدید می‌آید»: کافی است عبارت **`where and how creativity arises`** را در همان جایگاه مفعولی بگذاریم! به این بستهٔ جمله‌ای که کلش کارِ یک **اسم** را انجام می‌دهد (می‌توانید کلش را بردارید و جایش ضمیرِ `IT` بگذارید!) **جمله‌وارهٔ اسمی (Noun Clause)** می‌گویند. دو قانون حیاتی دارد که هر سال در کلوز تست می‌آید: ۱) ترتیب کلمات درون جمله‌وارهٔ اسمی همیشه **خبری (`WH + Subject + Verb`)** است، نه سوالی (پس `where does creativity arise` وسط جمله غلط است!)؛ ۲) اگر جمله‌وارهٔ درون بسته کامل باشد با **`that / whether`** بسته می‌شود و اگر فاعل یا مفعولش کم باشد با **`what`** (= چیزی که)!",
    "analogyFa": "جمله‌وارهٔ اسمی مثل «جعبهٔ کادو» است: داخل جعبه یک فاعل و فعل کامل گذاشته‌ایم و روی درِ جعبه برچسب `that` یا `what` یا `how` زده‌ایم؛ از دیدِ فعلِ بیرون، کل این جعبه دقیقاً یک «شیء یا اسمِ واحد» است!",
    "examples": [
      {
        "en": "Neuroscientists are already on the trail of **where and how creativity arises**.",
        "fa": "دانشمندان علوم اعصاب از هم‌اکنون در پیِ **اینکه خلاقیت کجا و چگونه پدید می‌آید** هستند (مفعولِ حرف اضافهٔ `of` با ترتیب خبری)."
      },
      {
        "en": "**What** we perceive depends heavily on prior expectations.",
        "fa": "**آنچه** درک می‌کنیم (جمله‌وارهٔ اسمی در نقش فاعلِ مفرد برای فعل `depends`) به‌شدت به انتظارات پیشین بستگی دارد."
      }
    ],
    "relatedTopicIds": [
      "grammar-noun-clauses",
      "grammar-relative-clauses",
      "grammar-sentence-skeleton"
    ],
    "tests": [
      {
        "stemEn": "Functional MRI allows cognitive psychologists to observe ________ during complex moral decision-making.",
        "options": [
          "which brain regions do activate",
          "how do different brain regions interact",
          "how different brain regions interact",
          "that how brain regions interact"
        ],
        "answer": 3,
        "explainFa": "بعد از فعل `observe` نیازمند یک **جمله‌وارهٔ اسمی** در نقش مفعول هستیم. درون جمله‌وارهٔ اسمی ترتیب کلمات باید **خبری (`WH + Subject + Verb`)** و بدون فعل کمکی سوالی `do` باشد (رد ۱ و ۲)، و `that` و `how` نیز هرگز پشت سر هم نمی‌آیند (رد ۴)؛ پس **how different brain regions interact** صحیح است."
      },
      {
        "stemEn": "________ distinguishes human language from animal communication systems is its boundless recursive productivity.",
        "options": [
          "That",
          "Which",
          "What",
          "Whether"
        ],
        "answer": 3,
        "explainFa": "در ابتدای جمله قبل از فعل `distinguishes` فاعل وجود ندارد (جمله‌واره ناقص است) و قبل از جای خالی هم هیچ اسمی نیامده است؛ کلمه‌ای که یعنی «آن چیزی که» (`the thing that`) و هم فاعلِ `distinguishes` و هم فاعلِ `is` را می‌سازد، **What** است."
      }
    ]
  },
  {
    "id": "appositive",
    "termFa": "بدل (توضیح هم‌ارز اسمی)",
    "termEn": "Appositive",
    "shortDefFa": "گروه اسمیِ توضیحی‌ای که معمولاً بین دو ویرگول (`, ... ,`) یا خط تیره بعد از یک اسم می‌آید تا آن را معرفی یا تعریف کند، بدون اینکه فعل یا `which` داشته باشد.",
    "simpleExplainFa": "نویسندگان مقالات علوم شناختی وقتی یک اصطلاح تخصصی یا نام دانشمند را می‌آورند، بلافاصله بین دو ویرگول یک **گروه اسمیِ هم‌ارز (بدل / Appositive)** می‌گذارند تا خواننده بفهمد آن اسم چیست؛ مثلاً: `Broca's area, **a region in the left frontal lobe**, controls speech`. دو نکتهٔ کنکوریِ طلایی دربارهٔ بدل وجود دارد: ۱) موقع پیدا کردن فعل اصلی جمله، عبارتِ بین دو ویرگول را در ذهنتان پاک کنید تا فاعل (`Broca's area`) مستقیم به فعلش (`controls`) برسد؛ ۲) اگر جای خالی خودش داخلِ دو ویرگولِ بدل است و بعد از ویرگول دوم فعلِ اصلی جمله آماده نشسته، داخل ویرگول‌ها فقط یک **گروه اسمی خالص (`a region...`)** بگذارید، نه فعل زمان‌دار (`is a region` باعث دو فعلی شدن جمله می‌شود!).",
    "analogyFa": "بدل مثل «کارتِ معرفیِ روی سینهٔ مهمان» است: «زیگموند فروید، **بنیان‌گذار روان‌کاوی**، نظریه‌اش را مطرح کرد» — عبارت بین دو ویرگول هیچ فعلی ندارد و دقیقاً مساویِ خودِ اسمِ قبلی است!",
    "examples": [
      {
        "en": "The amygdala, **an almond-shaped cluster of nuclei**, regulates fear responses.",
        "fa": "آمیگدال، **خوشه‌ای بادامی‌شکل از هسته‌های عصبی**، پاسخ‌های ترس را تنظیم می‌کند."
      },
      {
        "en": "Allelopathy, **the chemical inhibition of one plant by another**, shapes ecosystems.",
        "fa": "آللوپاتی، **مهار شیمیایی یک گیاه توسط گیاهی دیگر**، به اکوسیستم‌ها شکل می‌دهد."
      }
    ],
    "relatedTopicIds": [
      "grammar-sentence-skeleton",
      "grammar-reduced-clauses",
      "grammar-relative-clauses"
    ],
    "tests": [
      {
        "stemEn": "Prosopagnosia, ________ characterized by the inability to recognize familiar faces, typically results from fusiform gyrus lesions.",
        "options": [
          "is a neurological disorder",
          "a neurological disorder",
          "which a neurological disorder",
          "it is a neurological disorder"
        ],
        "answer": 2,
        "explainFa": "بعد از ویرگول دوم، فعل اصلی جمله (**results**) آمده است! پس عبارت بین دو ویرگول بعد از `Prosopagnosia` باید یک **بدل (گروه اسمی خالص بدون فعل زمان‌دار)** باشد: **a neurological disorder**. گزینه‌های ۱ و ۴ دو فعل اصلی بدون حرف ربط ایجاد می‌کنند و گزینهٔ ۳ پس از `which` فاقد فعل `is` است."
      },
      {
        "stemEn": "Acetylcholine, the primary neurotransmitter at neuromuscular junctions and a key modulator of cortical arousal, ________ memory encoding.",
        "options": [
          "facilitating",
          "facilitate",
          "facilitates",
          "to facilitate"
        ],
        "answer": 3,
        "explainFa": "کل عبارت طولانیِ بین دو ویرگول (`the primary neurotransmitter ... arousal`) صرفاً **بدل (Appositive)** برای معرفیِ فاعلِ مفردِ **Acetylcholine** است! با حذف ذهنیِ بدل، فاعل مفردِ `Acetylcholine` مستقیماً فعل زمان‌دار مفرد **facilitates** را می‌طلبد."
      }
    ]
  },
  {
    "id": "gerund",
    "termFa": "اسم مصدر (V-ing در نقش اسم)",
    "termEn": "Gerund",
    "shortDefFa": "شکلی از فعل با پایانهٔ -ing که دیگر فعل نیست، بلکه دقیقاً مثل یک «اسم» در جمله فاعل یا مفعول می‌شود.",
    "simpleExplainFa": "وقتی به انتهای یک فعل «-ing» اضافه می‌کنیم و از آن به عنوان «نام یک کار یا فرایند» استفاده می‌کنیم (مثلاً Reading یعنی «خواندن»، نه «در حال خواندن»)، به آن اسم مصدر یا Gerund می‌گوییم. اسم مصدر سه جای اصلی در کنکور دارد: ۱) اولِ جمله در نقش فاعل (که همیشه فعل مفرد می‌گیرد!)، ۲) بلافاصله بعد از تمام حروف اضافه مثل in, of, by, without، و ۳) بعد از فعل‌های خاصی مثل avoid, enjoy, suggest و عبارت‌های دارای حرف اضافهٔ to مثل lead to و be devoted to.",
    "analogyFa": "در فارسی وقتی از فعل «یاد می‌گیرد» کلمهٔ «یادگیری» یا «یاد گرفتن» را می‌سازیم و می‌گوییم «یادگیریِ زبان مهم است»، دقیقاً معادل Learning a language is important را ساخته‌ایم.",
    "examples": [
      {
        "en": "Naming familiar people is fundamental in everyday social life.",
        "fa": "نام بردن از افراد آشنا در زندگی اجتماعی روزمره بنیادی است. (فاعل جمله)"
      },
      {
        "en": "Selective attention prevents irrelevant stimuli from entering working memory.",
        "fa": "توجه انتخابی مانع از وارد شدن محرک‌های نامرتبط به حافظهٔ کاری می‌شود. (بعد از حرف اضافهٔ from)"
      }
    ],
    "relatedTopicIds": [
      "grammar-gerund-infinitive-prepositions",
      "grammar-participles-vs-finite",
      "grammar-parallelism-and-clauses"
    ],
    "tests": [
      {
        "stemEn": "________ a second language in adulthood strengthens executive control networks in the prefrontal cortex.",
        "options": [
          "Learn",
          "Learned",
          "Learning",
          "They learn"
        ],
        "answer": 3,
        "explainFa": "جمله به یک «فاعل اسمی» برای فعل زمان‌دار **strengthens** نیاز دارد. شکل اسم مصدر (**Learning** = یاد گرفتنِ...) در ابتدای جمله نقش فاعل مفرد را بازی می‌کند و با فعل مفرد strengthens کاملاً هماهنگ است."
      },
      {
        "stemEn": "Cognitive neuroscientists have devoted decades of research to ________ how episodic memories are consolidated during sleep.",
        "options": [
          "understand",
          "understanding",
          "understood",
          "be understanding"
        ],
        "answer": 2,
        "explainFa": "در ساختار **devote X to Y**، واژهٔ **to** نشانهٔ مصدر نیست بلکه «حرف اضافه» است («اختصاص دادن پژوهش به...»). بعد از تمام حروف اضافه باید اسم یا اسم مصدر (**understanding**) بیاید."
      }
    ]
  },
  {
    "id": "infinitive",
    "termFa": "مصدر با to و بدون to",
    "termEn": "Infinitive (to + V / Bare Infinitive)",
    "shortDefFa": "شکل پایهٔ فعل همراه با to (مثل to recall) که معمولاً هدف، قصد یا ادامهٔ افعالی مثل tend، seek و enable را نشان می‌دهد.",
    "simpleExplainFa": "مصدر (Infinitive) همان شکل ساده و دست‌نخوردهٔ فعل است که اغلب با «to» می‌آید (مثل to study، to build). ما در دو حالت اصلی سراغ to + Verb می‌رویم: اول برای بیان «هدف و منظور» (مثلاً به آزمایشگاه رفت تا داده جمع کند = to collect data)، و دوم بعد از فعل‌ها و صفت‌های خاصی مثل tend to، seek to، fail to، enable someone to و possible to. یک مدل بدون to هم داریم (Bare Infinitive) که بعد از افعال سببی مثل make، let و help می‌آید (مثلاً makes neurons fire).",
    "analogyFa": "مصدر با to در انگلیسی اغلب معادل «تا بـ...» یا «برایِ ... کردن» در فارسی است؛ مثلاً seeks to bring یعنی «تلاش می‌کند تا بیاورد».",
    "examples": [
      {
        "en": "Psychoanalysis seeks to bring unconscious memories to awareness.",
        "fa": "روان‌کاوی تلاش می‌کند (تا) خاطرات ناهشیار را به سطح آگاهی بیاورد."
      },
      {
        "en": "Neuroimaging techniques enable researchers to observe brain activity in real time.",
        "fa": "فنون تصویربرداری عصبی پژوهشگران را قادر می‌سازند فعالیت مغز را در لحظه مشاهده کنند."
      }
    ],
    "relatedTopicIds": [
      "grammar-gerund-infinitive-prepositions",
      "grammar-participles-vs-finite",
      "grammar-modals-tenses-perfect"
    ],
    "tests": [
      {
        "stemEn": "Damage to the ventromedial prefrontal cortex often causes patients ________ poor decisions despite intact general intelligence.",
        "options": [
          "make",
          "making",
          "to make",
          "made"
        ],
        "answer": 3,
        "explainFa": "فعل **cause** در الگوی پرکاربرد `cause + مفعول + to + فعل ساده` به کار می‌رود (`causes patients to make` = باعث می‌شود بیماران تصمیم‌های ضعیفی بگیرند). در مقابل، فعل `make` بدون `to` می‌آید (`makes patients make`)."
      },
      {
        "stemEn": "Chronic sleep deprivation makes the amygdala ________ much more intensely to negative emotional stimuli.",
        "options": [
          "react",
          "to react",
          "reacting",
          "reacted"
        ],
        "answer": 1,
        "explainFa": "فعل سببی **make** در حالت معلوم (`make + مفعول + فعل ساده بدون to`) همیشه **مصدر بدون to (Bare Infinitive)** می‌گیرد؛ پس **react** صحیح است. (توجه: اگر مجهول شود با to می‌آید: `is made to react`)."
      }
    ]
  },
  {
    "id": "parallelism",
    "termFa": "توازی و هم‌پایگی دستوری",
    "termEn": "Parallelism",
    "shortDefFa": "قانون ترازوی گرامر: کلمات یا عبارت‌هایی که با and، or، but یا rather than به هم وصل می‌شوند باید دقیقاً هم‌شکل و هم‌نوع باشند.",
    "simpleExplainFa": "تصور کنید کلمهٔ and یا rather than مثل یک ترازوی دوکفه‌ای است. اگر در کفهٔ سمت چپ «اسم مصدر (V-ing)» گذاشته‌اید، در کفهٔ سمت راست هم حتماً باید «V-ing» بگذارید؛ اگر سمت چپ «فعل گذشته» است، سمت راست هم باید «فعل گذشته» باشد؛ اگر سمت چپ «حرف اضافه + اسم» است (مثلاً to our shared genetics)، سمت راست هم بعد از than باید همان الگو باشد (than to our varying cultures). در کلوز تست کنکور، پیدا کردن کلمهٔ and یا or قبل و بعد از جای خالی در ۳ ثانیه جواب را لو می‌دهد!",
    "analogyFa": "در فارسی هم نمی‌گوییم «او به مطالعه، دویدن و اینکه بخوابد علاقه دارد» (جمله‌ای شلخته است)، بلکه می‌گوییم «به مطالعه، دویدن و خوابیدن علاقه دارد» — همهٔ اجزای فهرست را هم‌وزن می‌سازیم.",
    "examples": [
      {
        "en": "Freud began his career in the 1890s and formulated psychoanalysis.",
        "fa": "فروید فعالیت حرفه‌ای خود را در دههٔ ۱۸۹۰ آغاز کرد و روان‌کاوی را صورت‌بندی نمود. (گذشته + and + گذشته)"
      },
      {
        "en": "Our ability to talk owes more to our shared genetics than to our varying cultures.",
        "fa": "توانایی سخن گفتن ما بیش از آنکه مدیون فرهنگ‌های متفاوتمان باشد، مدیون ژنتیک مشترک ماست. (to X ... than to Y)"
      }
    ],
    "relatedTopicIds": [
      "grammar-parallelism-and-clauses",
      "grammar-conditionals-comparisons",
      "grammar-gerund-infinitive-prepositions"
    ],
    "tests": [
      {
        "stemEn": "Executive functions include inhibiting impulsive responses, updating working memory, and ________ flexibly between tasks.",
        "options": [
          "shift",
          "to shift",
          "shifting",
          "shifted"
        ],
        "answer": 3,
        "explainFa": "یک فهرست سه‌تایی با حرف ربط **and** داریم: `inhibiting ... , updating ... , and ________`. چون دو عضو اول با `-ing` (اسم مصدر) آمده‌اند، عضو سوم هم طبق اصل توازی حتماً باید **shifting** باشد."
      },
      {
        "stemEn": "Modern cognitive theories treat neurodivergence not as an inherent disorder ________ as a natural manifestation of human biodiversity.",
        "options": [
          "and",
          "but rather",
          "or else",
          "as well"
        ],
        "answer": 2,
        "explainFa": "ساختار هم‌پایهٔ جفتی **not as X, but (rather) as Y** («نه به‌عنوان X، بلکه به‌عنوان Y») دو گروه حرف اضافه‌ای هم‌وزن (`as an inherent disorder` و `as a natural manifestation`) را در تقابل موازی قرار می‌دهد."
      }
    ]
  },
  {
    "id": "subjunctive",
    "termFa": "وجه التزامی",
    "termEn": "Subjunctive Mood",
    "shortDefFa": "فرمولی در انگلیسی رسمی که در آن بعد از افعال و صفات «الزام، پیشنهاد و ضرورت + that»، فعل بدون s و بدون ed (کاملاً ساده) می‌آید.",
    "simpleExplainFa": "در انگلیسی معمولی می‌گوییم The activity has... (چون مفرد است has می‌گیرد). اما وقتی در ابتدای جمله از کلمات بیانگر «خواسته، دستور، ضرورت یا پیشنهاد» مثل require، suggest، insist، recommend، essential یا vital به همراه that استفاده می‌کنیم، انگلیسی یک قانون ویژه دارد: فعلِ بعد از فاعل دوم باید در شکل «خام و پایه (Base Form)» بیاید — یعنی نه s سوم‌شخص می‌گیرد، نه گذشته می‌شود، و برای فعل بودن هم برای همهٔ اشخاص فقط «be» می‌آید! حتی منفی کردنش هم بدون do/does و فقط با «not + فعل ساده» است.",
    "analogyFa": "دقیقاً مثل «وجه التزامی» در فارسی است: ما بعد از «لازم است که» نمی‌گوییم «لازم است که او می‌رود»، بلکه می‌گوییم «لازم است که او برود»! انگلیسی هم برای نشان دادن این «بـِ» التزامی، فعل را لخت و بدون s/ed می‌آورد.",
    "examples": [
      {
        "en": "The IOC requires that the activity have administration by an international organization.",
        "fa": "کمیتهٔ المپیک الزام می‌کند که آن فعالیت تحت مدیریت یک سازمان بین‌المللی باشد. (have به‌جای has!)"
      },
      {
        "en": "The ethics committee insisted that every participant be informed prior to the experiment.",
        "fa": "کمیتهٔ اخلاق تأکید کرد که هر شرکت‌کننده پیش از آزمایش مطلع شود. (be به‌جای was/is!)"
      }
    ],
    "relatedTopicIds": [
      "grammar-subjunctive-inversion",
      "grammar-conditionals-comparisons",
      "grammar-noun-clauses"
    ],
    "tests": [
      {
        "stemEn": "Double-blind clinical protocol demands that neither the patient nor the experimenter ________ which group receives the placebo.",
        "options": [
          "knows",
          "knew",
          "know",
          "knowing"
        ],
        "answer": 3,
        "explainFa": "فعل **demands that** بیانگر الزام است و وجه التزامی می‌سازد؛ بنابراین فعل جملهٔ پیرو بدون توجه به مفرد بودن فاعل، باید به شکل ساده و پایهٔ بدون s یعنی **know** بیاید."
      },
      {
        "stemEn": "To prevent memory contamination, the researcher recommended that the eyewitness ________ the video footage before testifying.",
        "options": [
          "does not watch",
          "did not watch",
          "not watch",
          "not to watch"
        ],
        "answer": 3,
        "explainFa": "بعد از **recommended that** وجه التزامی داریم. شکل منفی وجه التزامی هرگز `do/does/did` یا `to` نمی‌گیرد، بلکه مستقیماً با **not + فعل ساده** (**not watch**) ساخته می‌شود."
      }
    ]
  },
  {
    "id": "inversion",
    "termFa": "وارونگی فاعل و فعل",
    "termEn": "Subject-Auxiliary Inversion",
    "shortDefFa": "جابه‌جا شدن فعل کمکی و فاعل (شبیه جملهٔ سؤالی) وقتی یک عبارت منفی یا تأکیدی مثل Never، Not only یا Nor در اول جمله می‌نشیند.",
    "simpleExplainFa": "در جملهٔ خبریِ عادی اول «فاعل» می‌آید و بعد «فعل» (They rarely observe...). اما نویسندگان متون علمی وقتی می‌خواهند روی یک قید منفی یا محدودکننده تأکید کنند و آن را به «اولِ جمله» بیاورند (کلماتی مثل Never، Rarely، Seldom، Little، Not only، Nor، Only when/by)، بلافاصله بعدش جای فعل کمکی و فاعل را مثل جملهٔ سؤالی عوض می‌کنند (Rarely do they observe...) — بدون اینکه ته جمله علامت سؤال بگذارند! همین اتفاق بعد از عبارت تشبیهی «so too» هم می‌افتد.",
    "analogyFa": "مثل این است که در فارسی به‌جای لحن عادی، با لحن کوبنده بگوییم: «نه‌تنها آزمایش شکست نخورد، بلکه پرده از راز تازه‌ای برداشت!» — انگلیسی این کوبندگی را با جلو انداختن فعل کمکی (do/does/did/have/can/were) نشان می‌دهد.",
    "examples": [
      {
        "en": "Nor were these recognized anomalies the primary stimulus for cognitive theories.",
        "fa": "و این ناهنجاری‌های شناخته‌شده نیز محرک اصلی شکل‌گیری نظریه‌های شناختی نبودند. (کنکور ۱۴۰۳)"
      },
      {
        "en": "Not only does sleep consolidate declarative memory, but it also clears metabolic waste.",
        "fa": "خواب نه‌تنها حافظهٔ صریح را تثبیت می‌کند، بلکه پسماندهای متابولیک را نیز پاک‌سازی می‌کند."
      }
    ],
    "relatedTopicIds": [
      "grammar-subjunctive-inversion",
      "grammar-conditionals-comparisons",
      "grammar-parallelism-and-clauses"
    ],
    "tests": [
      {
        "stemEn": "Seldom ________ a single brain lesion abolish an entire complex cognitive faculty without sparing subprocesses.",
        "options": [
          "it does",
          "does",
          "that it",
          "is doing"
        ],
        "answer": 2,
        "explainFa": "قید منفی **Seldom** (به‌ندرت) در ابتدای جمله نشسته است؛ پس باید وارونگی (`فعل کمکی + فاعل + فعل ساده`) رخ دهد: `Seldom + does + a single brain lesion (فاعل مفرد) + abolish (فعل پایه)`. گزینهٔ ۱ (`it does`) هم فاعل تکراری دارد و هم وارونه نشده است."
      },
      {
        "stemEn": "Only after the invention of functional MRI ________ to map language processing in healthy living brains non-invasively.",
        "options": [
          "neuroscientists were able",
          "were neuroscientists able",
          "able were neuroscientists",
          "neuroscientists able"
        ],
        "answer": 2,
        "explainFa": "وقتی **Only after / Only when / Only by** در ابتدای جمله قرار گیرد، بخش اصلیِ جمله وارونه می‌شود: فعلِ کمکی/ربطی **were** جلوتر از فاعل **neuroscientists** می‌نشیند (**were neuroscientists able**)."
      }
    ]
  },
  {
    "id": "paraphrase",
    "termFa": "بازنویسی هم‌معنی (پارافریز)",
    "termEn": "Paraphrase",
    "shortDefFa": "بیانِ دقیقاً همان پیام و حقیقتِ متن، اما با کلمات مترادف و ساختاری تازه — رازِ شماره یک گزینهٔ درست در ریدینگ کنکور!",
    "simpleExplainFa": "طراحان کنکور ارشد تقریباً هیچ‌وقت جملهٔ متن را کپی-پیست نمی‌کنند تا در گزینهٔ صحیح بگذارند (چون آن‌وقت حتی کسی که معنی جمله را نفهمیده فقط با تطبیق چشمیِ کلمات جواب را می‌زند!). در عوض، طراح حرفِ متن را «ترجمهٔ انگلیسی به انگلیسی» یا بازنویسی (Paraphrase) می‌کند: مثلاً اگر متن بگوید «به سرخوردگی انجامید (produced disenchantment)»، گزینهٔ درست می‌گوید «در عمل ناموفق بوده است (unsuccessful in practice)»؛ یا اگر متن بگوید «مستعدِ فراموشی (prone to failure)»، گزینه می‌گوید «حساس و آسیب‌پذیر نسبت به فراموشی (susceptible to failure)».",
    "analogyFa": "مثل این است که در متن فارسی نوشته باشد «تلاش‌های او نقش بر آب شد» و در گزینهٔ صحیح بنویسند «کوشش‌هایش به نتیجه نرسید» — هیچ کلمه‌ای مشترک نیست، اما معنا صددرصد یکی است!",
    "examples": [
      {
        "en": "Text: \"sheer amount of relevant research\"  ⇄  Option: \"the quantity of investigations\" (1404)",
        "fa": "متن: «حجم انبوه پژوهش‌های مرتبط» ⇄ گزینهٔ صحیح: «کمّیت و تعداد بررسی‌ها»"
      },
      {
        "en": "Text: \"produced disenchantment after high initial hopes\"  ⇄  Option: \"unsuccessful in practice\" (1405)",
        "fa": "متن: «پس از امیدهای اولیهٔ زیاد، سرخوردگی به بار آورد» ⇄ گزینهٔ صحیح: «در عمل ناموفق بوده است»"
      }
    ],
    "relatedTopicIds": [
      "reading-detail-paraphrase",
      "reading-except-and-word-scan",
      "reading-main-idea-tone-roman"
    ],
    "tests": [
      {
        "stemEn": "Passage sentence: \"Cognitive science has a scant engagement with the neurodiversity paradigm.\"\nWhich option is an accurate PARAPHRASE of this statement?",
        "options": [
          "Cognitive science has thoroughly embraced the neurodiversity framework.",
          "Cognitive science has interacted very little with the neurodiversity paradigm.",
          "The neurodiversity paradigm rejects the core topics of cognitive science.",
          "Engagement with neurodiversity is impossible within cognitive science."
        ],
        "answer": 2,
        "explainFa": "واژهٔ **scant** یعنی «ناچیز و اندک» و **engagement** یعنی «تعامل و پرداختن به». بنابراین عبارت **has interacted very little with** بازنویسی هم‌معنی (Paraphrase) دقیقِ جملهٔ متن است (برگرفته از پسیج ۳ کنکور ۱۴۰۵)."
      },
      {
        "stemEn": "Passage sentence: \"The second set of studies on name recall were largely independent.\"\nWhich option best paraphrases this sentence?",
        "options": [
          "The second group of experiments were for the most part carried out separately.",
          "Only two independent researchers studied name recall.",
          "The second set of studies completely ignored lexical access.",
          "Name recall studies were entirely dependent on neuroimaging."
        ],
        "answer": 1,
        "explainFa": "عبارت **largely** با **for the most part** (به‌طور عمده) و صفت **independent** با **carried out separately** (به‌صورت مستقل/جداگانه انجام شدند) هم‌معنی است (الگوی مستقیم کنکور ۱۴۰۵ سوال ۱۹)."
      }
    ]
  },
  {
    "id": "distractor",
    "termFa": "گزینهٔ انحرافی و دام طراح",
    "termEn": "Distractor",
    "shortDefFa": "گزینه‌های غلطی که طراح با مهارت طوری می‌چیند که در نگاه اول بسیار آشنا، علمی یا شبیه کلماتِ متن به نظر برسند.",
    "simpleExplainFa": "در یک تست چهارگزینه‌ای استاندارد، ۳ گزینهٔ غلطْ تصادفی نوشته نشده‌اند، بلکه «تلهٔ مهندسی‌شده (Distractor)» هستند! در کنکور ارشد علوم شناختی ۴ مدل دامِ بسیار پرتکرار داریم: ۱) **کلاژ واژگانی** (چسباندن کلمات واقعی متن با رابطه‌ای غلط؛ مثل عوض کردن جای علت و معلول)، ۲) **افراطی‌سازی** (اضافه کردن always، never، only، all، completely)، ۳) **معنی اولِ دم‌دستی** در تست لغت (مثل keeps برای holds)، و ۴) **حقیقتِ بیرونی** (حرفی که از نظر علمی درست است ولی در پسیج نیامده!). شناختن این ۴ تله نصفِ راه رسیدن به درصد بالای ۷۰ است.",
    "analogyFa": "گزینهٔ انحرافی مثل اسکناس تقلبی است که رنگ و فونتِ اسکناس واقعی (کلمات پررنگِ متن) را دارد، اما نخ امنیتی‌اش (قید زمان، جهتِ رابطه یا معنای دقیق فعل) جعلی است!",
    "examples": [
      {
        "en": "Text: \"after high initial hopes\"  →  Distractor: \"finally resulted in high hopes\" (1405 Q14)",
        "fa": "تلهٔ کلاژ: عینِ عبارت high hopes را آورده، اما جای initial (اولیه) را با finally (در نهایت) عوض کرده است!"
      },
      {
        "en": "Text: \"some philosophers may regard...\"  →  Distractor: \"always connected to...\" (1404 Q18)",
        "fa": "تلهٔ افراطی‌سازی: تبدیل «برخی ممکن است...» در متن به قید مطلق «همیشه (always)» در گزینهٔ انحرافی!"
      }
    ],
    "relatedTopicIds": [
      "reading-detail-paraphrase",
      "reading-except-and-word-scan",
      "reading-main-idea-tone-roman",
      "strategy-exam-management"
    ],
    "tests": [
      {
        "stemEn": "Passage excerpt: \"Some strands of cognitive science rest on normative assumptions, sometimes assuming mental rules are optimal.\"\nWhich option contains a classic EXTREME MODIFIER distractor?",
        "options": [
          "Certain approaches within cognitive science rely on normative assumptions.",
          "Mental principles are occasionally assumed to approximate optimal behavior.",
          "All branches of cognitive science invariably assume that human thought is completely optimal.",
          "Normative assumptions appear in parts of cognitive research."
        ],
        "answer": 3,
        "explainFa": "متن با احتیاط علمی از **Some strands** (برخی گرایش‌ها) و **sometimes** (گاهی) استفاده کرده، اما گزینهٔ ۳ با قیدهای مطلق **All** (همه)، **invariably** (همواره بدون استثنا) و **completely** (کاملاً) یک دام کلاسیکِ افراطی‌سازی ساخته است."
      },
      {
        "stemEn": "Passage excerpt: \"Advances in neurology gradually led psychologists to view the brain itself as the metaphor for mind.\"\nWhy is the option \"Psychologists enabled the initial advances in neurology\" a distractor?",
        "options": [
          "It reverses the cause-and-effect direction stated in the text.",
          "It uses synonyms instead of exact words.",
          "It is grammatically incorrect.",
          "It omits statistics from the passage."
        ],
        "answer": 1,
        "explainFa": "این دامِ معروف **وارونه‌سازی علت و معلول (Causal Reversal)** است: طبق متن، «پیشرفت‌های عصب‌شناسی باعث شد روان‌شناسان به این دیدگاه برسند»، نه اینکه «روان‌شناسان باعث پیشرفت اولیهٔ عصب‌شناسی شده باشند»!"
      }
    ]
  },
  {
    "id": "secondary-meaning",
    "termFa": "معنای دوم و آکادمیک واژه",
    "termEn": "Secondary Academic Meaning",
    "shortDefFa": "معنای رسمی و علمیِ یک کلمهٔ به ظاهر ساده (مثل hold، recruit، dedicated یا address) که با معنای روزمره و دبیرستانی‌اش کاملاً فرق دارد.",
    "simpleExplainFa": "یکی از شیرین‌ترین ترفندهای طراحان سنجش در سوالات واژگانِ متن این است که زیر یک کلمهٔ کاملاً آشنا خط می‌کشند — مثلاً holds، address، recruit، dedicated یا table — و در گزینهٔ ۱ همان معنای اولِ دبیرستانی‌اش را می‌گذارند (مثلاً keeps برای holds یا speech برای address)! در متون علمی علوم شناختی، کلمات ساده لباسِ آکادمیک می‌پوشند: «The theory holds that...» یعنی «این نظریه معتقد است / استدلال می‌کند که (maintains)»؛ «address a problem» یعنی «پرداختن و رسیدگی کردن به یک مسئله»؛ «recruit brain regions» یعنی «فراخواندن و به‌کار گرفتن نواحی مغزی (enlist)».",
    "analogyFa": "در فارسی هم کلمهٔ سادهٔ «گرفتن» در کوچه یعنی با دست گرفتن، اما وقتی در متن علمی می‌نویسیم «این نظریه قوت گرفت» یا «تصمیم گرفته شد»، دیگر پای دست در میان نیست و معنای دوم و انتزاعی دارد!",
    "examples": [
      {
        "en": "The ecological view of perception holds that the environment provides cues. (holds = maintains)",
        "fa": "دیدگاه بوم‌شناختیِ ادراک معتقد است (استدلال می‌کند) که خودِ محیط سرنخ‌ها را فراهم می‌کند. (کنکور ۱۳۹۳)"
      },
      {
        "en": "Yet nobody — not even dedicated cognitivists — seriously imagined this. (dedicated = staunch)",
        "fa": "با این حال هیچ‌کس — حتی شناخت‌گرایانِ سرسخت و دوآتشه — بجد چنین تصوری نمی‌کرد. (کنکور ۱۴۰۳)"
      }
    ],
    "relatedTopicIds": [
      "reading-vocab-in-context",
      "morphology-roots-prefixes"
    ],
    "tests": [
      {
        "stemEn": "Cognitive science <u>addresses</u> higher mental functions such as perception, memory, and decision-making.\nThe underlined word “addresses” is closest in meaning to ________.",
        "options": [
          "locates on a map",
          "delivers a speech to",
          "deals with and investigates",
          "labels with a title"
        ],
        "answer": 3,
        "explainFa": "واژهٔ **address** در نقش فعل علمی (پاراگراف ۱ پسیج ۱ کنکور ۱۴۰۴) نه به معنای «آدرس مکان» است و نه «سخنرانی کردن»، بلکه معنای آکادمیکِ **پرداختن به و بررسی کردن (deals with / examines)** دارد."
      },
      {
        "stemEn": "Early behaviorists <u>championed</u> observable stimulus-response laws over subjective introspection.\nThe underlined word “championed” is closest in meaning to ________.",
        "options": [
          "won a tournament in",
          "strongly advocated",
          "celebrated",
          "competed against"
        ],
        "answer": 2,
        "explainFa": "واژهٔ **champion** در نقش اسم یعنی «قهرمان ورزشی» (دام گزینهٔ ۱!)، اما در نقش **فعل آکادمیک** به معنای «دفاع جانانه و حمایت کردن از یک نظریه یا جنبش (**strongly advocated / supported**)» است."
      }
    ]
  },
  {
    "id": "cohesive-hook",
    "termFa": "قلاب انسجام متنی",
    "termEn": "Cohesive Hook",
    "shortDefFa": "کلمات اشاره‌ای و ربطی مثل This، These، Such، Rather و However که مثل قلاب، یک جمله را به جملهٔ دقیقاً قبلی‌اش قفل می‌کنند.",
    "simpleExplainFa": "متنِ علمی مثل قطاری است که واگن‌هایش با «قلاب» به هم وصل شده‌اند. اگر جمله‌ای با «This approach...» یا «These recognized anomalies...» یا «Such concerns...» شروع شود، امکان ندارد اولِ متن بیاید؛ حتماً باید بلافاصله بعد از جمله‌ای بنشیند که همان رویکرد، همان ناهنجاری‌ها یا همان دغدغه‌ها را معرفی کرده است! به همین ترتیب، کلمه‌ای مثل «Rather,» (بلکه/برعکس) حتماً باید بعد از یک جملهٔ منفی (`not / neither`) بیاید. در سوالات جایگذاری جمله (`[1], [2], [3], [4]`)، پیدا کردن این قلاب در ۵ ثانیه شمارهٔ مربع درست را نشان می‌دهد.",
    "analogyFa": "مثل زنجیر دوچرخه است: وقتی کسی وسط حرفش می‌گوید «این تناقض نشان داد که...»، شما ناخودآگاه در جملهٔ قبلی دنبال یک «تناقض» می‌گردید؛ اگر جملهٔ قبلی دربارهٔ تعریف حافظه باشد، زنجیر جا نمی‌افتد!",
    "examples": [
      {
        "en": "\"...neurodivergence is neither like cultural variation nor inherently disordered. Rather, it is a manifestation of biodiversity.\"",
        "fa": "قلاب Rather (بلکه) جملهٔ دوم را مستقیماً به جملهٔ منفیِ neither...nor قفل کرده و هیچ جمله‌ای حق ندارد بینشان بنشیند! (کنکور ۱۴۰۵)"
      },
      {
        "en": "\"...either the anomalies noted above, or their theoretical resolutions... [4]\" ← \"These recognized anomalies, and their theoretical resolutions...\"",
        "fa": "قلاب اشاره‌ای These recognized anomalies... مو‌به‌مو به عبارتِ جملهٔ قبل از [4] چفت می‌شود! (کنکور ۱۴۰۳)"
      }
    ],
    "relatedTopicIds": [
      "reading-sentence-insertion",
      "reading-pronoun-reference",
      "grammar-connectors-discourse"
    ],
    "tests": [
      {
        "stemEn": "Target sentence to insert: \"<b>Such deficits</b> demonstrate that face recognition relies on specialized neural circuitry.\"\nWhat MUST appear in the sentence immediately preceding this target sentence?",
        "options": [
          "A definition of normal auditory perception in infants",
          "A mention of specific impairments or failures in recognizing faces",
          "A biographical history of the neuroscientist who coined prosopagnosia",
          "A statistical prediction about future AI vision models"
        ],
        "answer": 2,
        "explainFa": "قلابِ ابتدای جمله عبارت **Such deficits** («چنین نقص‌ها/اختلال‌هایی») است؛ پس در جملهٔ دقیقاً قبلی حتماً باید به مصداقی از **نقص یا اختلال (impairments / failures)** در بازشناسی چهره اشاره شده باشد تا کلمهٔ `Such` مرجع داشته باشد."
      },
      {
        "stemEn": "Sentence A: \"Working memory is not a single passive storage box.\"\nSentence B: \"________, it is an active multicomponent workspace.\"\nWhich cohesive hook locks Sentence B directly onto Sentence A?",
        "options": [
          "For example",
          "Similarly",
          "Rather",
          "Consequently"
        ],
        "answer": 3,
        "explainFa": "وقتی جملهٔ اول یک باور غلط را **نفی** می‌کند (`is NOT X`) و جملهٔ دوم بلافاصله تعریف درست را **جایگزین** می‌کند (`it IS Y`)، قلاب استاندارد انگلیسی آکادمیک **Rather** یا **Instead** («بلکه / برعکس») است."
      }
    ]
  },
  {
    "id": "author-tone",
    "termFa": "لحن و نگرش نویسنده",
    "termEn": "Author's Tone & Attitude",
    "shortDefFa": "حس، موضع و زاویهٔ دیدِ نویسنده نسبت به موضوع متن (مثلاً بی‌طرف و علمی، موافق و همسو، یا منتقدانه) که از روی صفت‌ها و قیدهایش لو می‌رود.",
    "simpleExplainFa": "در سوالات نگرش نویسنده (Author's Tone / Attitude)، طراح می‌پرسد نویسنده با چه عینکی به موضوع نگاه کرده است؟ در پسیج‌های علوم شناختی سه لحنِ استاندارد داریم: ۱) اگر متن مثل دایرةالمعارف فقط یک مفهوم را توضیح می‌دهد، لحن **Objective / Neutral / Informative** (بی‌طرف و علمی — کنکور ۱۴۰۳) است؛ ۲) اگر نویسنده از کلمات مثبت مثل inclusive، promising، illuminating استفاده کند و دیدگاه مخالف را obsolete (منسوخ) یا misconceptualized بنامد، نگرش او **Approving / Supportive** (تأییدکننده و موافق — کنکور ۱۴۰۵) است؛ ۳) اگر محدودیت‌ها و خطاهای یک روش را زیر ذره‌بین ببرد، **Critical / Skeptical** (منتقدانه/تردیدآمیز) است. حواستان باشد: گزینه‌های تند و بی‌احترامی‌آمیز مثل Hostile (خصمانه)، Indifferent (بی‌تفاوت/بی‌حوصله!) یا Sarcastic (تمسخرآمیز) در مقالات علمی تقریباً همیشه غلط‌اند!",
    "analogyFa": "درست مثل لحن صدای یک استاد در کلاس است: گاهی استاد فقط درس را گزارش می‌کند (Objective)، گاهی از یک نظریهٔ نو دفاع می‌کند (Approving)، اما هیچ استادی وسط مقالهٔ علمی به موضوع خودش «بی‌تفاوت (Indifferent)» نیست — اگر بی‌تفاوت بود اصلاً آن مقاله را نمی‌نوشت!",
    "examples": [
      {
        "en": "Words like \"inclusive view\" vs. \"obsolete models\" → Author's attitude: Approving (1405 Q24)",
        "fa": "استفاده از صفت‌های «فراگیر» برای دیدگاه تنوع عصبی و «منسوخ» برای دیدگاه مقابل نشان‌دهندهٔ نگرش موافق (Approving) است."
      },
      {
        "en": "Textbook-style overview of Neisser's cognitive psychology → Author's tone: Objective (1403 Q14)",
        "fa": "معرفی متوازن تاریخچه و کاربردهای روان‌شناسی شناختی بدون جانبداری هیجانی نشان‌دهندهٔ لحن عینی و بی‌طرف (Objective) است."
      }
    ],
    "relatedTopicIds": [
      "reading-main-idea-tone-roman",
      "morphology-roots-prefixes"
    ],
    "tests": [
      {
        "stemEn": "In a passage reviewing a new computational model, the author notes both its \"impressive predictive power in vision\" and its \"troubling inability to account for semantic context.\" The author’s attitude toward the model is best described as ________.",
        "options": [
          "unreservedly enthusiastic",
          "hostile and dismissive",
          "indifferent",
          "qualified / ambivalent"
        ],
        "answer": 4,
        "explainFa": "نویسنده هم نقطهٔ قوت چشمگیر (`impressive`) و هم ضعف جدی (`troubling inability`) مدل را بیان کرده است؛ بنابراین نگرش او نه کاملاً شیفته است و نه خصمانه، بلکه **مشروط و دوسویه (qualified / ambivalent / balanced)** است."
      },
      {
        "stemEn": "Why is “Indifferent” almost always a wrong distractor in Konkoor academic passage tone questions?",
        "options": [
          "Because academic researchers do not write scholarly articles about topics they do not care about at all.",
          "Because “Indifferent” means passionately angry.",
          "Because “Indifferent” is grammatically a noun, not an adjective.",
          "Because scientific writing forbids objective evidence."
        ],
        "answer": 1,
        "explainFa": "داوطلبان گاهی **Indifferent** (بی‌تفاوت و بی‌علاقه) را با **Objective / Impartial** (بی‌طرف و علمی) اشتباه می‌گیرند! یک دانشمند ممکن است «بی‌طرف (Objective)» گزارش دهد، اما نسبت به موضوع پژوهش خود «بی‌اهمیت و بی‌حوصله (Indifferent)» نیست."
      }
    ]
  },
  {
    "id": "affix-root",
    "termFa": "پیشوند، ریشه و پسوند",
    "termEn": "Prefix, Root & Suffix (Morphology)",
    "shortDefFa": "تکه‌های سازندهٔ واژگان علمی (پیشوند در اول، ریشه در وسط و پسوند در آخر) که مثل قطعات لگو معنای کلمات سخت را رمزگشایی می‌کنند.",
    "simpleExplainFa": "لغات سخت و طولانی کنکور ارشد از آسمان نیفتاده‌اند؛ اغلب از چسبیدن ۳ تکهٔ لاتین یا یونانی ساخته شده‌اند: ۱) **پیشوند (Prefix)** در اول کلمه می‌آید و جهت یا مثبت/منفی بودن را نشان می‌دهد (مثل dys- = اختلال، anti- = ضد، fore- = از پیش، co-/con- = با هم)؛ ۲) **ریشه (Root)** قلبِ معنایی کلمه است (مثل cogn = شناختن، cred = باور، cis = بریدن، ver = حقیقت)؛ ۳) **پسوند (Suffix)** در آخر کلمه می‌نشیند و فقط «نقش دستوری» را تعیین می‌کند (مثلاً -tion اسم می‌سازد، -ous و -ive صفت می‌سازند، -ize فعل می‌سازد). با بلد بودن ۳۰ پیشوند و ریشهٔ پرتکرار، صدها لغت ناآشنا را سر جلسه مثل پازل حل می‌کنید!",
    "analogyFa": "دقیقاً مثل واژهٔ فارسی «ناهم‌خوانی» است: «نا» (پیشوند منفی) + «هم» (پیشوند همراهی) + «خوان» (ریشه) + «ی» (پسوند اسم‌ساز)!",
    "examples": [
      {
        "en": "mis- (غلط) + concept (مفهوم) + -ualize (فعل‌ساز) → misconceptualize (کژفهمی کردن / غلط مفهوم‌سازی کردن)",
        "fa": "کالبدشکافی یک واژهٔ طولانی در پسیج ۳ کنکور ۱۴۰۵ در کمتر از ۳ ثانیه!"
      },
      {
        "en": "ambi- (دو سو) + val (ارزش/کشش) + -ent (صفت‌ساز) → ambivalent (دوسوگرا / دارای حس متناقض)",
        "fa": "واژهٔ پرتکرار کنکورهای ۱۳۹۸ و ۱۴۰۵ که با ریشهٔ دو تکه‌ای برای همیشه در ذهن می‌ماند."
      }
    ],
    "relatedTopicIds": [
      "morphology-roots-prefixes",
      "reading-vocab-in-context"
    ],
    "tests": [
      {
        "stemEn": "Knowing that the prefix <b>fore-</b> means “beforehand” and <b>dys-</b> means “impaired/abnormal”, what does “forestalling cognitive dysfunction” mean?",
        "options": [
          "Accelerating normal brain development",
          "Preventing or delaying impaired cognitive functioning in advance",
          "Measuring cognitive abilities after recovery",
          "Repeating a behavioral experiment twice"
        ],
        "answer": 2,
        "explainFa": "پیشوند **fore-** در `forestall` (کنکور ۱۳۹۳ سوال ۷) یعنی «از پیش جلوی چیزی را گرفتن / پیشگیری کردن» و **dys-** در `dysfunction` یعنی «بدکارکردی و اختلال»؛ پس ترکیب آن به معنای «پیشگیریِ زودهنگام از اختلال کارکرد شناختی» است."
      },
      {
        "stemEn": "Based on the Latin root <b>cis</b> (meaning “to cut”), a speaker who gives a <b>concise</b> explanation provides one that is ________.",
        "options": [
          "lengthy and repetitive",
          "ambiguous and emotional",
          "brief, trimmed of unnecessary words, and to the point",
          "unsupported by empirical evidence"
        ],
        "answer": 3,
        "explainFa": "ریشهٔ **cis** یعنی «بریدن» (مثل scissors = قیچی، dissect = کالبدشکافی). صفت **concise** (کنکور ۱۳۹۶ سوال ۱۰) یعنی سخنی که شاخ‌وبرگ‌های اضافه‌اش بریده شده: **موجز، مختصر و مفید**."
      }
    ]
  },
  {
    "id": "semantic-polarity",
    "termFa": "بار معنایی مثبت و منفی واژه",
    "termEn": "Semantic Polarity (+ / −)",
    "shortDefFa": "تکنیک نمره‌گذاریِ جای خالی و گزینه‌ها با علامت مثبت (+) یا منفی (−) برای حذف سریع گزینه‌ها حتی وقتی معنی دقیق لغت را نمی‌دانید!",
    "simpleExplainFa": "حتی اگر معنی دقیق فرهنگ‌لغتیِ یک کلمهٔ سخت GRE را ندانید، باز هم می‌توانید «قطب یا بارِ حسی (+ یا −)» آن را تشخیص دهید! چطور؟ اول از روی سرنخ‌های جمله (مثل because برای هم‌جهتی، و although / but / instead برای تضاد) معلوم کنید که جای خالی کلمه‌ای خوشایند/سازنده (+) می‌خواهد یا ناخوشایند/مخرب (−). بعد سراغ گزینه‌ها بروید: پیشوندهایی مثل mal-، mis-، dis-، anti-، im-/in-، de- بار منفی (−) دارند و پیشوندهایی مثل bene-، eu-، pro-، co-، luc- اغلب بار مثبت (+) دارند. در کنکور ۱۴۰۵ سوال ۶، فقط با دانستن اینکه کسب پول بیشتر شغلِ (+) می‌خواهد، گزینه‌های منفی مثل impecunious (بی‌پول) حذف می‌شوند!",
    "analogyFa": "مثل قطب‌های آهنرباست: کلمهٔ هم‌راستا (and / because) قطبِ هم‌نام را جذب می‌کند (+ با +، − با −) و کلمهٔ تضاد (but / although / rather than) قطبِ مخالف را (+ در برابر −)!",
    "examples": [
      {
        "en": "Although he was found [− guilty], he continued to assert that he was [+ innocent]. (1398 Q7)",
        "fa": "حرف ربط تضاد Although حکم می‌کند که در برابر صفت مثبت «بی‌گناه»، واژه‌ای با بار منفی «مجرم» قرار بگیرد."
      },
      {
        "en": "\"To earn more money [+], he traded his art career for a [+ lucrative] one.\" (1405 Q6)",
        "fa": "هدفِ «پول بیشتر درآوردن» قطب مثبت مالی می‌طلبد؛ پس lucrative (+) درست و impecunious (−) غلط است."
      }
    ],
    "relatedTopicIds": [
      "morphology-roots-prefixes",
      "grammar-connectors-discourse",
      "strategy-exam-management"
    ],
    "tests": [
      {
        "stemEn": "Even though critics praised the novel’s [+ brilliant] prose, they condemned its plot as utterly ________.",
        "options": [
          "ingenious",
          "compelling",
          "pedestrian",
          "luminous"
        ],
        "answer": 3,
        "explainFa": "تضادِ **Even though** به علاوهٔ فعل منفی **condemned** (محکوم کردند / کوبیدند) نشان می‌دهد جای خالی قطعاً بار **منفی (−)** دارد! گزینه‌های ۱ (`ingenious` = خلاقانه +)، ۲ (`compelling` = گیرا +) و ۴ (`luminous` = درخشان +) همگی مثبت‌اند؛ تنها گزینهٔ منفی **pedestrian** (پیش‌پاافتاده، معمولی و کسل‌کننده −) است."
      },
      {
        "stemEn": "Watch out for the polarity trap! Which of the following words looks negative because of its prefix/suffix, yet actually carries an intensely POSITIVE (+) meaning?",
        "options": [
          "malicious",
          "invaluable",
          "disenchantment",
          "inadequate"
        ],
        "answer": 2,
        "explainFa": "تلهٔ کلاسیک قطبیت: واژهٔ **invaluable** (مانند **priceless**) یعنی «آن‌قدر گران‌بها که نمی‌توان رویش قیمت گذاشت = بی‌نهایت ارزشمند (+)»! (برخلاف `valueless` و `worthless` که یعنی بی‌ارزش)."
      }
    ]
  },
  {
    "id": "expected-value-negative",
    "termFa": "امید ریاضی و نمرهٔ منفی یک‌سوم",
    "termEn": "Expected Value & Negative Marking",
    "shortDefFa": "محاسبهٔ ریاضیِ سود و زیانِ شانسی زدن در کنکور ارشد: بدون حذف گزینه = ضرر و ریسک منفی؛ با حذف مطمئنِ ۲ گزینه = سود خالص آماری!",
    "simpleExplainFa": "در کنکور کارشناسی ارشد سازمان سنجش، هر ۳ پاسخ غلط دقیقاً امتیازِ ۱ پاسخ صحیح را می‌بلعد! فرمول درصد شما این است: «(تعداد درست ضربدر ۳، منهای تعداد غلط) تقسیم بر (کل سوالات ضربدر ۳)». حالا ریاضی به ما چه می‌گوید؟ اگر یک تست واژگان را اصلاً بلد نیستید و بین هر ۴ گزینه شانسی بزنید، شانس درست زدن ۲۵٪ (+۳ امتیاز) و شانس غلط زدن ۷۵٪ (−۱ امتیاز) است؛ یعنی هیچ سودی ندارد و در عمل باعث سقوط درصدتان می‌شود (سفید بگذارید!). اما اگر با تکنیک ریشه، گرامر یا قطبیتْ ۲ گزینه را صددرصد خط زدید و بین ۲ گزینه شک دارید (۵۰-۵۰)، شانس برد ۵۰٪ (+۳) و باخت ۵۰٪ (−۱) است، یعنی به ازای هر ۲ سوالِ ۵۰-۵۰ به‌طور میانگین +۲ امتیاز خالص جلو می‌افتید!",
    "analogyFa": "مثل بازی سرمایه‌گذاری است: وقتی ۲ درِ تله‌دار از ۴ در را قفل کرده‌اید و جایزهٔ درِ درست ۳ برابر جریمهٔ درِ غلط است، منطق ریاضی می‌گوید وارد عمل شوید؛ اما وقتی هر ۴ در تاریک است، رد شدن از کنارش هوشمندانه‌ترین کار دنیاست!",
    "examples": [
      {
        "en": "25 Qs: 15 Correct, 0 Wrong, 10 Blank  →  (45 − 0) / 75 = 60.0%!",
        "fa": "۱۵ سوال درست و ۱۰ سوال سفید در دفترچهٔ ۲۵ سوالی دقیقاً ۶۰ درصد خالص به شما می‌دهد!"
      },
      {
        "en": "25 Qs: 15 Correct, 9 Wrong, 1 Blank   →  (45 − 9) / 75 = 48.0% (−12% drop!)",
        "fa": "همان ۱۵ سوال درست اگر با ۹ حدسِ هیجانی و غلط همراه شود، درصدتان را ۱۲ درصد سقوط می‌دهد!"
      }
    ],
    "relatedTopicIds": [
      "strategy-exam-management",
      "morphology-roots-prefixes"
    ],
    "tests": [
      {
        "stemEn": "In a 25-question Cognitive Science English exam (with −1/3 negative marking), Candidate A gets 14 right and leaves 11 blank. Candidate B gets 15 right and 9 wrong (1 blank). Compare their scores:",
        "options": [
          "Candidate B scores higher because 15 right beats 14 right.",
          "Candidate A scores 56%, beating Candidate B’s 48% by a full 8 percentage points!",
          "Both candidates receive the exact same percentage.",
          "Candidate A gets penalized for leaving more than 10 questions blank."
        ],
        "answer": 2,
        "explainFa": "محاسبهٔ دقیق: داوطلب الف با ۱۴ درست و صفر غلط: `(14 × 3) / 75 = 42 / 75 = 56%`. داوطلب ب با ۱۵ درست و ۹ غلط: `(45 − 9) / 75 = 36 / 75 = 48%`! سوالات سفید هیچ جریمه‌ای ندارند و مدیریت حرفه‌ایِ سفید گذاشتن، داوطلب الف را ۸ درصد جلو انداخته است."
      },
      {
        "stemEn": "On a hard vocabulary question, you are 100% certain that options (1) and (4) are grammatically impossible because they are transitive verbs and the blank has no object. You are 50/50 between (2) and (3). Mathematically, what is the optimal move?",
        "options": [
          "Leave it blank because any uncertainty always lowers expected score.",
          "Select your best choice between (2) and (3), because a 50/50 guess has a strong positive expected value (+1 raw point on the 3-point scale).",
          "Pick option (1) anyway because familiar words are usually right.",
          "Spend 6 extra minutes staring at the sentence until 100% sure."
        ],
        "answer": 2,
        "explainFa": "وقتی ۲ گزینه با قطعیت علمی حذف شده‌اند، احتمال موفقیت ۵۰٪ است: `امید ریاضی = 0.5 × (+3) + 0.5 × (−1) = +1.0` (مثبت!). پس بدون اتلاف وقت، بین آن دو گزینه بهترین گزینه را علامت بزنید."
      }
    ]
  }
];

window.COGNITO_TIPS = [
  {
    "id": "grammar-sentence-skeleton",
    "stepOrder": 1,
    "chapterNum": 1,
    "chapterTitleFa": "فصل ۱: کالبدشکافی جملهٔ انگلیسی از صفر (پیش‌نیاز کلوز و ریدینگ)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "اجزای اصلی جمله و تشخیص هستهٔ فاعل در جملات طولانی علمی (Subject-Verb Agreement)",
    "teaserFa": "پیدا کردن فاعل واقعی و تطابق مفرد و جمع فعل در جملات طولانی و شلوغ مقالات علوم شناختی.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 11,
    "frequencyTextFa": "تکرار در ۱۱ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1403,
      1401,
      1400,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "subject-head",
      "finite-verb",
      "preposition",
      "object-of-preposition",
      "appositive"
    ],
    "simpleIntroFa": "بیایید از صفرِ مطلق و با یک قانون طلایی شروع کنیم: هر جملهٔ انگلیسی در مغز خودش فقط یک اسکلت دو تکه دارد: **[[subject-head|فاعل اصلی (Subject)]]** + **[[finite-verb|فعل زمان‌دار (Finite Verb)]]**. پس چرا جملات کنکور ارشد علوم شناختی این‌قدر ترسناک و سه خطی به نظر می‌رسند؟ چون نویسنده سه نوع «آرایش و شاخ‌وبرگ» به این اسکلت آویزان می‌کند:\n۱) عبارت‌های آغازین با [[preposition|حرف اضافه]] در اول جمله (`Since the 1960s, with the ascent of thinkers...`) که اصلاً فاعل نیستند!\n۲) زنجیره‌ای از `of / in / between` بعد از فاعل که در آن‌ها اسامیِ بعدی صرفاً [[object-of-preposition|مفعول حرف اضافه]] هستند، نه رئیس جمله.\n۳) توضیحات معترضه یا [[appositive|بدل]] بین دو ویرگول (`, ... ,`).\nبه محض اینکه این سه زائده را در ذهنتان خط بزنید، فاعلِ واقعی و فعلش مثل روز روشن روبه‌روی هم می‌ایستند!",
    "formulaEn": "[Intro Prep Phrase, ] + HEAD NOUN + [of/in + Noun] + [, Appositive, ] + FINITE VERB (agrees ONLY with Head Noun!)",
    "trapFa": "نزدیک‌ترین اسم به جای خالی معمولاً تلهٔ طراح است! مثلاً در «The **effect** of violent video **games** ________»، چشم داوطلب روی جمع بودنِ `games` می‌افتد و `are` می‌زند، در حالی که هستهٔ فاعل قبل از `of` یعنی `effect` مفرد است (`is`)!",
    "subConcepts": [
      {
        "id": "skel-sub-head",
        "titleFa": "۱. جراحی فاعل‌های طولانی: خط زدن حروف اضافه و بدل (Appositive)",
        "explainFa": "هر وقت قبل از جای خالی یک عبارت طولانی دیدید، قلم خیالی‌تان را بردارید: اولاً اگر جمله با [[preposition|حرف اضافه]] مثل `In / With / Across / Despite / Since` شروع شده و به ویرگول رسیده، کل آن تکه را کنار بگذارید — فاعل جمله تازه **بعد از ویرگول** شروع می‌شود! ثانیاً درون گروه فاعلی، فقط کلمهٔ **قبل از اولین حرف اضافه** (`of, in, on, for, with, between`) همان [[subject-head|هستهٔ فاعل]] است. ثالثاً هر چه بین دو ویرگول ([[appositive|بدل]]) یا همراه با `, as well as / along with / together with ... ,` آمده، هیچ تأثیری روی مفرد یا جمع بودن فعل ندارد!",
        "formulaEn": "With [NP], THE CONSENSUS (Singular) + HAS BEEN ...\nThe ACTIVITY [of neurons in cortical areas] + IS ...\nDopamine, [along with other monoamines,] + PLAYS ...",
        "tests": [
          {
            "stemEn": "The continuous interaction between genetic predispositions and early environmental stressors ________ vulnerability to mood disorders.",
            "options": [
              "shape",
              "shaping",
              "shapes",
              "have shaped"
            ],
            "answer": 3,
            "explainFa": "قبل از حرف اضافهٔ `between`، تنها کلمهٔ اصلی **interaction** (مفرد) است! اسامی جمعِ `predispositions` و `stressors` مفعولِ حرف اضافهٔ `between` هستند و نقشی در فعل ندارند؛ بنابراین فعل زمان‌دارِ مفرد **shapes** درست است."
          },
          {
            "stemEn": "Since the 1990s, with the invention of increasingly precise functional neuroimaging tools, ________ shifted from isolated brain centers to distributed networks.",
            "options": [
              "whose focus",
              "the focus has",
              "having focused",
              "which the focus has"
            ],
            "answer": 2,
            "explainFa": "هر دو بخش ابتدایی (`Since the 1990s` و `with the invention...`) عبارات حرف اضافه‌ای هستند؛ پس جمله هنوز **هیچ فاعل و فعل کمکی زمان‌داری** برای `shifted` ندارد! گزینهٔ **the focus has** (`the focus has shifted`) اسکلت کامل فاعل + فعل حال کامل (متناسب با `Since the 1990s`) را می‌سازد، در حالی که گزینه‌های ۱ و ۴ ضمیر موصولیِ اضافه دارند و گزینهٔ ۳ غیرزمان‌دار است."
          }
        ]
      },
      {
        "id": "skel-sub-quantifiers",
        "titleFa": "۲. تطابق فعل با عبارات شمارشی و توزیعی (each of / one of / the number of)",
        "explainFa": "طراحان کنکور ارشد عاشق کلماتی هستند که ظاهرشان جمع به نظر می‌رسد اما از نظر دستوری **همیشه مفرد**اند! این پنج کلمه را به خاطر بسپارید: **`each`، `every`، `one`، `either` و `neither`**. حتی وقتی بعدشان `of + اسم/ضمیر جمع` بیاید (مثل `each of us` در کنکور ۹۵ یا `one of the theories`)، هستهٔ فاعل همچنان مفرد است و فعلِ مفرد (`has / is / shows`) می‌گیرد! همچنین تفاوت حیاتیِ **`The number of + اسم جمع`** («تعدادِ...» ← فعل **مفرد**) با **`A number of + اسم جمع`** («تعدادی از... = several» ← فعل **جمع**) را هرگز فراموش نکنید.",
        "formulaEn": "Each / One / Neither / Either + of + Plural Noun  →  SINGULAR Verb (has / is)\nTHE number of + Plural Noun  →  SINGULAR Verb (is)\nA number of + Plural Noun    →  PLURAL Verb (are)",
        "tests": [
          {
            "stemEn": "Although dozens of neurotransmitters have been cataloged, ________ a distinct receptor family on the postsynaptic membrane.",
            "options": [
              "each of them target",
              "each of them targets",
              "every of them targets",
              "each of which targeting"
            ],
            "answer": 2,
            "explainFa": "پس از ویرگول به یک جملهٔ پایهٔ کامل نیاز داریم. ضمیر **each** در `each of them` مفرد است، بنابراین فعل سوم‌شخص مفرد **targets** می‌گیرد (`every` هرگز مستقیم قبل از `of` نمی‌آید: `every of` غلط است!)."
          },
          {
            "stemEn": "The number of longitudinal studies examining bilingualism in older adults ________ substantially since 2010.",
            "options": [
              "have grown",
              "growing",
              "has grown",
              "are growing"
            ],
            "answer": 3,
            "explainFa": "عبارت **The number of** به معنای «تعدادِ / رقمِ» است و هستهٔ مفرد (`number`) دارد؛ پس با قید زمانی `since 2010` فعلِ حال کاملِ مفرد (**has grown**) می‌گیرد."
          }
        ]
      },
      {
        "id": "skel-sub-there-inverted",
        "titleFa": "۳. فاعلِ عقب‌نشسته بعد از There + be و فاعل‌های جمله‌واره‌ای / مصدری",
        "explainFa": "در دو حالت مهم، فاعلِ عادی را سرِ جایش نمی‌بینید:\n۱) در جملاتی که با **`There`** شروع می‌شوند (`There is / There are / There have always been`)، کلمهٔ `There` فاعلِ واقعی نیست! فاعل واقعی **بلافاصله بعد از فعل `be`** ایستاده است؛ پس اگر بعد از جای خالی اسمِ جمع یا `those who...` آمد (مثل کنکور ۱۴۰۱)، فعل جمع (`There have been`) و اگر اسم مفرد آمد (`no single set`)، فعل مفرد (`There is`) می‌گذاریم.\n۲) وقتی کلِ یک [[noun-clause|جمله‌وارهٔ اسمی]] (`What we remember` / `That the brain changes`) یا یک اسم مصدر (`Learning two languages`) فاعلِ جمله شود، همیشه حکمِ «یک موضوع واحد» را دارد و **فعل مفرد** می‌گیرد!",
        "formulaEn": "There + is/has been + Singular Noun  |  There + are/have been + Plural Noun (those who...)\n[What / That / Whether Clause] OR [V-ing Phrase] as Subject  →  SINGULAR Verb",
        "tests": [
          {
            "stemEn": "In the literature on artificial intelligence, ________ heated debates over whether large language models possess genuine semantic understanding.",
            "options": [
              "there has long been",
              "there have long been",
              "it has long been",
              "they have long been"
            ],
            "answer": 2,
            "explainFa": "برای بیان «وجود داشتن» از ساختار `There + be` استفاده می‌کنیم و چون فاعلِ واقعیِ پس از جای خالی (**heated debates**) جمع است، فعل نیز باید جمع باشد: **there have long been**."
          },
          {
            "stemEn": "Mastering complex motor skills such as playing the violin ________ structural reorganization in the somatosensory cortex.",
            "options": [
              "induce",
              "inducing",
              "induces",
              "have induced"
            ],
            "answer": 3,
            "explainFa": "فاعلِ کل جمله عبارت اسم‌مصدری **Mastering complex motor skills...** («تسلط یافتن بر مهارت‌های حرکتی پیچیده») است، نه کلمهٔ جمع `skills`! فاعلِ `V-ing` همیشه مفرد است و فعل **induces** می‌گیرد."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1401,
        "sectionId": "1401-cloze",
        "qNum": 13,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۱ · سوال ۱۳",
        "stemEn": "Since the 1960s, however, with the ascent of thinkers like Noam Chomsky, and a host of cognitive scientists, ________ that linguistic differences don’t really matter, that language is a universal human trait...",
        "options": [
          "whose consensus",
          "who has the consensus",
          "the consensus has been",
          "is the consensus"
        ],
        "answer": 3,
        "explainFa": "بیایید زوائد ابتدای جمله را خط بزنیم: ۱) `Since the 1960s` قید زمان است؛ ۲) `however` قید ربطی است؛ ۳) `with the ascent of thinkers ... scientists` یک عبارت حرف اضافه‌ای طولانی با `with` است! پس تا رسیدن به جای خالی، جمله هنوز **هیچ فاعل و فعل اصلی‌ای ندارد**! گزینهٔ ۳ (**the consensus has been**) اسکلت کامل `Subject + Finite Verb` را می‌سازد که به گزارهٔ `that...` وصل می‌شود. گزینه‌های ۱ و ۲ جملهٔ اصلی را بی‌فعل رها می‌کنند و گزینهٔ ۴ بدون دلیل وارونه است."
      },
      {
        "year": 1395,
        "sectionId": "1395-cloze",
        "qNum": 14,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۵ · سوال ۱۴",
        "stemEn": "They also have some good news for each of us ________ to ignite those inventive fires.",
        "options": [
          "who has ever struggled",
          "struggled ever",
          "have ever struggled",
          "ever to struggle"
        ],
        "answer": 1,
        "explainFa": "در عبارت `each of us`، هستهٔ اصلی و مرجع توصیف کلمهٔ **each** (هر یک) است که از نظر دستوری **مفرد** محسوب می‌شود (نه `us`!). برای وصل کردن توضیح به انسان (`each of us`) نیازمند ضمیر موصولی `who` به‌علاوهٔ فعل مفرد **has** هستیم؛ بنابراین گزینهٔ ۱ (**who has ever struggled**) کاملاً دقیق است و گزینهٔ ۳ هم ضمیر موصولی ندارد و هم فعل جمع `have` آورده است."
      }
    ],
    "relatedIds": [
      "grammar-participles-vs-finite",
      "grammar-relative-clauses",
      "grammar-parallelism-and-clauses"
    ]
  },
  {
    "id": "grammar-participles-vs-finite",
    "stepOrder": 2,
    "chapterNum": 1,
    "chapterTitleFa": "فصل ۱: کالبدشکافی جملهٔ انگلیسی از صفر (پیش‌نیاز کلوز و ریدینگ)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "تشخیص فعل اصلی زمان‌دار (Finite Verb) از وجه وصفی (V-ing و p.p.)",
    "teaserFa": "پرتکرارترین تست کلوز کنکور ارشد: چه وقت جمله فعل اصلی می‌خواهد و چه وقت باید سراغ V-ing یا p.p. برویم؟",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 12,
    "frequencyTextFa": "تکرار در ۱۲ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "finite-verb",
      "non-finite-verb",
      "present-participle",
      "past-participle",
      "clause-vs-phrase"
    ],
    "simpleIntroFa": "اگر قرار باشد فقط **یک تکنیک گرامری** برای کلوز تست کنکور ارشد علوم شناختی بلد باشید، بدون شک همین درس است (تکرار در ۱۲ سال از ۱۳ سال!). هر وقت در چهار گزینه شکل‌های مختلف یک فعل را دیدید (مثلاً `seeks` در برابر `seeking`، یا `considered` در برابر `considering`)، اصلاً ترجمه نکنید! از نقطهٔ قبلی تا نقطهٔ بعدی بشمارید:\nیک جملهٔ ساده بدون حرف ربط، دقیقاً و فقط **یک [[finite-verb|فعل زمان‌دار]]** می‌خواهد. اگر فاعل هنوز فعل زمان‌دارش را نگرفته، گزینه‌های [[non-finite-verb|غیرزمان‌دار]] (`V-ing` تنهایی و `to + V`) درجا حذف می‌شوند! اما اگر جمله فعل زمان‌دار خودش را دارد و هیچ کلمهٔ ربطی (`and / but / which / because`) در کار نیست، آوردن فعل زمان‌دار دوم ممنوع است و باید بسته به معلوم یا مجهول بودن، از [[present-participle|وجه وصفی معلوم (V-ing)]] یا [[past-participle|وجه وصفی مجهول (p.p.)]] استفاده کنید.",
    "formulaEn": "Rule of Counting:  (# of Finite Verbs)  =  (# of Conjunctions / Relatives) + 1\n• No Finite Verb yet?  →  Pick Finite Verb (seeks / is / began)\n• Already has Finite Verb & NO Conjunction?  →  Pick V-ing (active) or p.p. (passive)",
    "trapFa": "طراح بین فاعل و جای خالی یک عبارت فریبنده مثل «Psychoanalysis as a method of treatment ________» می‌آورد تا خیال کنید جمله کامل است و گزینهٔ `seeking` را بزنید؛ در حالی که `Psychoanalysis` هنوز هیچ فعل اصلی‌ای نگرفته و پاسخ `seeks` است!",
    "subConcepts": [
      {
        "id": "fin-sub-counting",
        "titleFa": "۱. قانون طلایی شمارش: تعداد افعال زمان‌دار = تعداد کلمات ربط + ۱",
        "explainFa": "در زبان انگلیسی، به ازای هر [[finite-verb|فعل زمان‌دار]] اضافه در جمله، حتماً باید یک «چسبِ مجوزدار» (یعنی `and, or, but` یا ضمیر موصولی `who, which, that` یا حرف ربط `because, although, while, if, when`) در جمله حضور داشته باشد. اگر از اول جمله تا انتهای آن هیچ چسبی ندارید، سهمیهٔ شما فقط **۱ فعل زمان‌دار** است؛ اگر ۱ چسب دارید، سهمیه‌تان **۲ فعل زمان‌دار** است. با همین فرمولِ ریاضی ساده، دو گزینه از چهار گزینهٔ کنکور در کمتر از ۵ ثانیه خط می‌خورند!",
        "formulaEn": "0 Connectors → 1 Finite Verb   |   1 Connector → 2 Finite Verbs\nSubject + [Prep Phrase] + ________  →  MUST be Finite Verb (NOT V-ing / NOT to V)",
        "tests": [
          {
            "stemEn": "Online learning ________ more affordable than traditional classroom instruction, making higher education accessible to working adults.",
            "options": [
              "also to be",
              "being also",
              "which is also",
              "is also"
            ],
            "answer": 4,
            "explainFa": "فاعل جمله `Online learning` است و عبارتِ بعد از ویرگول (`making...`) غیرزمان‌دار است؛ بنابراین جمله هنوز **هیچ فعل زمان‌داری ندارد** و هیچ حرف ربطی هم در کار نیست (`0 چسب ← ۱ فعل زمان‌دار`). گزینه‌های ۱ و ۲ غیرزمان‌دارند و گزینهٔ ۳ بدون دلیل `which` آورده که جملهٔ پایه را بی‌فعل می‌گذارد؛ پس **is also** صحیح است."
          },
          {
            "stemEn": "Neural plasticity as a fundamental property of cortical circuits ________ the brain to reorganize itself following sensory deprivation.",
            "options": [
              "enabling",
              "to enable",
              "enables",
              "which enables"
            ],
            "answer": 3,
            "explainFa": "عبارت `as a fundamental property of cortical circuits` صرفاً یک عبارت حرف اضافه‌ای است و فاعلِ مفرد **Neural plasticity** هنوز فعل اصلی نگرفته است! بنابراین تنها گزینهٔ دارای فعل زمان‌دار بدون حرف ربطِ اضافه، **enables** است."
          }
        ]
      },
      {
        "id": "fin-sub-comma-ing",
        "titleFa": "۲. وقتی سهمیهٔ فعل اصلی پر شده است: عبارت وصفی معلوم (, V-ing) بعد از ویرگول",
        "explainFa": "حالا برعکسش را ببینیم (عیناً سوالات کلوز کنکور ۹۳، ۹۹، ۱۴۰۰ و ۱۴۰۳!): جملهٔ اول فاعل و [[finite-verb|فعل زمان‌دار]] کامل خودش را دارد (مثلاً `Formalism evaluates works on a visual level,`) و بلافاصله بعد از یک **ویرگول (`,`)** جای خالی باز شده بدون اینکه `and` یا `which` وجود داشته باشد! چون سهمیهٔ ۱ فعل زمان‌دار پر شده، گذاشتنِ یک فعل زمان‌دار جدید (`considers` / `they allow`) خطای معروف **Comma Splice** (دو جمله با ویرگول خالی) می‌سازد! اینجا برای بیان «نتیجه یا جزئیاتِ هم‌زمانِ معلوم» باید سراغ [[present-participle|وجه وصفی معلوم (`V-ing`)]] برویم (مثل `, considering...`، `, allowing...`، `, including...`).",
        "formulaEn": "Subject + Finite Verb + ...,  +  V-ing + Direct Object  (= , which + active verb)\n✗ NEVER: Subject + Finite Verb, Subject + Finite Verb (Comma Splice!)",
        "tests": [
          {
            "stemEn": "Formalism evaluates artworks on a purely visual level, ________ medium and compositional elements rather than historical context.",
            "options": [
              "considers",
              "is considered",
              "considering",
              "it considers"
            ],
            "answer": 3,
            "explainFa": "بخش اول دارای فاعل (`Formalism`) و فعل زمان‌دار (`evaluates`) است و بعد از ویرگول هیچ حرف ربطی نیامده؛ پس `considers`، `is considered` و `it considers` همگی خطای دو فعل زمان‌دار بدون حرف ربط دارند! فرم وصفی معلوم **considering** (دارای مفعول مستقیم `medium and...`) کاملاً صحیح است."
          },
          {
            "stemEn": "There are numerous cognitive advantages to regular aerobic exercise, ________ enhanced executive control and faster lexical retrieval.",
            "options": [
              "they include",
              "including",
              "are including",
              "included"
            ],
            "answer": 2,
            "explainFa": "جمله فعل اصلی خودش (`are`) را دارد و بعد از ویرگول حرف ربطی نیست؛ پس `they include` و `are including` حذف می‌شوند. واژهٔ استاندارد **including** («از جمله / شاملِ» + مفعول مستقیم) درست است."
          }
        ]
      },
      {
        "id": "fin-sub-ed-ambiguity",
        "titleFa": "۳. معمای بزرگ ed-: گذشتهٔ سادهٔ معلوم (V2) یا صفت مفعولی (p.p.)؟",
        "explainFa": "در افعال باقاعده (مثل `used, theorized, measured, placed`)، شکل گذشتهٔ ساده (`V2` = فعل زمان‌دار معلوم: «استفاده کرد») و شکل سوم ([[past-participle|اسم مفعول `p.p.`]] = صفت غیرزمان‌دار مجهول: «استفاده‌شده») ظاهری ۱۰۰٪ یکسان دارند! چطور در ۳ ثانیه مچش را بگیریم؟\nکافی است به **بلافاصله بعد از فعلِ `-ed`** نگاه کنید: از آنجا که این افعال متعدی هستند، اگر بعدش **مفعول مستقیم** آمد (`Freud formulated psychoanalysis`)، آن کلمه **گذشتهٔ ساده (فعل اصلی معلوم)** است؛ اما اگر بعدش **حرف اضافه (`by / in / from / to`) یا فعلِ اصلیِ دیگری** آمد (`the oxygen **used** **is** replenished`)، آن کلمه فقط یک صفت مفعولی کوتاه‌شده (`[which is] used`) است و جمله هنوز فعل اصلی خودش (`is`) را لازم دارد!",
        "formulaEn": "Noun + V-ed + Direct Object       →  V-ed is FINITE Past Verb (Active)\nNoun + V-ed + [by/in/from] + Verb →  V-ed is p.p. Modifier; next Verb is FINITE!",
        "tests": [
          {
            "stemEn": "The neural signals ________ in the primary visual cortex are subsequently routed to dorsal and ventral processing streams.",
            "options": [
              "generate",
              "generating",
              "generated",
              "were generated"
            ],
            "answer": 3,
            "explainFa": "در ادامهٔ جمله فعل زمان‌دارِ اصلی (**are ... routed**) حضور دارد و حرف ربطی هم در جمله نیست! پس گزینهٔ زمان‌دار `were generated` حذف می‌شود. چون سیگنال‌های عصبی «در قشر بینایی تولید می‌شوند» (مجهول + حرف اضافهٔ `in`)، صفت مفعولی **generated** (`[which are] generated`) صحیح است."
          },
          {
            "stemEn": "In clinical experiments, the placebo group ________ saline injections reported unexpected reductions in perceived pain.",
            "options": [
              "administered",
              "was administered",
              "administering",
              "that administered"
            ],
            "answer": 1,
            "explainFa": "فعل زمان‌دار اصلیِ کل جمله **reported** («گزارش کردند») است! پس `was administered` حذف می‌شود. گروه دارونما به کسی تزریق نکرده بلکه «تزریق آب‌نمک به آن‌ها داده شده است» (`[who were] administered saline injections` — فعل دو مفعولی در حالت مجهولِ کوتاه‌شده)؛ بنابراین `p.p.` یعنی **administered** صحیح است."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-cloze",
        "qNum": 10,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۱۰",
        "stemEn": "Psychoanalysis as a method of treatment ________ these memories to awareness and free the individuals from their negative influence.",
        "options": [
          "seeking bringing",
          "seeking to bring",
          "seeks bringing",
          "seeks to bring"
        ],
        "answer": 4,
        "explainFa": "گام اول (شمارش فعل اصلی): فاعل مفردِ جمله **Psychoanalysis** است و عبارت `as a method of treatment` صرفاً یک عبارت حرف اضافه‌ای است؛ پس جمله تا اینجای کار **هیچ فعل زمان‌داری ندارد**! درجا گزینه‌های ۱ و ۲ (`seeking`) خط می‌خورند (چون `free` در انتهای جمله به مصدر دوم بعد از `and [to] free` عطف شده است). گام دوم: فعل **seek** همیشه با مصدر با `to` می‌آید (`seek to do sth` = تلاش کردن برای انجام کاری) و تازه `to bring ... and [to] free` توازیِ کامل هم می‌سازد؛ پس گزینهٔ ۴ (**seeks to bring**) صددرصد صحیح است."
      },
      {
        "year": 1393,
        "sectionId": "1393-cloze",
        "qNum": 15,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۳ · سوال ۱۵",
        "stemEn": "Scuba equipment may be open circuit, in which exhaled gas is exhausted to the surroundings, or closed or semi-closed circuit, in which the breathing gas is scrubbed to remove carbon dioxide, and ________ replenished from a supply of feed gas before being re-breathed.",
        "options": [
          "the oxygen is used",
          "the oxygen used is",
          "uses the oxygen to be",
          "used is the oxygen"
        ],
        "answer": 2,
        "explainFa": "یکی از ظریف‌ترین تست‌های تاریخ کنکور ارشد! بعد از `and`، کلمهٔ **replenished** (`p.p.` = جایگزین‌شده) نشسته که برای ساختن جملهٔ مجهول نیاز به فعل کمکی `is` دارد (`... is replenished`). اگر گزینهٔ ۱ (`the oxygen is used`) را بگذارید، `is used replenished` بی‌معنی می‌شود! اما در گزینهٔ ۲ (**the oxygen used is**)، کلمهٔ `used` صفت مفعولی کوتاه‌شده برای اکسیژن است (`the oxygen [which is] used` = اکسیژنِ مصرف‌شده) و `is` به `replenished` وصل می‌شود: «و اکسیژنِ مصرف‌شده، از منبع گاز تغذیه جایگزین می‌شود (`the oxygen [used] is replenished`)»!"
      }
    ],
    "relatedIds": [
      "grammar-sentence-skeleton",
      "grammar-reduced-clauses",
      "grammar-passive-active-voice"
    ]
  },
  {
    "id": "grammar-passive-active-voice",
    "stepOrder": 3,
    "chapterNum": 1,
    "chapterTitleFa": "فصل ۱: کالبدشکافی جملهٔ انگلیسی از صفر (پیش‌نیاز کلوز و ریدینگ)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "ساختار معلوم و مجهول (Active vs. Passive) و افعال لازم و متعدی در متون علمی",
    "teaserFa": "تشخیص سریع معلوم و مجهول از روی حضور مفعول مستقیم و شناخت افعال لازمی که هرگز مجهول نمی‌شوند.",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 9,
    "frequencyTextFa": "تکرار در ۹ دوره از ۱۳ کنکور",
    "years": [
      1404,
      1403,
      1402,
      1399,
      1398,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "passive-voice",
      "transitive-intransitive",
      "past-participle",
      "finite-verb",
      "preposition"
    ],
    "simpleIntroFa": "چرا در مقالات علوم اعصاب و روان‌شناسی شناختی این‌همه جملهٔ مجهول داریم؟ چون در نگارش علمی، مهم نیست «کدام تکنسین آزمایشگاه» کلید دستگاه را زده؛ مهم این است که «سیگنال مغزی ثبت شد (`was recorded`)»، «حافظه بازرمزگذاری می‌شود (`is re-encoded`)» یا «گاز بازدمی تخلیه می‌شود (`is exhausted`)»!\nتشخیص **معلوم (Active)** از **[[passive-voice|مجهول (Passive)]]** در کنکور حتی نیاز به دانستن معنی دقیق تمام کلمات ندارد و فقط دو گام دارد:\n۱) مطمئن شوید فعل جزو افعالِ لازمِ «مجهول‌ناپذیر» (مثل `occur` یا `consist`) نباشد ([[transitive-intransitive|تفاوت فعل متعدی و لازم]]).\n۲) به بلافاصله **بعد از جای خالی** نگاه کنید: اگر مفعول مستقیم اسمی نشسته بود، جمله **معلوم** است؛ و اگر مفعول مستقیمی نبود و مستقیماً به [[preposition|حرف اضافه]] (`by / to / in / into / from`) یا `to + V` یا نقطه رسیدید، جمله **مجهول (`be + p.p.`)** است!",
    "formulaEn": "• Transitive Verb + Direct Object (Noun)        →  ACTIVE  (exhausts the gas)\n• Transitive Verb + Prep (by/to/in) / to-V / .  →  PASSIVE (is exhausted to... / were forced to...)\n• Intransitive Verb (occur / emerge / consist)  →  ALWAYS ACTIVE (NEVER be + p.p.!)",
    "trapFa": "دو دام کلاسیک طراحان: ۱) گذاشتن `be + p.p.` خام بدون فعل کمکی (مثلاً `be exhausted` بدون `may/can` که زمان‌دار نیست!)؛ ۲) مجهول کردن افعال لازمی مثل `was happened` یا `is consisted of` که در انگلیسی صددرصد غلط‌اند!",
    "subConcepts": [
      {
        "id": "pas-sub-object-test",
        "titleFa": "۱. آزمون ۳ ثانیه‌ای مفعول مستقیم در افعال متعدی",
        "explainFa": "یک [[transitive-intransitive|فعل متعدی]] (مثل `determine, scrub, place, force, measure`) در حالت معلوم **گرسنهٔ مفعول مستقیم** است؛ یعنی حتماً بلافاصله بعدش یک گروه اسمی («چه چیزی را؟») می‌خورد. اگر دیدید فاعلِ جمله یک پدیدهٔ غیرجاندار یا پذیرنده است و بعد از جای خالی به‌جای اسمِ مفعول، یک **[[preposition|حرف اضافه]]** (`by, in, to, into, from, with`)، یک **مصدر با `to`** (`were forced **to** transition`) یا پایان جمله‌واره آمده، شک نکنید که آن مفعول به جایگاه فاعل منتقل شده و فعل باید ساختار [[passive-voice|مجهول (`be + p.p.`)]] بگیرد!",
        "formulaEn": "Researchers [S] + measured [Active] + spatial reasoning [Direct Object].\nSpatial reasoning [S] + was measured [Passive] + by subtasks [Prep Phrase].",
        "tests": [
          {
            "stemEn": "In classical conditioning, a neutral tone ________ with an unconditioned stimulus until it elicits a response on its own.",
            "options": [
              "repeatedly pairs",
              "is repeatedly paired",
              "repeatedly pairing",
              "has repeatedly paired"
            ],
            "answer": 2,
            "explainFa": "بوق خنثی (`a neutral tone`) خودش چیزی را جفت نمی‌کند بلکه «با یک محرک غیرشرطی جفت می‌شود»؛ علاوه بر این، بلافاصله بعد از جای خالی حرف اضافهٔ `with` آمده و مفعول مستقیمی وجود ندارد. پس ساختار مجهول زمان‌دار **is repeatedly paired** صحیح است."
          },
          {
            "stemEn": "If an eyewitness views a traffic collision and ________ misleading questions afterward, false details may enter long-term memory.",
            "options": [
              "later asks",
              "later asking",
              "is later asked",
              "be later asked"
            ],
            "answer": 3,
            "explainFa": "شاهد عینی بعد از تصادف از کسی سوال نمی‌پرسد، بلکه «از او سوالات گمراه‌کننده پرسیده می‌شود» (فعل دو مفعولی `ask sb questions` که در حالت مجهولِ `sb is asked questions` یک مفعولِ `questions` را نگه می‌دارد!). با توجه به `if I/an eyewitness views ... and ...`، فعل زمان‌دار مجهول **is later asked** درست است."
          }
        ]
      },
      {
        "id": "pas-sub-intransitive",
        "titleFa": "۲. لیست قرمز افعال لازم (Intransitive) که هرگز مجهول نمی‌شوند",
        "explainFa": "بعضی از پرتکرارترین افعال مقالات علوم شناختی **[[transitive-intransitive|فعل لازم (Intransitive)]]** هستند؛ یعنی اصلاً مفعول ندارند که بخواهد فاعلِ مجهول شود! حتی اگر بعد از این فعل‌ها حرف اضافه بیاید یا فاعلشان غیرجاندار باشد، دیدنِ `is/was/been + p.p.` برای آن‌ها مساوی است با **حذف فوری گزینه**:\n• افعال رخداد و پیدایش: **`occur, happen, take place, arise, emerge, appear, vanish`**\n• افعال حالت و ترکیب با حرف اضافه: **`consist of, result in, result from, belong to, depend on, rely on, remain, exist`**.",
        "formulaEn": "✗ NEVER PASSIVE:  was occurred / is happened / was emerged / is consisted of / was resulted in\n✓ ALWAYS ACTIVE:  occurred / happened / emerged / consists of / resulted in",
        "tests": [
          {
            "stemEn": "Dramatic shifts in linguistic theory ________ in the late 1950s following Chomsky's critique of behaviorism.",
            "options": [
              "were taken place",
              "took place",
              "were occurred",
              "taking place"
            ],
            "answer": 2,
            "explainFa": "هر دو عبارت `take place` و `occur` به معنای «رخ دادن» کاملاً **لازم** هستند و هرگز مجهول نمی‌شوند (حذف فوری ۱ و ۳!). چون جمله فعل زمان‌دار در گذشتهٔ مشخص (`in the late 1950s`) می‌خواهد، **took place** صحیح است."
          },
          {
            "stemEn": "Working memory, according to Baddeley's influential model, ________ a central executive and three specialized slave systems.",
            "options": [
              "is consisted of",
              "consists in",
              "consists of",
              "is consisting by"
            ],
            "answer": 3,
            "explainFa": "عبارت «متشکل بودن از» در انگلیسی **consist of** است که همیشه به شکل **معلوم و ساده** به کار می‌رود (نه مجهول `is consisted of` و نه استمراری!). `consist in` به معنای «خلاصه شدن ماهیت چیزی در...» است؛ برای اجزای تشکیل‌دهنده فقط **consists of** درست است."
          }
        ]
      },
      {
        "id": "pas-sub-nonfinite-modals",
        "titleFa": "۳. قیافهٔ مجهول در افعال کمکی، مصدرها و بعد از حروف اضافه",
        "explainFa": "مجهول همیشه `is/was + p.p.` نیست! فرمول مادرِ [[passive-voice|مجهول]] همیشه `شکلِ مناسبِ be + p.p.` است:\n۱) بعد از افعال ناقص (`can, may, must, will, should`): تبدیل می‌شود به **`Modal + be + p.p.`** (`eyewitness testimonies **can be** adversely **influenced**`).\n۲) در جایگاه مصدر با `to`: تبدیل می‌شود به **`to be + p.p.`** (`desires **to be** accepted`).\n۳) بعد از هر [[preposition|حرف اضافه]] (`before, after, without, by, of`): چون حرف اضافه `-ing` می‌طلبد، `be` تبدیل به `being` می‌شود: **`Preposition + being + p.p.`** (عیناً در کلوز کنکور ۹۳: `before **being re-breathed**` = پیش از آنکه دوباره تنفس شود!).",
        "formulaEn": "• Modal Passive:        can / may / must + BE + p.p.\n• Infinitive Passive:   to BE + p.p.\n• Preposition Passive:  before / without + BEING + p.p.",
        "tests": [
          {
            "stemEn": "Subliminal visual stimuli enter early sensory cortices without consciously ________ by the observer.",
            "options": [
              "perceiving",
              "perceived",
              "being perceived",
              "be perceived"
            ],
            "answer": 3,
            "explainFa": "اولاً بعد از حرف اضافهٔ **without** فعل حتماً باید فرم `-ing` بگیرد (حذف ۲ و ۴). ثانیاً محرک‌های زیرآستانه‌ای توسط مشاهده‌گر «ادراک می‌شوند» (وجود `by the observer` و نبود مفعول)، پس مجهولِ اسم مصدر یعنی **being perceived** صحیح است."
          },
          {
            "stemEn": "Before a diagnostic psychometric scale can ________ in clinical settings, its reliability and validity must be rigorously established.",
            "options": [
              "deploy",
              "be deployed",
              "being deployed",
              "deployed"
            ],
            "answer": 2,
            "explainFa": "پس از فعل کمکی ناقص **can** باید ریشهٔ سادهٔ فعل بیاید و چون مقیاس روان‌سنجی «در محیط بالینی به کار گرفته می‌شود» (مجهول)، ساختار **be deployed** (`can be deployed`) درست است."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1393,
        "sectionId": "1393-cloze",
        "qNum": 13,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۳ · سوال ۱۳",
        "stemEn": "Scuba equipment may be open circuit, in which exhaled gas ________ the surroundings, or closed or semi-closed circuit...",
        "options": [
          "exhausts",
          "is exhausted to",
          "exhausting",
          "be exhausted"
        ],
        "answer": 2,
        "explainFa": "در جمله‌وارهٔ موصولی `in which exhaled gas ...`، فاعلِ ما `exhaled gas` (گاز بازدمی) است که نیاز به فعل زمان‌دار دارد (پس `exhausting` و `be exhausted` بدون فعل کمکی درجا خط می‌خورند!). حالا بین معلوم (`exhausts`) و مجهول (`is exhausted to`): گاز بازدمی خودش محیط را تخلیه نمی‌کند، بلکه «**به** محیط اطراف تخلیه می‌شود»! بنابراین هم ساختار **مجهول** لازم است و هم حرف اضافهٔ جهت (**to**) پیش از `the surroundings`: گزینهٔ ۲ (**is exhausted to**)."
      },
      {
        "year": 1403,
        "sectionId": "1403-cloze",
        "qNum": 8,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۳ · سوال ۸",
        "stemEn": "Online learning has been around for years, but it really took off during the COVID-19 pandemic. Many schools and universities ________ transition to online learning, and this trend is likely to continue in the future.",
        "options": [
          "forced to",
          "have forced",
          "were forced to",
          "forcing"
        ],
        "answer": 3,
        "explainFa": "گام اول: فاعل `Many schools and universities` فعل اصلی زمان‌دار می‌خواهد؛ پس `forcing` و `forced to` (چون `force` در حالت معلوم نیاز به `force somebody to` دارد و بدون مفعول نمی‌تواند گذشتهٔ معلوم باشد!) حذف می‌شوند. گام دوم: در گزینهٔ ۲ (`have forced`) بعدش نه مفعول آمده و نه `to`! مدارس و دانشگاه‌ها در دوران کرونا کسی را مجبور نکردند، بلکه **مجبور شدند (`were forced to`)** به آموزش آنلاین منتقل شوند؛ پس گزینهٔ ۳ صحیح است."
      }
    ],
    "relatedIds": [
      "grammar-participles-vs-finite",
      "grammar-modals-tenses-perfect",
      "grammar-reduced-clauses"
    ]
  },
  {
    "id": "grammar-modals-tenses-perfect",
    "stepOrder": 4,
    "chapterNum": 1,
    "chapterTitleFa": "فصل ۱: کالبدشکافی جملهٔ انگلیسی از صفر (پیش‌نیاز کلوز و ریدینگ)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "زمان‌های کلیدی، افعال ناقص (Modals) و ساختار کامل (have + p.p. / having + p.p.)",
    "teaserFa": "رمزگشایی از زمان‌های حال کامل و ماضی بعید، قوانین افعال Modal و تفاوت ظریف had + p.p. با having + p.p.",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 8,
    "frequencyTextFa": "تکرار در ۸ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1403,
      1401,
      1400,
      1399,
      1398,
      1397,
      1395
    ],
    "conceptIds": [
      "modal-verb",
      "finite-verb",
      "past-participle",
      "non-finite-verb",
      "subordinating-conjunction"
    ],
    "simpleIntroFa": "خیلی از داوطلبان فکر می‌کنند باید ۱۲ زمان انگلیسی را با تمام جزئیات حفظ کنند؛ اما خبر خوب این است که متون کنکور ارشد علوم شناختی فقط روی **۳ محور زمانی روشن** می‌چرخند:\n۱) **حقایق علمی، تعاریف و تاریخ‌های مشخص**: حال ساده برای فکت‌های علمی (`determines`)، گذشتهٔ ساده برای سال یا رویداد تمام‌شده (`began in the 1890s`)، و حال کامل (`has/have + p.p.`) به محض دیدن سرنخ‌هایی مثل `since the 1960s` یا `in recent decades`!\n۲) **[[modal-verb|افعال کمکی ناقص (Modals)]]** مثل `will, can, may, might, must` که همیشه بعدشان شکل سادهٔ فعل بدون `to` می‌آید — و برای بردن آن‌ها به زمان گذشته، از فرمول طلایی **`Modal + have + p.p.`** استفاده می‌کنیم.\n۳) **تقدم زمانی در گذشته**: وقتی در گزارشی آزمایشگاهی یک اتفاق **قبل از** فعل گذشتهٔ دیگری رخ داده باشد، با **ماضی بعید (`had + p.p.`)** (یا در صورت یکی بودن فاعل دو بخش، با `having + p.p.`) نشانش می‌دهیم!",
    "formulaEn": "• since 1960 / in recent decades  →  Present Perfect (has / have + p.p.)\n• Modal (present/general): Modal + Base Verb   |   Modal (past): Modal + have + p.p.\n• Past Event 1 (earlier) → had + p.p.          |   Past Event 2 (later) → Simple Past (V2)",
    "trapFa": "انتخاب `having + p.p.` وقتی فاعلِ آن با فاعلِ جملهٔ اصلی فرق دارد! در کنکور ۱۳۹۸، جمله با `They [= researchers] gave participants tests` شروع شده؛ اگر `having experienced` می‌زدید، معنی‌اش این می‌شد که خودِ پژوهشگران به موتسارت گوش داده‌اند نه شرکت‌کنندگان (`after they [= participants] had experienced`)!",
    "subConcepts": [
      {
        "id": "mod-sub-anchors",
        "titleFa": "۱. قطب‌نمای زمانی در متون علمی: گذشتهٔ ساده در برابر حال کامل (have + p.p.)",
        "explainFa": "برای انتخاب بین گذشتهٔ ساده (`V2`) و حال کامل (`has/have + [[past-participle|p.p.]]`) در کلوز تست، دنبال **قید زمانی (Time Anchor)** در همان جمله یا جملهٔ قبل بگردید:\n• اگر تاریخِ بسته و تمام‌شده در گذشته دیدید (`in the 1890s`, `in 1953`, `during the 17th century`, `when Newton arrived`)، فقط **گذشتهٔ ساده** درست است.\n• اگر پلی از گذشته تا امروز دیدید (`since + مبدا زمانی`, `for centuries`, `in recent decades`, `over the past twenty years`, `ever`), شک نکنید که **حال کامل (`has/have + p.p.`)** یا حال کامل استمراری (`have been grappling`) برنده است!",
        "formulaEn": "in the 1890s / when X arrived (dead past)  →  Simple Past (began / was)\nsince the 1960s / in recent decades / ever →  Present Perfect (has been / have ranged)",
        "tests": [
          {
            "stemEn": "Estimates of human working-memory capacity ________ substantially since George Miller published his famous 'magical number seven' paper in 1956.",
            "options": [
              "evolved",
              "have evolved",
              "had evolved",
              "are evolving by"
            ],
            "answer": 2,
            "explainFa": "واژهٔ کلیدی **since** (به‌همراه یک رویداد گذشتهٔ مشخص: `published ... in 1956`) پلِ زمانی از سال ۱۹۵۶ تا امروز می‌سازد؛ در نتیجه جملهٔ اصلی حتماً زمان **حال کامل جمع (`have evolved`)** می‌طلبد."
          },
          {
            "stemEn": "Paul Broca ________ the neuroscience of language in 1861 when he linked expressive aphasia to lesions in the left inferior frontal gyrus.",
            "options": [
              "has revolutionized",
              "had been revolutionizing",
              "revolutionized",
              "revolutionizing"
            ],
            "answer": 3,
            "explainFa": "قید زمانِ دقیق و تمام‌شدهٔ **in 1861** و هم‌زمانی با `when he linked` (گذشتهٔ ساده) هیچ ارتباطی با زمان حال ندارد؛ پس فقط **گذشتهٔ ساده (`revolutionized`)** صحیح است."
          }
        ]
      },
      {
        "id": "mod-sub-modals",
        "titleFa": "۲. افعال کمکی ناقص (Modals): فرم ساده در برابر فرم کامل گذشته (Modal + have + p.p.)",
        "explainFa": "بعد از هر [[modal-verb|فعل کمکی ناقص]] (`will, would, can, could, may, might, must, should`)، حتی اگر بین Modal و فعل یک قید بنشیند (`will **not necessarily** share`)، فعل باید به شکل **سادهٔ بدون پسوند و بدون `to`** بیاید. اما دو خطای رایج را بشناسید:\n۱) در بیان یک حقیقت کلی علمی، فرم ساده (`will share` / `can defy`) به کار می‌رود، نه استمراریِ بی‌دلیل (`will be sharing` ❌) و نه مجهول وقتی مفعول داریم (`will be shared much` ❌).\n۲) هرگاه متن دربارهٔ رویدادی در **گذشته** است و نیاز به استنتاج یا احتمال دارد، Modal را با `have + p.p.` جفت کنید: **`must have + p.p.`** (حتماً در گذشته رخ داده)، **`may/might/could have + p.p.`** (ممکن است در گذشته رخ داده باشد)، **`should have + p.p.`** (نباید/می‌بایست انجام می‌شد ولی نشد).",
        "formulaEn": "General / Future Fact:   Modal + [Adverb] + Base Verb (will not necessarily share)\nPast Deduction / Regret: Modal + HAVE + p.p. (must have caused / might have evolved)",
        "tests": [
          {
            "stemEn": "Damage to the mammillary bodies of the hypothalamus will almost certainly ________ severe anterograde amnesia in adult patients.",
            "options": [
              "produces",
              "be produced",
              "produce",
              "to produce"
            ],
            "answer": 3,
            "explainFa": "بعد از فعل ناقص **will** (با وجود قید میانی `almost certainly`) نیاز به شکل سادهٔ بدون `-s` و بدون `to` داریم (رد ۱ و ۴). همچنین مفعول مستقیم (`severe anterograde amnesia`) بلافاصله بعد از جای خالی نشسته، پس جمله معلوم است (**produce**)، نه مجهول (`be produced`)."
          },
          {
            "stemEn": "Given the elaborate burial artifacts uncovered at Neanderthal sites, cognitive archaeologists argue that Neanderthals ________ symbolic thought.",
            "options": [
              "must possess",
              "must have possessed",
              "should possess",
              "might to possess"
            ],
            "answer": 2,
            "explainFa": "نئاندرتال‌ها گونه‌ای در **گذشتهٔ باستان** هستند؛ برای بیان استنتاج قوی دربارهٔ گذشته («قطعا دارای تفکر نمادین بوده‌اند») از فرمول **must have + p.p.** (**must have possessed**) استفاده می‌شود."
          }
        ]
      },
      {
        "id": "mod-sub-past-perfect",
        "titleFa": "۳. تقدم در گذشته: ماضی بعید (had + p.p.) و شرطِ هم‌فاعلی در having + p.p.",
        "explainFa": "فرض کنید در گزارش یک آزمایش علمی در زمان گذشته (`gave`, `found`, `showed`)، دو اتفاق پشت سر هم افتاده است: مثلاً **اول** شرکت‌کنندگان به موسیقی موتسارت گوش داده‌اند و **بعد** پژوهشگران از آن‌ها تست هوش فضایی گرفته‌اند! کاری که **زودتر در گذشته تمام شده** با **ماضی بعید (`had + p.p.`)** بیان می‌شود (`after they **had experienced**...`).\nکی اجازه داریم به‌جای `after + S + had + p.p.` از وجه وصفی کامل **`having + p.p.`** استفاده کنیم؟ **فقط و فقط زمانی که فاعلِ هر دو کار دقیقاً یک نفر/چیز باشد!** مثلاً: `Having experienced the music, **the participants** took the test` (درست ✅ چون هر دو کار را `participants` انجام داده‌اند)؛ اما اگر جملهٔ اصلی با `**Researchers** gave participants a test` شروع شود، آوردن `having experienced` خطای فاعلِ معلق (Dangling Modifier) است!",
        "formulaEn": "• Different Subjects: Researchers [S1] gave tests AFTER participants [S2] HAD EXPERIENCED...\n• Identical Subject:  HAVING EXPERIENCED the music, the participants [S1] took the test.",
        "tests": [
          {
            "stemEn": "By the time modern functional brain imaging emerged in the 1990s, cognitive psychologists ________ detailed box-and-arrow models of attention for decades.",
            "options": [
              "have constructed",
              "had been constructing",
              "were constructing since",
              "having constructed"
            ],
            "answer": 2,
            "explainFa": "ساختار کلاسیک **By the time + Simple Past (`emerged`)** نشان‌دهندهٔ بازه‌ای در گذشتهٔ دورتر (پیش از دههٔ ۱۹۹۰) است؛ بنابراین جملهٔ اصلی به ماضی بعید / ماضی بعید استمراری (**had been constructing**) نیاز دارد (گزینهٔ ۴ فاقد فعل زمان‌دار است)."
          },
          {
            "stemEn": "________ six weeks of intensive mindfulness training, the participants exhibited reduced amygdala reactivity to emotional images.",
            "options": [
              "Had completed",
              "They had completed",
              "Having completed",
              "To be completed"
            ],
            "answer": 3,
            "explainFa": "فاعلِ جملهٔ پایه پس از ویرگول `the participants` است که خودشان هم دورهٔ ۶ هفته‌ای ذهن‌آگاهی را گذرانده‌اند (هم‌فاعلی کامل!) و چون حرف ربطی در ابتدای جمله نیست، وجه وصفی کاملِ معلوم **Having completed** («پس از به پایان رساندنِ...») کاملاً درست است."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1400,
        "sectionId": "1400-cloze",
        "qNum": 11,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۰ · سوال ۱۱",
        "stemEn": "A Baroque painting will not necessarily ________ much with a contemporary performance piece, but they are both considered art.",
        "options": [
          "share",
          "be sharing",
          "have shared",
          "be shared"
        ],
        "answer": 1,
        "explainFa": "بعد از فعل کمکی ناقص `will` (و قیدهای `not necessarily`) نیاز به بیان یک حقیقت کلی داریم: «یک تابلوی باروک لزوماً اشتراک زیادی با یک اثر اجرایی معاصر نخواهد داشت». مفعول مستقیم (`much` = اشتراکِ زیاد) بعد از جای خالی حضور دارد، پس مجهول `be shared` (گزینهٔ ۴) غلط است؛ نیازی به گذشته/کامل بودن (`have shared`) یا استمرار موقت (`be sharing`) هم نیست. فرم سادهٔ معلوم **share** (گزینهٔ ۱) دقیق‌ترین انتخاب است."
      },
      {
        "year": 1398,
        "sectionId": "1398-cloze",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۸ · سوال ۱۲",
        "stemEn": "They gave research participants one of three standard tests of abstract spatial reasoning ________ each of three listening conditions: the Sonata for Two Pianos in D major, K. 448 by Mozart, verbal relaxation instructions, and silence.",
        "options": [
          "having experienced",
          "after they had experienced",
          "to be experiencing",
          "to experience"
        ],
        "answer": 2,
        "explainFa": "دقت کنید چه کسی به موسیقی موتسارت گوش داده است؟ **شرکت‌کنندگان (`research participants`)**، نه پژوهشگران (`They` در ابتدای جمله)! اول شرکت‌کنندگان شرایط شنیداری را تجربه کرده بودند (گذشتهٔ دورتر ← ماضی بعید `had experienced`) و **بعد** پژوهشگران تست استدلال فضایی را به آن‌ها دادند (`gave`). گزینهٔ ۱ (`having experienced`) تلهٔ فوق‌العاده ظریفی است که فاعلش یا به `reasoning` می‌چسبد یا به `They [= researchers]`! گزینهٔ ۲ (**after they had experienced**) هم ترتیب زمانی ماضی بعید و هم فاعل درست را تضمین می‌کند."
      }
    ],
    "relatedIds": [
      "grammar-participles-vs-finite",
      "grammar-passive-active-voice",
      "grammar-reduced-clauses"
    ]
  },
  {
    "id": "grammar-relative-clauses",
    "stepOrder": 5,
    "chapterNum": 2,
    "chapterTitleFa": "فصل ۲: اتصال جملات، ضمایر موصولی و ربط‌دهنده‌ها (قلب کلوز تست)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "ضمایر موصولی و ساختار حرف اضافه + ضمیر موصولی (of which / in which / whose / where)",
    "teaserFa": "تسلط کامل بر who/which/whose، فرمول حرف اضافه + which (مثل of which و in which) و مرز دقیق where با which.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 10,
    "frequencyTextFa": "تکرار در ۱۰ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1403,
      1401,
      1400,
      1399,
      1398,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "relative-pronoun",
      "antecedent",
      "preposition",
      "object-of-preposition",
      "clause-vs-phrase"
    ],
    "simpleIntroFa": "به قلب تپندهٔ کلوز تست کنکور ارشد علوم شناختی خوش آمدید! در متون علمی، نویسنده نمی‌خواهد ده جملهٔ کوتاه و بریده‌بریده بنویسد؛ پس با کمک یک **[[relative-pronoun|ضمیر موصولی]]** (`who, whom, whose, which, that`) یا قید موصولی (`where, when`) یک جمله‌وارهٔ توصیفی را مستقیماً به [[antecedent|مرجع ضمیر (Antecedent)]] یعنی اسمی که درست قبل از جای خالی ایستاده، قلاب می‌کند.\nچرا این مبحث در ۱۰ کنکور از ۱۳ کنکور تکرار شده است؟ چون ذهن فارسی‌زبان عادت دارد بگوید «خاطراتی که مردم **از آن‌ها** بی‌خبرند (`of them people are`)»، در حالی که در انگلیسی، تکرار ضمیر `them / it` ممنوع است و آن [[preposition|حرف اضافه]] (`of / in / on`) به جلوی [[object-of-preposition|ضمیر موصولی]] منتقل می‌شود: **`wishes and memories of which people are unaware`**! در سه گام کاملاً مجزا، هر سه تیپ تستی این درس را برای همیشه قفل می‌کنیم.",
    "formulaEn": "1) Basic:  Human + V → who  |  Thing + V → which/that (after comma: ONLY , which)  |  N1 + whose + N2\n2) Prep + Relative:  Noun + [of / in / on / with / to] + WHICH (thing) / WHOM (human) + Complete S + V\n3) which vs. where:  Place + [Incomplete Clause] → which/that   |   Place + [Complete S + V] → where (= in which)",
    "trapFa": "تلهٔ شمارهٔ یک سازمان سنجش (کنکور ۱۴۰۵ سوال ۹ و کنکور ۱۳۹۳ سوال ۱۱ و ۱۴): گزینه‌هایی مثل «of them people are» یا «that in it» که در ترجمهٔ فارسی خیلی روان به نظر می‌رسند، اما چون ضمیر موصولی ندارند دو جمله را بدون چسب رها می‌کنند — و یادتان باشد بعد از حرف اضافه یا بعد از ویرگول، استفاده از `that` (`of that` ❌ / `, that` ❌) مطلقاً ممنوع است!",
    "subConcepts": [
      {
        "id": "rel-sub-basic",
        "titleFa": "۱. ضمایر موصولی پایه (who / whom / which / that / whose) و قانون ویرگول",
        "explainFa": "برای انتخاب بین ضمایر پایه، فقط به دو طرفِ جای خالی نگاه کنید:\n• **سمت چپ ([[antecedent|مرجع]]) انسان است**: اگر بلافاصله بعد از جای خالی **فعل** آمد ← فاعلی است و **`who`** (یا `that`) می‌خواهد (الگوی پرتکرار کنکور ۱۴۰۱: `those **who** argue` = کسانی که استدلال می‌کنند). اگر بعدش `فاعل + فعل` آمد ← مفعولی است (`whom / who / that`).\n• **سمت چپ غیرانسان (شیء، مفهوم، حیوان) است**: از **`which`** یا **`that`** استفاده می‌کنیم؛ **اما قانون طلایی ویرگول (کنکور ۹۳ سوال ۱۱)**: هرگاه قبل از جای خالی **ویرگول (`,`)** دیدید، استفاده از `, that` **صددرصد غلط** است و فقط **`, which`** (یا برای انسان `, who`) مجاز است!\n• **مالکیت (`whose`) برای هم انسان و هم اشیاء**: هرگاه بین اسمِ قبل و اسمِ بدون `a/the` بعد از جای خالی رابطهٔ «ـِ ملکی» برقرار بود (`patients **whose** memory...` / `a theory **whose** predictions...`)، فقط **`whose`** درست است.",
        "formulaEn": "Human + Verb → who   |   Thing + Verb → which / that   |   , ________ (after comma) → ONLY which / who (NEVER that!)\nNoun 1 + WHOSE + Noun 2 (no a/an/the!) + Verb   |   ✗ NEVER repeat it/them inside the relative clause!",
        "tests": [
          {
            "stemEn": "The hippocampus, ________ plays an indispensable role in consolidating declarative memories, is among the earliest structures affected by Alzheimer's disease.",
            "options": [
              "that",
              "it",
              "which",
              "where"
            ],
            "answer": 3,
            "explainFa": "جای خالی بین دو ویرگول پس از اسم غیرانسان (`The hippocampus`) قرار گرفته و بلافاصله بعدش فعل `plays` آمده است (نیاز به ضمیر موصولی فاعلی). ضمیر `it` حرف ربط ندارد، `where` بعدش جملهٔ کامل می‌خواهد نه فعل تنها، و بعد از ویرگول هم `that` ممنوع است؛ پس **which** تنها پاسخ صحیح است."
          },
          {
            "stemEn": "Neuroscientists discovered mirror neurons, specialized premotor cells ________ firing rates increase both when an animal executes an action and when it observes that same action.",
            "options": [
              "whose",
              "which",
              "that their",
              "of which their"
            ],
            "answer": 1,
            "explainFa": "بین مرجع غیرانسان (`specialized premotor cells`) و گروه اسمیِ بدون حرف تعریفِ پس از جای خالی (`firing rates`) رابطهٔ مالکیت برقرار است («سلول‌هایی که نرخ شلیکِ آن‌ها افزایش می‌یابد»). یادتان باشد ضمیر ملکی **whose** هم برای انسان و هم برای اشیاء/سلول‌ها به کار می‌رود! گزینه‌های ۳ و ۴ تکرار غلطِ `their` دارند و بعد از `which` هم نمی‌توان اسمِ مضاف‌الیه بدون حرف تعریف آورد."
          }
        ]
      },
      {
        "id": "rel-sub-prep",
        "titleFa": "۲. ساختار طلایی «حرف اضافه + ضمیر موصولی» (of which / in which / on which / some of whom)",
        "explainFa": "این ساختار امضای شخصی طراحان کنکور ارشد علوم شناختی است (کنکور ۱۴۰۵، ۱۴۰۰ و ۱۳۹۳)! فرمولش فوق‌العاده منطقی است: به انتهای جمله‌وارهٔ بعد از جای خالی نگاه کنید؛ آیا فعلی، صفتی یا اسمی می‌بینید که در حالت عادی یک **[[preposition|حرف اضافهٔ]] چسبیده به خودش** می‌خواهد؟\n• `people are unaware **of** [these memories]` ← تبدیل می‌شود به: `memories **of which** people are unaware` (کنکور ۱۴۰۵!)\n• `breathing gas is scrubbed **in** [this circuit]` ← تبدیل می‌شود به: `circuit **in which** the breathing gas is scrubbed` (کنکور ۱۳۹۳!)\n• `they come into contact **with** [plant material]` ← تبدیل می‌شود به: `material **with which** they come into contact` (کنکور ۱۳۹۴!)\nدو قانون آهنین در این ساختار:\n۱) بعد از حرف اضافه، برای اشیاء فقط **`which`** و برای انسان فقط **`whom`** می‌آید (ترکیب‌های `of that` ❌، `in that` در نقش موصولی ❌ و `to who` ❌ همگی غلط‌اند!).\n۲) در عبارات کمّی بعد از ویرگول نیز همین قانون حاکم است: `, **some / most / all / both of which**` (یا `of whom`) درست است، در حالی که `, some of them` بدون `and` خطای دو جمله‌ای (Comma Splice) است!",
        "formulaEn": "unaware OF → of which  |  rely/depend ON → on which  |  steeped/engage IN → in which  |  refer TO (human) → to whom\nComplete Clause, + most / all / both + OF WHICH (things) / OF WHOM (humans) + Verb",
        "tests": [
          {
            "stemEn": "Schemas are mental frameworks ________ individuals rely to interpret ambiguous social information rapidly.",
            "options": [
              "which",
              "on that",
              "on which",
              "on them"
            ],
            "answer": 3,
            "explainFa": "فعل **rely** برای رسیدن به مفعولش حتماً به حرف اضافهٔ **on** نیاز دارد (`individuals rely on mental frameworks`). وقتی `on` به قبل از ضمیر موصولی منتقل شود، برای مرجع غیرانسان تبدیل به **on which** می‌شود (`on that` در انگلیسی ممنوع است، `which` تنهایی حرف اضافهٔ `on` را کم دارد و `on them` فاقد کلمهٔ ربط است!)."
          },
          {
            "stemEn": "The clinical trial recruited forty stroke patients, ________ exhibited measurable recovery in speech fluency after melodic intonation therapy.",
            "options": [
              "most of them",
              "most of whom",
              "most of which",
              "whom most of"
            ],
            "answer": 2,
            "explainFa": "بخش اول جملهٔ کاملی است و بعد از ویرگول هیچ حرف ربطی (`and`) وجود ندارد؛ پس `most of them` باعث خطای دو فعل زمان‌دار بدون حرف ربط می‌شود! چون مرجع (`forty stroke patients`) **انسان** است، بعد از حرف اضافهٔ `of` باید از ضمیر موصولی مفعولی انسان یعنی **most of whom** استفاده کنیم."
          }
        ]
      },
      {
        "id": "rel-sub-where-when",
        "titleFa": "۳. تشخیص فوری which از where / when و تلهٔ معروفِ the way",
        "explainFa": "یکی از پرتکرارترین سوالات داوطلبان این است: «وقتی قبل از جای خالی اسم یک مکان، بخش مغز، فرایند یا مفهوم مثل `cortex`، `stage` یا `concept` آمده، از کجا بفهمیم **`which / that`** بزنیم یا **`where` (`= in which`)**؟»\nپاسخ یک تستِ رادیولوژیِ ۵ ثانیه‌ای است — اسمِ قبل از جای خالی را با دستتان بپوشانید و فقط به **جمله‌وارهٔ بعد از جای خالی** نگاه کنید:\n۱) اگر جمله‌وارهٔ بعد از جای خالی **ناقص** است (یعنی یا اصلاً فاعل ندارد و مستقیماً با فعل شروع شده، یا فعلش متعدی است و مفعول ندارد) ← حتماً **`which / that`** می‌خواهد!\n۲) اگر جمله‌وارهٔ بعد از جای خالی **از نظر دستوری ۱۰۰٪ کامل و بی‌نیاز** است (`فاعل + فعل لازم`، یا `فاعل + فعل + مفعول`، یا `فاعل + فعل مجهول`) ← یعنی به حرف اضافه نیاز داشته و باید **`where`** (معادل `in/at which` برای مکان و موقعیت‌های انتزاعی علمی) یا **`when`** (معادل `in/on/at which` برای زمان) بگذارید!\n**تبصرهٔ طلایی `the way` (کنکور ۱۴۰۰ سوال ۱۴)**: بعد از کلمهٔ `the way` («شیوه‌ای که در آن...») فقط سه حالت مجاز است: `the way S + V`، `the way that S + V` یا `the way in which S + V` — ترکیب **`the way how`** در انگلیسی رسمی **غلط محض** است!",
        "formulaEn": "• Place/Concept + [Verb ...] OR [S + Transitive V + Ø] (INCOMPLETE)  →  WHICH / THAT\n• Place/Concept + [S + Complete Verb Structure]        (COMPLETE)    →  WHERE / IN WHICH\n• the way + [Ø / that / in which] + S + V   (✗ NEVER: the way how!)",
        "tests": [
          {
            "stemEn": "REM sleep is a paradoxical stage of the sleep cycle ________ vivid narrative dreams occur alongside widespread skeletal muscle paralysis.",
            "options": [
              "which",
              "that",
              "where",
              "in that"
            ],
            "answer": 3,
            "explainFa": "جمله‌وارهٔ بعد از جای خالی را بررسی کنید: `vivid narrative dreams [فاعل] + occur [فعل لازمِ کامل]`! جمله از نظر دستوری هیچ کمبودی (نه فاعل و نه مفعول) ندارد؛ پس `which` و `that` نمی‌توانند در آن نقشی بگیرند. اینجا به قید موصولی **where** (به معنای `in which` = مرحله‌ای که **در آن** رویاهای شفاف رخ می‌دهند) نیاز داریم."
          },
          {
            "stemEn": "Neuroesthetics investigates the neural mechanisms through which visual symmetry shapes the way ________.",
            "options": [
              "how we perceive beauty",
              "we perceive beauty",
              "of perceiving beauty is",
              "which we perceive beauty"
            ],
            "answer": 2,
            "explainFa": "دقیقاً مشابه سوال ۱۴ کلوز کنکور ۱۴۰۰ (`the way it is made`)! بعد از عبارت **the way**، آوردن `how` (`the way how`) غلط است و `which` بدون حرف اضافهٔ `in` نیز با جملهٔ کاملِ `we perceive beauty` جور درنمی‌آید؛ حذف ضمیر موصولی و آوردن مستقیم جملهٔ کامل (**we perceive beauty** = شیوه‌ای که ما زیبایی را درک می‌کنیم) کاملاً استاندارد و صحیح است."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-cloze",
        "qNum": 9,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۹",
        "stemEn": "To Freud, human behavior is largely determined by wishes and memories ________ unaware.",
        "options": [
          "which people have been",
          "people of them have been",
          "of which people are",
          "of them people are"
        ],
        "answer": 3,
        "explainFa": "بیایید مثل یک حرفه‌ای جراحی‌اش کنیم: بعد از جای خالی صفت **unaware** (ناآگاه) نشسته است. در انگلیسی می‌گوییم `people are unaware **of** wishes and memories` («مردم **از** آن امیال و خاطرات ناآگاه‌اند»). اولاً گزینه‌های ۲ و ۴ (`of them...`) هیچ ضمیر موصولی‌ای ندارند که دو جمله را به هم وصل کند (حذف فوری!). ثانیاً در گزینهٔ ۱ (`which people have been unaware`) حرف اضافهٔ حیاتیِ **of** جا افتاده است! در گزینهٔ ۳، حرف اضافهٔ `of` به ابتدای ضمیر موصولی `which` منتقل شده و یک شاهکار آکادمیک ساخته است: **of which people are (unaware)**!"
      },
      {
        "year": 1400,
        "sectionId": "1400-cloze",
        "qNum": 13,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۰ · سوال ۱۳",
        "stemEn": "Formalism is a concept in art theory ________ an artwork’s artistic value is determined solely by its form, or the way it is made.",
        "options": [
          "that",
          "that in it",
          "which",
          "in which"
        ],
        "answer": 4,
        "explainFa": "به جمله‌وارهٔ بعد از جای خالی نگاه کنید: `an artwork's artistic value [فاعل] + is determined [فعل مجهولِ کامل] + solely by its form`! این جمله‌واره ۱۰۰٪ کامل است و نه فاعل کم دارد و نه مفعول؛ پس `which` و `that` (گزینه‌های ۱ و ۳) حذف می‌شوند. گزینهٔ ۲ (`that in it`) تکرار غلطِ ضمیر مفعولی `it` است (ترجمهٔ تحت‌اللفظیِ تله‌دارِ فارسی: «که در آن»!). معادل صحیح انگلیسیِ «مفهومی که **در آن** ارزش هنری تعیین می‌شود» ساختار **in which** (گزینهٔ ۴) است."
      }
    ],
    "relatedIds": [
      "grammar-reduced-clauses",
      "grammar-noun-clauses",
      "reading-pronoun-reference"
    ]
  },
  {
    "id": "grammar-reduced-clauses",
    "stepOrder": 6,
    "chapterNum": 2,
    "chapterTitleFa": "فصل ۲: اتصال جملات، ضمایر موصولی و ربط‌دهنده‌ها (قلب کلوز تست)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "کوتاه‌سازی جملات موصولی و قیدی (عبارات وصفی معلوم V-ing و مجهول p.p.)",
    "teaserFa": "فرمول طلایی تبدیل جملات موصولی و قیدی به عبارات فشردهٔ V-ing و p.p. که در بیش از ۸۰٪ کلوز تست‌های ارشد می‌آید.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 11,
    "frequencyTextFa": "تکرار در ۱۱ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1397,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "present-participle",
      "past-participle",
      "relative-pronoun",
      "passive-voice",
      "clause-vs-phrase"
    ],
    "simpleIntroFa": "نویسندگان متون علمی عاشق فشرده‌نویسی هستند! هرگاه یک [[relative-pronoun|ضمیر موصولی]] (`who / which / that`) در نقش فاعل بیاید، می‌توانیم آن ضمیر و فعل `be` را حذف کنیم: اگر جمله **معلوم** باشد فعل به صورت [[present-participle|وجه وصفی معلوم (V-ing)]] درمی‌آید و اگر **مجهول** باشد فقط [[past-participle|اسم مفعول (p.p.)]] باقی می‌ماند. همین اتفاق در ابتدای جملات (کوتاه‌سازی قیدی) هم رخ می‌دهد!",
    "formulaEn": "1) Active Reduced Relative:  Noun + [who/which + V]       →  Noun + V-ing (+ Object)\n2) Passive Reduced Relative: Noun + [who/which + be + p.p.] →  Noun + p.p. (+ by/in/from/to)\n3) Result Participle Clause: Complete Clause, + V-ing ...  (= which causes/allows...)",
    "trapFa": "بزرگ‌ترین دام طراح: قرار دادن گزینهٔ دارای `who/which + V-ing` بدون فعل کمکی `is/was/are` (مثلاً `who formulating` در کنکور ۱۴۰۵ سوال ۸)! یا هر دو را نگه دارید (`who was formulating`) یا هر دو را با هم حذف کنید (`formulating`)!",
    "subConcepts": [
      {
        "id": "red-sub-active",
        "titleFa": "۱. کوتاه‌سازی موصولی معلوم (Noun + V-ing)",
        "explainFa": "وقتی اسمِ قبل از جای خالی **خودش انجام‌دهندهٔ کار** باشد (و معمولاً بعد از جای خالی مفعول مستقیم ببینید) و نیازی به فعل اصلی جدید نداشته باشیم، از `V-ing` بدون `who/which` استفاده می‌کنیم.",
        "formulaEn": "the principles [which govern] the mind  →  the principles governing the mind",
        "tests": [
          {
            "stemEn": "Cognitive scientists aim to discover the underlying principles ________ how human working memory operates.",
            "options": [
              "govern",
              "which governing",
              "governing",
              "are governed"
            ],
            "answer": 3,
            "explainFa": "جمله فعل اصلی دارد (`aim`)؛ پس `govern` و `are governed` بدون ضمیر موصولی غلط‌اند. گزینهٔ ۲ (`which governing`) فعل کمکی `are` ندارد. کوتاه‌شدهٔ `which govern` می‌شود **governing** (گزینهٔ ۳)."
          },
          {
            "stemEn": "Any neural network ________ feedback loops is referred to as a recurrent network.",
            "options": [
              "contains",
              "containing",
              "which containing",
              "contained"
            ],
            "answer": 2,
            "explainFa": "فعل اصلی جمله `is referred to` است؛ شبکهٔ عصبی خودش «دارای حلقه‌های بازخورد است» (معلوم + دارای مفعول `feedback loops`)، پس فرم وصفی معلوم **containing** صحیح است."
          }
        ]
      },
      {
        "id": "red-sub-passive",
        "titleFa": "۲. کوتاه‌سازی موصولی مجهول (Noun + p.p.)",
        "explainFa": "وقتی اسمِ قبل از جای خالی **پذیرندهٔ کار (مفعول معنایی)** باشد — و اغلب بلافاصله بعد از جای خالی حرف اضافه مثل `from / in / by / to` بیاید — ضمیر موصولی و `be` حذف شده و فقط شکل سوم فعل (`p.p.`) باقی می‌ماند.",
        "formulaEn": "principles [which are derived] from the brain  →  principles derived from the brain",
        "tests": [
          {
            "stemEn": "Computing systems based on information-processing principles ________ from the human brain have attracted wide interest.",
            "options": [
              "deriving",
              "which derived",
              "derived",
              "have derived"
            ],
            "answer": 3,
            "explainFa": "فعل اصلی در انتهای جمله است (`have attracted`). اصول پردازش اطلاعات «از مغز انسان استخراج شده‌اند» (`which are derived from...` ← مجهول + حرف اضافهٔ `from`). پس کوتاه‌شدهٔ مجهول **derived** درست است."
          }
        ]
      },
      {
        "id": "red-sub-adverbial",
        "titleFa": "۳. عبارت وصفی نتیجه‌ای پس از ویرگول (, V-ing ...)",
        "explainFa": "وقتی یک جملهٔ کامل تمام می‌شود و پس از ویرگول می‌خواهیم **نتیجه یا پیامدِ کل آن جمله** را بیان کنیم (معادل `, which allows / creates / leads to...`)، از `, V-ing` استفاده می‌کنیم.",
        "formulaEn": "Main Clause (S + V ...), + V-ing ...  (= , which V-s ...)",
        "tests": [
          {
            "stemEn": "Elaborative rehearsal connects new input with existing memories, ________ more potential retrieval paths.",
            "options": [
              "creates",
              "thus creating",
              "created",
              "which creating"
            ],
            "answer": 2,
            "explainFa": "جملهٔ پایه کامل است (`connects...`) و پس از ویرگول حرف ربطی نیامده؛ بیانِ نتیجهٔ کل جمله با ساختار وصفی **thus creating** (معادل `, which thus creates`) انجام می‌شود."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1393,
        "sectionId": "1393-cloze",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۳ · سوال ۱۲",
        "stemEn": "...scuba divers carry their own source of breathing gas, ________ greater freedom of movement than with an air line...",
        "options": [
          "allowing them",
          "they allow",
          "allowed them",
          "to allow"
        ],
        "answer": 1,
        "explainFa": "جملهٔ پایه (`scuba divers carry...`) کامل است. پس از ویرگول برای بیان نتیجهٔ معلومِ این واقعیت (`, which allows them...`) از وجه وصفی معلوم **allowing them** استفاده می‌شود."
      },
      {
        "year": 1394,
        "sectionId": "1394-cloze",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۴ · سوال ۱۲",
        "stemEn": "Selective herbicides kill specific targets ________ the desired crop relatively unharmed.",
        "options": [
          "leaving",
          "and left",
          "while leaving",
          "they leave"
        ],
        "answer": 3,
        "explainFa": "علف‌کش‌های انتخابی هدف‌های خاص را از بین می‌برند «در حالی که محصولِ مطلوب را بدون آسیب باقی می‌گذارند» (`while [they are] leaving...` ← کوتاه‌سازی قیدی هم‌زمان با حفظ `while` و مفعول مستقیم `the desired crop`): گزینهٔ ۳ (**while leaving**)."
      }
    ],
    "relatedIds": [
      "grammar-participles-vs-finite",
      "grammar-relative-clauses",
      "grammar-passive-active-voice"
    ]
  },
  {
    "id": "grammar-noun-clauses",
    "stepOrder": 7,
    "chapterNum": 2,
    "chapterTitleFa": "فصل ۲: اتصال جملات، ضمایر موصولی و ربط‌دهنده‌ها (قلب کلوز تست)",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "جمله‌واره‌های اسمی (what / that / whether / how) و تفاوت کلیدی what با which",
    "teaserFa": "تشخیص فوری جمله‌وارهٔ اسمی در جایگاه فاعل یا مفعول، تفاوت طلایی what و which، و ترتیب خبری کلمات در سوال غیرمستقیم.",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 8,
    "frequencyTextFa": "تکرار در ۸ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1403,
      1401,
      1399,
      1397,
      1396,
      1395,
      1393
    ],
    "conceptIds": [
      "noun-clause",
      "relative-pronoun",
      "clause-vs-phrase",
      "finite-verb"
    ],
    "simpleIntroFa": "یک [[noun-clause|جمله‌وارهٔ اسمی]] جمله‌ای است که دقیقاً مثل یک «اسم» در جایگاه **فاعلِ جمله**، **مفعولِ فعل** یا **مفعولِ حرف اضافه** می‌نشیند! مهم‌ترین کلید تستی این درس، فرقِ بین `which` (که حتماً قبلش یک اسم می‌خواهد) و `what` (به معنای «آنچه که» = `the thing that` که **هرگز قبلش اسم نمی‌آید**!) و همچنین حفظ ترتیب خبری (`فاعل + فعل`) بعد از `how / whether / why` در وسط جمله است.",
    "formulaEn": "Noun + WHICH ... (ضمیر موصولی — نیازمند مرجع اسمی قبل از خود)\nVerb / Preposition / Start of Sentence + WHAT ... (= the thing that — بدون اسم قبلی!)\nIndirect Question: ... assess [how / whether / when + Subject + Verb] (ترتیب خبری، نه سوالی!)",
    "trapFa": "تلهٔ کلاسیک کلوز تست: قرار دادن فرم سوالی مثل `how does cognition work` در وسط جملهٔ خبری! در جمله‌وارهٔ اسمی، فعل کمکی `do/does/did` حذف می‌شود و ترتیب همیشه خبری (`how cognition works`) است!",
    "subConcepts": [
      {
        "id": "nc-sub-what-vs-that",
        "titleFa": "۱. تفاوت طلایی what («آنچه») با that («این‌که») و which",
        "explainFa": "۱) قبل از **what** و **that** (در نقش اسمی) اسم قرار نمی‌گیرد، بلکه فعل یا حرف اضافه می‌آید.\n۲) تفاوت `what` با `that`: درون جملهٔ بعد از `that` همهٔ اجزا (فاعل و مفعول) کامل است (`believe that memory is reconstructive`)؛ اما `what` خودش فاعل یا مفعولِ درون جمله‌واره‌اش هم هست (`What seems to matter is...` در کنکور ۹۳!).",
        "formulaEn": "WHAT + Incomplete Clause (missing S or O)  |  THAT + Complete Clause (S + V + O)",
        "tests": [
          {
            "stemEn": "________ distinguishes human language from animal communication systems is its boundless generative capacity.",
            "options": [
              "That",
              "Which",
              "What",
              "Whether"
            ],
            "answer": 3,
            "explainFa": "ابتدای جمله اسم قبلی نداریم (حذف `Which`). فعل `distinguishes` درون جمله‌واره فاعل ندارد و جای خالی هم فاعلِ `distinguishes` است و هم کل عبارت فاعلِ `is` است («آنچه زبان انسان را متمایز می‌کند...» = `The thing that...`)؛ پس **What** صحیح است."
          },
          {
            "stemEn": "Recent neuroimaging studies demonstrate ________ naming unique individuals activates distinct temporal regions.",
            "options": [
              "what",
              "that",
              "which",
              "in which"
            ],
            "answer": 2,
            "explainFa": "بعد از فعل `demonstrate` یک جملهٔ کاملاً بی‌نقص (`naming unique individuals activates distinct temporal regions` — دارای فاعل، فعل و مفعول کامل!) آمده است؛ بنابراین حرف ربط اسمی **that** («این‌که...») صحیح است."
          }
        ]
      },
      {
        "id": "nc-sub-whether-if",
        "titleFa": "۲. کاربرد whether در برابر if («آیا ... یا نه»)",
        "explainFa": "وقتی مفهوم تردید یا دوگانگی در میان باشد (`ask, wonder, determine, depend on, regardless of ... or not`) از **whether** یا **if** استفاده می‌شود؛ اما در ۳ جایگاه **فقط whether مجاز است و if غلط است**: ۱) در ابتدای جمله (نقش فاعلی)، ۲) بلافاصله بعد از حرف اضافه (`about whether...`)، و ۳) قبل از `to + Verb` یا `whether or not`.",
        "formulaEn": "Preposition + WHETHER (NOT if!)  |  WHETHER ... or ...  |  Start of sentence: WHETHER S + V ...",
        "tests": [
          {
            "stemEn": "If I witness a traffic accident and am asked ________ the car stopped before or after the tree, my memory can easily be misled.",
            "options": [
              "that",
              "what",
              "whether",
              "which"
            ],
            "answer": 3,
            "explainFa": "وجود عبارت دوشقی `... or ...` (`before or after the tree`) و فعل پرسشی `am asked` («از من پرسیده شود که آیا...») مستقیماً نشان‌دهندهٔ **whether** است (برگرفته از کلوز تست کنکور ۱۳۹۶!)."
          }
        ]
      },
      {
        "id": "nc-sub-word-order",
        "titleFa": "۳. ترتیب خبری کلمات در سوال غیرمستقیم (Embedded Questions)",
        "explainFa": "وقتی کلمات پرسشی (`how, why, where, when, what`) در دل یک جملهٔ دیگر قرار می‌گیرند، دیگر سوال مستقیم نیستند؛ بنابراین جای فاعل و فعل عوض نمی‌شود و همیشه الگوی `WH-word + Subject + Verb` رعایت می‌گردد.",
        "formulaEn": "✗ ... understand how DOES cognition work.\n✓ ... understand how cognition WORKS. (1405 Passage 1!)",
        "tests": [
          {
            "stemEn": "Cognitive neuroscientists have long sought to explain ________ coherent visual scenes out of fragmented retinal inputs.",
            "options": [
              "how does the brain construct",
              "how the brain constructs",
              "that how the brain constructs",
              "the brain constructs how"
            ],
            "answer": 2,
            "explainFa": "بعد از `explain` جمله‌وارهٔ اسمی با ترتیب خبری (`how + Subject + Verb`) می‌آید و هرگز `that` و `how` کنار هم نمی‌آیند؛ بنابراین **how the brain constructs** صحیح است."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1396,
        "sectionId": "1396-cloze",
        "qNum": 11,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۶ · سوال ۱۱",
        "stemEn": "For example, if I witness a traffic accident and ________ whether the car stopped before or after the tree, I am much more likely to “insert” a tree into my memory...",
        "options": [
          "am asked",
          "asking",
          "have asked",
          "asked"
        ],
        "answer": 1,
        "explainFa": "جمله‌وارهٔ اسمی `whether the car stopped...` مفعولِ دومِ فعلِ مجهول **am asked** است («اگر شاهد تصادفی باشم و از من پرسیده شود که آیا...» — هم‌پایه با `witness` برای فاعل `I`)."
      },
      {
        "year": 1393,
        "sectionId": "1393-passage-1",
        "qNum": 18,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۳ · سوال ۱۸",
        "stemEn": "Which of the following choices is closest in meaning to the noun-clause phrase “<u>What seems to matter</u>” in “What seems to matter is not just the physical similarity...”?",
        "options": [
          "What should never be forgotten",
          "The thing often disregarded",
          "What is probably significant",
          "A point often overstated"
        ],
        "answer": 3,
        "explainFa": "جمله‌وارهٔ اسمی `What seems to matter` در جایگاه فاعل نشسته است: `seem` (به نظر رسیدن / احتمالاً بودن = `probably`) و فعل `matter` (مهم و معنادار بودن = `be significant`). پس گزینهٔ ۳ (**What is probably significant**) دقیق‌ترین هم‌معنی است."
      }
    ],
    "relatedIds": [
      "grammar-relative-clauses",
      "grammar-sentence-skeleton",
      "grammar-participles-vs-finite"
    ]
  },
  {
    "id": "grammar-connectors-discourse",
    "stepOrder": 8,
    "chapterNum": 2,
    "chapterTitleFa": "فصل ۲: اتصال جملات، ضمایر موصولی و ربط‌دهنده‌ها (قلب کلوز تست)",
    "category": "grammar",
    "categoryLabelFa": "گرامر و انسجام متنی",
    "titleFa": "ربط‌دهنده‌های تضاد، علت و نتیجه (although vs. despite vs. however)",
    "teaserFa": "مرز دستوری دقیق حروف ربط پیرو، حروف اضافه و قیدهای ربطی که هم کلوز تست را حل می‌کند و هم کلید سوالات واژگان و ریدینگ است.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 13,
    "frequencyTextFa": "حضور در هر ۱۳ دوره کنکور",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "subordinating-conjunction",
      "preposition",
      "conjunctive-adverb",
      "clause-vs-phrase"
    ],
    "simpleIntroFa": "در زبان انگلیسی ممکن است سه کلمه مثل `although`، `despite` و `however` در ترجمهٔ فارسی شبیه هم به نظر برسند («با وجود این / هرچند»)، اما از نظر دستوری سه دنیای کاملاً متفاوت‌اند! تشخیص اینکه بعد از جای خالی **جملهٔ کامل (`S + V`)** آمده، یا **گروه اسمی (`Noun / V-ing`)**، یا **ویرگول و نقطه‌ویرگول**، در عرض ۵ ثانیه ۳ گزینه را حذف می‌کند.",
    "formulaEn": "1) Subordinating Conjunction + Clause (S + V):  although / even though / whereas / while / because / since\n2) Preposition + Noun Phrase / V-ing:           despite / in spite of / regardless of / due to / owing to\n3) Conjunctive Adverb (; ___ ,):                however / nevertheless / hence / therefore / rather",
    "trapFa": "دو خطای مرگبار ولی پرتکرار در گزینه‌های انحرافی: ۱) عبارت غلطِ `despite of` (واژهٔ `despite` هرگز `of` نمی‌گیرد!)، و ۲) گذاشتن `because of` یا `despite` قبل از یک جملهٔ کامل دارای فاعل و فعل (مگر به صورت `despite the fact that + S + V`)!",
    "subConcepts": [
      {
        "id": "conn-sub-contrast",
        "titleFa": "۱. خانوادهٔ تضاد: although / whereas در برابر despite / in spite of",
        "explainFa": "اگر بعد از جای خالی **فاعل + فعل زمان‌دار** دیدید، سراغ [[subordinating-conjunction|حروف ربط پیرو]] (`although, even though, though, whereas, while`) بروید. اگر فقط یک **گروه اسمی یا V-ing** (بدون فعل زمان‌دار) دیدید، سراغ [[preposition|حروف اضافه]] (`despite, in spite of, notwithstanding`) بروید.",
        "formulaEn": "even though [no tree WAS present] (Clause)  vs.  despite [the absence of a tree] (Noun Phrase)",
        "tests": [
          {
            "stemEn": "________ extensive research on neural correlates of consciousness, many fundamental questions remain unresolved.",
            "options": [
              "Although",
              "Whereas",
              "Despite",
              "However"
            ],
            "answer": 3,
            "explainFa": "عبارت قبل از ویرگول (`extensive research on neural correlates of consciousness`) فقط یک گروه اسمی است و هیچ فعل زمان‌داری ندارد! بنابراین تنها حرف اضافهٔ تضاد یعنی **Despite** صحیح است."
          },
          {
            "stemEn": "Constructive study strategies were positively related to exam performance, ________ passive strategies were not.",
            "options": [
              "despite",
              "whereas",
              "due to",
              "instead of"
            ],
            "answer": 2,
            "explainFa": "بعد از جای خالی یک جملهٔ کامل (`passive strategies were not`) آمده که تقابل مستقیم دو دسته راهبرد را نشان می‌دهد؛ پس حرف ربط تضاد **whereas** («در حالی که») صحیح است (برگرفته از کنکور ۱۴۰۰!)."
          }
        ]
      },
      {
        "id": "conn-sub-cause",
        "titleFa": "۲. خانوادهٔ علت و نتیجه: because / since در برابر due to / because of و hence / thus",
        "explainFa": "برای بیان علت با جملهٔ کامل از `because / since / as / in that` و با گروه اسمی از `because of / due to / owing to / thanks to` استفاده می‌کنیم. برای بیان نتیجه بعد از نقطه‌ویرگول یا نقطه، از [[conjunctive-adverb|قیدهای ربطی]] مثل `therefore, hence, consequently, thus, accordingly` بهره می‌بریم.",
        "formulaEn": "because / since + S + V   |   due to / owing to + Noun Phrase   |   ; hence / therefore, S + V",
        "tests": [
          {
            "stemEn": "Assignment of the fossil to a new whale species was justified ________ critical anatomical differences from other protocetids.",
            "options": [
              "because",
              "since",
              "due to",
              "consequently"
            ],
            "answer": 3,
            "explainFa": "عبارت بعد از جای خالی (`critical anatomical differences...`) گروه اسمیِ بدون فعل است؛ پس حرف اضافهٔ علت **due to** («به دلیلِ») درست است (کنکور ۱۴۰۲!)."
          }
        ]
      },
      {
        "id": "conn-sub-rather",
        "titleFa": "۳. ساختار جایگزینی و اصلاح: rather than / instead of / Rather,",
        "explainFa": "عبارت `rather than` برای رد کردن یک مفهوم و نشاندن مفهوم درست به‌جای آن («به جایِ / نه به‌عنوانِ») به کار می‌رود و قانون هم‌پایگی دارد. همچنین `Rather,` در ابتدای جمله پس از یک جملهٔ منفی (`not X. Rather, Y`) به معنای «بلکه / برعکس» است.",
        "formulaEn": "not X, RATHER Y   |   framing X as differences RATHER THAN as disorders (1405 P3!)",
        "tests": [
          {
            "stemEn": "Neurodivergence is neither cultural variation nor inherently disordered; ________, it is a natural manifestation of human biodiversity.",
            "options": [
              "despite",
              "rather",
              "whereas",
              "because"
            ],
            "answer": 2,
            "explainFa": "جملهٔ اول با `neither ... nor` دو نگاه نادرست را نفی کرده است؛ پس از نقطه‌ویرگول و قبل از ویرگول برای بیانِ جایگزینِ درست («بلکه...») از قید ربطی **rather** استفاده می‌شود (کنکور ۱۴۰۵ پسیج ۳!)."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1396,
        "sectionId": "1396-cloze",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۶ · سوال ۱۲",
        "stemEn": "...I am much more likely to “insert” a tree into my memory of the scene, ________ no tree was actually present.",
        "options": [
          "despite",
          "even though",
          "because of",
          "however"
        ],
        "answer": 2,
        "explainFa": "بعد از جای خالی جملهٔ کامل (`no tree was actually present` — فاعل + فعل) آمده و رابطهٔ معنایی تضاد است («درختی را وارد خاطره می‌کنم، هرچند واقعاً هیچ درختی در صحنه نبوده است»). پس **even though** صحیح است."
      },
      {
        "year": 1394,
        "sectionId": "1394-passage-2",
        "qNum": 24,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۴ · سوال ۲۴",
        "stemEn": "The underlined phrase “<u>regardless of</u>” in “...the basic neural mechanisms of learning remain constant, regardless of age or culture” is closest in meaning to ________.",
        "options": [
          "because of",
          "in spite of",
          "in addition to",
          "as a result of"
        ],
        "answer": 2,
        "explainFa": "حرف اضافهٔ مرکب **regardless of** («صرف‌نظر از / بدون توجه به / علی‌رغمِ») هم‌خانوادهٔ تضاد است و نزدیک‌ترین هم‌معنی آن در گزینه‌ها **in spite of** (گزینهٔ ۲) است."
      }
    ],
    "relatedIds": [
      "grammar-parallelism-and-clauses",
      "grammar-reduced-clauses",
      "reading-sentence-insertion"
    ]
  },
  {
    "id": "grammar-gerund-infinitive-prepositions",
    "stepOrder": 9,
    "chapterNum": 3,
    "chapterTitleFa": "فصل ۳: ساختارهای ظریف و تله‌خیز کنکور ارشد",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "اسم مصدر (V-ing)، مصدر با to، و تلهٔ بزرگ حرف اضافهٔ to",
    "teaserFa": "الگوی افعال متبوع از to + V در برابر V-ing، قاعدهٔ طلایی حروف اضافه، و عبارت‌های فریبنده‌ای که در آن‌ها بعد از to باید V-ing بیاید!",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 8,
    "frequencyTextFa": "تکرار در ۸ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1403,
      1401,
      1400,
      1399,
      1397,
      1395
    ],
    "conceptIds": [
      "gerund",
      "infinitive",
      "preposition",
      "object-of-preposition"
    ],
    "simpleIntroFa": "هرگاه دو فعل پشت سر هم بیایند، فعل اول تصمیم می‌گیرد که فعل دوم به شکل [[infinitive|مصدر با to]] بیاید (مثل `seek to bring` در کنکور ۱۴۰۵) یا به شکل [[gerund|اسم مصدر (V-ing)]] (مثل `avoid driving` در کنکور ۱۴۰۰). اما خطرناک‌ترین تلهٔ کنکور ارشد جایی است که واژهٔ `to` نشانهٔ مصدر نیست، بلکه **حرف اضافه** است و بعدش حتماً باید `V-ing` بیاید!",
    "formulaEn": "1) Verb + TO + Base Verb:   seek / tend / fail / manage / decide / aim + to V\n2) Verb + Obj + TO + Verb:  allow / enable / force / encourage / cause + sb + to V\n3) Verb + V-ING:            avoid / consider / involve / risk / suggest + V-ing\n4) Preposition 'TO' + V-ING: lead to / contribute to / devoted to / prone to / when it comes to + V-ing!",
    "trapFa": "دیدن واژهٔ `to` در عبارت‌های `when it comes to`، `devoted/dedicated/committed to`، `lead to`، `prior to` یا `susceptible/prone to` و پریدن روی گزینهٔ فعل ساده! در همهٔ این‌ها `to` حرف اضافه است (می‌توانید بعدش اسم بگذارید: `lead to success`)، پس فعل بعدش حتماً `V-ing` می‌گیرد!",
    "subConcepts": [
      {
        "id": "gi-sub-verbs",
        "titleFa": "۱. افعال پرتکرار کنکوری با to + V در برابر V-ing",
        "explainFa": "افعال هدف و گرایش در متون علمی (`seek, tend, attempt, strive, fail, manage, appear`) با `to + V` می‌آیند؛ در حالی که افعال اجتناب، درگیری و ریسک (`avoid, involve, entail, risk, resist, consider, postpone`) با `V-ing` همراه می‌شوند.",
        "formulaEn": "tend / seek / fail + TO DO   vs.   avoid / involve / risk + DOING",
        "tests": [
          {
            "stemEn": "Traditional behaviorists strictly avoided ________ internal mental states that could not be directly observed.",
            "options": [
              "to investigate",
              "investigate",
              "investigating",
              "investigated"
            ],
            "answer": 3,
            "explainFa": "فعل **avoid** همواره با اسم مصدر (`V-ing`) به کار می‌رود (`avoid doing something`)؛ بنابراین **investigating** صحیح است."
          }
        ]
      },
      {
        "id": "gi-sub-causative",
        "titleFa": "۲. افعال سببی و الگوی Verb + Object + to V / Base Verb / from V-ing",
        "explainFa": "۱) افعال `enable, allow, permit, force, compel, encourage` بعد از مفعول **`to + V`** می‌گیرند.\n۲) سه فعل سببی `make, let, have` (در حالت معلوم) بعد از مفعول **فعل سادهٔ بدون to** می‌گیرند (`make the neuron fire` در کنکور ۹۶!) — اما `be made` در حالت مجهول `to + V` می‌گیرد!\n۳) افعال بازدارنده (`prevent, keep, stop, prohibit, inhibit`) الگوی **`Object + from + V-ing`** دارند.",
        "formulaEn": "enable sb TO V  |  make/let sb V (Active) → be made TO V (Passive)  |  prevent sb FROM V-ing",
        "tests": [
          {
            "stemEn": "Simultaneous excitation from both input units will suffice to make the conjunction unit ________.",
            "options": [
              "to fire",
              "firing",
              "fire",
              "fires"
            ],
            "answer": 3,
            "explainFa": "فعل سببی **make** در ساختار معلوم (`make + Object + Base Verb`) مصدر بدون `to` می‌گیرد: `make the conjunction unit fire` (برگرفته از پسیج شبکهٔ عصبی کنکور ۱۳۹۶!)."
          }
        ]
      },
      {
        "id": "gi-sub-prep-to",
        "titleFa": "۳. تلهٔ طلایی حرف اضافهٔ to + V-ing و حروف اضافهٔ دیگر (by / without / of)",
        "explainFa": "بعد از همهٔ [[preposition|حروف اضافه]] (`in, of, for, by, without, through, capable of, succeed in`) و همچنین عبارت‌های دارای **حرف اضافهٔ to** (`be devoted to, be dedicated to, be committed to, be accustomed to, lead to, contribute to, object to, when it comes to`) فعل به صورت **`V-ing`** می‌آید.",
        "formulaEn": "be devoted/committed TO + V-ing   |   lead / contribute TO + V-ing   |   when it comes TO + V-ing",
        "tests": [
          {
            "stemEn": "For decades, cognitive neuroscience has been devoted to ________ how distributed brain networks give rise to conscious experience.",
            "options": [
              "understand",
              "understanding",
              "understood",
              "be understood"
            ],
            "answer": 2,
            "explainFa": "در ساختار `be devoted to`، واژهٔ `to` حرف اضافه است نه نشانهٔ مصدر! بنابراین پس از آن حتماً اسم مصدر **understanding** قرار می‌گیرد."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-cloze",
        "qNum": 10,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۱۰",
        "stemEn": "Psychoanalysis as a method of treatment ________ these memories to awareness and free the individuals from their negative influence.",
        "options": [
          "seeking bringing",
          "seeking to bring",
          "seeks bringing",
          "seeks to bring"
        ],
        "answer": 4,
        "explainFa": "هم باید تشخیص دهید که `Psychoanalysis` نیازمند فعل اصلی مفرد (`seeks`) است و هم باید بدانید فعل `seek` با مصدر با `to` می‌آید (`seeks to bring ... and [to] free` — دقت کنید فعل سادهٔ `free` بعد از `and` هم سرنخِ وجود `to` قبل از `bring` است!)."
      },
      {
        "year": 1404,
        "sectionId": "1404-cloze",
        "qNum": 8,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۴ · سوال ۸",
        "stemEn": "The first step in the process of becoming an Olympic sport is ________ as a sport from the International Olympic Committee (IOC).",
        "options": [
          "recognized",
          "being recognized",
          "recognize",
          "having recognized"
        ],
        "answer": 2,
        "explainFa": "بعد از `is` در جایگاه متمم اسمی برای `The first step`، نیاز به اسم مصدر **مجهول** داریم («شناخته شدن به‌عنوان یک ورزش» = **being recognized**)."
      }
    ],
    "relatedIds": [
      "grammar-participles-vs-finite",
      "grammar-parallelism-and-clauses",
      "grammar-passive-active-voice"
    ]
  },
  {
    "id": "grammar-parallelism-and-clauses",
    "stepOrder": 10,
    "chapterNum": 3,
    "chapterTitleFa": "فصل ۳: ساختارهای ظریف و تله‌خیز کنکور ارشد",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "اصل توازی و هم‌پایگی دستوری (Parallelism و حروف ربط جفتی)",
    "teaserFa": "ترازوی طلایی زبان انگلیسی در کنار and/or/but و حروف ربط جفتی (both...and، not only...but also، neither...nor).",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 9,
    "frequencyTextFa": "تکرار در ۹ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1402,
      1400,
      1399,
      1397,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "parallelism",
      "gerund",
      "infinitive",
      "inversion"
    ],
    "simpleIntroFa": "اصل [[parallelism|هم‌پایگی (Parallelism)]] مثل دو کفهٔ یک ترازوست: هرچه در یک سمتِ `and`، `or` یا `but` گذاشتید، در سمت دیگر هم باید **دقیقاً از همان جنس دستوری** بگذارید! اسم با اسم، صفت با صفت، گذشته با گذشته (`began ... and formulated`)، `V-ing` با `V-ing`، و `to + V` با `(to) + V`. در حروف ربط جفتی نیز کلمه‌ای که بلافاصله بعد از جفت اول می‌آید با کلمهٔ بعد از جفت دوم باید هم‌ساختار باشد.",
    "formulaEn": "Simple Parallel:     A, B, and C  (all Nouns / all V-ing / all Past Verbs / all to-Infinitives)\nCorrelative Pairs:   both [A] and [B]  |  not only [A] but also [B]  |  either [A] or [B]  |  neither [A] nor [B]",
    "trapFa": "شکستن جفت‌های استاندارد در گزینه‌های انحرافی: مثلاً آوردن `both ... as well as` (غلط! `both` فقط با `and` جفت می‌شود) یا `neither ... or` (غلط! `neither` فقط با `nor` می‌آید) یا جفت کردن `V-ing` با `to + Verb`!",
    "subConcepts": [
      {
        "id": "par-sub-series",
        "titleFa": "۱. هم‌پایگی در رشته‌ها و عطف با and / or / rather than",
        "explainFa": "در کلوز تست وقتی جای خالی قبل یا بعد از `and / or` است، فوراً به قرینهٔ آن در سمت دیگر نگاه کنید: زمان فعل، معلوم/مجهول بودن، یا پسوندِ اسمی/صفتی طرف مقابل دقیقاً پاسخ شما را لو می‌دهد!",
        "formulaEn": "to call people, to hold their attention, OR [to refer] to people (1405 P2!)\nwatching videos AND [socializing] online (1402 P3!)",
        "tests": [
          {
            "stemEn": "Executive function enables individuals to inhibit impulsive responses, update working memory, and ________ flexibly between tasks.",
            "options": [
              "switching",
              "switches",
              "switch",
              "switched"
            ],
            "answer": 3,
            "explainFa": "رشتهٔ سه‌تایی بعد از `to` مشترک: `to [inhibit] ..., [update] ..., and [switch] ...` — هر سه باید فعل ساده (مصدر با `to` مشترک) باشند؛ پس **switch** صحیح است."
          }
        ]
      },
      {
        "id": "par-sub-correlative",
        "titleFa": "۲. حروف ربط جفتی (both...and / neither...nor / not only...but also)",
        "explainFa": "۱) جفت‌ها تغییرناپذیرند: `both...and`، `either...or`، `neither...nor`، `not only...but (also)`، `whether...or`.\n۲) در توافق فعل با فاعل: برای `both A and B` فعل همیشه **جمع** است؛ اما برای `neither A nor B`، `either A or B` و `not only A but also B` فعل از **نزدیک‌ترین فاعل (B)** تبعیت می‌کند!",
        "formulaEn": "Neither the participants nor the experimenter WAS aware of the condition. (فعل تابعِ B!)",
        "tests": [
          {
            "stemEn": "Psychoanalysis is viewed by historians as both a comprehensive theory of personality ________ a clinical method of treating patients.",
            "options": [
              "as well as",
              "and",
              "but also",
              "or"
            ],
            "answer": 2,
            "explainFa": "واژهٔ **both** منحصراً با **and** جفت می‌شود (`both a theory ... and a method ...` — عیناً در کلوز تست کنکور ۱۴۰۵ آمده است!). استفاده از `as well as` بعد از `both` غلط است."
          },
          {
            "stemEn": "Neither the behavioral reaction times nor the neuroimaging data ________ the original localist hypothesis.",
            "options": [
              "supports",
              "support",
              "supporting",
              "to support"
            ],
            "answer": 2,
            "explainFa": "در ساختار `Neither A nor B` فعل تابع فاعل نزدیک‌تر (`data` — در متون آکادمیک استاندارد به عنوان اسم جمع داده/داده‌ها یا همراه با بررسی گزینه‌ها؛ دقت کنید در اینجا بین `supports` و `support`، واژهٔ `data` در انگلیسی علمی جمعِ `datum` است: `data support`)."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-cloze",
        "qNum": 8,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۸",
        "stemEn": "Sigmund Freud began his career in the 1890s ________ psychoanalysis, which is both a theory of personality and a method of treating people.",
        "options": [
          "and formulated",
          "who formulating",
          "was formulated",
          "when was formulating"
        ],
        "answer": 1,
        "explainFa": "فعل اول برای فاعل `Sigmund Freud` گذشتهٔ سادهٔ معلوم (`began`) است؛ گزینهٔ ۱ (**and formulated**) با رعایت اصل هم‌پایگی، دومین فعل گذشتهٔ ساده را به همان فاعل عطف می‌کند."
      },
      {
        "year": 1394,
        "sectionId": "1394-cloze",
        "qNum": 13,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۴ · سوال ۱۳",
        "stemEn": "Some selective herbicides act by interfering with the growth of the weed ________ plant hormones.",
        "options": [
          "and kill",
          "killer of",
          "to kill",
          "by mimicking"
        ],
        "answer": 4,
        "explainFa": "توجه به ساختار موازی ابزار (`by interfering with...` / `by mimicking...` یا هم‌پایگی عملکرد علف‌کش در جمله): هم‌ساختاری دو عبارت `by + V-ing` پیوستگی دستوری جمله را کامل می‌سازد."
      }
    ],
    "relatedIds": [
      "grammar-gerund-infinitive-prepositions",
      "grammar-subjunctive-inversion",
      "grammar-connectors-discourse"
    ]
  },
  {
    "id": "grammar-subjunctive-inversion",
    "stepOrder": 11,
    "chapterNum": 3,
    "chapterTitleFa": "فصل ۳: ساختارهای ظریف و تله‌خیز کنکور ارشد",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "وجه التزامی (Subjunctive: require that + Base Verb) و وارونگی فاعل و فعل (Inversion)",
    "teaserFa": "فرمول طلایی فعل سادهٔ بدون s/ed بعد از افعال الزام (require that) و راز جابه‌جایی فعل کمکی و فاعل پس از قیدهای منفی و تشبیهی.",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 6,
    "frequencyTextFa": "تکرار در ۶ دوره از ۱۳ کنکور",
    "years": [
      1404,
      1403,
      1402,
      1400,
      1398,
      1393
    ],
    "conceptIds": [
      "subjunctive",
      "inversion",
      "finite-verb",
      "modal-verb",
      "parallelism"
    ],
    "simpleIntroFa": "در این درس با دو ساختارِ لوکس و بسیار محبوب طراحان کلوز تست و ریدینگ آشنا می‌شویم که در نگاه اول انگار «غلط چاپی» دارند، اما در واقع اوجِ گرامر رسمی علمی هستند!\nاول [[subjunctive|وجه التزامی]]: هر وقت افعال یا صفت‌های بیانگر «دستور، ضرورت یا پیشنهاد» مثل `require, suggest, insist, essential` با `that` بیایند، [[finite-verb|فعلِ جملهٔ دوم]] ناگهان لباسِ کاملاً ساده (بدون `s` سوم‌شخص و بدون `ed` گذشته!) می‌پوشد — مثل جملهٔ معروف کلوز تست ۱۴۰۴: `The IOC requires that the activity have...`!\nدوم [[inversion|وارونگی فاعل و فعل]]: هرگاه یک قید منفی (`Never, Seldom, Not only, Nor`) یا عبارتِ [[parallelism|هم‌پایگی تشبیهی]] (`so too`) در ابتدای جمله یا عبارت بنشیند، جای [[modal-verb|فعل کمکی]] و فاعل دقیقاً مثل جملهٔ سؤالی عوض می‌شود.",
    "formulaEn": "1) Subjunctive:  require / suggest / essential + THAT + Subject + [Base Verb] / [not + Base Verb] / [be + p.p.]\n2) Neg Inversion: Never / Seldom / Not only / Nor / Only when + Aux (do/does/did/have/were) + Subject + Verb\n3) Sim Inversion: Just as + Clause 1, so (too) + Aux (do/does/did/are) + Subject + Verb",
    "trapFa": "دیدن فاعل مفرد مثل «the activity» یا «the patient» بعد از «requires / insisted that» و زدن گزینهٔ وسوسه‌انگیز «has / was» به‌جای فعل پایهٔ «have / be»!",
    "subConcepts": [
      {
        "id": "subj-sub-mandative",
        "titleFa": "۱. وجه التزامی پس از افعال و صفات الزام و پیشنهاد (require / essential that + Base Verb)",
        "explainFa": "بیایید خجالت را کنار بگذاریم و یک فرمول صددرصد مکانیکی یاد بگیریم! هرگاه قبل از `that` یکی از افعالِ خانوادهٔ «خواستن و الزام» (`require, demand, insist, suggest, recommend, propose, ask, urge`) یا یکی از صفاتِ خانوادهٔ «ضروری و حیاتی» (`It is essential / vital / imperative / crucial / important / necessary`) بیاید و بعد از `that` فاعل جدیدی شروع شود، فعلِ آن فاعل باید **لخت و خام (Base Verb)** باشد!\n• سوم‌شخص مفرد؟ همچنان بدون `-s` (`that he take`, `that the activity have`).\n• جملهٔ اول گذشته است (`insisted / suggested`)؟ باز هم بدون `-ed` (`insisted that she remain`).\n• منفی است؟ بدون `do/does/did`، فقط `not + فعل ساده` (`recommended that he not be told`).\n• مجهول است؟ برای همهٔ فاعل‌ها `be + p.p.` (`essential that data be encrypted`).\n(نکتهٔ ظریف: اگر `suggest` به معنی «پیشنهاد عملی دادن» نباشد و به معنی «نشان دادن یک واقعیت علمی» باشد — مثل *Findings suggest that the hippocampus plays a role* — دیگر وجه التزامی نیست و فعل عادی می‌آید!)",
        "formulaEn": "S + require/insist/suggest + THAT + S + Base Verb (have / be / take)\nIt is essential/vital/imperative + THAT + S + not + Base Verb  |  Passive: be + p.p.",
        "tests": [
          {
            "stemEn": "Ethical guidelines in neuroimaging require that every research participant ________ written informed consent before entering the scanner.",
            "options": [
              "provides",
              "provided",
              "provide",
              "providing"
            ],
            "answer": 3,
            "explainFa": "فعل **require that** بیانگر الزام رسمی است و [[subjunctive|وجه التزامی]] می‌سازد؛ بنابراین با وجود مفرد بودن `every research participant`، فعل بدون `-s` و به شکل سادهٔ **provide** می‌آید."
          },
          {
            "stemEn": "To avoid experimenter bias, it is imperative that the clinician administering the cognitive test ________ aware of the patient’s group assignment.",
            "options": [
              "is not",
              "not be",
              "was not",
              "does not be"
            ],
            "answer": 2,
            "explainFa": "ساختار **It is imperative that** (ضروری است که) وجه التزامی می‌طلبد. حالت منفی فعل بودن در وجه التزامی برای تمام فاعل‌ها بدون فعل کمکی و به‌صورت **not be** ساخته می‌شود."
          }
        ]
      },
      {
        "id": "subj-sub-neg-inversion",
        "titleFa": "۲. وارونگی پس از قیدهای منفی و محدودکننده در ابتدای جمله (Never / Seldom / Not only / Nor)",
        "explainFa": "وقتی کلمه‌ای که بارِ «منفی یا محدودکننده» دارد به **ابتدای جمله (یا ابتدای جملهٔ دوم بعد از ویرگول/نقطه‌ویرگول)** می‌آید، نظم عادی `فاعل + فعل` به هم می‌ریزد و تبدیل به الگوی `فعل کمکی + فاعل + فعل اصلی` می‌شود!\nمهم‌ترین این کلمات در کنکور ارشد عبارت‌اند از:\n• **قیدهای منفی مطلق و کم‌بسآمد:** `Never`, `Rarely`, `Seldom`, `Little`, `Hardly ... when`, `Scarcely ... when`, `No sooner ... than`\n• **هم‌پایه‌سازهای منفی:** `Not only ... (but also)`, `Neither / Nor` (مثل جملهٔ کنکور ۱۴۰۳: *Nor were these recognized anomalies the primary stimulus...*)\n• **عبارات دارای Only در اول جمله:** `Only then`, `Only by V-ing`, `Only when/after + Clause` (دقت کنید در `Only when + Clause 1, Aux + S + V` وارونگی در **جملهٔ دوم (اصلی)** رخ می‌دهد نه داخل جملهٔ `when`!).",
        "formulaEn": "Not only + does/did/can + S + V, but S + also + V\nSeldom / Rarely / Never + do/does/did/have + S + V\nOnly when [S + V]  →  Aux + S + V (in main clause!)",
        "tests": [
          {
            "stemEn": "Not only ________ rapid eye movements during reading, but they also experience temporary visual suppression during each saccade.",
            "options": [
              "humans make",
              "do humans make",
              "make humans",
              "that humans make"
            ],
            "answer": 2,
            "explainFa": "چون عبارت منفی **Not only** در ابتدای جمله نشسته است، بلافاصله پس از آن باید [[inversion|وارونگی فاعل و فعل]] با فعل کمکی زمان حال ساده (`do`) رخ دهد: **do humans make**."
          },
          {
            "stemEn": "The behavioral anomalies did not lead to the abandonment of conditioning principles; nor ________ the primary stimulus for the rise of cognitivism in the 1950s.",
            "options": [
              "they were",
              "were they",
              "did they",
              "they did"
            ],
            "answer": 2,
            "explainFa": "پس از حرف ربط منفی **nor** در ابتدای جملهٔ دوم، جای فعل و فاعل عوض می‌شود (**were they**). (برگرفته از ساختار دقیق پسیج ۳ کنکور ۱۴۰۳: *Nor were these recognized anomalies...*). گزینهٔ ۳ (`did they`) غلط است چون جمله به فعل ربطی «بودند» (`were`) نیاز دارد و فعل اصلی دیگری بعد از جای خالی نیامده است."
          }
        ]
      },
      {
        "id": "subj-sub-so-too",
        "titleFa": "۳. وارونگی تشبیهی و مقایسه‌ای در متون علوم شناختی (Just as ..., so too do ...)",
        "explainFa": "در پسیج‌های علوم شناختی بارها دو سیستم را با هم مقایسه می‌کنند (مثلاً مغز و کامپیوتر، یا زبان گفتاری و زبان اشاره). الگوی محبوب نویسندگان این است:\n`Just as + [جملهٔ اول], so (too) + [فعل کمکی + فاعل + فعل اصلی]`\nیعنی: «دقیقاً همان‌طور که [پدیدهٔ الف چنین می‌کند]، به همان ترتیب نیز [پدیدهٔ ب چنان می‌کند]». اینجا بعد از `so` یا `so too` (و گاهی بعد از `as` تشبیهی مثل `, as do adults`)، فعل کمکی جلوتر از فاعل می‌آید و باید از نظر زمان و مفرد/جمع با فاعلِ جدید مطابقت داشته باشد!",
        "formulaEn": "Just as + S1 + V1 ..., so (too) + do/does/did/can/are + S2 + V2\nChildren acquire native phonology effortlessly, as + do + deaf infants exposed to sign language.",
        "tests": [
          {
            "stemEn": "Just as physical exercise strengthens cardiovascular endurance, so too ________ targeted cognitive cross-training enhance neural plasticity.",
            "options": [
              "it can",
              "can",
              "that can",
              "is"
            ],
            "answer": 2,
            "explainFa": "در الگوی تشبیهی **Just as ..., so too ...**، پس از `so too` فعل کمکی جلوتر از فاعل (`targeted cognitive cross-training`) می‌آید و سپس فعل پایهٔ `enhance` قرار می‌گیرد: `so too + can + [Subject] + enhance`."
          },
          {
            "stemEn": "Damage to Broca’s area disrupts fluent speech production in spoken languages, as ________ analogous left-hemisphere lesions in signers.",
            "options": [
              "disrupt",
              "does",
              "do",
              "are"
            ],
            "answer": 3,
            "explainFa": "در بخش دوم، فاعلِ پس از جای خالی عبارت جمعِ `analogous left-hemisphere lesions` است و ما به فعل کمکی جانشین برای فعل زمان حال سادهٔ `disrupts` نیاز داریم؛ چون `lesions` جمع است، **do** صحیح است (`as do analogous ... lesions`)."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1393,
        "sectionId": "1393-passage-2",
        "qNum": 20,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۳ · پسیج ۲ سوال ۲۰",
        "stemEn": "Passage sentence: “<u>Just as</u> the auditory-vocal languages use combinations of a small number of basic sounds, or phonemes, as they are called, to generate meaningful language, so too, do the visual-gestural languages of the deaf make use of a relatively small number of basic movement combinations for communications.”\nThe phrase “Just as” in this sentence is used for ________.",
        "options": [
          "contrast",
          "emphasis on similarity",
          "exemplification",
          "change of topic"
        ],
        "answer": 2,
        "explainFa": "ساختار هم‌پایه و وارونه‌ساز **Just as X ..., so too, do Y ...** («همان‌گونه که زبان‌های گفتاری از ترکیب شمار اندکی واج استفاده می‌کنند، به همان صورت نیز زبان‌های اشاره‌ای ناشنوایان از ترکیب حرکات پایه بهره می‌برند») دقیقاً برای **تأکید بر شباهت ساختاری (emphasis on similarity)** میان دو نظام زبانی به کار می‌رود."
      },
      {
        "sourceLabelFa": "تست جامع شبیه‌ساز کلوز ارشد (مبتنی بر الگوی کلوز ۱۴۰۴ و پسیج ۱۴۰۳)",
        "stemEn": "Strict clinical regulations require that every experimental drug ________ tested in double-blind trials; rarely ________ regulatory approval without such rigorous evidence.",
        "options": [
          "is / a new treatment receives",
          "be / does a new treatment receive",
          "be / a new treatment receives",
          "was / did a new treatment received"
        ],
        "answer": 2,
        "explainFa": "این تست هر دو شاه‌کلید درس را هم‌زمان می‌سنجد:\n۱) در نیمهٔ اول، بعد از **require that** وجه التزامی مجهول داریم ← بدون توجه به مفرد بودن `every experimental drug` باید **be** (`be tested`) بیاید (حذف گزینه‌های ۱ و ۴).\n۲) در نیمهٔ دوم، قید منفی **rarely** در ابتدای جمله پس از نقطه‌ویرگول نشسته است ← باید وارونگی (`does + فاعل + فعل ساده`) رخ دهد: **does a new treatment receive** (گزینهٔ ۲)."
      }
    ],
    "relatedIds": [
      "grammar-conditionals-comparisons",
      "grammar-parallelism-and-clauses",
      "grammar-noun-clauses"
    ]
  },
  {
    "id": "grammar-conditionals-comparisons",
    "stepOrder": 12,
    "chapterNum": 3,
    "chapterTitleFa": "فصل ۳: ساختارهای ظریف و تله‌خیز کنکور ارشد",
    "category": "grammar",
    "categoryLabelFa": "گرامر کلوز تست",
    "titleFa": "جملات شرطی، شرطی‌های بدون if، و ساختارهای مقایسه‌ای پیشرفته (that of / those of / the more)",
    "teaserFa": "تسلط کامل بر شرطی‌های استاندارد و بدون if (ساختار Were / Had / Should) به همراه مقایسه‌های ظریف علمی (that of / those of و the more).",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 8,
    "frequencyTextFa": "تکرار در ۸ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1396,
      1395,
      1393
    ],
    "conceptIds": [
      "inversion",
      "subjunctive",
      "parallelism",
      "antecedent",
      "subordinating-conjunction"
    ],
    "simpleIntroFa": "در متون استدلالی علوم شناختی، نویسنده مدام دو کار انجام می‌دهد: یا «فرض و شرط» می‌گذارد (اگر این ناحیهٔ مغزی آسیب ببیند چه می‌شود؟) و یا دو پدیده را با هم «مقایسهٔ دقیق» می‌کند (ظرفیت حافظهٔ کاری بزرگسالان در برابر کودکان).\nدر بخش اول این درس، [[subordinating-conjunction|حروف ربط شرط]] (`if, even if, unless`) و فرمِ بسیار شیکِ **حذف `if`** با [[inversion|وارونگی فاعل و فعل]] (`Were / Had / Should`) را یاد می‌گیریم.\nدر بخش دوم، سراغ یکی از پرتکرارترین ساختارهای مقایسه‌ای آکادمیک می‌رویم که بر پایهٔ [[parallelism|توازی دستوری]] و [[antecedent|مرجع ضمیر]] کار می‌کند: استفاده از **`that of`** (برای اسم مفرد) و **`those of`** (برای اسم جمع) و ساختار تناسبی **`the more ..., the more ...`**!",
    "formulaEn": "1) Cond Type 2: If + S + past (were), S + would/could + V   |  Inverted: Were + S + (to V / Noun) ...\n2) Cond Type 3: If + S + had + p.p., S + would have + p.p.  |  Inverted: Had + S + p.p. ...\n3) Comparison:  [Singular Noun] of A ... than THAT OF B     |  [Plural Nouns] of A ... than THOSE OF B\n4) Correlative: The + comparative + S + V, the + comparative + S + V",
    "trapFa": "مقایسهٔ ناقص در انگلیسی علمی (مثلاً مقایسه کردن «حافظهٔ انسان» با خودِ «شامپانزه» به‌جای «حافظهٔ شامپانزه = that of a chimpanzee») یا اشتباه گرفتن مفرد «that of» با جمع «those of»!",
    "subConcepts": [
      {
        "id": "cond-sub-types",
        "titleFa": "۱. هماهنگی زمان در شرطی‌ها و کلیدواژه‌های شرط (if / even if / unless / provided that)",
        "explainFa": "بیایید سه نوع شرطی و حروف ربطِ هم‌خانوادهٔ آن‌ها را بدون پیچیدگی مرور کنیم:\n• **شرطی نوع ۱ (واقعی/علمی):** `If + حال ساده ، حال ساده یا will/can/may + فعل ساده` (مثلاً کلوز تست ۱۳۹۶: *if I witness a traffic accident ..., I am much more likely to...*).\n• **شرطی نوع ۲ (خلاف واقع در زمان حال / فرضی):** `If + گذشتهٔ ساده (برای همهٔ اشخاص were!) ، would/could/might + فعل ساده` (مثل جملهٔ آخر پسیج ۳ کنکور ۱۴۰۵: *It would be unfortunate if this were the only frame of reference*).\n• **شرطی نوع ۳ (خلاف واقع در گذشته — حسرت یا تحلیل گذشته):** `If + had + p.p. ، would/could/might + have + p.p.`.\n• **خانوادهٔ شرط در کلوز تست:**\n  - `even if` = حتی اگر (تضاد فرضی — پاسخ کلوز تست کنکور ۱۳۹۶ سوال ۱۲!)\n  - `unless` = مگر اینکه (`= if ... not`؛ پس فعلِ خودِ جملهٔ `unless` مثبت می‌آید!)\n  - `provided (that) / as long as` = به شرطِ اینکه.",
        "formulaEn": "Type 1: If + Present, will/can/Present\nType 2: If + Past (were), would/could + Base Verb\nType 3: If + had + p.p., would/could + have + p.p.\nunless = if ... not  |  even if = حتی اگر",
        "tests": [
          {
            "stemEn": "It would be deeply misleading if cognitive neuroscience ________ human consciousness solely to isolated single-neuron firing.",
            "options": [
              "reduces",
              "reduced",
              "will reduce",
              "has reduced"
            ],
            "answer": 2,
            "explainFa": "در جملهٔ اصلی ساختار **It would be...** (شرطی نوع دوم، دقیقاً مشابه پسیج ۳ کنکور ۱۴۰۵) آمده است؛ پس در جملهٔ پیروِ **if** باید از زمان گذشتهٔ ساده (**reduced**) استفاده کنیم."
          },
          {
            "stemEn": "Sensory information fades from iconic memory within fractions of a second ________ selective attention actively transfers it into working memory.",
            "options": [
              "unless",
              "even",
              "despite",
              "otherwise"
            ],
            "answer": 1,
            "explainFa": "معنای منطقی جمله: اطلاعات حسی در کسری از ثانیه محو می‌شود **مگر اینکه (unless)** توجه انتخابی آن را به حافظهٔ کاری منتقل کند. بعد از `unless` جملهٔ کامل و فعل مثبت (`transfers`) می‌آید. (`despite` حرف اضافه است و جمله نمی‌گیرد؛ `otherwise` قید است و نیاز به نقطه‌ویرگول دارد)."
          }
        ]
      },
      {
        "id": "cond-sub-omitted-if",
        "titleFa": "۲. شرطی‌های فشردهٔ بدون if با وارونگی (Were / Had / Should در ابتدای جمله)",
        "explainFa": "در متون سطح بالای علمی، نویسنده گاهی کلمهٔ `if` را حذف می‌کند و به‌جایش فعل کمکی شرط (`Should`, `Were`, `Had`) را به **اولِ جمله** پرتاب می‌کند! هر وقت در ابتدای جمله‌ای که علامت سؤال ندارد `Were`، `Had` یا `Should` دیدید، در ذهن خودتان ترجمه کنید «اگر...»:\n۱) **شرطی نوع ۱ رسمی:** `Should + فاعل + فعل ساده` (= `If + S + should + V`: اگر احیاناً...)\n۲) **شرطی نوع ۲ رسمی:** `Were + فاعل + صفت/اسم` یا `Were + فاعل + to + فعل ساده` (= `If + S + were...`: اگر چنین می‌بود...)\n۳) **شرطی نوع ۳ رسمی:** `Had + فاعل + p.p.` (= `If + S + had + p.p.`: اگر چنین شده بود...؛ در منفی هم `not` بعد از فاعل می‌آید: `Had the patient not received...`!).",
        "formulaEn": "Should + S + Base Verb ...  =  If + S + should + Base Verb ...\nWere + S + (to + Base Verb / Noun) ...  =  If + S + were ...\nHad + S + (not) + p.p. ...  =  If + S + had (not) + p.p. ...",
        "tests": [
          {
            "stemEn": "________ damaged bilaterally, the patient would lose the ability to consolidate new declarative memories while retaining old childhood memories.",
            "options": [
              "If the hippocampus is",
              "Were the hippocampus to be",
              "Had the hippocampus",
              "Should the hippocampus"
            ],
            "answer": 2,
            "explainFa": "بخش دوم جمله دارای **would lose** (شرطی نوع دوم) است. گزینهٔ ۱ (`is` = نوع اول) و گزینهٔ ۴ (`Should` = نوع اول) رد می‌شوند. گزینهٔ ۳ (`Had` بدون `been`) ناقص است. گزینهٔ ۲ (**Were the hippocampus to be [damaged]** = `If the hippocampus were damaged`) فرمِ وارونهٔ کاملاً استاندارد شرطی نوع دوم است."
          },
          {
            "stemEn": "________ Phineas Gage’s frontal lobe injury not been documented in 1848, early neurology might have taken decades longer to link personality to prefrontal cortex function.",
            "options": [
              "If",
              "Were",
              "Had",
              "Should"
            ],
            "answer": 3,
            "explainFa": "بخش دوم دارای `might have taken` (شرطی نوع سوم) است و در بخش اول عبارت `... injury not been documented` (یعنی `p.p.`) داریم؛ بنابراین با قرار دادن **Had** در ابتدای جمله (`Had X not been documented` = `If X had not been documented`) شرطی نوع سوم بدون `if` کامل می‌شود."
          }
        ]
      },
      {
        "id": "cond-sub-comparisons",
        "titleFa": "۳. ساختارهای مقایسه‌ای پیشرفته: ضمایر جانشین (that of / those of) و تناسب (the more..., the more)",
        "explainFa": "دو ساختار مقایسه‌ای در کنکور ارشد فوق‌العاده کلیدی هستند:\nالف) **مقایسهٔ هم‌تراز با `that of` و `those of` (و توازیِ حرف اضافه بعد از `than`):** در انگلیسی علمی حق نداریم «قشر پیش‌پیشانیِ انسان» را با «میمون» مقایسه کنیم! باید آن را با «قشر پیش‌پیشانیِ میمون» مقایسه کنیم. برای اینکه اسمِ اول را تکرار نکنیم:\n• اگر اسمِ مورد مقایسه **مفرد یا غیرقابل‌شمارش** باشد ← **`that of`** می‌آوریم (`the cortex of humans is larger than that of other primates`).\n• اگر اسمِ مورد مقایسه **جمع** باشد ← **`those of`** می‌آوریم (`the goals of cognitive neuropsychology are identical with those of cognitive psychology` — پسیج ۳ کنکور ۱۴۰۴ سوال ۲۴!).\n• همچنین اگر قبل از بخش اول مقایسه حرف اضافه داریم (`owes more TO X`)، بعد از `than` هم باید همان حرف اضافه تکرار شود (`than TO Y` — کلوز تست کنکور ۱۴۰۱ سوال ۱۵!).\n\nب) **مقایسهٔ تناسبی دوطرفه (`هرچه بیشتر...، بیشتر...`):**\n`The + صفت/قید تفضیلی + فاعل + فعل , the + صفت/قید تفضیلی + فاعل + فعل`\nمثال: *The deeper a word is processed semantically, the more durably it is encoded in memory.*",
        "formulaEn": "Singular Head Noun ... than / as + THAT OF + Noun\nPlural Head Nouns  ... than / with + THOSE OF + Noun\nmore + [Prep + X] + than + [Prep + Y]\nThe + more/-er + S1 + V1, the + more/-er + S2 + V2",
        "tests": [
          {
            "stemEn": "Empirical studies show that the syntactic complexity of sign languages is fully comparable to ________ spoken languages.",
            "options": [
              "those of",
              "that of",
              "which in",
              "them in"
            ],
            "answer": 2,
            "explainFa": "چه چیزی با چه چیزی مقایسه شده است؟ هستهٔ گروه اسمی اول **the syntactic complexity** (پیچیدگی نحوی — **اسم مفرد**) است! برای جلوگیری از تکرار اسم مفرد `complexity` قبل از `spoken languages`، حتماً باید از **that of** استفاده کنیم (`comparable to that of spoken languages`)."
          },
          {
            "stemEn": "According to levels-of-processing theory, the more deeply learners elaborate on the meaning of new words, ________ they recall them on delayed tests.",
            "options": [
              "more accurately",
              "the more accurately",
              "most accurately",
              "they more accurately"
            ],
            "answer": 2,
            "explainFa": "در ساختار تناسبی دوطرفه (`هرچه عمیق‌تر...، دقیق‌تر...`)، هر دو نیمهٔ جمله باید با **The + صفت/قید تفضیلی** شروع شوند: `The more deeply S1 + V1, the more accurately S2 + V2`."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1401,
        "sectionId": "1401-cloze",
        "qNum": 15,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۱ · کلوز تست سوال ۱۵",
        "stemEn": "Since the 1960s, however, with the ascent of thinkers like Noam Chomsky, and a host of cognitive scientists, the consensus has been that linguistic differences don’t really matter, that language is a universal human trait, and that our ability to talk to one another owes more to our shared genetics ________.",
        "options": [
          "and our cultures vary",
          "than to our varying cultures",
          "than our cultures that vary",
          "as to our varying cultures"
        ],
        "answer": 2,
        "explainFa": "دو قانونِ این درس هم‌زمان جواب را فریاد می‌زنند:\n۱) واژهٔ مقایسه‌ای **more** حتماً با **than** جفت می‌شود (حذف گزینه‌های ۱ و ۴).\n۲) طبق [[parallelism|توازی در مقایسه]]، چون بعد از `owes more` ساختارِ `حرف اضافهٔ to + صفت ملکی our + صفت + اسم` (`to our shared genetics`) آمده است، بعد از `than` نیز دقیقاً باید حرف اضافهٔ **to** تکرار شود: **than to our varying cultures** (گزینهٔ ۲)."
      },
      {
        "year": 1396,
        "sectionId": "1396-cloze",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۶ · کلوز تست سوال ۱۲",
        "stemEn": "For example, if I witness a traffic accident and I am later asked whether the car stopped before or after the tree, I am much more likely to “insert” a tree into my memory of the scene, ________ no tree was actually present.",
        "options": [
          "even then",
          "so even",
          "as if even",
          "even if"
        ],
        "answer": 4,
        "explainFa": "بعد از جای خالی یک جملهٔ کامل (`no tree was actually present`) قرار دارد و از نظر معنایی می‌گوید: «احتمال زیادی دارد که درختی را وارد خاطره‌ام از صحنه کنم، **حتی اگر (even if)** در واقعیت هیچ درختی آنجا نبوده باشد!». `even then` قید است نه حرف ربط، و `so even` / `as if even` از نظر دستوری و معنایی نادرست‌اند."
      }
    ],
    "relatedIds": [
      "grammar-subjunctive-inversion",
      "grammar-parallelism-and-clauses",
      "reading-pronoun-reference"
    ]
  },
  {
    "id": "reading-detail-paraphrase",
    "stepOrder": 13,
    "chapterNum": 4,
    "chapterTitleFa": "فصل ۴: تکنیک‌های گام‌به‌گام درک مطلب (پسیج‌های علوم شناختی)",
    "category": "reading",
    "categoryLabelFa": "تکنیک‌های درک مطلب",
    "titleFa": "تکنیک پارافریزخوانی در سوالات جزئیات (According to paragraph X...)",
    "teaserFa": "فرمول ۳ مرحله‌ای شکار کلمهٔ لنگر در پاراگراف و تشخیص بازنویسی هم‌معنی (Paraphrase) از تلهٔ کلاژ واژگانی طراحان سنجش.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 13,
    "frequencyTextFa": "۴ تا ۷ سوال در هر کنکور (تمامی ۱۳ دوره)",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "paraphrase",
      "distractor",
      "conjunctive-adverb",
      "semantic-polarity"
    ],
    "simpleIntroFa": "خوش‌خبرترین آمار کنکور ارشد علوم شناختی این است: حدود **۴۰ تا ۵۰ درصدِ کل سوالات پسیج** از نوعِ سرراستِ `According to paragraph X...` هستند که حتی آدرسِ دقیق پاراگراف را به شما می‌دهند! پس چرا داوطلبان در آن غلط می‌زنند؟ چون در متن دنبال «کپیِ عینِ کلماتِ گزینه» می‌گردند!\nقانون طلایی سازمان سنجش این است: **گزینهٔ صحیح تقریباً همیشه [[paraphrase|بازنویسی هم‌معنی (Paraphrase)]] جملهٔ متن است**، در حالی که گزینه‌ای که کلمات پررنگِ متن را عیناً کپی کرده اما یک قید یا رابطه را دستکاری کرده، [[distractor|دامِ انحرافی طراح]] است! به علاوه، اگر در محدودهٔ جواب یک [[conjunctive-adverb|قید چرخشی و تضاد]] مثل `however` دیدید، شک نکنید که جواب دقیقاً **بعد از `however`** خوابیده است.",
    "formulaEn": "Step 1: Scan paragraph X for the Anchor Word (unique noun/term in question stem).\nStep 2: Read the 2-sentence window around it (watch closely for HOWEVER / BUT / YET / RATHER!).\nStep 3: Pick the PARAPHRASE (synonym match) & eliminate Verbatim Collages + Extreme Modifiers (always/only/never).",
    "trapFa": "فریب خوردن از «کلاژ واژگانی»: گزینه‌ای که ۳ کلمهٔ بسیار آشنا از متن را کنار هم چیده اما جای علت و معلول یا قید «اولیه (initial)» و «نهایی (finally)» را عوض کرده است!",
    "subConcepts": [
      {
        "id": "detail-sub-anchor",
        "titleFa": "۱. شکار «کلمهٔ لنگر (Anchor Word)» و قانون طلایی قیدهای چرخشی (however / yet)",
        "explainFa": "برای حل سوالات `According to paragraph 2...` هرگز کل پاراگراف را از اول بی‌هدف نخوانید! ابتدا در صورتِ سوال یک **کلمهٔ خاص و متمایز (Anchor Word)** پیدا کنید (مثلاً `tuning the model` در ۱۴۰۵ یا `aestheticians' tendency` در ۱۴۰۴). چشم‌تان را مثل اسکنر روی پاراگراف بچرخانید تا آن کلمه یا هم‌خانواده‌اش را پیدا کنید.\nحالا فقط **۱ جمله قبل تا ۱ جمله بعد از آن** را با دقتِ میکروسکوپی بخوانید! اگر در جملهٔ دوم واژه‌هایی مثل **`however`، `but`، `yet`، `nevertheless` یا `rather`** دیدید، آژیر قرمز را روشن کنید: طراح ۹۰٪ مواقع سوال را از **نتیجهٔ واقعیِ بعد از `however`** طرح کرده است، و بخشِ قبل از `however` را تبدیل به گزینهٔ انحرافی می‌کند!",
        "formulaEn": "Question Stem → Extract Anchor Word → Locate in Paragraph X → Check sentence AFTER 'however / yet / but'!",
        "tests": [
          {
            "stemEn": "Passage excerpt: “Initial neuroimaging studies suggested that Broca’s area is exclusively dedicated to speech production. Subsequent high-resolution fMRI experiments, however, revealed that it also participates in domain-general hierarchical sequencing.”\nAccording to the excerpt, recent fMRI research indicates that Broca’s area ________.",
            "options": [
              "is exclusively responsible for producing spoken words",
              "plays a role in broader sequential processing beyond speech alone",
              "has been shown to be unrelated to speech production",
              "was first discovered through high-resolution fMRI"
            ],
            "answer": 2,
            "explainFa": "بخشِ قبل از **however** دیدگاهِ قدیمی (`exclusively dedicated to speech`) است که عیناً در دامِ گزینهٔ ۱ تکرار شده! جملهٔ بعد از `however` حقیقتِ جدید را بیان می‌کند: `participates in domain-general hierarchical sequencing` که پارافریز دقیقِ گزینهٔ ۲ است."
          },
          {
            "stemEn": "Passage excerpt: “Many educators assumed that rereading textbooks builds durable memory. Yet controlled cognitive experiments consistently show that active retrieval practice yields far superior long-term retention.”\nAccording to the excerpt, controlled cognitive experiments demonstrate that ________.",
            "options": [
              "rereading textbooks is the most durable study technique",
              "testing oneself actively produces much stronger lasting memory than passive review",
              "educators designed the first retrieval practice experiments",
              "long-term retention cannot be measured in laboratory settings"
            ],
            "answer": 2,
            "explainFa": "کلمهٔ چرخشی **Yet** («با این حال») باور رایج جملهٔ اول را رد می‌کند و نتیجهٔ آزمایش‌ها را بیان می‌کند: `active retrieval practice` = `testing oneself actively` و `superior long-term retention` = `stronger lasting memory` (گزینهٔ ۲)."
          }
        ]
      },
      {
        "id": "detail-sub-paraphrase",
        "titleFa": "۲. تشخیص بازنویسی هم‌معنی (Paraphrase) در برابر تلهٔ کپی واژگانی (Verbatim Collage)",
        "explainFa": "وقتی بین دو گزینه شک کردید، این جدول طلایی را به یاد بیاورید:\n• **نحوهٔ ساخت گزینهٔ درست توسط طراح سنجش:** تغییر واژگان به مترادف‌های علمی + حفظِ ۱۰۰ درصدیِ [[semantic-polarity|بار مثبت/منفی]] و جهتِ منطقی جمله! مثلاً:\n  - `sheer amount of research` (۱۴۰۴) ⇄ `the quantity of investigations`\n  - `astoundingly ... scant engagement` (۱۴۰۵) ⇄ `astoundingly ... has not been able to engage as much as it ought to`\n  - `produced disenchantment` (۱۴۰۵) ⇄ `unsuccessful in practice`\n• **نحوهٔ ساخت [[distractor|گزینهٔ انحرافی کلاژ]]:** برداشتن ۳ کلمهٔ چشم‌نواز از خودِ متن و دستکاریِ کوچکِ یک فعل یا قید! پس هر گزینه‌ای که «بیش از حد شبیه کلمات روتینِ متن» بود را نه اینکه سریع بزنید، بلکه **با سوءظنِ کامل کلمه‌به‌کلمه راستی‌آزمایی کنید**!",
        "formulaEn": "Exact words from text + twisted relation/tense = TRAP!\nFresh synonyms + identical logical truth = CORRECT PARAPHRASE!",
        "tests": [
          {
            "stemEn": "Passage excerpt: “Notwithstanding the difference in sources of evidence—neurological patients versus healthy university students—cognitive neuropsychology may still be regarded as a subdivision of cognitive psychology.”\nAccording to the excerpt, how does cognitive neuropsychology relate to cognitive psychology?",
            "options": [
              "Both fields rely primarily on healthy university students rather than neurological patients.",
              "Despite using different types of empirical data, it can generally be considered a branch of cognitive psychology.",
              "Differences in sources of evidence have completely separated the two disciplines.",
              "Cognitive psychology is a minor subdivision of clinical neurology."
            ],
            "answer": 2,
            "explainFa": "ببینید گزینهٔ ۲ چقدر تمیز پارافریز کرده است: `Notwithstanding the difference in sources of evidence` ⇄ `Despite using different types of empirical data` و `subdivision` ⇄ `branch`! (برگرفته از پسیج ۳ کنکور ۱۴۰۴ سوال ۲۲)."
          },
          {
            "stemEn": "Passage excerpt: “Such everyday life difficulties in recalling someone’s name can be very uncomfortable for the person who is unable to retrieve the name, but also for the person whose name is not recalled.”\nAccording to the excerpt, name-recall failures ________.",
            "options": [
              "only embarrass the speaker who forgets the name",
              "can create mutually unpleasant situations for both speaker and listener",
              "occur because speakers are uncomfortable in everyday social life",
              "rarely affect the person whose name is forgotten"
            ],
            "answer": 2,
            "explainFa": "عبارت متن می‌گوید «هم برای کسی که نام یادش نمی‌آید ناخوشایند است و هم برای کسی که نامش فراموش شده»؛ در کنکور ۱۴۰۵ سوال ۱۶ طراح این دو خط را به عبارتِ درخشانِ **mutually irritating / unpleasant situations for both the addressor and the addressee** پارافریز کرده است!"
          }
        ]
      },
      {
        "id": "detail-sub-extremes",
        "titleFa": "۳. فیلتر ضدگلولهٔ قیدهای مطلق و افراطی (always / never / only / all / completely)",
        "explainFa": "در زبانِ علم (و مخصوصاً علوم شناختی که با احتمال و پیچیدگی سر و کار دارد)، دانشمندان با احتیاط حرف می‌زنند: `often, generally, in part, may, tend to, some`. به همین دلیل، وقتی در گزینه‌های ریدینگ کلماتِ **مطلق و صددرصدی** می‌بینید — مثل **`always, never, only, solely, all, none, completely, impossible, entirely`** — ۹۵٪ مواقع آن گزینه **غلط** است، مگر اینکه خودِ نویسنده در متن دقیقاً معادلِ همان قید مطلق را به کار برده باشد! حذف فوری گزینه‌های افراطی سرعت و دقت شما را دو برابر می‌کند.",
        "formulaEn": "Red-Flag Extreme Words in Options:  ONLY | SOLELY | ALWAYS | NEVER | ALL | COMPLETELY | IMPOSSIBLE\nRule: Reject immediately UNLESS the passage explicitly states that exact absolute!",
        "tests": [
          {
            "stemEn": "Passage excerpt: “Moreover, some philosophers may regard our aesthetic activities as particularly illuminating examples of the way our minds work.”\nAccording to the passage, for a number of philosophers, aesthetic activities are ________.",
            "options": [
              "revealing in terms of how the human mind works",
              "the only valid method for studying general cognition",
              "always connected to evolutionary survival pressures",
              "completely unrelated to psychological experiments"
            ],
            "answer": 1,
            "explainFa": "گزینه‌های ۲ (`the only`)، ۳ (`always`) و ۴ (`completely unrelated`) همگی دام‌های قید مطلق‌اند! در حالی که صفت **illuminating** (روشنگر) در متن دقیقاً به **revealing** (آشکارکنندهٔ نحوهٔ کارکرد ذهن) در گزینهٔ ۱ پارافریز شده است (کنکور ۱۴۰۴ سوال ۱۸)."
          },
          {
            "stemEn": "Passage excerpt: “Language play a secondary role in color cognition, while most facts about color vocabulary are shaped by the human visual system.”\nWhich statement is supported by the excerpt?",
            "options": [
              "Language has zero influence of any kind on human color cognition.",
              "Color cognition is governed solely by cultural vocabulary.",
              "Biological properties of human vision largely determine color categorization, with language playing a minor part.",
              "All languages divide the color spectrum in completely identical ways."
            ],
            "answer": 3,
            "explainFa": "گزینه‌های ۱ (`zero influence`)، ۲ (`solely`) و ۴ (`All ... completely identical`) با مطلق‌سازیِ بی‌مجوز متن را تحریف کرده‌اند؛ گزینهٔ ۳ با `largely` (= `most facts`) و `minor part` (= `secondary role`) کاملاً وفادار به متن است."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-1",
        "qNum": 14,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۱ سوال ۱۴",
        "stemEn": "Passage excerpt (Paragraph 2): “Tuning the model could be achieved then using the deluge of empirical data, due to the ever-improving experimental techniques of neuroscience. Trying to put this idea into practice, however, has generally produced disenchantment after high initial hopes and hype.”\nAccording to paragraph 2, tuning the developed model via the use of empirical data has ________.",
        "options": [
          "finally resulted in high hopes and hype",
          "ultimately become an operational reality",
          "been generally unsuccessful in practice",
          "constantly improved neuroscientific techniques"
        ],
        "answer": 3,
        "explainFa": "شاهکارِ تمام تکنیک‌های این درس در یک سوال واقعی!\n۱) کلمهٔ لنگر `Tuning the model` ما را به دو خط آخر پاراگراف ۲ می‌برد.\n۲) کلمهٔ چرخشی **however** می‌گوید جواب در جملهٔ آخر است: `produced disenchantment` (سرخوردگی و ناامیدی به بار آورده است) ← پارافریز دقیقِ **been generally unsuccessful in practice** (گزینهٔ ۳)!\n۳) دام گزینهٔ ۱ را ببینید: عینِ عبارت `high hopes and hype` را آورده اما `initial` (اولیه) را به `finally` (در نهایت) تحریف کرده است!"
      },
      {
        "year": 1404,
        "sectionId": "1404-passage-2",
        "qNum": 16,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۴ · پسیج ۲ سوال ۱۶",
        "stemEn": "Passage excerpt (Paragraph 1): “This is symptomatic of a growing tendency for aestheticians to pay attention to experimental data; partly motivated by a desire to justify armchair theorizing and partly because the sheer amount of relevant research being conducted by psychologists and neuroscientists demands our attention.”\nAccording to paragraph 1, the aestheticians’ tendency to pay attention to experimental data is in part due to ________.",
        "options": [
          "the number of philosophers working on the aesthetics of music",
          "the quantity of investigations by psychologists and neuroscientists",
          "the philosophers’ desire to condemn and avoid armchair theorizing",
          "their inability to approach long-standing philosophical debates in any other way"
        ],
        "answer": 2,
        "explainFa": "عبارت `in part due to` در صورت سوال مستقیماً به `partly because...` در متن قفل می‌شود: `the sheer amount of relevant research being conducted by psychologists and neuroscientists`. حالا پارافریزِ مو‌به‌موی گزینهٔ ۲ را ببینید: `sheer amount` ⇄ **the quantity** و `research` ⇄ **investigations**! (در گزینهٔ ۳ نیز متن گفته `justify armchair theorizing` یعنی توجیه کردن، نه `condemn` یعنی محکوم کردن!)."
      }
    ],
    "relatedIds": [
      "reading-except-and-word-scan",
      "reading-vocab-in-context",
      "grammar-connectors-discourse"
    ]
  },
  {
    "id": "reading-except-and-word-scan",
    "stepOrder": 14,
    "chapterNum": 4,
    "chapterTitleFa": "فصل ۴: تکنیک‌های گام‌به‌گام درک مطلب (پسیج‌های علوم شناختی)",
    "category": "reading",
    "categoryLabelFa": "تکنیک‌های درک مطلب",
    "titleFa": "تکنیک حل سریع سوالات منفی (EXCEPT / NOT true) و تیپ جدید اسکن واژه در متن",
    "teaserFa": "کسب نمرهٔ تضمینی زیر ۳۰ ثانیه در تیپ جدید اسکن واژه (کنکورهای ۱۴۰۴ و ۱۴۰۵) و تکنیک حذف ۳ به ۱ در سوالات NOT true.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 13,
    "frequencyTextFa": "۲ تا ۴ سوال در هر کنکور (تمامی ۱۳ دوره)",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "distractor",
      "paraphrase",
      "semantic-polarity"
    ],
    "simpleIntroFa": "در هر دفترچهٔ کنکور ارشد علوم شناختی بین ۲ تا ۴ سوال منفی با کلمات بزرگِ **`EXCEPT`** یا **`NOT`** وجود دارد. در این سوالات قواعد بازی برعکس می‌شود: **۳ گزینه در متن وجود دارند (و بنابراین غلط‌اند!)، و ۱ گزینه که یا در متن نیست و یا خلافِ متن است، پاسخ صحیح شماست!**\nخبر فوق‌العاده برای داوطلبان کنکورهای جدید این است که در کنکورهای **۱۴۰۴ و ۱۴۰۵** یک تیپِ بسیار شیرین و سریع اضافه شده است: *«همهٔ کلمات زیر عیناً در متن آمده‌اند به‌جز...»* که بدون نیاز به ترجمهٔ عمیق، فقط با اسکن چشمی در ۲۵ ثانیه حل می‌شود! در کنار آن، برای تیپ‌های فهرستی و تیپ مفهومیِ `NOT true` با ترکیبِ [[paraphrase|تطبیق پارافریز]] و شکار [[distractor|تناقض‌های ادعایی]] مثل ادعای «توافق همگانی (`consensus`)»، هیچ سوال منفی‌ای از دستتان درنمی‌رود.",
    "formulaEn": "1) Word-Scan EXCEPT (1404–1405): Scan text visually for 3 exact words → pick the 1 missing word (<30s)!\n2) List EXCEPT: Find the list sentence ('such as / including') → check off 3 items → pick the intruder.\n3) NOT True: Test bold/consensus/extreme claims first → spot direct contradiction with text!",
    "trapFa": "۱) فراموش کردن منفی بودنِ سوال در وسط خواندن گزینه‌ها و زدنِ اولین گزینهٔ «درست»! ۲) در تیپ اسکن واژه، فریبِ شباهت دیداری یا معنایی را خوردن (مثلاً دیدن «organization» در متن و فکر کردن که «institution» هم بوده است!).",
    "subConcepts": [
      {
        "id": "except-sub-wordscan",
        "titleFa": "۱. تیپ جدید و جایزه‌دار کنکور ۱۴۰۴ و ۱۴۰۵: اسکن چشمی واژه (Words mentioned EXCEPT)",
        "explainFa": "در سوال ۱۳ کنکور ۱۴۰۴ و سوال ۱۳ کنکور ۱۴۰۵، صورت سوال دقیقاً این بوده است:\n`All of the following words are mentioned in the passage EXCEPT ________.`\nچطور در کمتر از ۳۰ ثانیه و با دقت ۱۰۰٪ حلش کنیم؟\n۱) اصلاً دنبال «معنی» نگردید؛ شما دنبال **املای دقیقِ کلمه** در متن هستید!\n۲) کوتاه‌ترین یا متمایزترین کلمهٔ بین ۴ گزینه را بردارید و خطوطِ پاراگراف ۱ و بعد پاراگراف ۲ را به صورت زیگزاگی اسکن کنید؛ به محض دیدن هر کلمه، روی آن گزینه خط بزنید.\n۳) مراقب حقهٔ طراح باشید: گزینهٔ جواب معمولاً یا **هم‌معنیِ یکی از کلمات متن** است (مثلاً در ۱۴۰۵ متن کلمهٔ `organizations` را داشت و جواب `institution` بود!) و یا **هم‌قافیه با پسوندِ `-tion`** است (در ۱۴۰۴ متن `communication` و `appreciation` را داشت ولی `transformation` را نداشت!). پس حروفِ اول کلمه را دقیق چک کنید.",
        "formulaEn": "Visual Scan Protocol: Match exact spelling (first 4 letters!) → Cross out 3 found words → Circle the missing 4th!",
        "tests": [
          {
            "stemEn": "Mini-passage: “Cognitive neuroscience adhered to the broadly interactive model favored by its parent domain, neuroscience, psychology, anthropology, linguistics, and communication, grounded in a clear appreciation of what the brain can do.”\nAll of the following words are mentioned in the passage EXCEPT ________. (Konkoor 1404 Q13)",
            "options": [
              "communication",
              "transformation",
              "anthropology",
              "appreciation"
            ],
            "answer": 2,
            "explainFa": "با یک اسکن چشمی سریع: `anthropology`، `communication` و `appreciation` هر سه عیناً در متن حضور دارند؛ اما با وجود پسوند مشابه `-ation`، واژهٔ **transformation** اصلاً در متن نیامده است! (عینِ سوال ۱۳ کنکور ۱۴۰۴)."
          },
          {
            "stemEn": "Mini-passage: “Neurodiversity refers to variation in human cognitive functioning, including autism, ADHD, dyslexia, dyspraxia, and stuttering, recasting these experiences as manifestations of biodiversity rather than pathologized disorders.”\nAll of the following words are mentioned in the excerpt EXCEPT ________.",
            "options": [
              "variation",
              "dyslexia",
              "recasting",
              "pathology"
            ],
            "answer": 4,
            "explainFa": "دقت در املا! واژه‌های `variation`، `dyslexia` و `recasting` عیناً در متن هستند؛ در متن صفتِ `pathologized` آمده اما اسمِ **pathology** نیامده است — همیشه املای دقیق کلمه را چک کنید."
          }
        ]
      },
      {
        "id": "except-sub-list",
        "titleFa": "۲. تیپ فهرست و مصادیق در متن (All are mentioned as X EXCEPT...)",
        "explainFa": "در بسیاری از دوره‌ها (مثل ۱۳۹۳، ۱۳۹۷، ۱۳۹۸، ۱۳۹۹، ۱۴۰۱، ۱۴۰۲، ۱۴۰۳)، طراح روی یک جملهٔ فهرست‌دارِ متن دست می‌گذارد (جمله‌ای که با `such as`، `including`، `for example` یا کاماهای پشت‌سرهم، ۴ یا ۵ مورد مثل رشته‌های زیرمجموعهٔ علوم شناختی یا کاربردهای عملی را ردیف کرده است). کافی است کلیدواژهٔ صورت سوال (مثلاً `practical applications` یا `disciplines embracing cognitive science`) را در متن پیدا کنید و ۳ مورد را مثل فهرست خرید تیک بزنید؛ گزینه‌ای که بیرونِ فهرست مانده جواب است!",
        "formulaEn": "Locate 'such as / including / a, b, c, and d' in text → Tick 3 matching options → Select the 1 outsider!",
        "tests": [
          {
            "stemEn": "Passage excerpt: “Practical applications of cognitive psychology include designing more efficient educational programs, facilitating recovery from brain injury, and helping elderly patients cope with Alzheimer’s disease.”\nAll of the following are mentioned as practical applications of cognitive psychology EXCEPT ________. (Konkoor 1403 Q13)",
            "options": [
              "predicting genetic risks of memory disorders before birth",
              "facilitating recovery from brain injury",
              "helping people cope with Alzheimer’s disease",
              "designing more efficient educational programs"
            ],
            "answer": 1,
            "explainFa": "گزینه‌های ۲، ۳ و ۴ هر سه مو‌به‌مو در فهرست کاربردهای عملی ذکر شده‌اند؛ اما گزینهٔ ۱ («پیش‌بینی ریسکِ اختلالات حافظه») اصلاً در متن نیامده است و پاسخ صحیح سوال `EXCEPT` است (کنکور ۱۴۰۳ سوال ۱۳)."
          },
          {
            "stemEn": "Passage excerpt: “People make rapid eye movements called saccades about three or four times each second whenever they are reading, viewing pictures, or actively exploring the visual world around them.”\nPeople make saccades three or four times per second during all of the following activities EXCEPT ________. (Konkoor 1401 Q26)",
            "options": [
              "reading",
              "sleeping",
              "viewing pictures",
              "exploring the world"
            ],
            "answer": 2,
            "explainFa": "فهرستِ متن شامل `reading`، `viewing pictures` و `exploring the world` است؛ گزینهٔ **sleeping** در این فهرست نیست و به سادگی زیر ۱۵ ثانیه شکار می‌شود (کنکور ۱۴۰۱ سوال ۲۶)."
          }
        ]
      },
      {
        "id": "except-sub-not-true",
        "titleFa": "۳. تیپ مفهومی «کدام گزینه درست نیست؟» (NOT true) با رادار شکار تناقض",
        "explainFa": "سوال `Which of the following statements is NOT true?` به ظاهر وقت‌گیرترین سوال ریدینگ است چون انگار باید کل متن را برای ۴ گزینه چک کنید. اما یک میان‌بُر حرفه‌ای دارد!\nپیش از آنکه خط‌به‌خط دنبال گزینه‌ها بگردید، اول نگاهی به ۴ گزینه بیندازید و گزینه‌ای را تست کنید که **ادعای سنگین، یکپارچه یا افراطی** دارد — مثلاً:\n• ادعای وجود توافق کامل: *«There is a consensus among psychologists...»* (در حالی که مقالات علمی تقریباً همیشه دربارهٔ اختلاف دیدگاه‌ها و معماهای حل‌نشده‌اند!)\n• ادعای تمرکز انحصاری: *«focuses on observable behavior to the exclusion of internal processes»* (تعریف رفتارگرایی را به نام روان‌شناسی شناختی جا زدن — کنکور ۱۴۰۳ سوال ۱۲!)\n• ادعای یکسانی کامل دو رشته یا دو نظریه.\nدر بیش از ۷۰٪ تست‌های `NOT true` کنکور ارشد، همین گزینهٔ پرمدعا مستقیماً با خط اول یا دوم متن تناقض دارد و در ۲۰ ثانیه حل می‌شود!",
        "formulaEn": "Priority Check in 'NOT true' Qs:\n1) 'There is a consensus...' (when text discusses debate/two views!)\n2) 'to the exclusion of / solely / identical'\n3) Role swap (attributing Behaviorism's trait to Cognitivism!)",
        "tests": [
          {
            "stemEn": "Passage summary: Ulric Neisser coined ‘cognitive psychology’ in 1967 to study internal mental workings—perception, memory, and language—in contrast to behaviorism’s focus on external behavior alone.\nAccording to this passage, all of the following are true EXCEPT that ________. (Konkoor 1403 Q12)",
            "options": [
              "the term cognitive psychology was popularized by Neisser",
              "cognitive psychology examines internal mental processes like memory and perception",
              "cognitive psychology focuses on observable behavior to the exclusion of internal processes",
              "cognitive psychology differs from strict behaviorism in its core subject matter"
            ],
            "answer": 3,
            "explainFa": "حقهٔ کلاسیک جابه‌جایی تعریف! گزینهٔ ۳ ویژگیِ «رفتارگرایی افراطی» (`focuses on observable behavior to the exclusion of internal processes`) را به روان‌شناسی شناختی نسبت داده که دقیقاً ۱۸۰ درجه خلاف متن است؛ پس همین گزینه `NOT true` و جواب صحیح است."
          },
          {
            "stemEn": "Passage excerpt: “Philosophers of music explore subjective musical experience regardless of its origin, whereas cognitive scientists focus on causal mechanisms such as absolute pitch—concerns only tangentially related to philosophers’ interests.”\nWhich statement is NOT true according to the excerpt? (Konkoor 1404 Q19)",
            "options": [
              "Philosophers and cognitive scientists of music do not share identical core concerns.",
              "Causal mechanisms are a central focus in the cognitive science of music.",
              "Topics like absolute pitch are directly at the center of philosophers’ primary interests.",
              "Philosophers examine musical experience independently of how the capacity evolved."
            ],
            "answer": 3,
            "explainFa": "متن تصریح می‌کند که موضوعاتی مثل `absolute pitch` با دغدغهٔ فیلسوفان فقط ارتباط حاشیه‌ای و غیرمستقیم دارند (`only tangentially related`)؛ اما گزینهٔ ۳ ادعا می‌کند «مستقیماً در مرکز علاقهٔ فیلسوفان قرار دارند» (`directly related`) — تناقضِ آشکار و پاسخ سوال `NOT true`!"
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-1",
        "qNum": 13,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۱ سوال ۱۳",
        "stemEn": "Passage excerpt: “Thus, research programs have been initiated by leading research organizations to build new computing systems based on information processing principles... Given the improved scientific understanding of the operational principles of the brain... Trying to put this idea into practice, however, has generally produced disenchantment...”\nAll of the following words are mentioned in the passage EXCEPT ________.",
        "options": [
          "institution",
          "based",
          "operational",
          "practice"
        ],
        "answer": 1,
        "explainFa": "هدیهٔ ۲۰ ثانیه‌ای کنکور ۱۴۰۵! کلمات `based`، `operational` و `practice` هر سه عیناً در متن حضور دارند؛ اما نویسنده از واژهٔ `organizations` استفاده کرده و کلمهٔ هم‌خانوادهٔ معنایی آن یعنی **institution** اصلاً در سراسر متن وجود ندارد!"
      },
      {
        "year": 1405,
        "sectionId": "1405-passage-2",
        "qNum": 19,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۲ سوال ۱۹",
        "stemEn": "Passage context: Paragraph 1 notes that naming familiar people is fundamental in social life, and adds: “by saying that personal names are particularly prone to retrieval failures, cognitive psychologists could mean two different things.” Paragraph 2 describes two largely independent sets of psychological studies plus neuroscientific research on lexical access to proper names.\nAccording to the passage, which of the following statements is NOT true?",
        "options": [
          "The second set of studies of difficulties in recalling names were for the most part carried out independently.",
          "Naming the people with whom we are acquainted plays a considerable role in our day-to-day social life.",
          "There is a consensus among cognitive psychologists regarding the root causes of name retrieval failures.",
          "Neuroscientists have also examined the topic of access to proper names within their own area of expertise."
        ],
        "answer": 3,
        "explainFa": "رادار شکار تناقض بلافاصله روی کلمهٔ **consensus** (اجماع و توافق نظر همگانی) در گزینهٔ ۳ قفل می‌کند! نه‌تنها در متن هیچ سخنی از توافق بر سر علل ریشه‌ای نیامده، بلکه متن تأکید می‌کند روان‌شناسان شناختی در دو سنتِ مستقل، دو برداشت متفاوت از این پدیده داشته‌اند. گزینه‌های ۱، ۲ و ۴ همگی پارافریزهای دقیق متن هستند."
      }
    ],
    "relatedIds": [
      "reading-detail-paraphrase",
      "reading-main-idea-tone-roman",
      "strategy-exam-management"
    ]
  },
  {
    "id": "reading-vocab-in-context",
    "stepOrder": 15,
    "chapterNum": 4,
    "chapterTitleFa": "فصل ۴: تکنیک‌های گام‌به‌گام درک مطلب (پسیج‌های علوم شناختی)",
    "category": "reading",
    "categoryLabelFa": "تکنیک‌های درک مطلب",
    "titleFa": "فرمول حل سوالات واژگان زیرخط‌دار در متن (Closest in meaning to) و معانی دوم علمی",
    "teaserFa": "حدس دقیق واژگان زیرخط‌دار از روی سرنخ‌های جمله و عبور هوشمندانه از تلهٔ «معنی اول و روزمره» در کلمات چندمعنایی علمی.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 13,
    "frequencyTextFa": "۳ تا ۵ سوال در هر کنکور (تمامی ۱۳ دوره)",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "secondary-meaning",
      "semantic-polarity",
      "affix-root",
      "distractor",
      "parallelism"
    ],
    "simpleIntroFa": "سوالات واژگانِ داخل پسیج (`The underlined word X is closest in meaning to...`) برخلافِ واژگان تک‌جمله‌ایِ صفحهٔ اول دفترچه، یک مزیت بزرگ دارند: **جملهٔ قبل و بعد از کلمه پر از سرنخ است!**\nبرای شکار ۱۰۰ درصدی این سوالات سه قانون طلایی داریم:\n۱) روی کلمهٔ زیرخط‌دار انگشت بگذارید، آن را جای خالی فرض کنید و با توجه به [[parallelism|هم‌پایه‌ها]] و [[semantic-polarity|قطبیت مثبت/منفی]] جمله، یک کلمهٔ ساده از خودتان پیش‌بینی کنید.\n۲) اگر کلمهٔ زیرخط‌دار بسیار ساده و دبیرستانی است (مثل `holds`، `dedicated`، `recruit`، `address`)، حواستان جمع باشد! گزینهٔ ۱ که معنیِ روزمرهٔ آن را نوشته [[distractor|دامِ طراح]] است و طراح دقیقاً [[secondary-meaning|معنای دوم و آکادمیک واژه]] را می‌خواهد!\n۳) با کمک [[affix-root|پیشوند و ریشه]] گزینهٔ منتخب را چک کنید و آن را داخل جملهٔ اصلی جایگذاری کنید تا هم معنا و هم حرف اضافهٔ بعدش چفت شود.",
    "formulaEn": "1) Cover the word → Predict meaning & polarity (+/−) from surrounding context clues.\n2) Simple word underlined? → Reject everyday primary meaning; pick Secondary Academic Meaning!\n3) Plug chosen option back into the passage sentence (verify grammar & collocation).",
    "trapFa": "دیدن کلمهٔ آشنا بدون خواندنِ متن پسیج! مثلاً دیدن «holds» و زدنِ فوری «keeps» در ۳ ثانیه، غافل از اینکه در «The ecological view holds that...» منظور «معتقد است (maintains)» است نه «نگه می‌دارد»!",
    "subConcepts": [
      {
        "id": "vocctx-sub-clues",
        "titleFa": "۱. تکنیک «بپوشان و پیش‌بینی کن» با سرنخ‌های هم‌نشینی، تضاد و تعریف در متن",
        "explainFa": "حتی اگر کلمهٔ زیرخط‌دار را هرگز در عمرتان ندیده باشید (مثلاً `underpinned` در ۱۴۰۲ یا `callow` در ۱۳۹۸)، خودِ جمله مثل کارآگاه سرنخ به دستتان می‌دهد:\n• **سرنخ هم‌پایگی و تعریف:** کلمات قبل و بعد از `and / or / i.e. / such as` هم‌جنس‌اند (مثلاً وقتی دربارهٔ بیماران مغزی می‌گوید `patients with cognitive deficits`، واژهٔ `deficits` کنار `patients` قطعاً یعنی «نقص‌ها و کمبودها = inadequacies» در ۱۴۰۴ سوال ۲۱!).\n• **سرنخ تضاد:** وجود `while / whereas / rather than / unlike` نشان می‌دهد کلمه برعکسِ بخش مقابل است.\n• **سرنخ علت و تصویر ذهنی:** در ۱۴۰۲ می‌خوانیم «یک فرضیه توسط داده‌ها `underpinned` شده است»؛ زیرِ (`under`) یک بنا یا فرضیه چه می‌گذارند؟ ستون و پشتوانه (`supported`)!",
        "formulaEn": "Context Clues:\n• Parallel clue:  X and Y (similar meaning)\n• Contrast clue:  unlike X, Y is ... (opposite meaning)\n• Metaphor/Root:  under + pin (زیر چیزی پین/ستون زدن) → support!",
        "tests": [
          {
            "stemEn": "Passage sentence: “This theoretical hypothesis is <u>underpinned</u> by extensive cross-linguistic analyses of lexical databases.”\nThe word “underpinned” is closest in meaning to ________. (Konkoor 1402 Q13)",
            "options": [
              "specified",
              "suggested",
              "supported",
              "substituted"
            ],
            "answer": 3,
            "explainFa": "هم از روی بافت («یک فرضیهٔ نظری توسط تحلیل‌های گستردهٔ داده‌ها ... می‌شود») و هم از روی تصویر کلمه (`under` + `pin` = ستون و تکیه‌گاه زیرِ بنا گذاشتن)، معنای دقیق آن **تقویت و پشتیبانی شدن (supported)** است."
          },
          {
            "stemEn": "Passage sentence: “Cognitive neuropsychology investigates cognitive <u>deficits</u> in brain-damaged patients in order to illuminate normal mental architecture.”\nThe underlined word “deficits” is closest in meaning to ________. (Konkoor 1404 Q21)",
            "options": [
              "inadequacies",
              "solicitations",
              "schemas",
              "indeterminacies"
            ],
            "answer": 1,
            "explainFa": "در بافتِ `brain-damaged patients` (بیماران دارای آسیب مغزی)، واژهٔ **deficits** (کاستی‌ها، نقایص کارکردی) دقیقاً هم‌معنی با **inadequacies** (نارسایی‌ها و کمبودها — گزینهٔ ۱) است. (`solicitation` = درخواست، `schema` = طرح‌واره، `indeterminacy` = عدم قطعیت)."
          }
        ]
      },
      {
        "id": "vocctx-sub-secondary",
        "titleFa": "۲. طلایی‌ترین نکتهٔ ریدینگ ارشد: فرهنگ فشردهٔ «معانی دوم و آکادمیک» واژگان ساده",
        "explainFa": "بیایید پرتکرارترین کلماتی را که در متون علوم شناختی [[secondary-meaning|معنای دوم علمی]] دارند یک‌جا به حافظه بسپاریم تا هیچ طراحی نتواند غافلگیرمان کند:\n• **`hold / maintain / contend (that)`** = معتقد بودن، استدلال کردن (نه نگه داشتن!)\n• **`recruit` (brain areas / networks)** = فراخواندن و به‌کار گرفتن نواحی مغزی (`enlist` — کنکور ۱۴۰۵!)\n• **`dedicated` (cognitivist / proponent)** = سرسخت، پروپاقرص و متعهد به مکتب (`staunch` — کنکور ۱۴۰۳!)\n• **`address` (a question / mental function)** = پرداختن و رسیدگی کردن به (`deal with`)\n• **`accommodate` (empirical data / performance)** = تبیین کردن و گنجاندن داده‌ها در دل نظریه (پسیج ۳ کنکور ۱۴۰۳!)\n• **`appreciation` (of what the brain can do)** = درک دقیق و شناخت عمیق (نه تشکر کردن! — پسیج ۱ کنکور ۱۴۰۴)\n• **`novel` (solution / stimulus)** = بدیع، نو و تازه (نه رمان! — کنکور ۱۴۰۳ سوال ۱۵)\n• **`sound` (argument / methodology)** = استوار، معتبر و منطقی (نه صدا!).",
        "formulaEn": "holds = maintains | contend = argue | recruit = enlist | dedicated = staunch\naddress = deal with | accommodate = explain/fit | novel = new | sound = valid",
        "tests": [
          {
            "stemEn": "Passage sentence: “Yet nobody — not even <u>dedicated</u> cognitivists — seriously imagined that these anomalies demonstrated the complete inadequacy of conditioning theory.”\nThe word “dedicated” is closest in meaning to ________. (Konkoor 1403 Q21)",
            "options": [
              "academic",
              "staunch",
              "pragmatic",
              "theoretical"
            ],
            "answer": 2,
            "explainFa": "عبارت `not even dedicated cognitivists` یعنی «حتی شناخت‌گرایانِ دوآتشه، متعهد و سرسخت هم چنین تصوری نداشتند»! دقیق‌ترین هم‌معنای این [[secondary-meaning|معنای دوم]] صفت **staunch** (پروپاقرص، ثابت‌قدم و وفادار — گزینهٔ ۲) است."
          },
          {
            "stemEn": "Passage sentence: “Several contemporary linguists <u>contend</u> that spatial metaphors underlie humans’ abstract representation of time.”\nThe word “contend” is closest in meaning to ________. (Konkoor 1394 Q27)",
            "options": [
              "doubt",
              "argue",
              "hesitate",
              "investigate"
            ],
            "answer": 2,
            "explainFa": "فعل آکادمیک **contend (that)** به معنای «استدلال کردن، ادعا کردن و بر این باور بودن» است که دقیقاً معادل **argue** (گزینهٔ ۲) است."
          }
        ]
      },
      {
        "id": "vocctx-sub-substitute",
        "titleFa": "۳. آزمون نهاییِ جایگذاری در جمله و چک کردن حرف اضافه (Substitution Check)",
        "explainFa": "هرگز بدون اجرای این تستِ ۳ ثانیه‌ای به سوال واژگان متن جواب نهایی ندهید: **کلمهٔ زیرخط‌دار را پاک کنید و گزینهٔ انتخابی‌تان را داخل جملهٔ اصلی بگذارید و جمله را بخوانید!**\nدو چیز باید کاملاً جور دربیاید:\n۱) **حرف اضافهٔ بعد از جای خالی:** مثلاً در کنکور ۱۴۰۳ سوال ۱۱، در متن آمده بود `coping with Alzheimer's disease`؛ بین گزینه‌های `dealing, healing, suffering, retrieving`، تنها فعلی که هم‌معنی است و با حرف اضافهٔ **`with`** جفت می‌شود **`dealing (with)`** است (`suffering` با `from` می‌آید!).\n۲) **جریان منطقی جمله:** مثلاً در کنکور ۱۴۰۴ سوال ۱۱، در ابتدای جمله آمده بود `Emerging in the mid-1980s as a subdivision...`؛ با جایگذاری **appearing** («با پدیدار شدن در اواسط دههٔ ۱۹۸۰...») جمله مثل ساعت کار می‌کند!",
        "formulaEn": "Target Word + Prep ('coping WITH')  →  Substitute Option + Same Prep ('dealing WITH' ✓ | 'suffering WITH' ✗)",
        "tests": [
          {
            "stemEn": "Passage sentence: “Cognitive psychology has practical applications such as helping elderly people <u>coping</u> with Alzheimer’s disease.”\nThe word “coping” is closest in meaning to ________. (Konkoor 1403 Q11)",
            "options": [
              "dealing",
              "healing",
              "suffering",
              "retrieving"
            ],
            "answer": 1,
            "explainFa": "با اجرای تست جایگذاری همراه با حرف اضافهٔ **with**: عبارت **coping with** (کنار آمدن و دست‌وپنجه نرم کردن با بیماری) هم از نظر معنایی و هم از نظر حرف اضافهٔ `with` دقیقاً معادل **dealing (with)** است!"
          },
          {
            "stemEn": "Passage sentence: “<u>Emerging</u> in the mid-1980s as a subdivision within cognitive science, cognitive neuroscience adhered to an interactive model.”\nThe underlined word “Emerging” is closest in meaning to ________. (Konkoor 1404 Q11)",
            "options": [
              "ending",
              "appearing",
              "fulfilling",
              "dividing"
            ],
            "answer": 2,
            "explainFa": "صحبت از شکل‌گیری یک زیرشاخهٔ علمی جدید در میانهٔ دههٔ ۱۹۸۰ است؛ با جایگذاری **appearing** (پدیدار شدن / سر برآوردن — گزینهٔ ۲) به جای `Emerging`، معنای تاریخی و دستوری جمله صددرصد حفظ می‌شود."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-2",
        "qNum": 17,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۲ سوال ۱۷",
        "stemEn": "Passage sentence: “In addition to these psychological/cognitive studies, neuroscientists have investigated the neural basis of lexical access to proper names and found that naming unique entities does not <u>recruit</u> exactly the same brain areas as naming categories of entities.”\nThe underlined word “recruit” is closest in meaning to ________.",
        "options": [
          "enlist",
          "diverge",
          "dissect",
          "mitigate"
        ],
        "answer": 1,
        "explainFa": "در علوم اعصاب شناختی، عبارت بسیار پرکاربرد `recruit brain areas` به این معناست که مغز برای انجام یک تکلیف شناختی، نواحی خاصی را «فرا می‌خواند و به خدمت می‌گیرد» — دقیقاً هم‌معنی با **enlist** (به‌خدمت گرفتن / بسیج کردن، گزینهٔ ۱). (`diverge` = واگرا شدن، `dissect` = کالبدشکافی کردن، `mitigate` = تخفیف دادن و کاستن)."
      },
      {
        "year": 1393,
        "sectionId": "1393-passage-3",
        "qNum": 26,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۳۹۳ · پسیج ۳ سوال ۲۶",
        "stemEn": "Passage excerpt: “The ecological view of perception <u>holds</u> that the ‘environment itself provides the cues that people use to form perceptions.’ The constructionist view suggests that the perceptual system constructs the experience of reality...”\nThe word “holds” could best be replaced by ________.",
        "options": [
          "keeps",
          "incorporates",
          "maintains",
          "proves"
        ],
        "answer": 3,
        "explainFa": "نمونهٔ کلاسیک [[secondary-meaning|معنای دوم آکادمیک]] و [[distractor|تلهٔ گزینهٔ ۱]]! گزینهٔ ۱ (`keeps`) معنای روزمرهٔ «نگه داشتن» است و دام طراح محسوب می‌شود. در عبارت `The ecological view holds that...` (در کنار `suggests that` در جملهٔ بعدی!)، منظور «معتقد است / بر این باور پافشاری می‌کند که» یعنی **maintains** (گزینهٔ ۳) است، نه اثبات قطعی آزمایشگاهی (`proves`)."
      }
    ],
    "relatedIds": [
      "morphology-roots-prefixes",
      "reading-detail-paraphrase",
      "grammar-connectors-discourse"
    ]
  },
  {
    "id": "reading-pronoun-reference",
    "stepOrder": 16,
    "chapterNum": 4,
    "chapterTitleFa": "فصل ۴: تکنیک‌های گام‌به‌گام درک مطلب (پسیج‌های علوم شناختی)",
    "category": "reading",
    "categoryLabelFa": "تکنیک‌های درک مطلب",
    "titleFa": "تکنیک مرجع ضمیر (it / they / this / the former / the latter)",
    "teaserFa": "تعیین صددرصدی مرجع ضمایر با آزمون سه‌مرحله‌ای شمار، جایگذاری منطقی و فرمول دقیق the former / the latter.",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 11,
    "frequencyTextFa": "تکرار در ۱۱ دوره از ۱۳ کنکور",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1398,
      1397,
      1396,
      1394,
      1393
    ],
    "conceptIds": [
      "antecedent",
      "cohesive-hook",
      "object-of-preposition",
      "distractor"
    ],
    "simpleIntroFa": "سوالات مرجع ضمیر (`The underlined word \"it / they / their\" refers to...`) از شیرین‌ترین و سریع‌ترین تست‌های کنکور ارشد هستند — به شرط آنکه در [[distractor|دامِ «نزدیک‌ترین اسمِ قبل از ضمیر»]] نیفتید!\nبرای پیدا کردن [[antecedent|مرجع ضمیر]] در ۹۹٪ موارد باید به **عقب** (همان جمله یا یک جمله قبل‌تر) برگردید و سه فیلتر را هم‌زمان اعمال کنید:\n۱) **فیلتر شمار و جانداری:** `it / its / this` فقط به اسم مفرد برمی‌گردند و `they / them / their / these` فقط به اسم جمع!\n۲) **فیلتر جایگذاری منطقی:** گزینه را بردارید و دقیقاً جای ضمیر بنشانید (به ویژه وقتی ضمیر [[object-of-preposition|مفعول حرف اضافه]] است، مثل `build a model of it` در کنکور ۱۴۰۵!).\n۳) تسلط بر ضمایر زوجی مثل **`the former` (اولی)** و **`the latter` (دومی)** که هم به عنوان [[cohesive-hook|قلاب متنی]] در پسیج و هم در گزینه‌های سوالات جزئیات (کنکور ۱۴۰۴ و ۱۴۰۵!) غوغا می‌کنند.",
    "formulaEn": "1) Look BACKWARD (same clause or previous sentence).\n2) Number Filter:  it / its / one / that → Singular  |  they / their / ones / those → Plural\n3) Substitution Test: Plug candidate noun into the sentence — does 'model of [model]' make sense? NO! 'model of [the brain]' ✓!\n4) Pair Reference:  X and Y → the former = X (اولی) | the latter = Y (دومی)",
    "trapFa": "انتخابِ نزدیک‌ترین اسمی که چشم‌تان درست قبل از ضمیر می‌بیند بدون جایگذاری معنایی! (مثلاً انتخاب «model» برای «it» در عبارت «build a quantitative model of it» در کنکور ۱۴۰۵!).",
    "subConcepts": [
      {
        "id": "pron-sub-agreement",
        "titleFa": "۱. قانون بازگشت به عقب و فیلتر فوریِ شمار و جانداری (it / its در برابر they / their)",
        "explainFa": "اولین کار در مواجهه با سوال `refers to` این است که نگاه کنید ضمیر **مفرد** است یا **جمع**، و آیا به **انسان/موجود صاحب اراده** اشاره دارد یا **شیء/مفهوم**:\n• اگر زیر `it` یا `its` خط کشیده شده، تمام گزینه‌های **جمع** (با `-s` جمع) در همان ثانیهٔ اول خط می‌خورند!\n• اگر زیر `they / them / their` خط کشیده شده، تمام گزینه‌های **مفرد** حذف می‌شوند!\n• به اصطلاحات ملکیِ انسانی دقت کنید: در کنکور ۱۴۰۴ سوال ۱۲ آمده بود `For centuries theorists had found metaphors of mind in the technologies of their day`؛ اصطلاح `of one's day` یعنی «عصر و روزگارِ زندگیِ آن افراد» — پس `their` به فاعل جاندارِ جمع یعنی **`theorists`** برمی‌گردد نه `centuries` یا `metaphors`!",
        "formulaEn": "Singular (it / its / this) → Eliminate all plural options!\nPlural (they / them / their / these) → Eliminate all singular options!\nHuman idiom ('in their day / their own review') → Pick the human plural noun!",
        "tests": [
          {
            "stemEn": "Passage sentence: “Many cognitive psychology instructors welcome comprehensive textbook reviews because <u>they</u> can select chapters tailored to undergraduate courses.”\nThe word “they” refers to ________. (Adapted from Konkoor 1403 Q16)",
            "options": [
              "courses",
              "reviews",
              "chapters",
              "instructors"
            ],
            "answer": 4,
            "explainFa": "هر ۴ گزینه جمع‌اند، پس سراغ فعلِ بعد از ضمیر می‌رویم: `they can select chapters...` (آن‌ها می‌توانند فصل‌ها را انتخاب کنند). چه کسانی توانِ انتخاب فصل برای درس را دارند؟ فاعل جاندار یعنی **instructors** (مدرسان — گزینهٔ ۴)."
          },
          {
            "stemEn": "Passage sentence: “When information is stored in a distributed neural network, <u>it</u> is not localized in any single neuron but represented across a pattern of activation.”\nThe underlined “it” refers to ________. (Konkoor 1401 Q24)",
            "options": [
              "neurons",
              "the information",
              "distributed networks",
              "patterns"
            ],
            "answer": 2,
            "explainFa": "فیلتر شمار در ۲ ثانیه گزینه‌های جمع ۱، ۳ و ۴ را حذف می‌کند! علاوه بر آن، از نظر معنایی نیز «اطلاعات (**the information** — اسم غیرقابل‌شمارش و مفرد)» است که در شبکه ذخیره می‌شود و در یک نورون منفرد جای نمی‌گیرد."
          }
        ]
      },
      {
        "id": "pron-sub-nearest-trap",
        "titleFa": "۲. خنثی‌سازی تلهٔ «نزدیک‌ترین اسم» با آزمون جایگذاری در جمله (Substitution Test)",
        "explainFa": "طراحان کنکور عاشقِ جمله‌هایی هستند که بین [[antecedent|مرجع واقعی]] و ضمیر، یک یا دو اسمِ هم‌شمار قرار گرفته است! راه‌حلِ ضدگلوله بسیار ساده است: هر گزینه را بردارید و **کلمه‌به‌کلمه به جای ضمیر بگذارید**.\nمثلاً در کنکور ۱۴۰۱ سوال ۲۹ آمده بود: *During a rapid eye movement called a saccade, visual sensitivity drops sharply before <u>it</u> even begins.* چه چیزی «شروع می‌شود (`begins`)»؟ تصویر روی شبکیه یا «حرکتِ جهشی چشم (`a saccade`)»؟ قطعاً **`a saccade`**! یا در ۱۴۰۵ سوال ۱۲: *build a quantitative model of <u>it</u>* ← مدلِ کمّی از چه بسازند؟ مدلِ از «مدل»؟ خیر! مدلِ کمّی از **مغز (`the brain`)**!",
        "formulaEn": "Trap: [True Antecedent] ... [Closer Noun] ... [Pronoun]\nFix: Replace [Pronoun] with each option and check verb/preposition logic!",
        "tests": [
          {
            "stemEn": "Passage sentence: “Although the retina receives a continuous stream of light, visual sensitivity drops milliseconds before a saccade so that blurred motion generated during <u>it</u> goes unnoticed.”\nThe word “it” refers to ________. (Adapted from Konkoor 1401 Q29)",
            "options": [
              "the retina",
              "light",
              "visual sensitivity",
              "a saccade"
            ],
            "answer": 4,
            "explainFa": "کلمهٔ کلیدی قبل از ضمیر حرف اضافهٔ زمانی **during** («در حینِ / در طولِ یک رویداد زمانی») است: تاریِ حرکتی که «در طولِ یک جهش چشمی (**during a saccade**)» ایجاد می‌شود نادیده می‌ماند (`during the retina` بی‌معنی است!)."
          },
          {
            "stemEn": "Passage sentence: “Steven Pinker investigated how children acquire English verbs and why <u>they</u> sometimes resist irregular past-tense overgeneralization.”\nIn a sentence where the next clause adds “depending on each verb’s semantic class,” what does “they” refer to if tested as: “...studied irregular verbs to explain how <u>they</u> are stored in mental lexicon”?",
            "options": [
              "children",
              "irregular verbs",
              "mental lexicon",
              "Pinker"
            ],
            "answer": 2,
            "explainFa": "با آزمون جایگذاری در `how [irregular verbs] are stored in mental lexicon`: آنچه در واژگان ذهنی ذخیره می‌شود «افعال بی‌قاعده (**irregular verbs**)» است، نه کودکان! (مشابه کنکور ۱۳۹۷ سوال ۲۹)."
          }
        ]
      },
      {
        "id": "pron-sub-former-latter",
        "titleFa": "۳. فرمول طلایی the former / the latter و ضمایر جانشین (one / ones)",
        "explainFa": "این دو جفت را مثل جدول ضرب حفظ باشید چون در کنکورهای ۱۴۰۴ و ۱۴۰۵ مستقیماً در **گزینه‌های سوالات درک مطلب** هم آمده‌اند!\nوقتی در متن از دو چیز به ترتیب نام برده می‌شود (`A` و سپس `B`):\n• **`the former`** = **موردِ اول (`A`)** (نکتهٔ یادیار: `f` در `former` مثل `f` در `first` = اولی!)\n• **`the latter`** = **موردِ دوم / آخری (`B`)** (نکتهٔ یادیار: `l` در `latter` مثل `l` در `last` = آخری!)\nنگاه کنید به کنکور ۱۴۰۴ سوال ۱۷: صورت سوال می‌پرسد تفاوت `philosophers` (اولی) و `cognitive scientists` (دومی) چیست؟ گزینهٔ ۱ می‌گوید: *the former (= فیلسوفان) به تجربهٔ موسیقایی علاقه‌مندند و the latter (= دانشمندان علوم شناختی) به خاستگاه تکاملی آن!* گزینهٔ ۲ دقیقاً جای این دو را عوض کرده بود تا هر کس معنی `former/latter` را نمی‌داند به دام بیفتد!",
        "formulaEn": "Mentioned pair [X ... and Y]:\n• the former (f = first)  →  X (مورد اول)\n• the latter (l = last)   →  Y (مورد دوم)\n• a creative career ... for a lucrative ONE  →  one = career (پرهیز از تکرار اسم قابل‌شمارش)",
        "tests": [
          {
            "stemEn": "Passage excerpt: “In music research, philosophers focus on subjective aesthetic experience, whereas cognitive scientists investigate causal and evolutionary origins.”\nWhich option accurately summarizes this contrast using reference terms? (Konkoor 1404 Q17)",
            "options": [
              "The former explore musical experience, while the latter examine evolutionary origins.",
              "The former examine evolutionary origins, while the latter explore musical experience.",
              "Both the former and the latter ignore subjective musical experience.",
              "Neither the former nor the latter study music."
            ],
            "answer": 1,
            "explainFa": "در جفتِ `philosophers` (اولی) و `cognitive scientists` (دومی)، عبارت **the former** به فیلسوفان (کاوش تجربهٔ موسیقایی) و **the latter** به دانشمندان علوم شناختی (بررسی خاستگاه تکاملی) اشاره دارد — پس گزینهٔ ۱ صددرصد صحیح است!"
          },
          {
            "stemEn": "Passage excerpt: “Two groups of studies examined proper-name recall: the first compared names with biographical facts, and the second compared proper names with common nouns.”\nIn this context, “the latter” refers to studies that ________. (Konkoor 1405 Q18)",
            "options": [
              "compared names with biographical facts like occupation",
              "compared lexical access to proper names with access to common nouns",
              "combined both biographical and neuroimaging techniques",
              "preceded all cognitive psychology experiments"
            ],
            "answer": 2,
            "explainFa": "واژهٔ **the latter** یعنی «دستهٔ دومِ ذکرشده»؛ دستهٔ دوم مطالعاتی بودند که بازیابی نام‌های خاص را با اسم‌های عام (`common nouns`) مقایسه کردند (دقیقاً کلید سوال ۱۸ کنکور ۱۴۰۵!)."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-1",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۱ سوال ۱۲",
        "stemEn": "Passage sentence: “Given the improved scientific understanding of the operational principles of the brain as a complexly organized system, it should then be possible to build an operational, quantitative model of <u>it</u>.”\nThe underlined word “it” refers to ________.",
        "options": [
          "model",
          "the brain",
          "computing power",
          "scientific understanding"
        ],
        "answer": 2,
        "explainFa": "دامِ گزینهٔ ۱ (`model`) نزدیک‌ترین اسم است، اما اگر جایگذاری کنیم می‌شود `build a quantitative model of [model]` که کاملاً بی‌معنی است! هدف پژوهشگران «ساختن مدلی کمّی و عملیاتی از **مغز (`the brain`)**» است؛ پس گزینهٔ ۲ صحیح است."
      },
      {
        "year": 1404,
        "sectionId": "1404-passage-1",
        "qNum": 12,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۴ · پسیج ۱ سوال ۱۲",
        "stemEn": "Passage sentence: “For centuries theorists had found metaphors of mind in the technologies of <u>their</u> day. Accordingly, the mind (memory, in particular) was likened, in approximate historical order, to a wax tablet, a bird cage, a theater, a camera, a telephone system, computer, etc.”\nThe underlined word “their” refers to ________.",
        "options": [
          "theorists",
          "centuries",
          "metaphors",
          "technologies"
        ],
        "answer": 1,
        "explainFa": "اصطلاح `of one's day` یعنی «متعلق به دوران و روزگارِ زندگیِ آن اشخاص». نظریه‌پردازان (**theorists**) استعاره‌های ذهن را در فناوری‌های روزگارِ خودشان می‌یافتند؛ بنابراین ضمیر ملکی جمعِ انسانی `their` به **theorists** (گزینهٔ ۱) برمی‌گردد."
      }
    ],
    "relatedIds": [
      "reading-sentence-insertion",
      "grammar-relative-clauses",
      "grammar-conditionals-comparisons"
    ]
  },
  {
    "id": "reading-sentence-insertion",
    "stepOrder": 17,
    "chapterNum": 4,
    "chapterTitleFa": "فصل ۴: تکنیک‌های گام‌به‌گام درک مطلب (پسیج‌های علوم شناختی)",
    "category": "reading",
    "categoryLabelFa": "تکنیک‌های درک مطلب",
    "titleFa": "مهندسی معکوس سوالات جایگذاری جمله ([1], [2], [3], [4]) با قلاب‌های ارجاعی",
    "teaserFa": "مهندسی معکوس جایگاه‌های [1] تا [4] با ردیابی قلاب‌های اشاره‌ای (This / These / Such)، زمان فعل و قفل‌های دوجمله‌ای.",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 6,
    "frequencyTextFa": "پای ثابت کنکورهای اخیر (۱۴۰۰ تا ۱۴۰۵)",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400
    ],
    "conceptIds": [
      "cohesive-hook",
      "antecedent",
      "conjunctive-adverb",
      "distractor"
    ],
    "simpleIntroFa": "در تمام کنکورهای سال‌های اخیر (به‌ویژه ۱۴۰۲، ۱۴۰۳، ۱۴۰۴ و ۱۴۰۵)، آخرین سوال دفترچه یک سوالِ بسیار منطقی و پازل‌مانند است: یک جملهٔ پررنگ به شما می‌دهند و می‌پرسند در کدام‌یک از چهار مربعِ `[1]`، `[2]`، `[3]` یا `[4]` جا می‌گیرد؟\nهرگز این تست را با «حس کلی و خواندن چهاربارهٔ متن» حل نکنید! نویسندهٔ اصلی، این جمله را از دلِ پاراگراف بیرون کشیده است؛ بنابراین در **۳ کلمهٔ اولِ جملهٔ داده‌شده** یک [[cohesive-hook|قلاب انسجام متنی]] (`This`, `These`, `Such`, `Viewed...`, `However`) جا مانده که مثل تکه‌پازل فقط به [[antecedent|مرجع خودش]] در جملهٔ **قبل از مربع** چفت می‌شود! و هم‌زمان باید مواظب باشید وسطِ دو جمله‌ای که خودشان با [[conjunctive-adverb|قید ربطی]] مثل `Rather` یا `This` به هم جوش خورده‌اند نپرید!",
    "formulaEn": "1) Inspect first 3–5 words of Target Sentence for Cohesive Hooks (This / These + Noun / Such / Pronoun / Tense).\n2) Match that Hook + Verb Tense to the sentence IMMEDIATELY BEFORE [X].\n3) Never break an existing locked pair (e.g., 'neither X nor Y. [3] Rather, it is Z' → [3] is LOCKED!).",
    "trapFa": "گذاشتن جمله در مربعی که موضوعِ کلی‌اش شبیه است، اما مرجعِ جمعِ «These resolutions» هنوز قبل از آن مربع مطرح نشده و تازه سه خط پایین‌تر معرفی می‌شود (تلهٔ مربع [1] در کنکور ۱۴۰۳!)!",
    "subConcepts": [
      {
        "id": "ins-sub-demonstratives",
        "titleFa": "۱. قلاب‌های اشاره‌ای در ابتدای جملهٔ هدف (This / These / Such + Noun) و تطابق زمان فعل",
        "explainFa": "در بیش از ۸۰٪ سوالات جایگذاری سنجش، جملهٔ هدف با یک کلمهٔ اشاره‌ای شروع می‌شود:\n• **`This + فعل گذشته`** (مثل `This treated...` در کنکور ۱۴۰۵): بگردید ببینید قبل از کدام مربع، نویسنده دربارهٔ یک رویکرد در **زمان گذشتهٔ ساده** حرف زده است! در کلِ پسیج ۳ کنکور ۱۴۰۵ فقط یک جمله زمان گذشته داشت و آن هم دقیقاً قبل از `[2]` بود!\n• **`These + [عبارت اسمی دقیق]`** (مثل `These recognized anomalies, and their theoretical biological and cognitive resolutions...` در کنکور ۱۴۰۳): تا وقتی که **هر دو بخشِ** این عبارت (`هم anomalies و هم resolutions`) در جملهٔ قبلی نیامده باشند، حق ندارید جمله را قرار دهید!\n• **`Viewed (respectively) as A and B...`** (کنکور ۱۴۰۴ سوال ۲۵): کلمهٔ `respectively` (به ترتیب) یعنی در جملهٔ دقیقاً قبل از مربع، باید دو دیدگاه یا دو مورد به ترتیب نام برده شده باشند!",
        "formulaEn": "'This + Past Verb'  →  Must follow a Past-Tense claim before [X]!\n'These X and Y'     →  Sentence before [X] MUST mention BOTH X and Y!\n'Viewed respectively as A and B' → Sentence before [X] must introduce two items in order!",
        "tests": [
          {
            "stemEn": "Paragraph with slots: “Cognitive neuropsychology studies brain-damaged patients, whereas cognitive psychology typically tests healthy students. [1] Early critics doubted patient data. [2] Two complementary principles link patient deficits to normal models: modularity and transparency. [3] However, clinical recovery also matters. [4]”\nWhere does this sentence belong?\n<b>Viewed respectively as structural independence and direct observability of remaining components, they allow researchers to draw valid inferences from lesions.</b> (Pattern of Konkoor 1404 Q25)",
            "options": [
              "[1]",
              "[2]",
              "[3]",
              "[4]"
            ],
            "answer": 3,
            "explainFa": "عبارت آغازین `Viewed respectively as [تعریف ۱] and [تعریف ۲], they...` نیاز دارد که در جملهٔ دقیقاً قبلی، **دو اصل یا مفهوم به ترتیب** معرفی شده باشند (`modularity and transparency` درست قبل از **[3]**)!"
          },
          {
            "stemEn": "Paragraph with slots: “Working memory has strict capacity limits. [1] George Miller famously proposed the magical number seven plus or minus two. [2] Subsequent experiments by Cowan demonstrated that when rehearsal is prevented, pure focus holds only about four chunks. [3] Today, models emphasize attentional control over passive slots. [4]”\nWhere does this sentence belong?\n<b>This downward revision forced theorists to distinguish pure attentional capacity from grouping strategies.</b>",
            "options": [
              "[1]",
              "[2]",
              "[3]",
              "[4]"
            ],
            "answer": 3,
            "explainFa": "قلابِ آغازین عبارت **This downward revision** («این بازنگریِ کاهشی در عدد ظرفیت») است! کاهش عدد از ۷ به ۴ دقیقاً در جملهٔ قبل از **[3]** مطرح شده است و زمان گذشتهٔ `forced` نیز با `demonstrated` هم‌خوانی دارد."
          }
        ]
      },
      {
        "id": "ins-sub-transitions",
        "titleFa": "۲. قلاب‌های منطقی و جهت‌نما (However / Moreover / For example / Consequently)",
        "explainFa": "وقتی جملهٔ هدف با یک قید ربطی شروع می‌شود، قطب‌نمای معنایی‌اش را بخوانید:\n• **`Moreover / Furthermore / In addition`:** یک استدلال یا شاهدِ **هم‌جهتِ دوم** اضافه می‌کند (پس جملهٔ قبل از مربع باید شاهدِ اول با همان قطب مثبت یا منفی باشد!).\n• **`However / Nevertheless / Yet`:** قطب را ۱۸۰ درجه برمی‌گرداند (+ به − یا برعکس).\n• **`For example / For instance`:** یک نمونهٔ ملموس و خاص برای ادعای کلیِ جملهٔ قبل از مربع می‌آورد.",
        "formulaEn": "Claim (+) before [X]  +  'Moreover, (+)...'  →  Match!\nGeneral Rule before [X] + 'For instance, [specific case]...' → Match!\nClaim (+) before [X]  +  'However, (−)...'   →  Match!",
        "tests": [
          {
            "stemEn": "Paragraph: “Bilingualism requires constant management of two active lexical systems. [1] Neuroimaging reveals heightened gray-matter density in the anterior cingulate cortex of lifelong bilinguals. [2] Behavioral studies likewise show faster conflict resolution on non-verbal Stroop tasks. [3] As a result, researchers now examine how socioeconomic variables may account for these mixed findings. [4]”\nInsert: <b>Nevertheless, several large-scale replications have failed to detect a consistent bilingual advantage in young adults.</b>",
            "options": [
              "[1]",
              "[2]",
              "[3]",
              "[4]"
            ],
            "answer": 3,
            "explainFa": "دو قلاب هم‌زمان جایگاه **[3]** را تثبیت می‌کنند: ۱) مربع `[2]` بین دو شاهدِ مثبت با `likewise` قفل است؛ ۲) در **[3]** قید تضاد **Nevertheless** پس از دو شاهدِ مثبت، نتایجِ ناموفقِ تکرارها را مطرح می‌کند و به همین دلیل جملهٔ بعد از `[3]` از **these mixed findings** («این یافته‌های متناقض/دوگانه») صحبت می‌کند!"
          },
          {
            "stemEn": "Paragraph: “Embodied cognition proposes that abstract concepts are grounded in bodily states. [1] Reading action verbs like ‘kick’ or ‘grasp’ activates somatotopic regions of the motor cortex. [2] Even moral judgments of fairness can be subtly swayed by physical sensations of cleanliness or disgust. [3] Purely symbolic AI models struggle to explain these sensorimotor effects. [4]”\nInsert: <b>For example, participants holding a warm cup of coffee rated a stranger’s personality as significantly more generous than those holding an iced drink.</b>",
            "options": [
              "[1]",
              "[2]",
              "[3]",
              "[4]"
            ],
            "answer": 3,
            "explainFa": "جملهٔ هدف با **For example** مصداقی از تأثیر «حس بدنی (گرمی/سردی) بر قضاوت اجتماعی دربارهٔ شخصیت افراد» می‌آورد که دقیقاً مثالِ ملموسِ ادعای جملهٔ قبل از **[3]** (تأثیر حس‌های فیزیکی بر قضاوت‌های اخلاقی و اجتماعی) است."
          }
        ]
      },
      {
        "id": "ins-sub-pair-lock",
        "titleFa": "۳. قانون طلایی «قفل دوجمله‌ای»: کدام مربع‌ها خط قرمزِ ورود ممنوع هستند؟",
        "explainFa": "نصفِ هنر جایگذاری جمله این است که بدانید **کدام مربع‌ها را در ۲ ثانیه حذف کنید!**\nهرگاه جملهٔ **بعد از یک مربع** خودش با یک [[cohesive-hook|قلاب محکم]] به جملهٔ **قبل از آن مربع** قفل شده باشد، آن مربع «جوش‌خورده و ورود ممنوع» است! مثلاً در پسیج ۳ کنکور ۱۴۰۵ می‌خوانیم:\n`However, neurodivergence is neither like cultural variation nor inherently disordered. [3] Rather, it is a manifestation of biodiversity.`\nجملهٔ بعد از `[3]` با **`Rather, it is...`** (بلکه...) مستقیماً به `neither ... nor` در جملهٔ قبل از `[3]` جوش خورده است! اگر شما جملهٔ جدید را در `[3]` بگذارید، ارتباطِ `neither...nor` و `Rather` قطع می‌شود! پس `[3]` درجا حذف می‌شود!",
        "formulaEn": "LOCKED SLOT RULE:\nIf Sentence AFTER [X] starts with 'Rather / This / Such / Instead' pointing directly to Sentence BEFORE [X] → DO NOT insert into [X]!",
        "tests": [
          {
            "stemEn": "Examine slot [3] from Konkoor 1405 Passage 3:\n“However, neurodivergence is neither like cultural variation nor inherently disordered. <b>[3]</b> Rather, it is a manifestation of biodiversity.”\nWhy can a historical background sentence NEVER be inserted at position [3]?",
            "options": [
              "Because position [3] is always wrong in Konkoor exams.",
              "Because “Rather, it is...” is cohesively locked onto the negative “neither...nor” claim immediately before [3], and inserting another sentence would break that link.",
              "Because “Rather” can only appear in the first paragraph.",
              "Because biodiversity is an unrelated topic."
            ],
            "answer": 2,
            "explainFa": "الگوی دوگانهٔ `not/neither X ... Rather, Y` یک **قفل دوجمله‌ای جدانشدنی** است؛ قرار دادن هر جملهٔ دیگری در `[3]` رشتهٔ مرجعِ `it` و تضادِ `Rather` را پاره می‌کند."
          },
          {
            "stemEn": "Paragraph: “Lexical environments are shaped by cultural transmission across generations. [1] Words that are easier for verbal working memory to process survive and spread more readily. [2] Consequently, they come to dominate the everyday vocabulary of natural languages. [3] Researchers tested this hypothesis across ten lexical databases. [4]”\nInsert: <b>The quality of the evidence from these ten databases varied considerably in sample size.</b> (Pattern of Konkoor 1402 Q15)",
            "options": [
              "[1]",
              "[2]",
              "[3]",
              "[4]"
            ],
            "answer": 4,
            "explainFa": "دو دلیل قاطع: ۱) مربع `[2]` بین علت و `Consequently, they...` قفل شده است؛ ۲) عبارت اشاره‌ای **these ten databases** در جملهٔ هدف فقط می‌تواند **بعد از** معرفیِ `ten lexical databases` (یعنی در جایگاه **[4]**) قرار بگیرد!"
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-3",
        "qNum": 25,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۳ سوال ۲۵",
        "stemEn": "Passage slots:\n“...The neurodiversity paradigm extends this view by recasting these experiences as differences rather than as pathologized disorders. <b>[1]</b> It provides an inclusive view... Historical approaches misconceptualized neurodivergence as inherently disordered while framing neurotypical functioning as normative rather than common. <b>[2]</b>\nSome strands of cognitive science rest on similarly normative assumptions... However, neurodivergence is neither like cultural variation nor inherently disordered. <b>[3]</b> Rather, it is a manifestation of biodiversity... It would be unfortunate if this were the only frame of reference for areas of cognitive science less directly concerned with neurodiversity. <b>[4]</b>”\nWhere can the following sentence best be inserted?\n<b>This treated neurodivergence as scientifically interesting only when compared to assumed norms and cognitive theories of neurodivergence highlighted mechanisms of ‘impairment’ rather than manifestations of natural variation.</b>",
        "options": [
          "[1]",
          "[2]",
          "[3]",
          "[4]"
        ],
        "answer": 2,
        "explainFa": "سه سرنخ طلایی جایگاه **[2]** را صددرصد قفل می‌کنند:\n۱) **قلاب اشاره‌ای و زمان فعل:** جملهٔ هدف با `This treated...` (گذشتهٔ ساده) شروع می‌شود و تنها جملهٔ کل متن در زمان گذشتهٔ ساده دقیقاً قبل از `[2]` است (`Historical approaches misconceptualized...`).\n۲) **قفل دوجمله‌ای:** مربع `[1]` بین `neurodiversity paradigm` و `It provides` قفل است و مربع `[3]` بین `neither...nor` و `Rather` قفل است.\n۳) **تحویل به جملهٔ بعد:** عبارت `assumed norms` در جملهٔ هدف، فرش قرمز را برای شروع پاراگراف دوم (`rest on similarly normative assumptions`) پهن می‌کند!"
      },
      {
        "year": 1403,
        "sectionId": "1403-passage-3",
        "qNum": 24,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۳ · پسیج ۳ سوال ۲۴",
        "stemEn": "Passage slots:\n“...Moreover, behaviorists continued to maintain their in-house journals, their own APA division, and a sizable professional membership. <b>[1]</b> Nor were these recognized anomalies the primary stimulus for the development of cognitive theories in the 1950s.\nCertainly, the relation between behaviorism and cognitive psychology is not best represented as a conflict... <b>[2]</b> The evidence that favored Einstein’s theory appeared to demonstrate the general inadequacy of Newtonian theory... <b>[3]</b> Yet nobody — not even dedicated cognitivists — seriously imagined that either the anomalies noted above, or their theoretical biological and cognitive resolutions, demonstrated the general inadequacy of theories of classical or operant conditioning. <b>[4]</b>”\nWhere can the following sentence best be inserted?\n<b>These recognized anomalies, and their theoretical biological and cognitive resolutions, only led to a delimitation of the scope of explanations in terms of conditioning, and the extension of underdeveloped biological and cognitive explanations to those domains for which conditioning theory had proved to be inadequate.</b>",
        "options": [
          "[1]",
          "[2]",
          "[3]",
          "[4]"
        ],
        "answer": 4,
        "explainFa": "نگاه کنید به قلابِ طولانی و دقیق ابتدای جملهٔ هدف: **These recognized anomalies, and their theoretical biological and cognitive resolutions...**!\nمراقب تلهٔ `[1]` باشید: قبل از `[1]` هنوز هیچ حرفی از `theoretical biological and cognitive resolutions` زده نشده است! این عبارتِ دوقلو دقیقاً در جملهٔ ماقبلِ **[4]** معرفی می‌شود (`either the anomalies noted above, or their theoretical biological and cognitive resolutions...`). جملهٔ قبل از `[4]` می‌گوید آن‌ها کل شرطی‌سازی را باطل نکردند، و جملهٔ ما در **[4]** با `only led to a delimitation...` توضیح می‌دهد که پس دقیقاً چه کردند!"
      }
    ],
    "relatedIds": [
      "reading-pronoun-reference",
      "grammar-connectors-discourse",
      "reading-detail-paraphrase"
    ]
  },
  {
    "id": "reading-main-idea-tone-roman",
    "stepOrder": 18,
    "chapterNum": 4,
    "chapterTitleFa": "فصل ۴: تکنیک‌های گام‌به‌گام درک مطلب (پسیج‌های علوم شناختی)",
    "category": "reading",
    "categoryLabelFa": "تکنیک‌های درک مطلب",
    "titleFa": "حل سوالات ایدهٔ اصلی، نگرش نویسنده (Attitude)، شگرد نگارشی و گزاره‌های چندتایی (I, II, III)",
    "teaserFa": "فرمول چتر پوشاننده برای ایدهٔ اصلی، تشخیص سریع لحن و شگرد نگارشی، و تکنیک حذف اهرمی در سوالات چندگزاره‌ای (I, II, III).",
    "importanceTier": "high",
    "importanceLabelFa": "اهمیت بسیار بالا",
    "frequencyCount": 13,
    "frequencyTextFa": "۳ تا ۴ سوال در هر کنکور (تمامی ۱۳ دوره)",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "author-tone",
      "paraphrase",
      "distractor",
      "semantic-polarity"
    ],
    "simpleIntroFa": "علاوه بر سوالات جزئیات، در هر کنکور ۳ تا ۴ سوالِ «دید از بالا و کل‌نگر» داریم که اتفاقاً با داشتن فرمول درست، بسیار سریع‌تر از سوالات جزئیات حل می‌شوند!\n۱) در سوالات **ایدهٔ اصلی و بهترین عنوان (`Main Idea / Best Title / Main Purpose`)**، گزینهٔ درست باید مثل یک **چتر** تمام پاراگراف‌ها را بپوشاند — نه فقط یک مثالِ پاراگراف آخر را!\n۲) در سوالات **[[author-tone|لحن و نگرش نویسنده]]** و **شگرد نگارشی (`Writing Techniques`)**، بررسیِ [[semantic-polarity|بار مثبت/منفی صفت‌های نویسنده]] و حذف گزینه‌های غایب مثل `Statistics` (وقتی عددی در متن نیست!) در ۱۰ ثانیه به جواب می‌رسد.\n۳) در سوالات **چندگزاره‌ای (`I, II, III`)** که در کنکورهای ۱۴۰۳ و ۱۴۰۵ پرتکرار شده‌اند، به جای خواندن همهٔ موارد، با رد کردنِ کوتاه‌ترین گزاره درجا ۲ یا ۳ [[distractor|گزینهٔ انحرافی]] را حذف می‌کنید!",
    "formulaEn": "1) Main Idea = Topic Sentence P1 + Topic Sentence P2 (Reject: Too Narrow | Too Broad | Extreme).\n2) Attitude = Objective (neutral overview) | Approving (+ adjectives) | Critical/Ambivalent (pros & cons).\n3) Techniques = 'refers to' → Definition | 'such as / e.g. / including' → Exemplification | No numbers → Eliminate Statistics!\n4) Roman Numerals (I, II, III) = Verify shortest item first → Cross-eliminate options!",
    "trapFa": "۱) در سوالات عنوان، انتخاب گزینه‌ای که یک اسم خاصِ جذاب از یک خطِ فرعی متن دارد (دامِ Too Narrow)! ۲) اشتباه گرفتن «Objective» (بی‌طرف و علمی) با «Indifferent» (بی‌تفاوت و بی‌علاقه) در سوالات لحن!",
    "subConcepts": [
      {
        "id": "main-sub-umbrella",
        "titleFa": "۱. فرمول «چتر پوشاننده» در سوالات ایدهٔ اصلی، عنوان و هدف متن (Main Idea / Title / Purpose)",
        "explainFa": "سوالات ایدهٔ اصلی را همیشه **آخرین سوالِ هر پسیج** جواب دهید (چون با حل سوالات قبلی، کل متن دستتان آمده است!). برای چک کردن نهایی، **جملهٔ اول پاراگراف ۱ + جملهٔ اول پاراگراف ۲ + جملهٔ آخر متن** را کنار هم بگذارید. کلیدواژهٔ اصلی که در هر دو پاراگراف تکرار شده ستون فقرات عنوان است!\nسپس ۳ نوع دام را خط بزنید:\n• **دام خیلی جزئی (`Too Narrow`):** فقط به یک مثالِ فرعی اشاره دارد (مثلاً در پسیج ۱ کنکور ۱۴۰۲ دربارهٔ رابطهٔ حافظهٔ کاری کلامی و محیط واژگانی، در یک خط از دیتابیس ژاپنی مثال زده و گزینهٔ انحرافی می‌گوید «دیتابیس‌های ژاپنی بهترین منبع مطالعهٔ حافظهٔ کاری‌اند»!).\n• **دام خیلی کلی (`Too Broad`):** فراتر از ادعای متن می‌رود (مثلاً «تاریخچهٔ تمام علوم انسانی»).\n• **دام هدف متن (`Main Purpose`):** در متون مروری (مثل کنکور ۱۴۰۳ سوال ۱۵)، هدف نویسنده اغلب **`To explain a concept and its significance`** است، نه تجویز سیاسی!",
        "formulaEn": "Umbrella Test: Does this title cover BOTH Paragraph 1 AND Paragraph 2?\n• Covers only 1 example → Too Narrow ✗\n• Goes far beyond passage → Too Broad ✗\n• Covers core relationship across paragraphs → Correct ✓",
        "tests": [
          {
            "stemEn": "Passage overview: Paragraph 1 introduces Ulric Neisser’s definition of cognitive psychology as the scientific study of perception, memory, and reasoning. Paragraph 2 highlights how its findings help treat brain injuries, manage Alzheimer’s, and improve education.\nWhich option best describes the main purpose of this passage? (Konkoor 1403 Q15)",
            "options": [
              "To argue for banning behaviorist experiments",
              "To explain a scientific concept and its practical significance",
              "To offer a novel medical cure for Alzheimer’s disease",
              "To compare ancient philosophy with modern neuroscience"
            ],
            "answer": 2,
            "explainFa": "پاراگراف اول «مفهوم روان‌شناسی شناختی» را تعریف کرده و پاراگراف دوم «اهمیت و کاربردهای عملی آن» را نشان داده است؛ پس چترِ پوشانندهٔ هر دو پاراگراف دقیقاً گزینهٔ ۲ (**To explain a scientific concept and its practical significance**) است! گزینهٔ ۳ (`Alzheimer's`) دام `Too Narrow` است."
          },
          {
            "stemEn": "Passage overview: Paragraph 1 explains how amnesiac patients with hippocampal damage lose personal autobiographical memories (episodic) differently from general world facts (semantic). Paragraph 2 contrasts the neural and temporal properties of these two memory systems.\nWhat is the passage mainly about? (Konkoor 1401 Q16)",
            "options": [
              "Why healthy people forget historic dates",
              "Total inefficiency of human long-term memory",
              "Distinction between episodic and semantic memory",
              "Surgical methods for treating childhood amnesia"
            ],
            "answer": 3,
            "explainFa": "محور مشترک هر دو پاراگراف، تفکیک و تمایز میان حافظهٔ رویدادی و حافظهٔ معنایی (**Distinction between episodic and semantic memory** — گزینهٔ ۳) است."
          }
        ]
      },
      {
        "id": "main-sub-tone-tech",
        "titleFa": "۲. تشخیص فوری «نگرش نویسنده (Tone/Attitude)» و «شگردهای نگارشی (Techniques)»",
        "explainFa": "الف) **قطب‌نمای لحن نویسنده در پسیج‌های ارشد علوم شناختی:**\n• متن گزارشِ علمیِ متوازن بدون صفت‌های ارزش‌گذار است ← **`Objective / Neutral / Analytical`** (کنکور ۱۴۰۳ سوال ۱۴).\n• نویسنده از چارچوب جدید با صفت‌های مثبت (`inclusive, illuminating, fundamental`) یاد می‌کند و دیدگاه قدیمی را `misconceptualized / obsolete` می‌نامد ← **`Approving / Supportive`** (کنکور ۱۴۰۵ سوال ۲۴).\n• نویسنده هم مزایا و هم کاستی‌های یک نظریه را روبه‌روی هم می‌گذارد ← **`Ambivalent / Qualified / Cautiously optimistic`**.\n• گزینه‌های تقریباً همیشه غلط در مقالات علمی: `Indifferent` (بی‌تفاوت)، `Hostile` (خصمانه)، `Cynical` (بدبینِ طعنه‌زن).\n\nب) **شگردهای نگارشی (`Techniques` — کنکور ۱۴۰۵ سوال ۲۱):**\n• `X refers to / is defined as...` ← **`Definition`** (تعریف)\n• `including / such as / e.g. / for instance` ← **`Exemplification`** (مثال‌آوری)\n• اگر در پاراگراف هیچ عدد و درصدی نیست ← هر گزینه‌ای که **`Statistics`** دارد درجا حذف!\n• اگر خاطره و داستان شخصی نیست ← هر گزینه‌ای که **`Anecdote`** دارد درجا حذف!",
        "formulaEn": "Tone: Neutral report → Objective | Positive framing → Approving | Never pick 'Indifferent'!\nTechniques: 'refers to' = Definition | 'including / e.g. / such as' = Exemplification | No '%' = No Statistics!",
        "tests": [
          {
            "stemEn": "Paragraph 1 begins: “Neurodiversity refers to variation in human cognitive functioning, including autism, ADHD, and dyslexia... The movement applies this paradigm to goals (e.g., promoting autonomy) across processes such as attention and memory.”\nWhich pair of writing techniques is used in this paragraph? (Konkoor 1405 Q21)",
            "options": [
              "Exemplification and Definition",
              "Statistics and Exemplification",
              "Classification and Anecdote",
              "Definition and Statistics"
            ],
            "answer": 1,
            "explainFa": "در این پاراگراف هیچ عدد و آماری (`Statistics`) وجود ندارد (حذف ۲ و ۴!) و هیچ داستان شخصی (`Anecdote`) هم نیست (حذف ۳!). عبارت `refers to` نشانگر **Definition** و واژه‌های `including`، `e.g.` و `such as` نشانگر **Exemplification** هستند ← گزینهٔ ۱ در ۱۰ ثانیه!"
          },
          {
            "stemEn": "A passage calmly outlines how Neisser introduced the term ‘cognitive psychology’, summarizes its core research topics, and lists its clinical and educational applications without emotional language or personal bias. What is the author’s tone? (Konkoor 1403 Q14)",
            "options": [
              "Disapproving",
              "Ambivalent",
              "Objective",
              "Passionate"
            ],
            "answer": 3,
            "explainFa": "وقتی نویسنده مثل یک کتاب مرجع دانشگاهی، بدون جانبداری هیجانی یا مخالفت، یک رشتهٔ علمی را معرفی و توصیف می‌کند، لحن او **عینی و بی‌طرفانه (Objective — گزینهٔ ۳)** است."
          }
        ]
      },
      {
        "id": "main-sub-roman",
        "titleFa": "۳. تکنیک اهرمی در سوالات چندگزاره‌ای (I, II, III): شکار جواب با حذف متقاطع!",
        "explainFa": "در کنکورهای ۱۴۰۳ (دو بار!) و ۱۴۰۵، تیپ سوال زیر بسیار محبوب شده است:\n`The passage provides sufficient information to answer which of the following questions? (I, II, III)`\nتوجه کنید: سوال نمی‌پرسد جوابِ آن پرسش‌ها چیست؛ فقط می‌پرسد **آیا در متن اطلاعاتِ کافی برای پاسخ دادن به این پرسش هست یا نه؟**\nروش حلِ ۳۰ ثانیه‌ای:\n۱) اول سراغِ پرسشی بروید که دنبال **عدد، تاریخ، دهه یا نامِ اولین نفر** می‌گردد (`In what decade...?` / `Who first...?`). چک کردن عدد و سال در متن ۵ ثانیه طول می‌کشد! در کنکور ۱۴۰۵ سوال ۲۰، پرسش `I` می‌پرسید «در چه دهه‌ای پژوهش آغاز شد؟» و در کل متن هیچ عددی نبود! پس `I` قطعاً غلط است و هر گزینه‌ای که `I` دارد خط می‌خورد!\n۲) مراقب تلهٔ مقایسهٔ جعلی باشید: اگر متن بگوید `personal names (i.e., first names or surnames)` فقط آن‌ها را مثال زده، نه اینکه «تفاوت کاربرد نام کوچک و نام خانوادگی» را مقایسه کرده باشد!",
        "formulaEn": "Step 1: Check date/decade/who question first (5-sec scan!). If absent → Eliminate all choices containing it!\nStep 2: Beware 'A or B' mentioned together without any comparison → Cannot answer 'What is the difference between A and B?'!",
        "tests": [
          {
            "stemEn": "Mini-passage: “Many aestheticians now appeal to cognitive science data partly to justify armchair theorizing and partly because abundant psychological research demands attention. However, whether musical tendencies evolved by natural selection or as a by-product remains an unresolved debate.”\nThe passage provides sufficient information to answer which question? (Konkoor 1404 Q20)",
            "options": [
              "Who was the first neuroscientist to study musical aesthetics?",
              "Why are some philosophers inclined to appeal to cognitive data?",
              "In what year was the term ‘aesthetics’ coined?",
              "Were musical tendencies definitively selected by evolutionary pressures?"
            ],
            "answer": 2,
            "explainFa": "گزینه‌های ۱ (`Who was the first...`) و ۳ (`In what year...`) در متن هیچ پاسخی ندارند. گزینهٔ ۴ در متن به عنوان «بحثِ حل‌نشده (`ongoing/unresolved debate`)» معرفی شده پس پاسخ قطعی ندارد. اما گزینهٔ ۲ (`Why... inclined to appeal to cognitive data`) دقیقاً در جملهٔ اول با دو دلیل (`partly... and partly...`) پاسخ داده شده است!"
          },
          {
            "stemEn": "Suppose a passage states: “Kellogg’s review summarizes developmental findings without needing a separate chapter, and explains how cognitive research aids brain-injury recovery.” It never mentions when Kellogg was born.\nWhich questions can be answered from this text?\nI. In what year was Kellogg born?\nII. Why did Kellogg omit a separate chapter on development?\nIII. How is cognitive research applied clinically?",
            "options": [
              "I and II",
              "Only I",
              "Only III",
              "I, II, and III"
            ],
            "answer": 3,
            "explainFa": "با تکنیک حذف اهرمی: سال تولد (`I`) در متن نیست ← گزینه‌های ۱، ۲ و ۴ که همگی دارای `I` هستند در یک چشم‌به‌هم‌زدن حذف می‌شوند و بدون نیاز به وقت گذاشتن روی `II`، گزینهٔ ۳ (**Only III**) برنده است!"
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-3",
        "qNum": 24,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۳ سوال ۲۴",
        "stemEn": "Passage clues: The author describes the neurodiversity paradigm as providing “an inclusive view of cognitive diversity,” states “Here, we treat neurodiversity as a theoretical framework that makes heterogeneity a fundamental feature,” calls past disorder-based approaches “misconceptualized” and “obsolete models of disability,” and concludes “It would be unfortunate if this [normative model] were the only frame of reference.”\nWhich of the following words best describes the author’s attitude to neurodiversity in the passage?",
        "options": [
          "Approving",
          "Ambivalent",
          "Disapproving",
          "Indifferent"
        ],
        "answer": 1,
        "explainFa": "واژگانِ کلیدی نویسنده را کنار هم بگذارید: توصیف پارادایم تنوع عصبی با صفت مثبت `inclusive view` (دیدگاه فراگیر)، انتخاب آن به‌عنوان چارچوب خود (`we treat neurodiversity as a theoretical framework`) و نامیدن دیدگاه رقیب به عنوان `misconceptualized` و `obsolete` (منسوخ). همهٔ این شواهد قاطعانه نشان‌دهندهٔ نگرش موافق و تأییدکننده (**Approving** — گزینهٔ ۱) است."
      },
      {
        "year": 1405,
        "sectionId": "1405-passage-2",
        "qNum": 20,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · پسیج ۲ سوال ۲۰",
        "stemEn": "Passage summary: Naming familiar people is fundamental in daily life, yet personal names (i.e., first names or surnames) are particularly prone to retrieval failures—by which cognitive psychologists have meant two things (harder than biographical facts, or harder than common nouns). No dates or decades are mentioned anywhere in the text.\nThe passage provides sufficient information to answer which of the following questions?\nI. In what decade did cognitive research on difficulties in recalling names begin?\nII. What is the difference between using first names vs. surnames for referring to various individuals?\nIII. Do cognitive psychologists believe that personal names are more susceptible to retrieval failures than others?",
        "options": [
          "I and III",
          "I and II",
          "Only II",
          "Only III"
        ],
        "answer": 4,
        "explainFa": "قدرتِ تکنیک اهرمی را ببینید:\n• **بررسی I:** در کل متن هیچ تاریخ یا دهه‌ای نیامده است ← `I` غلط است ← گزینه‌های ۱ و ۲ فوراً حذف می‌شوند!\n• **بررسی II:** در متن فقط داخل پرانتز نوشته `personal names (i.e., first names or surnames)` و هیچ تفاوتی بین کاربرد نام کوچک و نام خانوادگی بیان نکرده است ← `II` غلط است!\n• **بررسی III:** بله! عبارت `particularly prone to retrieval failures` دقیقاً هم‌معنی `more susceptible to retrieval failures` است ← گزینهٔ ۴ (**Only III**) صحیح است."
      }
    ],
    "relatedIds": [
      "reading-detail-paraphrase",
      "reading-except-and-word-scan",
      "morphology-roots-prefixes"
    ]
  },
  {
    "id": "morphology-roots-prefixes",
    "stepOrder": 19,
    "chapterNum": 5,
    "chapterTitleFa": "فصل ۵: رمزگشایی واژگان و استراتژی جلسهٔ کنکور",
    "category": "morphology",
    "categoryLabelFa": "ریشه‌شناسی واژگان",
    "titleFa": "پیشوندهای تخصصی علوم شناختی، قطبیت معنایی (+ / −) و ریشه‌های طلایی GRE",
    "teaserFa": "شکافتن کالبد واژگان ناآشنا در جلسهٔ کنکور با پیشوندهای علمی، تشخیص بار مثبت و منفی گزینه‌ها، و ۱۰ ریشهٔ پرتکرار لاتین.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 13,
    "frequencyTextFa": "کاربرد مستقیم در هر ۱۳ دوره کنکور",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "affix-root",
      "semantic-polarity",
      "secondary-meaning"
    ],
    "simpleIntroFa": "بخش واژگان کنکور ارشد علوم شناختی (`Part A`) پر از کلمات سطح بالای آکادمیک و GRE است (مثل `prevaricate`, `impecunious`, `antipathy`, `corroborate`, `forestall`, `concise`). خبر فوق‌العاده این است که بیش از ۷۰٪ این کلمات از ترکیب [[affix-root|پیشوند، ریشه و پسوند]] ساخته شده‌اند و با تعیین [[semantic-polarity|بار مثبت و منفی جمله]] می‌توانید حتی لغتی را که بار اول می‌بینید رمزگشایی کنید!",
    "formulaEn": "Word Decoding = [Prefix (جهت و قطبیت)] + [Latin/Greek Root (هستهٔ معنا)] + [Suffix (نقش دستوری)]\nExample: im- (بدونِ / منفی) + pecuni (پول) + -ous (صفت) = impecunious (بی‌پول و مفلس — ۱۴۰۵ سوال ۶!)",
    "trapFa": "چهار واژهٔ فریبنده با ظاهر منفی اما معنای کاملاً مثبت یا خاص: `invaluable` (بی‌نهایت باارزش!)، `priceless` (فوق‌العاده نفیس)، `unabridged` (کامل و سانسورنشدنی/تلخیص‌نشده)، و `inflammable` (به‌شدت قابل‌اشتعال = `flammable`)!",
    "subConcepts": [
      {
        "id": "morph-sub-prefixes",
        "titleFa": "۱. پیشوندهای تخصصی متون علوم شناختی و اعصاب",
        "explainFa": "پیشوندهای پرکاربرد در دفترچه علوم شناختی:\n• **`dys-`** = اختلال و دشواری (`dyslexia, dyspraxia, dystopian`)\n• **`pre- / fore-`** = پیش / جلوتر (`forestall` = پیش‌دستی و جلوگیری کردن؛ `precede` = مقدم بودن؛ `prescience` = پیش‌آگاهی)\n• **`co- / con- / cor- / syn-`** = با هم / هم‌سو (`corroborate` = هم‌نیرو کردن و تأیید کردن؛ `consolidate` = تثبیت کردن؛ `synchronize` = هم‌زمان کردن)\n• **`inter-`** (بینِ چند چیز: `interdisciplinary, interminable`) در برابر **`intra-`** (درونِ یک چیز: `intracranial`).",
        "formulaEn": "fore- (پیش) + stall = forestall (پیشگیری کردن) | cor- (با هم) + robor (استحکام) = corroborate (تأیید کردن)",
        "tests": [
          {
            "stemEn": "The witness’s testimony ________ the suspect’s alibi, convincing the jury of his innocence.",
            "options": [
              "aggravated",
              "corroborated",
              "squandered",
              "assailed"
            ],
            "answer": 2,
            "explainFa": "پیشوند `cor-` (با هم) + `robor` (قدرت و استحکام) در **corroborated** به معنای «تأیید و استوار ساختنِ ادعا با شاهد دیگر» است که باعث قانع شدن هیئت منصفه به بی‌گناهی او شد (مشابه کنکور ۱۴۰۰ سوال ۱!)."
          }
        ]
      },
      {
        "id": "morph-sub-polarity",
        "titleFa": "۲. تکنیک قطبیت مثبت و منفی (+ / −) برای رد سریع گزینه‌ها",
        "explainFa": "ابتدا با توجه به سرنخ‌های جمله (`but, although, because, to earn more money`) مشخص کنید جای خالی بار **مثبت (+)** می‌خواهد یا **منفی (−)**. پیشوندهای `mal-, mis-, dis-, anti-, de-, im-/in-` تقریباً همیشه بار منفی دارند و پیشوندهای `bene-, eu-, luc-, mell-` بار مثبت می‌سازند!",
        "formulaEn": "Negative (−): anti- + pathy = antipathy (انزجار) | dis- + courteous = discourteous (بی‌ادب)\nPositive (+): luc- (نور/سود) → lucrative (پرسود) | mell- (عسل) + fluous (جاری) = mellifluous (خوش‌طنین)",
        "tests": [
          {
            "stemEn": "Some vegetarians are not just indifferent to meat; they feel a deep ________ toward it.",
            "options": [
              "commitment",
              "encouragement",
              "antipathy",
              "feasibility"
            ],
            "answer": 3,
            "explainFa": "جمله می‌گوید «نه فقط بی‌تفاوت، بلکه شدیدتر از آن (منفی −)»! تنها گزینهٔ دارای پیشوند منفی `anti-` (ضد) + `pathy` (احساس) واژهٔ **antipathy** (بیزاری و انزجار عمیق) است (کنکور ۱۳۹۸ سوال ۱!)."
          }
        ]
      },
      {
        "id": "morph-sub-roots",
        "titleFa": "۳. ریشه‌های طلایی لاتین که بارها در کنکور ارشد تکرار شده‌اند",
        "explainFa": "• **`VER`** (حقیقت): `verify`, `prevaricate` (کج‌روی از حقیقت = طفره رفتن)\n• **`CIS`** (بریدن): `concise` (موجز و بریده از زواید)، `precise`، `dissect` (کالبدشکافی)\n• **`CRED`** (باور): `credible` (باورپذیر)، `incredulous` (ناباور)\n• **`VAL`** (ارزش/نیرو): `ambivalent` (`ambi` دو طرف = دوسوگرا و مردد)\n• **`TRACT`** (کشیدن): `extricate` (بیرون کشیدن و رهانیدن از مخمصه)\n• **`ENN / ANN`** (سال): `perennial` (همیشگی و دائمی) در برابر `ephemeral` (زودگذر).",
        "formulaEn": "ambi- (دو) + val (کشش) = ambivalent (دوسوگرا) | ex- (بیرون) + tric/tract = extricate (رهانیدن)",
        "tests": [
          {
            "stemEn": "His family still clings to the hope that he will someday ________ himself from the destructive situation he is in.",
            "options": [
              "aggravate",
              "extricate",
              "perplex",
              "divulge"
            ],
            "answer": 2,
            "explainFa": "پیشوند `ex-` (به بیرون) در **extricate** (هم‌خانوادهٔ `extract`) همراه با حرف اضافهٔ `from` یعنی «بیرون کشیدن و خلاص کردنِ خود از یک مخمصه» (کنکور ۱۳۹۸ سوال ۵!)."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-vocab",
        "qNum": 6,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۶",
        "stemEn": "To earn more money, Lydgate was forced to trade a creative career as an artist for a/an ________ one.",
        "options": [
          "ebullient",
          "parsimonious",
          "lucrative",
          "impecunious"
        ],
        "answer": 3,
        "explainFa": "برای «کسب پول بیشتر (`To earn more money`)» شغل جدید باید از نظر مالی مثبت باشد: `impecunious` (`im-` منفی + `pecunia` پول = بی‌پول) و `parsimonious` (خسیس) حذف می‌شوند؛ **lucrative** (پرسود و پردرآمد) پاسخ قطعی است."
      },
      {
        "year": 1405,
        "sectionId": "1405-vocab",
        "qNum": 7,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۷",
        "stemEn": "On a more enlightened planet, we would not need to ________; we could, instead, honestly tell our bosses we have not finished our work and that’s that.",
        "options": [
          "adumbrate",
          "prevaricate",
          "disabuse",
          "emulate"
        ],
        "answer": 2,
        "explainFa": "قرینهٔ تضاد `instead, honestly tell...` («در عوض صادقانه راستش را بگوییم») نشان می‌دهد جای خالی به معنای «طفره رفتن از حقیقت و بهانه‌تراشی کردن» است: `pre-` + `varic/ver` = **prevaricate** (گزینهٔ ۲)."
      }
    ],
    "relatedIds": [
      "reading-vocab-in-context",
      "strategy-exam-management",
      "grammar-connectors-discourse"
    ]
  },
  {
    "id": "strategy-exam-management",
    "stepOrder": 20,
    "chapterNum": 5,
    "chapterTitleFa": "فصل ۵: رمزگشایی واژگان و استراتژی جلسهٔ کنکور",
    "category": "strategy",
    "categoryLabelFa": "استراتژی جلسه و نمره منفی",
    "titleFa": "مهندسی جلسهٔ کنکور: ترتیب طلایی پاسخ‌گویی، زمان‌بندی ۳۵ دقیقه‌ای و فرمول نمرهٔ منفی",
    "teaserFa": "نقشهٔ راه عملی سر جلسهٔ کنکور ارشد علوم شناختی برای جلوگیری از تلهٔ زمان، محاسبهٔ امید ریاضی نمرهٔ منفی و کسب بالاترین تراز.",
    "importanceTier": "critical",
    "importanceLabelFa": "اهمیت حیاتی",
    "frequencyCount": 13,
    "frequencyTextFa": "تعیین‌کنندهٔ تراز در تمام ۱۳ دوره",
    "years": [
      1405,
      1404,
      1403,
      1402,
      1401,
      1400,
      1399,
      1398,
      1397,
      1396,
      1395,
      1394,
      1393
    ],
    "conceptIds": [
      "expected-value-negative",
      "distractor",
      "paraphrase"
    ],
    "simpleIntroFa": "بسیاری از داوطلبان باسواد علوم شناختی با وجود دانش عالی، به خاطر **مدیریت نادرست ترتیب دفترچه** و **زدن گزینه‌های شک‌دار در بخش واژگان** تراز زبان را از دست می‌دهند! در ساختار جدید کنکور ارشد علوم شناختی (۲۵ سوال زبان از ۱۰۵ سوال کل دفترچه در ۱۵۰ دقیقه)، ۶۰٪ کل نمرهٔ زبان در **۳ پسیج درک مطلب** نهفته است که موضوعاتشان دقیقاً مباحث آشنای علوم شناختی است؛ پس هرگز نباید روحیه و زمانتان را در دقیقهٔ اول سرِ ۲ لغت دشوار GRE بسوزانید!",
    "formulaEn": "Konkoor Score % = ((3 × Correct − Wrong) / (3 × Total)) × 100\nOptimal 35-Min Budget: Part A Vocab (5m) → Part B Cloze (4m) → Part C 3 Passages (26m = ~8.5m each)",
    "trapFa": "خطای مهلک «وفاداری به کتاب درسی به‌جای متن پسیج»: اگر گزینه‌ای در درس علوم اعصاب یا روانشناسی شناختی از نظر علمی درست باشد اما نویسندهٔ پسیج به آن اشاره نکرده باشد، در سوالات `According to the passage` آن گزینه ۱۰۰٪ دام انحرافی است!",
    "subConcepts": [
      {
        "id": "strat-sub-order",
        "titleFa": "۱. ترتیب طلایی پاسخ‌گویی و تکنیک دو دوری (Two-Pass Strategy)",
        "explainFa": "• در **دور اول**: در `Part A` (واژگان ۱ تا ۷) هر سوالی که ظرف ۴۰ ثانیه با معنی یا ریشه و قطبیت حل شد را بزنید و از سوالات لغتِ سنگین و ناآشنا بی‌درنگ عبور کنید! سپس سراغ **کلوز تست (`Part B`)** بروید که با قواعد گرامریِ همین دوره بسیار سریع حل می‌شود، و بعد با ذهن شاداب سراغ **۳ پسیج (`Part C`)** بروید.\n• در پسیج‌ها ابتدا فقط **صورتِ ۵ سوال** (بدون گزینه‌ها!) را در ۳۰ ثانیه نگاه کنید تا بدانید در هر پاراگراف دنبال چه هستید.",
        "formulaEn": "Pass 1: Clear Vocab (40s/Q) → Cloze Grammar (4m) → 3 Passages (~8.5m each)  |  Pass 2: Starred 50/50 items",
        "tests": [
          {
            "stemEn": "In the current 25-question Cognitive Science M.Sc. English booklet (1402–1405), which section carries the largest share (60%) of the total English score?",
            "options": [
              "Part A: Standalone Vocabulary (7 questions)",
              "Part B: Cloze Test (3 questions)",
              "Part C: Reading Comprehension Passages (15 questions)",
              "All three sections carry equal weight"
            ],
            "answer": 3,
            "explainFa": "در دفترچه‌های ۱۴۰۲ تا ۱۴۰۵، بخش `Part C` شامل ۳ پسیج ۵ سوالی یعنی **۱۵ سوال از ۲۵ سوال (دقیقاً ۶۰٪ کل نمرهٔ زبان)** است؛ به همین دلیل حفظ زمان و انرژی برای پسیج‌ها مهم‌ترین تصمیم استراتژیک جلسه است!"
          }
        ]
      },
      {
        "id": "strat-sub-neg-math",
        "titleFa": "۲. ریاضیات نمرهٔ منفی یک‌سوم و قانون حذف دو گزینه",
        "explainFa": "بر اساس [[expected-value-negative|امید ریاضی نمرهٔ منفی]]:\n• اگر بین **۴ گزینه** یا حتی **۳ گزینه** مردد هستید و سرنخ متنی/ریشه‌ای ندارید ← **حتماً سفید بگذارید!**\n• اما اگر با قاطعیت **۲ گزینه را رد کرده‌اید** (احتمال ۵۰ به ۵۰ بین دو گزینه)، امید ریاضیِ زدنِ تست **مثبت (`+۱/۳` واحد نمره)** است و در مجموع چند سوال به نفع درصد شما تمام می‌شود!",
        "formulaEn": "15 Correct, 0 Wrong (10 Blank) out of 25  →  60.0%\n15 Correct, 9 Wrong (1 Blank)  out of 25  →  48.0%  (۱۲ درصد سقوط به خاطر حدس‌های بی‌مبنا!)",
        "tests": [
          {
            "stemEn": "A candidate answers 16 out of 25 English questions correctly, answers 6 questions wrongly through wild guessing, and leaves 3 blank. What is their official Konkoor percentage?",
            "options": [
              "64.0%",
              "56.0%",
              "48.0%",
              "52.0%"
            ],
            "answer": 2,
            "explainFa": "محاسبه با فرمول سنجش: `(۳ × ۱۶ − ۶) تقسیم بر (۳ × ۲۵) = (۴۸ − ۶) / ۷۵ = ۴۲ / ۷۵ = ۵۶.۰٪`! دقت کنید اگر آن ۶ سوالِ شانسی را سفید گذاشته بود، درصدش **۶۴.۰٪** می‌شد (۸ درصد بالاتر!)."
          }
        ]
      },
      {
        "id": "strat-sub-text-fidelity",
        "titleFa": "۳. مرز باریک «دانش تخصصی علوم شناختی» و «وفاداری ۱۰۰٪ به متن پسیج»",
        "explainFa": "دانش شما از کتب گلدستاین، استرنبرگ و فردنبرگ سرعت درک شما از پسیج را دو برابر می‌کند، اما هنگام انتخاب گزینه همیشه از خود بپرسید: **«آیا خودِ این متن چنین ادعایی کرده است؟»** گزینه‌های دارای قیدهای مطلقِ خارج از متن (`all, never, the only, impossible, completely`) تقریباً همیشه [[distractor|گزینهٔ انحرافی]] هستند.",
        "formulaEn": "Golden Rule: True in Neuroscience ≠ True 'According to the Passage' unless stated or implied in the text!",
        "tests": [
          {
            "stemEn": "While solving a Reading Comprehension question starting with “According to the passage...”, you spot an option that states a scientifically true fact from cognitive neuroscience, but the passage never mentions or implies it. How should you treat this option?",
            "options": [
              "Select it immediately because scientific facts cannot be wrong",
              "Eliminate it as an out-of-scope distractor",
              "Prefer it over a paraphrase of the passage",
              "Leave the question blank automatically"
            ],
            "answer": 2,
            "explainFa": "در استاندارد سازمان سنجش، ملاکِ درستیِ گزینه در سوالات ریدینگ **صرفاً شواهد درون همان پسیج** است؛ گزاره‌های علمیِ درست اما خارج از محدودهٔ متن (`Out-of-Scope`) یکی از رایج‌ترین تله‌های طراحان برای داوطلبان مسلط به دروس تخصصی هستند و باید حذف شوند."
          }
        ]
      }
    ],
    "comprehensiveTests": [
      {
        "year": 1405,
        "sectionId": "1405-passage-1",
        "qNum": 15,
        "sourceLabelFa": "کنکور ارشد علوم شناختی ۱۴۰۵ · سوال ۱۵",
        "stemEn": "According to the passage, which of the following statements is true?\n(Passage states: \"Two points are emphasized in those research programs: First, there is impressive abundance of available experimental brain data, and second, we have the computing power to meet the enormous requirements to simulate a complex system like the brain.\")",
        "options": [
          "The amount of available experimental data on the human brain is extremely limited.",
          "Cognitive science has failed to understand how cognition works in the human brain.",
          "Scientific understanding of the operational principles of the brain has been on the wane.",
          "Based on research findings, we are now technologically prepared to simulate the brain."
        ],
        "answer": 4,
        "explainFa": "ببینید چطور وفاداری به متن و حذف قطب‌های معکوس جواب می‌دهد: گزینهٔ ۱ می‌گوید داده محدود است (متن می‌گوید `impressive abundance` = وفور چشمگیر!)؛ گزینهٔ ۲ می‌گوید علوم شناختی شکست خورده (متن می‌گوید `enabled a rich scientific understanding`!)؛ گزینهٔ ۳ می‌گوید درک علمی رو به افول است (`on the wane` — برعکسِ `improved understanding`!). گزینهٔ ۴ دقیقاً بازنویسیِ داشتن توان محاسباتی و داده‌های لازم برای شبیه‌سازی مغز در متن است!"
      }
    ],
    "relatedIds": [
      "reading-detail-paraphrase",
      "reading-except-and-word-scan",
      "morphology-roots-prefixes"
    ]
  }
];
