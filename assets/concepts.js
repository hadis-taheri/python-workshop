/* Concept-first teaching: every section opens with a big-picture intro, then one
   card per idea (what it is, a real-world example, a tiny code sample + its output,
   and a "try it" button). Cards are revealed one by one in the workshop.
   window.CONCEPTS[lessonKey] = { intro: {title, what, why, visual}, items: [card] }
   card = { term, title, en (English name), what, life: [emoji, text], code, out, note }
   visual types: flow, branch, loop, boxes, cells, kv, machine */
(function () {
  "use strict";
  var C = String.raw;

  // One world for every example: the "Python restaurant". The computer is the chef,
  // a program is a recipe, output is the plate that reaches the table, variables are
  // labelled kitchen jars, if is the waiter's decisions, loops are repeated kitchen work …
  var CONCEPTS = {
    // ================================================================ intro
    intro: {
      intro: {
        title: "برنامه‌نویسی یعنی چه؟",
        what: "این بخش درباره‌ی این است که برنامه چیست، کد چیست، و وقتی برنامه اجرا می‌شود چه اتفاقی می‌افتد.",
        why: "در کل این کارگاه همین رستوران همراه ماست: متغیر می‌شود ظرف‌های برچسب‌دار آشپزخانه، شرط می‌شود تصمیم‌های گارسون، حلقه می‌شود کارهای تکراری آشپز. این‌طوری ذهنت در یک فضا می‌ماند. در دنیای واقعی هم برنامه‌نویسی همین کار را می‌کند: کارهای تکراری را خودکار می‌کند.",
        visual: { type: "flow", steps: ["✍️ کد می‌نویسی", "🐍 پایتون می‌خواندش", "▶ اجرا", "🖥 خروجی"] },
      },
      items: [
        { term: "برنامه", title: "برنامه = دستور پخت", en: "Program",
          what: "برنامه چند خط دستور است که کامپیوتر از بالا به پایین، یکی‌یکی اجرا می‌کند.",
          life: ["📜", "دستور پخت ماکارونی در کتاب رستوران: «آب را جوش بیاور، ماکارونی را بریز، ۱۰ دقیقه صبر کن». ترتیب مهم است و هر قدم باید دقیق باشد."],
          code: C`print("آب را جوش بیاور")
print("ماکارونی را بریز")
print("۱۰ دقیقه صبر کن")`,
          out: "آب را جوش بیاور\nماکارونی را بریز\n۱۰ دقیقه صبر کن",
          note: "هر خط یک دستور است و به همان ترتیبی که نوشته شده اجرا می‌شود." },
        { term: "کد", title: "کد = متن دستور پخت", en: "Code",
          what: "به متنی که به زبان پایتون می‌نویسیم «کد» می‌گویند. کد باید دقیق باشد؛ کامپیوتر غلط املایی را نمی‌بخشد.",
          life: ["🧾", "فیشی که گارسون می‌نویسد و به آشپزخانه می‌دهد. اگر بدخط یا ناقص باشد، آشپز نمی‌فهمد چه بپزد. کامپیوتر هم کد غلط را نمی‌فهمد."],
          code: C`print("به رستوران پایتون خوش آمدید!")`, out: "به رستوران پایتون خوش آمدید!" },
        { term: "اجرا (Run)", title: "اجرا = واقعاً پختن", en: "Run (execute)",
          what: "تا وقتی کد را اجرا نکنی، فقط یک متن است. «اجرا» یعنی کامپیوتر دستورها را واقعاً انجام بدهد.",
          life: ["🔥", "داشتن دستور پخت با پختن غذا فرق دارد. اجرا یعنی آشپز واقعاً سر اجاق برود و بپزد."],
          code: C`print("تعداد پیتزاها:", 2 + 3)`, out: "تعداد پیتزاها: 5",
          note: "در VS Code با دکمه‌ی ▶ و این‌جا با «اجرا کن» کد اجرا می‌شود." },
        { term: "خروجی (Output)", title: "خروجی = بشقابی که سر میز می‌رسد", en: "Output",
          what: "خروجی چیزی است که برنامه بعد از اجرا به تو نشان می‌دهد؛ مثلاً متنی که روی صفحه چاپ می‌شود.",
          life: ["🍽️", "بشقابی که از پنجره‌ی آشپزخانه بیرون می‌آید و سر میز می‌رسد. مشتری دستور پخت را نمی‌بیند؛ فقط نتیجه را می‌بیند."],
          code: C`print("جمع صورت‌حساب:", 45000 + 30000)`, out: "جمع صورت‌حساب: 75000" },
      ],
    },

    // ================================================================ 1
    1: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی این است که داده را در متغیر نگه داریم، نوعش را بشناسیم و با <code>print</code> نشانش بدهیم.",
        why: "تقریباً هر برنامه‌ای همین سه کار را انجام می‌دهد: داده را نگه می‌دارد، رویش کار می‌کند و نتیجه را نشان می‌دهد.",
        visual: { type: "boxes", items: [["dish", '"پیتزا"', "متن (str)"], ["count", "2", "عدد صحیح (int)"], ["weight", "0.5", "اعشاری (float)"], ["is_ready", "True", "درست/غلط (bool)"]] },
      },
      items: [
        { term: "print", title: "print: نشان دادن روی صفحه", en: "print function",
          what: "هر چیزی که داخل پرانتز print بگذاری، روی صفحه نمایش داده می‌شود. متن را داخل گیومه می‌نویسیم.",
          code: C`print("سفارش میز ۵ آماده است!")`, out: "سفارش میز ۵ آماده است!" },
        { term: "متن یا عدد؟", title: "گیومه همه‌چیز را عوض می‌کند", en: "String vs. number",
          what: "عدد را بدون گیومه می‌نویسیم و پایتون با آن حساب می‌کند. اگر همان را داخل گیومه بگذاری، می‌شود «متن» و دیگر حساب نمی‌شود.",
          code: C`print(2 + 3)
print("2 + 3")`, out: "5\n2 + 3" },
        { term: "متغیر", title: "متغیر", en: "Variable",
          what: "متغیر جایی است برای نگه داشتن یک مقدار، با یک اسم. با = چیزی را داخلش می‌گذاری و هر جا اسمش را بیاوری، پایتون محتوایش را جایش می‌گذارد.",
          life: ["🏺", "ظرف‌های آشپزخانه با برچسب «شکر» و «نمک». آشپز لازم نیست هر بار بچشد؛ از روی برچسب پیدایشان می‌کند."],
          code: C`sugar = 3
print(sugar)
print(sugar + 2)`, out: "3\n5",
          note: "علامت = در پایتون یعنی «بریز داخل»، نه «مساوی است». سمت چپ اسم ظرف است و سمت راست چیزی که داخلش می‌ریزی." },
        { term: "عوض کردن مقدار", title: "مقدار متغیر عوض می‌شود", en: "Reassignment",
          what: "به متغیر می‌شود دوباره مقدار داد. مقدار قبلی دور ریخته می‌شود و مقدار تازه جایش می‌نشیند.",
          code: C`soup = "سوپ جو"
soup = "سوپ قارچ"
print(soup)`, out: "سوپ قارچ" },
        { term: "نوع داده", title: "هر مقدار یک «نوع» دارد", en: "Data types",
          what: "پایتون می‌داند هر مقدار چه جور چیزی است: متن (str)، عدد صحیح (int)، عدد اعشاری (float) یا درست/غلط (bool). با type() می‌شود نوع را دید.",
          code: C`print(type("پیتزا"))
print(type(2))
print(type(0.5))
print(type(True))`, out: "<class 'str'>\n<class 'int'>\n<class 'float'>\n<class 'bool'>" },
        { term: "# توضیح", title: "کامنت", en: "Comment",
          what: "هر چیزی بعد از <code>#</code> <b>توضیح</b> (comment) است. پایتون آن را نادیده می‌گیرد؛ برای آدم‌ها نوشته می‌شود، تا به خودت یا دیگران بگویی کد چه کار می‌کند.",
          code: C`# نمک کمتر بریز
print("سوپ آماده است")   # این توضیح هم اجرا نمی‌شود`, out: "سوپ آماده است" },
        { term: "+ − * /", title: "عملگرهای حساب", en: "Arithmetic operators",
          what: "پایتون مثل ماشین‌حساب جمع، تفریق، ضرب و تقسیم می‌کند. ضرب با * است و تقسیم با /. نتیجه‌ی / همیشه اعشاری است.",
          code: C`price = 185000
count = 2
print(price * count)
print(price * count / 4)`, out: "370000\n92500.0" },
        { term: "// % **", title: "تقسیم بی‌اعشار، باقی‌مانده و توان", en: "Floor division, modulo and power",
          what: "<code>//</code> تقسیم می‌کند و اعشار را دور می‌ریزد، <code>%</code> باقی‌مانده‌ی تقسیم را می‌دهد و <code>**</code> توان است.",
          life: ["🍕", "۱۰ برش پیتزا بین ۳ نفر: هر نفر ۳ برش کامل می‌گیرد (۱۰ // ۳) و ۱ برش اضافه می‌ماند (۱۰ % ۳)."],
          code: C`slices = 10
people = 3
print(slices // people)   # برش کامل برای هر نفر
print(slices % people)    # برش اضافه
print(2 ** 3)`, out: "3\n1\n8",
          note: "با <code>%</code> زوج و فرد را هم می‌فهمیم: اگر <code>n % 2</code> صفر باشد، n زوج است." },
        { term: "int() / float() / str()", title: "تبدیل نوع", en: "Casting (type conversion)",
          what: "گاهی مقدار در نوعِ اشتباه است؛ مثلاً عددی که داخل گیومه آمده. با <code>int()</code> به عدد صحیح، با <code>float()</code> به عدد اعشاری و با <code>str()</code> به متن تبدیلش می‌کنیم. به این کار <b>تبدیل نوع</b> یا <b>Casting</b> می‌گویند.",
          code: C`print(int("2") * 185000)    # متن به عدد صحیح
print(float("1.5") * 2)     # متن به عدد اعشاری: وزن گوشت
print("میز " + str(5))      # عدد به متن`, out: "370000\n3.0\nمیز 5",
          note: "بدون <code>str()</code>، <code>\"میز \" + 5</code> خطا می‌دهد؛ متن و عدد را نمی‌شود به هم چسباند." },
      ],
    },

    // ================================================================ 2
    2: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی کار با متن است، و این‌که با <code>input</code> از کاربر چیزی بپرسیم.",
        why: "رستوران بدون متن نمی‌چرخد: منو، فیش سفارش، پیام «سفارشتان آماده است». برنامه‌ای هم که نتواند سفارش بگیرد، هر بار همان غذای ثابت را می‌پزد.",
        visual: { type: "cells", items: ["P", "i", "z", "z", "a"], neg: true },
      },
      items: [
        { term: "رشته", title: "رشته = متن داخل گیومه", en: "String",
          what: "متن را داخل \" \" یا ' ' می‌گذاریم تا پایتون بفهمد این متن است، نه اسم متغیر.",
          code: C`dish = "Pizza"
print(dish)`, out: "Pizza" },
        { term: "شماره‌ی حرف‌ها", title: "هر حرف یک شماره دارد، از صفر", en: "Indexing",
          what: "با [ ] می‌شود یک حرف را برداشت. شماره‌ی اولین حرف ۰ است. شماره‌ی منفی از آخر می‌شمارد: ‎-1 یعنی آخرین حرف.",
          code: C`dish = "Pizza"
print(dish[0])
print(dish[-1])`, out: "P\na" },
        { term: "[1:4]", title: "برش = یک تکه از متن", en: "Slicing",
          what: "با <code>[شروع:پایان]</code> یک تکه از متن را برمی‌داریم: از خانه‌ی شروع تا <b>قبل از</b> خانه‌ی پایان. برای لیست هم همین‌طور کار می‌کند.",
          code: C`dish = "Pizza"
print(dish[0:3])
print(dish[1:4])`, out: "Piz\nizz",
          note: "اگر شروع را ننویسی از اول می‌گیرد، و اگر پایان را ننویسی تا آخر: <code>dish[:2]</code> می‌شود Pi." },
        { term: "len", title: "len = طول متن", en: "len() function",
          what: "len() می‌شمارد متن چند حرف دارد. فاصله هم یک حرف حساب می‌شود.",
          code: C`print(len("Pizza"))
print(len("پیتزا مخصوص"))`, out: "5\n11" },
        { term: "+ برای متن", title: "چسباندن متن‌ها", en: "Concatenation",
          what: "با + دو متن به هم می‌چسبند. فاصله را باید خودت اضافه کنی.",
          code: C`first = "پیتزا"
second = "مخصوص"
print(first + " " + second)`, out: "پیتزا مخصوص" },
        { term: "upper / strip", title: "متدهای متن", en: "String methods",
          what: "نقطه یعنی «از داخلِ این»: <code>dish.upper()</code> یعنی از ابزارهای خودِ <code>dish</code>، <code>upper</code> را اجرا کن. به تابعی که این‌طور به یک نوع داده چسبیده و با نقطه صدا زده می‌شود، <b>متد</b> (method) می‌گویند. چند متد متن: <code>upper()</code> حروف انگلیسی را بزرگ می‌کند و <code>lower()</code> کوچک، <code>strip()</code> فاصله‌های اضافه‌ی اول و آخر را پاک می‌کند و <code>replace()</code> یک تکه را با تکه‌ی دیگر عوض می‌کند.",
          code: C`dish = "  pasta  "
print(dish.strip())
print(dish.strip().upper())
print("پیتزا قارچ".replace("قارچ", "پپرونی"))`, out: "pasta\nPASTA\nپیتزا پپرونی",
          note: "<code>upper</code> و <code>lower</code> فقط روی حروف انگلیسی اثر دارند؛ حروف فارسی بزرگ و کوچک ندارند. متن را با <code>*</code> هم می‌شود تکرار کرد: <code>\"!\" * 3</code> می‌شود !!!." },
        { term: "f-string", title: "f-string: متن با جای خالی", en: "f-string (formatted string)",
          what: "یک f قبل از گیومه بگذار. هر متغیری که داخل { } بنویسی، با مقدارش پر می‌شود.",
          code: C`table = 5
dish = "پیتزا"
print(f"میز {table}، غذا: {dish}")`, out: "میز 5، غذا: پیتزا" },
        { term: "input", title: "input: پرسیدن از کاربر", en: "User input",
          what: "input سؤال را نشان می‌دهد، صبر می‌کند تا کاربر چیزی تایپ کند و Enter بزند، و جوابش را برمی‌گرداند.",
          life: ["🙋", "گارسون سر میز می‌پرسد «چی میل دارید؟»، صبر می‌کند تا مشتری جواب بدهد و جوابش را در دفترچه می‌نویسد."],
          code: C`dish = input("چی میل دارید؟ ")
print("سفارش ثبت شد: " + dish)`, out: "چی میل دارید؟ پیتزا\nسفارش ثبت شد: پیتزا",
          note: "در این خروجی، «پیتزا» را کاربر تایپ کرده." },
        { term: "input = متن", title: "جواب input همیشه متن است", en: "input() returns a string",
          what: "حتی اگر کاربر عدد تایپ کند، input آن را «متن» برمی‌گرداند. برای حساب کردن باید با int() تبدیلش کنی.",
          code: C`count = input("چند پرس؟ ")
print(count + count)
print(int(count) + int(count))`, out: "چند پرس؟ 2\n22\n4",
          note: "خط دوم دو متن «2» را به هم چسباند. خط سوم اول آن‌ها را به عدد تبدیل کرد و بعد جمع زد." },
      ],
    },

    // ================================================================ 3
    3: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی شرط است؛ این‌که برنامه بسته به وضعیت تصمیم بگیرد.",
        why: "رستوران بدون تصمیم نمی‌چرخد: غذا موجود است یا نه؟ مبلغ سفارش به حد ارسال رایگان رسیده؟ برنامه هم با شرط به هر وضعیت جواب مناسب می‌دهد.",
        visual: { type: "branch", q: "میز خالی داریم؟", yes: "مشتری را بنشان", no: "در صف انتظار بگذار" },
      },
      items: [
        { term: "True / False", title: "جواب هر سؤال: درست یا غلط", en: "Boolean",
          what: "در پایتون جواب هر سؤال بله/خیر یکی از دو مقدار True (درست) یا False (غلط) است.",
          code: C`free_tables = 5
print(free_tables > 0)
print(free_tables > 10)`, out: "True\nFalse" },
        { term: "== != > <", title: "مقایسه کردن", en: "Comparison operators",
          what: "> بزرگ‌تر، < کوچک‌تر، >= بزرگ‌تر یا مساوی، <= کوچک‌تر یا مساوی، == مساوی، != نامساوی.",
          code: C`weight = 200
print(weight >= 200)
print(weight == 250)
print(weight != 250)`, out: "True\nFalse\nTrue",
          note: "برای مقایسه دو تا مساوی (==) لازم است. یک مساوی یعنی «بریز داخل»." },
        { term: "if", title: "if = اگر", en: "if statement",
          what: "اگر شرط درست باشد، خط‌های تورفته‌ی زیرش اجرا می‌شوند. اگر غلط باشد، از رویشان رد می‌شود.",
          life: ["🍲", "«اگر سوپ سرد شده، گرمش کن.» اگر سرد نشده باشد، کاری نمی‌کنی."],
          code: C`soup_cold = True
if soup_cold:
    print("سوپ را گرم کن")`, out: "سوپ را گرم کن" },
        { term: "else", title: "else = وگرنه", en: "else",
          what: "else کاری است که وقتی شرط if غلط بود انجام می‌شود. else هیچ‌وقت شرط ندارد.",
          code: C`table_free = False
if table_free:
    print("بفرمایید بنشینید")
else:
    print("لطفاً کمی منتظر بمانید")`, out: "لطفاً کمی منتظر بمانید" },
        { term: "elif", title: "elif = وگرنه اگر", en: "elif (else if)",
          what: "وقتی بیشتر از دو حالت داری. شرط‌ها از بالا یکی‌یکی بررسی می‌شوند و اولین شرطِ درست اجرا می‌شود.",
          code: C`total = 300000
if total >= 500000:
    print("ارسال رایگان")
elif total >= 200000:
    print("ارسال نصف قیمت")
else:
    print("هزینه‌ی کامل ارسال")`, out: "ارسال نصف قیمت" },
        { term: "تورفتگی", title: "چهار فاصله = «مال این شرط است»", en: "Indentation",
          what: "خط‌هایی که چهار فاصله جلوتر از if هستند، داخل شرط‌اند. خطی که هم‌تراز if باشد، بیرون از شرط است و همیشه اجرا می‌شود.",
          code: C`spicy = False
if spicy:
    print("فلفل اضافه کن")
print("غذا را سرو کن")`, out: "غذا را سرو کن" },
        { term: "and / or", title: "چند شرط با هم", en: "Logical operators",
          what: "and یعنی هر دو شرط باید درست باشند. or یعنی کافی است یکی درست باشد.",
          code: C`pizza = True
drink = True
if pizza and drink:
    print("منوی ترکیبی با تخفیف")`, out: "منوی ترکیبی با تخفیف" },
      ],
    },

    // ================================================================ 4
    4: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی حلقه است؛ این‌که یک کار را چند بار تکرار کنیم.",
        why: "آشپز خسته می‌شود، کامپیوتر نه. فرستادن پیام به ۱۰۰۰ مشتری یا حساب کردن فروش هر روز ماه، همه با حلقه انجام می‌شوند.",
        visual: { type: "loop", steps: ["شروع", "یک همبرگر کباب کن", "هنوز سفارش مانده؟"], yes: "بله، بعدی", no: "نه، تمام" },
      },
      items: [
        { term: "حلقه", title: "حلقه: تکرار یک کار", en: "Loop",
          what: "حلقه چند خط کد را بارها اجرا می‌کند. خط‌هایی که تکرار می‌شوند، تورفته‌اند (مثل if).",
          life: ["🍔", "سرآشپز می‌گوید «سه تا همبرگر کباب کن». یک دستور داده، ولی آشپز سه بار همان کار را تکرار می‌کند."],
          code: C`for i in range(3):
    print("یک همبرگر کباب شد")`, out: "یک همبرگر کباب شد\nیک همبرگر کباب شد\nیک همبرگر کباب شد" ,
          note: "این‌جا فقط ببین که یک خط سه بار اجرا شد. <code>range</code> و <code>for</code> را در کارت‌های بعد، یکی‌یکی می‌بینیم." },
        { term: "range", title: "range = یک ردیف عدد", en: "range()",
          what: "range یک ردیف عدد پشت سر هم می‌سازد. <code>range(5)</code> یعنی ۰ تا ۴. <code>range(1, 5)</code> از ۱ شروع می‌کند و <b>قبل از</b> ۵ می‌ایستد؛ خود عدد پایان حساب نمی‌شود. عدد سوم هم <b>گام</b> (step) است: <code>range(0, 10, 2)</code> یعنی ۰، ۲، ۴، ۶، ۸.",
          code: C`print(list(range(5)))
print(list(range(1, 5)))
print(list(range(0, 10, 2)))`, out: "[0, 1, 2, 3, 4]\n[1, 2, 3, 4]\n[0, 2, 4, 6, 8]",
          note: "<code>list(...)</code> این‌جا فقط برای این است که عددها را یک‌جا ببینیم؛ لیست را در درس ۵ کامل می‌بینیم. range خودش چیزی را تکرار نمی‌کند، فقط عدد می‌سازد. تکرار کارِ for است." },
        { term: "for و range", title: "for = به تعداد مشخص", en: "for loop with range()",
          what: "for روی عددهایی که range ساخته می‌چرخد. <code>for i in range(3)</code> یعنی سه دور؛ در هر دور، i شماره‌ی همان دور را نگه می‌دارد: ۰، ۱ و ۲. وقتی فقط «چند بار» مهم است، از این استفاده می‌کنیم.",
          code: C`for i in range(3):
    print("پیاز شماره", i)`, out: "پیاز شماره 0\nپیاز شماره 1\nپیاز شماره 2" },
        { term: "for روی چیزها", title: "for = برای هر کدام از …", en: "Looping over items",
          what: "for می‌تواند مستقیم روی یک لیست یا متن بچرخد و هر دور یکی از اعضا را بدهد؛ بدون شماره و بدون range.",
          life: ["🥤", "«برای هر میز یک پارچ آب ببر»: گارسون یکی‌یکی سراغ میزها می‌رود."],
          code: C`for table in ["میز ۱", "میز ۲", "میز ۳"]:
    print("آب برای", table)`, out: "آب برای میز ۱\nآب برای میز ۲\nآب برای میز ۳",
          note: "فرقش با <code>for … in range</code>: آن‌جا هر دور یک <b>عدد</b> دستت است و فقط «چند بار» مهم است؛ این‌جا هر دور <b>خودِ عضو</b> دستت است. قاعده‌ی ساده: «چند بار …» ← range؛ «برای هر کدام از …» ← مستقیم روی خود لیست." },
        { term: "while", title: "while = تا وقتی که …", en: "while loop",
          what: "while تا وقتی شرطش درست است تکرار می‌کند. داخل حلقه باید چیزی عوض شود تا یک روز شرط غلط شود.",
          code: C`plates = 3
while plates > 0:
    print("یک بشقاب سرو شد")
    plates = plates - 1
print("پیشخوان خالی شد")`, out: "یک بشقاب سرو شد\nیک بشقاب سرو شد\nیک بشقاب سرو شد\nپیشخوان خالی شد" },
        { term: "حلقه‌ی بی‌پایان", title: "مراقب باش حلقه تمام شود", en: "Infinite loop",
          what: "اگر شرط while هیچ‌وقت غلط نشود، برنامه برای همیشه تکرار می‌کند و گیر می‌کند.",
          code: C`plates = 3
while plates > 0:
    print("یک بشقاب سرو شد")
    # plates = plates - 1   ← این خط جا افتاده!`, out: "یک بشقاب سرو شد\nیک بشقاب سرو شد\nیک بشقاب سرو شد\n… (تا ابد)" },
        { term: "break", title: "break = همین حالا دست نگه دار", en: "break statement",
          what: "break حلقه را همان لحظه تمام می‌کند، حتی اگر دورهایش هنوز باقی مانده باشد.",
          code: C`for i in range(10):
    if i == 3:
        break
    print("تخم‌مرغ", i)`, out: "تخم‌مرغ 0\nتخم‌مرغ 1\nتخم‌مرغ 2" },
        { term: "continue", title: "continue = این یکی را رد کن", en: "continue statement",
          what: "continue بقیه‌ی همین دور را رد می‌کند و می‌رود سراغ دور بعد. فرقش با break این است که break کل حلقه را تمام می‌کند.",
          code: C`for table in range(1, 5):
    if table == 2:
        continue
    print("آب برای میز", table)`, out: "آب برای میز 1\nآب برای میز 3\nآب برای میز 4" },
      ],
    },

    // ================================================================ 5
    5: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی لیست است؛ این‌که چند چیز را با هم، به ترتیب، در یک متغیر نگه داریم.",
        why: "داده‌های رستوران چندتایی‌اند: منو، سفارش‌های امروز، قیمت‌ها. با لیست همه یک‌جا نگه داشته می‌شوند و با یک حلقه روی همه کار می‌کنی.",
        visual: { type: "cells", items: ["پیتزا", "پاستا", "سالاد", "سوپ"] },
      },
      items: [
        { term: "لیست", title: "لیست = چند چیز پشت سر هم", en: "List",
          what: "لیست را داخل [ ] می‌نویسیم و اعضا را با ویرگول جدا می‌کنیم.",
          life: ["📋", "منوی امروز روی تخته: پیتزا، پاستا، سالاد."],
          code: C`menu = ["پیتزا", "پاستا", "سالاد"]
print(menu)`, out: "['پیتزا', 'پاستا', 'سالاد']" },
        { term: "[0]", title: "شماره‌ها از صفر", en: "Index",
          what: "اولین عضو در خانه‌ی ۰ است، دومی در ۱، و همین‌طور. ‎-1 یعنی آخرین عضو.",
          code: C`menu = ["پیتزا", "پاستا", "سالاد"]
print(menu[0])
print(menu[-1])`, out: "پیتزا\nسالاد" },
        { term: "append / remove", title: "اضافه و حذف", en: "List methods",
          what: "append یک عضو به آخر لیست اضافه می‌کند. remove یک عضو را با اسمش حذف می‌کند. هر دو <b>متد</b>ِ لیست‌اند؛ برای همین با نقطه بعد از اسم لیست می‌آیند: <code>menu.append(...)</code>.",
          code: C`menu = ["پیتزا", "پاستا"]
menu.append("سوپ")
menu.remove("پاستا")
print(menu)`, out: "['پیتزا', 'سوپ']" ,
          note: "تابع با پرانتز صدا زده می‌شود و چیز را داخلش می‌گذاری: <code>len(menu)</code>. متد بعد از نقطه می‌آید: <code>menu.append(\"سوپ\")</code>. هر نوع داده متدهای خودش را دارد؛ عدد مثلاً <code>append</code> ندارد و <code>count.append(...)</code> خطای AttributeError می‌دهد." },
        { term: "insert / pop / del", practice: true, title: "اضافه و حذف با شماره‌ی خانه", en: "insert(), pop() and del",
          what: "<code>insert(i, x)</code> چیزی را در خانه‌ی شماره‌ی i می‌گذارد. <code>pop(i)</code> خانه‌ی i را برمی‌دارد و تحویل می‌دهد؛ بدون عدد، آخری را. <code>del</code> خانه را حذف می‌کند و چیزی تحویل نمی‌دهد.",
          code: C`menu = ["پیتزا", "پاستا", "سالاد"]
menu.insert(0, "سوپ")
print(menu)
first = menu.pop(0)
print(first)
del menu[0]
print(menu)`, out: "['سوپ', 'پیتزا', 'پاستا', 'سالاد']\nسوپ\n['پاستا', 'سالاد']",
          note: "<code>remove</code> با <b>مقدار</b> حذف می‌کند، مثل <code>remove(\"پاستا\")</code>؛ <code>pop</code> و <code>del</code> با <b>شماره‌ی خانه</b>." },
        { term: "len / sum / max", title: "حساب روی کل لیست", en: "Built-in functions",
          what: "len تعداد اعضا را می‌دهد، sum جمعشان را و max بزرگ‌ترینشان را.",
          code: C`bill = [185000, 95000, 40000]
print(len(bill))
print(sum(bill))
print(max(bill))`, out: "3\n320000\n185000" },
        { term: "for روی لیست", title: "سر زدن به همه‌ی اعضا", en: "Looping through a list",
          what: "با for می‌شود یکی‌یکی سراغ همه‌ی اعضای لیست رفت.",
          code: C`for dish in ["پیتزا", "سوپ"]:
    print("در حال پخت:", dish)`, out: "در حال پخت: پیتزا\nدر حال پخت: سوپ" },
        { term: "tuple", title: "تاپل = لیستِ قفل‌شده", en: "Tuple",
          what: "تاپل مثل لیست است ولی با پرانتز ( ) نوشته می‌شود و بعد از ساخته شدن قابل تغییر نیست.",
          code: C`hours = (12, 23)
print(hours[0])
hours[0] = 10   # ساعت شروع را عوض کن؟`, out: "12\nTypeError: 'tuple' object does not support item assignment",
          note: "خط آخر خطا می‌دهد: تاپل قفل است و خانه‌هایش عوض نمی‌شوند. اگر چیزی باید عوض شود، لیست بساز: <code>hours = [12, 23]</code>." },
        { term: "set", title: "set = بدون تکرار", en: "Set",
          what: "set اعضای تکراری را خودش حذف می‌کند. ترتیب هم ندارد؛ یعنی خانه‌ی شماره‌دار ندارد: نمی‌شود گفت «عضو اول»، <code>needs[0]</code> خطا می‌دهد، و موقع چاپ ممکن است ترتیبش با چیزی که نوشتی فرق کند.",
          code: C`needs = {"پیاز", "گوجه", "پیاز"}
print(len(needs))
print("پیاز" in needs)   # هست یا نیست؟`, out: "2\nTrue",
          note: "در لیست می‌پرسی «خانه‌ی شماره‌ی صفر چیست؟»؛ در set فقط می‌پرسی «این هست یا نه؟»، با <code>in</code>." },
      ],
    },

    // ================================================================ 6
    6: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی دیکشنری است؛ این‌که چیزها را با اسم پیدا کنیم، نه با شماره.",
        why: "هر سفارش چند ویژگی دارد: شماره‌ی میز، غذا، تعداد، پرداخت شده یا نه. دیکشنری همه را با اسم‌های معنی‌دار کنار هم نگه می‌دارد. اپ‌های سفارش غذا هم داده‌هایشان را دقیقاً همین شکلی می‌فرستند.",
        visual: { type: "kv", rows: [["\"پیتزا\"", "185000"], ["\"پاستا\"", "140000"], ["\"سالاد\"", "95000"]] },
      },
      items: [
        { term: "دیکشنری", title: "دیکشنری: اسم ← مقدار", en: "Dictionary",
          what: "دیکشنری را داخل { } می‌نویسیم. هر عضو یک کلید دارد و یک مقدار، که با : از هم جدا می‌شوند.",
          life: ["📖", "منوی رستوران: اسم غذا (کلید) را پیدا می‌کنی و قیمتش (مقدار) را کنارش می‌بینی."],
          code: C`menu = {"پیتزا": 185000, "سالاد": 95000}
print(menu["سالاد"])`, out: "95000" },
        { term: "کلید و مقدار", title: "اطلاعات یک سفارش در یک متغیر", en: "Key–value pairs",
          what: "با اسم کلید داخل [ ]، مقدارش را می‌گیری.",
          code: C`order = {"table": 5, "dish": "پیتزا", "count": 2}
print(order["dish"])
print(order["count"])`, out: "پیتزا\n2" },
        { term: "اضافه / تغییر", title: "اصلاح کردن سفارش", en: "Adding / updating items",
          what: "با = به یک کلید مقدار می‌دهی. اگر کلید از قبل بود عوض می‌شود، و اگر نبود اضافه می‌شود.",
          code: C`order = {"dish": "پیتزا", "count": 2}
order["count"] = 3
order["drink"] = "دوغ"
print(order)`, out: "{'dish': 'پیتزا', 'count': 3, 'drink': 'دوغ'}" },
        { term: "get", practice: true, title: "get = درخواست بدون دردسر", en: "get() method",
          what: "اگر کلیدی وجود نداشته باشد، [ ] خطا می‌دهد. get خطا نمی‌دهد و یک مقدار پیش‌فرض برمی‌گرداند.",
          code: C`order = {"dish": "پیتزا"}
print(order.get("dessert", "بدون دسر"))`, out: "بدون دسر" },
        { term: "items()", title: "خواندن همه‌ی کلیدها و مقدارها", en: "items() method",
          what: "با for و items() یکی‌یکی همه‌ی جفت‌های کلید و مقدار را می‌گیری.",
          code: C`prices = {"پیتزا": 185000, "دوغ": 25000}
for dish, price in prices.items():
    print(dish, price)`, out: "پیتزا 185000\nدوغ 25000" },
        { term: "جعبه در جعبه", title: "لیست داخل دیکشنری", en: "Nested data",
          what: "مقدار یک کلید می‌تواند خودش یک لیست یا حتی یک دیکشنری دیگر باشد.",
          code: C`order = {"table": 5, "dishes": ["پیتزا", "سالاد"]}
print(order["dishes"][0])`, out: "پیتزا" },
      ],
    },

    // ================================================================ 7
    7: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی تابع است؛ این‌که یک کار را یک بار بنویسیم و هر بار لازم شد صدایش بزنیم.",
        why: "اگر حساب صورت‌حساب را در ده جای برنامه لازم داری، به‌جای ده بار نوشتنش، یک بار تابعش را می‌نویسی. اگر قیمت یا مالیات عوض شد، فقط یک جا درستش می‌کنی.",
        visual: { type: "machine", input: "185000 و 2", name: "bill", output: "370000" },
      },
      items: [
        { term: "تابع", title: "تابع = دستگاهی که کاری انجام می‌دهد", en: "Function",
          what: "یک بار تعریفش می‌کنی و هر چند بار خواستی استفاده‌اش می‌کنی.",
          life: ["🧃", "آبمیوه‌گیری آشپزخانه: میوه می‌دهی (ورودی)، آب‌میوه تحویل می‌گیری (خروجی). لازم نیست بدانی داخلش چه می‌گذرد."],
          code: C`print(len("پیتزا"))`, out: "5",
          note: "len یک تابع آماده است: متن می‌گیرد و تعداد حروف را برمی‌گرداند." },
        { term: "def", title: "def: تعریف کردن؛ صدا زدن: اجرا کردن", en: "Defining and calling a function",
          what: "با def تابع را تعریف می‌کنی. تعریف به‌تنهایی کاری انجام نمی‌دهد؛ وقتی اسمش را با () صدا بزنی، اجرا می‌شود.",
          code: C`def make_tea():
    print("یک چای آماده شد")

make_tea()
make_tea()`, out: "یک چای آماده شد\nیک چای آماده شد" },
        { term: "ورودی (پارامتر)", title: "به تابع اطلاعات بده", en: "Parameters and arguments",
          what: "داخل پرانتز def اسم ورودی‌ها را می‌نویسی. موقع صدا زدن، مقدارشان را می‌دهی.",
          code: C`def make_pizza(topping):
    print("پیتزا با " + topping)

make_pizza("قارچ")
make_pizza("پپرونی")`, out: "پیتزا با قارچ\nپیتزا با پپرونی" },
        { term: "return", title: "return: جواب را پس بده", en: "Return value",
          what: "return نتیجه را به بیرون از تابع برمی‌گرداند تا بشود در یک متغیر نگهش داشت یا با آن حساب کرد. print فقط نشان می‌دهد.",
          code: C`def bill(price, count):
    return price * count

total = bill(185000, 2)
print(total + 20000)   # به‌اضافه‌ی هزینه‌ی ارسال`, out: "390000" },
        { term: "مقدار پیش‌فرض", title: "اگر ورودی را ندادی", en: "Default parameter",
          what: "می‌شود برای ورودی مقدار پیش‌فرض گذاشت. اگر موقع صدا زدن داده نشود، همان پیش‌فرض استفاده می‌شود.",
          code: C`def tea(sugar=1):
    print("چای با", sugar, "قند")

tea()
tea(3)`, out: "چای با 1 قند\nچای با 3 قند" },
      ],
    },

    // ================================================================ 8
    8: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی خطاهاست؛ این‌که پیغام خطا را بخوانیم و بفهمیم چه شده و کجا.",
        why: "در هر آشپزخانه‌ای هر روز اتفاق پیش‌بینی‌نشده می‌افتد؛ برنامه‌نویس‌های حرفه‌ای هم هر روز خطا می‌گیرند. پیغام خطا دقیقاً می‌گوید کجا و چه شده. برنامه‌ی خوب، مثل رستوران خوب، با یک اتفاق ساده تعطیل نمی‌شود.",
        visual: { type: "flow", steps: ["▶ کد اجرا شد", "✋ خطا: کار متوقف شد", "🔎 پیغام را از پایین بخوان", "🛠 درستش کن"] },
      },
      items: [
        { term: "خطا", title: "خطا: برنامه متوقف می‌شود", en: "Error (exception)",
          what: "وقتی خطا رخ می‌دهد، پایتون می‌ایستد و پیغامی نشان می‌دهد که می‌گوید چه شده و کجا.",
          code: C`print(370000 / 0)`,
          out: "Traceback (most recent call last):\n  File \"main.py\", line 1, in <module>\nZeroDivisionError: division by zero" },
        { term: "خواندن پیغام", title: "پیغام خطا را از پایین بخوان", en: "Traceback",
          what: "خط آخر مهم‌ترین خط است: نوع خطا و توضیحش. کلمه‌ی line هم می‌گوید کدام خط کد مشکل دارد.",
          code: C`dish = "پیتزا"
print(dsh)`,
          out: "Traceback (most recent call last):\n  File \"main.py\", line 2, in <module>\nNameError: name 'dsh' is not defined. Did you mean: 'dish'?",
          note: "خط ۲، NameError: اسم dsh را نمی‌شناسد. پایتون حتی پیشنهاد داده: منظورت dish بود؟" },
        { term: "SyntaxError", title: "خطای نوشتن", en: "Syntax error",
          what: "کد درست نوشته نشده؛ مثلاً گیومه یا پرانتز یا دو نقطه جا افتاده. پایتون اصلاً اجرا را شروع نمی‌کند.",
          code: C`print("سلام)`,
          out: "  File \"main.py\", line 1\n    print(\"سلام)\n          ^\nSyntaxError: unterminated string literal" },
        { term: "خطای اجرا", title: "درست نوشته شده، ولی وسط کار مشکل پیش آمد", en: "Runtime error",
          what: "کد ایراد نوشتاری ندارد، ولی وسط اجرا به چیزی برمی‌خورد که نمی‌شود انجامش داد؛ مثل تبدیل کلمه به عدد.",
          code: C`count = int("دو")`,
          out: "ValueError: invalid literal for int() with base 10: 'دو'" },
        { term: "try / except", practice: true, title: "try = امتحان کن، except = نقشه‌ی جایگزین", en: "Exception handling",
          what: "کدی که ممکن است خطا بدهد را داخل try می‌گذاری. اگر خطا شد، به‌جای از کار افتادن، بخش except اجرا می‌شود.",
          code: C`try:
    count = int("دو")
except ValueError:
    print("لطفاً تعداد را با عدد بنویسید")`, out: "لطفاً تعداد را با عدد بنویسید" },
        { term: "else / finally", practice: true, title: "چند except، else و finally", en: "Multiple except, else and finally",
          what: "برای هر نوع خطا می‌شود یک except جدا نوشت. <code>else</code> فقط وقتی اجرا می‌شود که خطایی پیش نیامده، و <code>finally</code> همیشه اجرا می‌شود؛ چه خطا باشد، چه نباشد.",
          code: C`try:
    people = int("0")
    share = 400000 / people
except ValueError:
    print("تعداد را با عدد بنویسید")
except ZeroDivisionError:
    print("بین صفر نفر نمی‌شود تقسیم کرد")
else:
    print("سهم هر نفر:", share)
finally:
    print("فیش بسته شد")`, out: "بین صفر نفر نمی‌شود تقسیم کرد\nفیش بسته شد" },
        { term: "None", practice: true, title: "None = بشقاب خالی", en: "None (no value)",
          what: "None یعنی «مقداری وجود ندارد». تابعی که return ندارد، None برمی‌گرداند.",
          code: C`dessert = None
print(dessert)`, out: "None" },
      ],
    },

    // ================================================================ 9
    9: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی فایل و JSON است؛ این‌که داده بعد از بسته شدن برنامه هم بماند.",
        why: "رستوران بدون دفتر، هر روز از صفر شروع می‌کند: نه حساب دیروز را دارد، نه مشتری‌های ثابتش را. برنامه هم برای سفارش‌ها، تنظیمات و گزارش فروش به فایل نیاز دارد.",
        visual: { type: "flow", steps: ["🐍 برنامه", "✍️ نوشتن در فایل", "📄 orders.txt", "📖 خواندن، فردا"] },
      },
      items: [
        { term: "فایل", title: "فایل: داده‌ای که می‌ماند", en: "File",
          what: "متغیر مثل حافظه‌ی گارسون است و فایل مثل دفتری که بعداً هم می‌شود سراغش رفت.",
          life: ["📓", "اگر گارسون سفارش‌ها را فقط در ذهنش نگه دارد، آخر شب یادش می‌رود؛ اگر در دفتر بنویسد، فردا هم هست."],
          code: C`with open("orders.txt", "w", encoding="utf-8") as f:
    f.write("میز ۵: پیتزا")
print("ثبت شد")`, out: "ثبت شد" },
        { term: "حالت‌های open", title: "\"w\" ، \"a\" ، \"r\"", en: "File modes",
          what: "\"w\" یعنی بنویس (اگر فایل از قبل چیزی داشت، پاک می‌شود). \"a\" یعنی به آخرش اضافه کن. \"r\" یا هیچ‌چیز یعنی فقط بخوان.",
          code: C`with open("orders.txt", "a", encoding="utf-8") as f:
    f.write("\nمیز ۲: سالاد")

with open("orders.txt", encoding="utf-8") as f:
    print(f.read())`, out: "میز ۵: پیتزا\nمیز ۲: سالاد",
          note: "این مثال فرض می‌کند کارت قبلی را اجرا کرده‌ای و orders.txt از قبل ساخته شده است." },
        { term: "with", title: "with = خودکار می‌بندد", en: "Context manager (with)",
          what: "with فایل را باز می‌کند و وقتی کارت تمام شد، خودش آن را می‌بندد تا چیزی گم نشود.",
          life: ["🧊", "در یخچال آشپزخانه که بعد از برداشتن مواد، خودش بسته می‌شود تا چیزی خراب نشود."],
          code: C`with open("orders.txt", encoding="utf-8") as f:
    lines = f.readlines()
print("تعداد سفارش‌ها:", len(lines))`, out: "تعداد سفارش‌ها: 2",
          note: "این مثال هم فرض می‌کند دو کارت قبلی را اجرا کرده‌ای." },
        { term: "JSON", title: "JSON: قالب استاندارد داده", en: "JSON",
          what: "JSON شبیه دیکشنری پایتون است، با چند قانون سخت‌تر: همه‌ی متن‌ها و کلیدها با گیومه‌ی دوتایی، و true و false با حرف کوچک.",
          code: C`import json
order = {"dish": "پیتزا", "paid": True}
print(json.dumps(order, ensure_ascii=False))`, out: "{\"dish\": \"پیتزا\", \"paid\": true}" },
        { term: "true / null", title: "پایتون ↔ JSON: چه چیزی چه می‌شود؟", en: "Python ↔ JSON types",
          what: "وقتی داده‌ی پایتون JSON می‌شود، بعضی چیزها شکلشان عوض می‌شود: دیکشنری ← <code>{ }</code>، لیست ← <code>[ ]</code>، <code>True</code> و <code>False</code> ← <code>true</code> و <code>false</code>، <code>None</code> ← <code>null</code>، و متن همیشه با گیومه‌ی دوتایی.",
          code: C`import json
order = {"dish": 'پیتزا', "extras": ["قارچ", "پنیر"], "paid": True, "note": None}
print(json.dumps(order, ensure_ascii=False))`, out: "{\"dish\": \"پیتزا\", \"extras\": [\"قارچ\", \"پنیر\"], \"paid\": true, \"note\": null}",
          note: "<code>'پیتزا'</code> را با گیومه‌ی تکی نوشتیم، ولی در JSON با گیومه‌ی دوتایی آمد." },
        { term: "dumps / loads", title: "dumps و loads: تبدیل به متن و برگشت", en: "Serialization (dumps / loads)",
          what: "json.dumps دیکشنری را به متن JSON تبدیل می‌کند (برای ذخیره یا فرستادن). json.loads متن JSON را دوباره به دیکشنری تبدیل می‌کند.",
          code: C`import json
text = '{"dish": "پاستا", "count": 2}'
order = json.loads(text)
print(order["count"] + 1)`, out: "3" },
        { term: "JSON تودرتو", title: "خواندن یک سفارش آنلاین", en: "Nested JSON",
          what: "JSON واقعی معمولاً تودرتوست: دیکشنری‌ای که داخلش لیست است، و داخل لیست دیکشنری. برای رسیدن به داده قدم‌به‌قدم جلو می‌رویم: اول کلید، بعد شماره‌ی خانه، بعد کلید بعدی.",
          code: C`import json
text = '{"customer": "سارا", "items": [{"name": "پیتزا", "qty": 2, "price": 185000}, {"name": "دوغ", "qty": 1, "price": 25000}]}'
order = json.loads(text)
print(order["items"][0]["name"])

total = 0
for item in order["items"]:
    total = total + item["qty"] * item["price"]
print("جمع:", total)`, out: "پیتزا\nجمع: 395000",
          note: "<code>order[\"items\"][0][\"name\"]</code> را از چپ بخوان: از سفارش، فهرست غذاها؛ از فهرست، خانه‌ی صفر؛ از آن غذا، اسمش." },
        { term: "indent / ensure_ascii", title: "JSON خوانا و فارسی", en: "Pretty printing (indent, ensure_ascii)",
          what: "بدون <code>ensure_ascii=False</code>، حروف فارسی به شکل کدهایی مثل <code>پ</code> نوشته می‌شوند؛ با آن، همان «پیتزا» می‌ماند. <code>indent=2</code> هم JSON را خط‌به‌خط و مرتب نشان می‌دهد.",
          code: C`import json
order = {"dish": "پیتزا", "count": 2}
print(json.dumps(order))
print(json.dumps(order, ensure_ascii=False, indent=2))`, out: "{\"dish\": \"\\u067e\\u06cc\\u062a\\u0632\\u0627\", \"count\": 2}\n{\n  \"dish\": \"پیتزا\",\n  \"count\": 2\n}",
          note: "برای فارسی تقریباً همیشه <code>ensure_ascii=False</code> را بنویس." },
        { term: "dump / load", title: "JSON در فایل", en: "json.dump() and json.load()",
          what: "<code>json.dump</code> داده را مستقیم در یک فایل JSON می‌نویسد و <code>json.load</code> آن را از فایل می‌خواند و دوباره دیکشنری یا لیست تحویل می‌دهد. s آخر را ندارند، چون با فایل کار می‌کنند، نه با متن.",
          code: C`import json

shopping = [{"item": "آرد", "bought": False}]
with open("shopping.json", "w", encoding="utf-8") as f:
    json.dump(shopping, f, ensure_ascii=False)

with open("shopping.json", encoding="utf-8") as f:
    data = json.load(f)
print(data[0]["item"])`, out: "آرد" },
        { term: "JSONDecodeError", title: "JSON نامعتبر", en: "Invalid JSON (JSONDecodeError)",
          what: "JSON قانون‌هایش را سخت می‌گیرد. گیومه‌ی تکی، یا ویرگول اضافه بعد از آخرین عضو، خطای <code>JSONDecodeError</code> می‌دهد؛ چیزی که در پایتون مجاز است، در JSON مجاز نیست.",
          code: C`import json
text = "{'dish': 'پیتزا'}"
order = json.loads(text)`, out: "JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)",
          note: "درستش این است: <code>'{\"dish\": \"پیتزا\"}'</code>؛ کلید و متن هر دو با گیومه‌ی دوتایی." },
      ],
    },

    // ================================================================ 10
    10: {
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس درباره‌ی ماژول و pip است؛ این‌که از ابزارهای آماده‌ی دیگران استفاده کنیم.",
        why: "میلیون‌ها برنامه‌نویس ابزارهایشان را به اشتراک گذاشته‌اند. با یک import می‌توانی اکسل فروش را بخوانی، نمودار بکشی یا ربات سفارش تلگرام بسازی.",
        visual: { type: "flow", steps: ["📥 pip install (یک بار نصب)", "📦 import (آوردن به برنامه)", "🔧 استفاده"] },
      },
      items: [
        { term: "ماژول", title: "ماژول = جعبه‌ابزار آماده", en: "Module",
          what: "هر ماژول مجموعه‌ای از تابع‌ها برای یک کار خاص است: ریاضی، تاریخ، انتخاب تصادفی و …",
          life: ["🍕", "برای ۷ مهمان، هر پیتزا ۴ برش دارد: چند پیتزا لازم است؟ ابزار «گرد کردن به بالا» در ماژول math آماده است؛ لازم نیست خودت بسازی‌اش."],
          code: C`import math
print(math.ceil(7 / 4))`, out: "2" },
        { term: "import", title: "import: آوردن ماژول به برنامه", en: "import statement",
          what: "قبل از استفاده از یک ماژول باید import کنی. بعد با «اسم ماژول، نقطه، اسم تابع» از آن استفاده می‌کنی.",
          code: C`import math
print(math.pi)
print(round(math.pi * 15 * 15))   # مساحت پیتزا با شعاع ۱۵`, out: "3.141592653589793\n707" },
        { term: "from … import", title: "فقط یک ابزار را بردار", en: "from … import",
          what: "اگر فقط یک تابع لازم داری، می‌توانی مستقیم همان را import کنی و بدون نوشتن اسم ماژول صدایش بزنی.",
          code: C`from math import ceil
print(ceil(10 / 4))`, out: "3" },
        { term: "random", title: "random = قرعه‌کشی", en: "random module",
          what: "ماژول random عدد یا انتخاب تصادفی می‌دهد. هر بار اجرا، نتیجه ممکن است فرق کند.",
          life: ["🎲", "قرعه‌کشی «غذای روز» یا انتخاب میز برنده‌ی دسر رایگان."],
          code: C`import random
print(random.choice(["پیتزا", "پاستا", "سوپ"]))
print(random.randint(1, 6))   # تاس: عددی از ۱ تا ۶`, out: "پاستا\n4   ← (هر بار ممکن است فرق کند)",
          note: "<code>choice</code> یکی از اعضای لیست را برمی‌دارد و <code>randint(a, b)</code> یک عدد صحیح از a تا b، خودِ b هم حساب است." },
        { term: "datetime", title: "datetime: تاریخ و ساعت", en: "datetime module",
          what: "ماژول datetime تاریخ و ساعت را می‌دهد. <code>date.today()</code> تاریخ امروز است و <code>datetime.now()</code> همین لحظه، با ساعت و دقیقه.",
          code: C`from datetime import date, datetime
print("امروز:", date.today())
now = datetime.now()
print("ساعت ثبت سفارش:", now.strftime("%H:%M"))`, out: "امروز: 2026-03-21\nساعت ثبت سفارش: 13:45   ← (تاریخ و ساعتِ همان لحظه)",
          note: "<code>%H</code> یعنی ساعت و <code>%M</code> یعنی دقیقه. تاریخ میلادی چاپ می‌شود: سال، ماه، روز." },
        { term: "pip", title: "pip: نصب ماژول‌های تازه", en: "Package manager (pip)",
          what: "pip کتابخانه‌هایی را که دیگران ساخته‌اند از اینترنت دانلود و نصب می‌کند. این دستور را در ترمینال می‌زنی، نه داخل کد پایتون.",
          code: C`# این را در ترمینال بزن، نه در فایل پایتون:
# pip install emoji

import emoji
print(emoji.emojize(":thumbs_up:"))`, out: "👍" },
      ],
    },

    // ================================================================ 11 (project)
    11: {
      project: true,   // cards are labelled «قدم X از Y» instead of «مفهوم X از Y»
      intro: {
        title: "این بخش درباره‌ی چیست؟",
        what: "این درس یک پروژه است: با <code>input</code>، تابع و <code>if</code> یک ماشین‌حساب می‌سازیم؛ قدم‌به‌قدم، و هر قدم کد قبلی را کمی بزرگ‌تر می‌کند.",
        why: "",
        visual: { type: "flow", steps: ["🔢 دو عدد و عملگر", "🧮 تابع calculate", "🔀 if / elif", "✅ جواب"] },
      },
      items: [
        { term: "نقشه", title: "اول نقشه، بعد کد", en: "Planning with comments",
          what: "برنامه‌نویس‌ها قبل از کد زدن، کار را به چند قدم کوچک می‌شکنند. ما قدم‌ها را به‌صورت کامنت می‌نویسیم؛ پایتون آن‌ها را اجرا نمی‌کند.",
          life: ["🗺️", "قبل از سفر، مسیر را روی نقشه علامت می‌زنی؛ بعد راه می‌افتی."],
          code: C`# ماشین‌حساب
# ۱. دو عدد و یک عملگر از کاربر بگیر
# ۲. تابعی بساز که حساب کند و جواب را برگرداند
# ۳. داخل تابع با if تصمیم بگیر کدام عمل انجام شود
# ۴. تابع را صدا بزن و جواب را چاپ کن`, out: "(فقط نقشه است؛ چیزی چاپ نمی‌شود)",
          note: "هر قدمِ این نقشه، یکی از کارت‌های بعدی است." },
        { term: "input + int", title: "گرفتن عددها", en: "User input and casting",
          what: "با سه <code>input</code> عدد اول، عملگر و عدد دوم را می‌پرسیم. جواب <code>input</code> همیشه متن است، پس عددها را با <code>int</code> به عدد تبدیل می‌کنیم. عملگر متن می‌ماند.",
          code: C`a = int(input("عدد اول: "))
op = input("عملگر (+ - * /): ")
b = int(input("عدد دوم: "))

print(a, op, b)`, out: "عدد اول: 12\nعملگر (+ - * /): *\nعدد دوم: 3\n12 * 3",
          note: "در این خروجی، 12 و * و 3 را کاربر تایپ کرده." },
        { term: "def", title: "تابع حساب", en: "Function with return",
          what: "تابع <code>calculate</code> سه چیز می‌گیرد: دو عدد و عملگر. جواب را با <code>return</code> پس می‌دهد. فعلاً فقط جمع بلد است؛ در قدم بعد بقیه‌ی عمل‌ها را یادش می‌دهیم.",
          life: ["🧮", "ماشین‌حساب: عددها را می‌دهی، جواب را تحویل می‌گیری؛ لازم نیست بدانی داخلش چه می‌گذرد."],
          code: C`def calculate(a, op, b):
    return a + b

print(calculate(12, "+", 3))
print(calculate(7, "+", 8))`, out: "15\n15",
          note: "یک بار تعریف کردیم و دو بار صدا زدیم. <code>op</code> را فعلاً به کار نبرده‌ایم؛ قدم بعد سراغش می‌رویم." },
        { term: "if / elif", title: "تصمیم: کدام عمل؟", en: "if / elif / else inside a function",
          what: "داخل تابع با <code>if</code> و <code>elif</code> می‌پرسیم عملگر کدام است و همان عمل را انجام می‌دهیم. اگر هیچ‌کدام نبود، <code>else</code> می‌گوید این عملگر را نمی‌شناسیم. تقسیم بر صفر را هم جدا می‌گیریم.",
          code: C`def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "تقسیم بر صفر نداریم!"
        return a / b
    else:
        return "این عملگر را نمی‌شناسم"

print(calculate(12, "*", 3))
print(calculate(12, "/", 0))
print(calculate(12, "%", 3))`, out: "36\nتقسیم بر صفر نداریم!\nاین عملگر را نمی‌شناسم",
          note: "همین که یک <code>return</code> اجرا شود، تابع تمام می‌شود و بقیه‌ی خط‌ها اجرا نمی‌شوند." },
        { term: "برنامه‌ی کامل", title: "ماشین‌حساب کامل", en: "Putting it all together",
          what: "حالا همه‌ی تکه‌ها کنار هم: تابع <code>calculate</code>، سه <code>input</code>، صدا زدن تابع و چاپ جواب.",
          code: C`def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "تقسیم بر صفر نداریم!"
        return a / b
    else:
        return "این عملگر را نمی‌شناسم"

a = int(input("عدد اول: "))
op = input("عملگر (+ - * /): ")
b = int(input("عدد دوم: "))

result = calculate(a, op, b)
print(f"{a} {op} {b} = {result}")`, out: "عدد اول: 12\nعملگر (+ - * /): *\nعدد دوم: 3\n12 * 3 = 36",
          note: "چند بار با عددها و عملگرهای مختلف اجرا کن؛ یک بار هم تقسیم بر صفر را امتحان کن." },
      ],
    },

    // ================================================================ ai (last)
    ai: {
      intro: {
        title: "AI: سرآشپز مشاور کنار دستت",
        what: "حالا که اصول آشپزی (پایتون) را دیدی، ادامه‌ی راه را با یک <b>سرآشپز مشاور</b> می‌روی: Claude یا ChatGPT. مثل سرآشپز باتجربه‌ای است که کنار دستت ایستاده، هر سؤالی را جواب می‌دهد و خسته هم نمی‌شود. ولی یک شرط دارد: <b>هر چه دقیق‌تر بپرسی، دقیق‌تر راهنمایی می‌کند.</b>",
        why: "کارآموزی که فقط می‌گوید «غذام خراب شد» جواب به‌دردبخوری نمی‌گیرد. کارآموزی که می‌گوید «سوپ را این‌طوری پختم، این‌قدر نمک ریختم و شور شد» دقیقاً می‌فهمد کجا را اشتباه کرده. با AI هم همین است.",
        visual: { type: "flow", steps: ["❓ سؤال دقیق می‌پرسی", "👨‍🍳 AI توضیح و تمرین می‌دهد", "⌨️ خودت امتحان می‌کنی", "✅ یاد می‌گیری"] },
      },
      items: [],
    },
  };

  // ------------------------------------------------------------- rendering
  function esc(s) { return window.escHtml(s); }
  function hl(code) { return window.Explore ? window.Explore.hl(code) : esc(code); }
  function fa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }

  function visual(v) {
    if (!v) return "";
    var h = "";
    if (v.type === "flow") {
      h = '<div class="viz-flow">' + v.steps.map(function (s, i) {
        return (i ? '<span class="arr">⬅</span>' : "") + '<span class="st">' + esc(s) + "</span>";
      }).join("") + "</div>";
    } else if (v.type === "loop") {
      h = '<div class="viz-flow loop">' + v.steps.map(function (s, i) {
        return (i ? '<span class="arr">⬅</span>' : "") + '<span class="st' + (i === v.steps.length - 1 ? " q" : "") + '">' + esc(s) + "</span>";
      }).join("") + '</div><div class="viz-loop-arms"><span class="yes">↻ ' + esc(v.yes) + '</span><span class="no">✓ ' + esc(v.no) + "</span></div>";
    } else if (v.type === "branch") {
      h = '<div class="viz-branch"><div class="q">' + esc(v.q) + '</div><div class="arms">' +
        '<div class="arm yes"><b>بله ✓</b><span>' + esc(v.yes) + '</span></div>' +
        '<div class="arm no"><b>خیر ✗</b><span>' + esc(v.no) + "</span></div></div></div>";
    } else if (v.type === "boxes") {
      h = '<div class="viz-boxes">' + v.items.map(function (b) {
        return '<div class="vb"><span class="vb-label">' + esc(b[0]) + '</span><span class="vb-val">' + esc(b[1]) + '</span><span class="vb-type">' + esc(b[2]) + "</span></div>";
      }).join("") + "</div>";
    } else if (v.type === "cells") {
      var n = v.items.length;
      h = '<div class="viz-cells">' + v.items.map(function (c, i) {
        return '<div class="cell"><span class="ix">' + i + '</span><span class="cv">' + esc(c) + "</span>" +
          (v.neg ? '<span class="ix neg">' + (i - n) + "</span>" : "") + "</div>";
      }).join("") + "</div>";
    } else if (v.type === "kv") {
      h = '<div class="viz-kv"><div class="hd"><span>کلید</span><span>مقدار</span></div>' + v.rows.map(function (r) {
        return '<div class="row"><span class="k">' + esc(r[0]) + '</span><span class="v">' + esc(r[1]) + "</span></div>";
      }).join("") + "</div>";
    } else if (v.type === "machine") {
      h = '<div class="viz-machine"><span class="io">ورودی<b>' + esc(v.input) + '</b></span><span class="arr">⬅</span>' +
        '<span class="box">⚙️ ' + esc(v.name) + '</span><span class="arr">⬅</span><span class="io">خروجی<b>' + esc(v.output) + "</b></span></div>";
    }
    return '<div class="viz">' + h + "</div>";
  }

  function renderIntro(el, intro, map) {
    el.className = "c-intro";
    el.innerHTML =
      "<h2>" + esc(intro.title) + "</h2>" +
      "<p>" + intro.what + "</p>" +
      visual(intro.visual) +
      (map && map.titles.length ? '<div class="c-map"><b>' + (map.project ? "قدم‌ها:" : "در این بخش:") + "</b><ol>" +
        map.titles.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol></div>" : "");
    // the «چرا لازمش داریم؟» box was removed on request; intro.why stays in the data, unused
  }

  function renderCard(el, c, idx, total, word) {
    el.className = "concept";
    el.innerHTML =
      '<div class="c-head"><span class="c-count">' + (idx < 0 ? "مفهوم بیشتر" : (word || "مفهوم") + " " + fa(idx + 1) + " از " + fa(total)) + '</span><span class="c-term">' + esc(c.term) + "</span></div>" +
      "<h3>" + esc(c.title) + "</h3>" +
      (c.en ? '<p class="c-en">اسم انگلیسی: <span dir="ltr" lang="en">' + esc(c.en) + "</span></p>" : "") +
      '<p class="c-what">' + c.what + "</p>" +
      (c.life ? '<div class="c-life"><span class="c-emoji">' + c.life[0] + '</span><div><b>در دنیای واقعی:</b> ' + c.life[1] + "</div></div>" : "") +
      '<div class="c-py">' +
        '<div class="c-col"><div class="c-lbl">در پایتون:</div><pre class="code hl">' + hl(c.code) + "</pre></div>" +
        '<div class="c-col"><div class="c-lbl">خروجی:</div><pre class="c-out">' + (window.bidiIso ? window.bidiIso(esc(c.out)) : esc(c.out)) + "</pre></div>" +
      "</div>" +
      (c.note ? '<p class="c-note">💡 ' + c.note + "</p>" : "") +
      '<div class="c-actions">' +
        (window.makeRunner ? '<button class="btn btn-primary c-try">امتحانش کن »</button>' : "") +
        (window.openStepper ? '<button class="btn btn-step c-step">👁 قدم‌به‌قدم ببین</button>' : "") +
      "</div>";
    // «امتحانش کن»: the code on the card becomes editable and runnable right here
    var py = el.querySelector(".c-py");
    var tryBox = null;
    var b = el.querySelector(".c-try");
    if (b) b.onclick = function () {
      if (tryBox) {                       // second click: back to the static code and output
        tryBox.remove(); tryBox = null;
        py.hidden = false;
        b.textContent = "امتحانش کن »";
        return;
      }
      tryBox = document.createElement("div");
      py.insertAdjacentElement("afterend", tryBox);
      py.hidden = true;
      var r = window.makeRunner(tryBox, { code: c.code, title: "امتحانش کن: کد را عوض کن و اجرا کن", noEditor: true });
      setTimeout(function () { r.cm.refresh(); r.cm.focus(); }, 0);
      b.textContent = "↩ برگرد به مثال";
    };
    // «قدم‌به‌قدم ببین»: opens under the card, in place
    var s = el.querySelector(".c-step");
    if (s) s.onclick = function () { window.openStepper(c.code, { after: el.querySelector(".c-actions") }); };
  }

  // blocks to insert into a section
  function blocks(sec) {
    var data = CONCEPTS[sec];
    if (!data) return [];
    var items = data.items.filter(function (c) { return !c.practice; });
    var out = [{ t: "c-intro", intro: data.intro, map: { titles: items.map(function (c) { return c.title; }), project: !!data.project } }];
    var word = data.project ? "قدم" : "مفهوم";
    items.forEach(function (c, i) { out.push({ t: "concept", card: c, idx: i, total: items.length, word: word }); });
    return out;
  }

  // cards marked practice: true are shown in the practice section, not in the lesson
  function practiceBlocks(sec) {
    var data = CONCEPTS[sec];
    if (!data) return [];
    return data.items.filter(function (c) { return c.practice; })
      .map(function (c) { return { t: "concept", card: c, idx: -1, total: 0 }; });
  }

  function render(el, b) {
    if (b.t === "c-intro") renderIntro(el, b.intro, b.map);
    else renderCard(el, b.card, b.idx, b.total, b.word);
  }

  window.CONCEPTS = CONCEPTS;
  window.Concepts = { blocks: blocks, practiceBlocks: practiceBlocks, render: render };
})();
