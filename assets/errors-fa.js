/* Persian explanations for beginner Python errors.
   ErrorsFa.explain({type, msg}) -> {title, short, why, fix, example} | null
   Rules are checked top to bottom; the first match wins, so specific rules come first. */
(function () {
  "use strict";

  var R = [
    // ---------- infinite loop guard (from runner) ----------
    {
      type: "StepLimit",
      title: "برنامه تمام نشد: احتمالاً حلقه‌ی بی‌پایان",
      short: "برنامه بیش از ۳۰۰ هزار قدم اجرا شد و برای این‌که صفحه قفل نشود متوقفش کردیم.",
      why: "معمولاً شرط حلقه‌ی while هیچ‌وقت False نمی‌شود؛ مثلاً یادت رفته شمارنده را زیاد کنی.",
      fix: "داخل حلقه مطمئن شو متغیرِ شرط عوض می‌شود (مثلاً i = i + 1) یا با break بیرون می‌آیی.",
      example: "i = 0\nwhile i < 5:\n    print(i)\n    i = i + 1   # ← بدون این خط، حلقه تمام نمی‌شود",
    },

    // ---------- SyntaxError / IndentationError ----------
    {
      type: "IndentationError", msg: /expected an indented block/i,
      title: "تورفتگی جا افتاده",
      short: "بعد از خطی که با : تمام می‌شود، خط بعدی باید چهار فاصله جلوتر شروع شود.",
      why: "پایتون با تورفتگی می‌فهمد کدام خط‌ها «داخل» if یا for یا def هستند.",
      fix: "اول خطِ بعد از : را با کلید Tab یا چهار فاصله جلو ببر.",
      example: "if 5 > 3:\n    print('بزرگ‌تر است')   # ← چهار فاصله",
    },
    {
      type: "IndentationError", msg: /unexpected indent/i,
      title: "تورفتگی اضافه",
      short: "این خط بی‌دلیل جلوتر از بقیه شروع شده.",
      why: "فقط خط‌هایی که داخل if، for، while، def و مانند این‌ها هستند باید تورفتگی داشته باشند.",
      fix: "فاصله‌های اول این خط را پاک کن تا با خط‌های بالایی هم‌تراز شود.",
      example: "x = 5\nprint(x)   # ← اول خط فاصله نباشد",
    },
    {
      type: "IndentationError", msg: /unindent does not match/i,
      title: "تورفتگی‌ها هم‌اندازه نیستند",
      short: "این خط با هیچ‌کدام از سطح‌های تورفتگیِ بالایی هم‌تراز نیست.",
      why: "مثلاً یک خط سه فاصله دارد و بقیه چهار فاصله.",
      fix: "همه‌ی خط‌های یک بلوک را دقیقاً هم‌اندازه (چهار فاصله) جلو ببر.",
      example: "for i in range(3):\n    print(i)\n    print('تمام')   # ← هر دو خط چهار فاصله",
    },
    {
      type: "TabError",
      title: "قاطی شدن Tab و فاصله",
      short: "در تورفتگی‌ها هم Tab استفاده شده هم فاصله.",
      why: "پایتون اجازه نمی‌دهد در یک بلوک Tab و فاصله را با هم قاطی کنی.",
      fix: "در VS Code از پایین صفحه گزینه‌ی Spaces را انتخاب کن و تورفتگی‌ها را دوباره بزن.",
      example: "",
    },
    {
      type: "SyntaxError", msg: /expected ':'/i,
      title: "دو نقطه (:) جا افتاده",
      short: "آخر خط‌های if، elif، else، for، while، def و try باید : بیاید.",
      why: "دو نقطه به پایتون می‌گوید «بلوک از خط بعد شروع می‌شود».",
      fix: "آخر همان خطی که رنگی شده یک : بگذار.",
      example: "if age > 18:   # ← این دو نقطه\n    print('بزرگسال')",
    },
    {
      type: "SyntaxError", msg: /unterminated string|EOL while scanning|unterminated triple/i,
      title: "گیومه‌ی متن بسته نشده",
      short: "یک متن با \" یا ' شروع شده ولی بسته نشده.",
      why: "هر متن باید با همان علامتی که شروع شده تمام شود.",
      fix: "آخر متن همان علامت گیومه را بگذار.",
      example: "print(\"سلام\")   # ← هر دو طرف گیومه",
    },
    {
      type: "SyntaxError", msg: /was never closed/i,
      title: "پرانتز یا کروشه باز مانده",
      short: "یک ( یا [ یا { باز شده ولی بسته نشده.",
      why: "هر پرانتز باز یک جفتِ بسته لازم دارد. گاهی خطا یک خط پایین‌تر از جای واقعی نشان داده می‌شود.",
      fix: "پرانتزهای همین خط (و خط بالایی) را بشمار و جفتِ بسته را اضافه کن.",
      example: "print(len([1, 2, 3]))   # ← دو ( و دو )",
    },
    {
      type: "SyntaxError", msg: /unmatched|does not match opening parenthesis/i,
      title: "پرانتز بسته‌ی اضافه یا اشتباه",
      short: "یک ) یا ] یا } هست که جفتِ بازِ درستی ندارد.",
      why: "تعداد یا نوع پرانتزهای باز و بسته با هم نمی‌خواند.",
      fix: "پرانتز اضافه را پاک کن یا نوعش را درست کن.",
      example: "numbers = [1, 2, 3]   # ← [ با ] بسته شود",
    },
    {
      type: "SyntaxError", msg: /cannot assign to|Maybe you meant '==' /i,
      title: "= به‌جای == (یا انتساب در جای اشتباه)",
      short: "برای مقایسه باید == بنویسی؛ یک = یعنی «مقدار بده».",
      why: "x = 5 یعنی «در x عدد ۵ را بگذار». x == 5 یعنی «آیا x برابر ۵ است؟».",
      fix: "داخل if و while برای مقایسه از == استفاده کن.",
      example: "if x == 5:\n    print('برابر است')",
    },
    {
      type: "SyntaxError", msg: /Missing parentheses in call to 'print'/i,
      title: "print بدون پرانتز",
      short: "در پایتون ۳، print باید پرانتز داشته باشد.",
      why: "این شکل نوشتن مال پایتون ۲ قدیمی است.",
      fix: "متن را داخل پرانتز بگذار.",
      example: "print(\"سلام\")",
    },
    {
      type: "SyntaxError", msg: /invalid character/i,
      title: "حرف غیرمجاز در کد (احتمالاً فارسی یا گیومه‌ی کج)",
      short: "یک حرف در کد هست که پایتون نمی‌شناسد.",
      why: "معمولاً گیومه‌ی کج “ ” یا ویرگول فارسی ، یا عدد فارسی بیرون از متن است، که از کپی کردن از پیام‌رسان می‌آید.",
      fix: "آن حرف را پاک کن و با کیبورد انگلیسی دوباره بنویس. متن فارسی فقط داخل گیومه مجاز است.",
      example: "print(\"سلام\")   # ← گیومه‌ی صاف انگلیسی",
    },
    {
      type: "SyntaxError", msg: /invalid decimal literal|leading zeros/i,
      title: "عدد یا اسم متغیر اشتباه نوشته شده",
      short: "اسم متغیر نمی‌تواند با عدد شروع شود و عدد نمی‌تواند حرف داشته باشد.",
      why: "مثلاً 2name یا 10x از نظر پایتون نه عدد است نه اسم.",
      fix: "اسم متغیر را با حرف شروع کن، مثلاً name2.",
      example: "name2 = 'علی'",
    },
    {
      type: "SyntaxError", msg: /'return' outside function/i,
      title: "return بیرون از تابع",
      short: "return فقط داخل def معنی دارد.",
      why: "احتمالاً تورفتگی خط return جا افتاده و از تابع بیرون افتاده.",
      fix: "خط return را چهار فاصله جلو ببر تا داخل تابع قرار بگیرد.",
      example: "def double(n):\n    return n * 2",
    },
    {
      type: "SyntaxError",
      title: "نوشتن کد درست نیست (SyntaxError)",
      short: "پایتون نتوانست این خط را بخواند؛ شکل نوشتن درست نیست.",
      why: "معمولاً یک : یا پرانتز یا گیومه جا افتاده یا اضافه است. گاهی مشکل در خط بالایی است.",
      fix: "خط رنگی و خط بالایش را با دقت نگاه کن: دو نقطه، پرانتزها و گیومه‌ها.",
      example: "",
    },

    // ---------- NameError ----------
    {
      type: "NameError", msg: /name '(.+?)' is not defined. Did you mean: '(.+?)'/,
      title: "اسم اشتباه تایپ شده",
      short: "پایتون اسم «$1» را نمی‌شناسد. احتمالاً منظورت «$2» بوده.",
      why: "پایتون به بزرگی و کوچکی حروف و تک‌تک حرف‌ها حساس است.",
      fix: "اسم را دقیقاً مثل جایی که تعریفش کردی بنویس: $2",
      example: "",
    },
    {
      type: "NameError", msg: /name '(.+?)' is not defined/,
      title: "اسمی که تعریف نشده",
      short: "پایتون چیزی به اسم «$1» نمی‌شناسد.",
      why: "یا قبل از استفاده مقدار نگرفته، یا اسمش اشتباه تایپ شده، یا یادت رفته متن را داخل گیومه بگذاری.",
      fix: "اگر متن است، داخل گیومه بگذار: \"$1\". اگر متغیر است، اول به آن مقدار بده.",
      example: "name = \"علی\"\nprint(name)\nprint(\"$1\")   # ← اگر منظور متن بوده",
    },
    {
      type: "UnboundLocalError",
      title: "استفاده از متغیر قبل از مقدار گرفتن (داخل تابع)",
      short: "داخل تابع از متغیری استفاده شده که هنوز در خودِ تابع مقدار نگرفته.",
      why: "وقتی داخل تابع به متغیری مقدار می‌دهی، پایتون آن را متغیرِ محلیِ همان تابع حساب می‌کند.",
      fix: "مقدار را به‌عنوان ورودی به تابع بده و نتیجه را return کن.",
      example: "def add_one(n):\n    n = n + 1\n    return n",
    },

    // ---------- TypeError ----------
    {
      type: "TypeError", msg: /can only concatenate str \(not "(int|float)"\) to str/,
      title: "چسباندن متن و عدد به هم",
      short: "نمی‌شود متن را با + به عدد چسباند.",
      why: "پایتون نمی‌داند منظورت جمع ریاضی است یا چسباندن متن.",
      fix: "عدد را با str() به متن تبدیل کن، یا از f-string استفاده کن.",
      example: "age = 20\nprint(\"سن: \" + str(age))\nprint(f\"سن: {age}\")",
    },
    {
      type: "TypeError", msg: /unsupported operand type\(s\) for [+\-*/]+: '(int|float)' and 'str'|unsupported operand type\(s\) for [+\-*/]+: 'str' and '(int|float)'/,
      title: "حساب کردن با متن",
      short: "یکی از دو طرف این عملیات متن است، نه عدد.",
      why: "خروجی input() همیشه متن است، حتی اگر کاربر عدد تایپ کند.",
      fix: "متن را با int() یا float() به عدد تبدیل کن.",
      example: "age = int(input(\"سن؟ \"))\nprint(age + 1)",
    },
    {
      type: "TypeError", msg: /missing (\d+) required positional argument/,
      title: "ورودی تابع کم است",
      short: "تابع ورودی بیشتری لازم دارد از آنچه به آن دادی.",
      why: "تعداد چیزهایی که موقع صدا زدن داخل پرانتز می‌گذاری باید با تعریف def بخواند.",
      fix: "موقع صدا زدن، همه‌ی ورودی‌های لازم را بده.",
      example: "def greet(name):\n    print('سلام', name)\n\ngreet('سارا')   # ← ورودی داده شد",
    },
    {
      type: "TypeError", msg: /takes (\d+) positional arguments? but (\d+) (were|was) given/,
      title: "ورودی تابع زیاد است",
      short: "به تابع بیشتر از تعدادی که تعریف شده ورودی دادی.",
      why: "تعداد ورودی‌ها موقع صدا زدن باید با تعریف def بخواند.",
      fix: "ورودی اضافه را بردار یا تعریف تابع را تغییر بده.",
      example: "",
    },
    {
      type: "TypeError", msg: /object is not callable/,
      title: "چیزی را صدا زدی که تابع نیست",
      short: "بعد از چیزی پرانتز گذاشتی که تابع نیست.",
      why: "گاهی اسم یک تابع (مثل print یا list) را اسم متغیر گذاشته‌ای و تابع اصلی گم شده.",
      fix: "اسم متغیرت را عوض کن تا با اسم تابع‌های پایتون یکی نباشد.",
      example: "my_list = [1, 2]   # ← نه list = [1, 2]",
    },
    {
      type: "TypeError", msg: /object is not subscriptable/,
      title: "[ ] روی چیزی که لیست یا متن نیست",
      short: "با [ ] فقط می‌شود از لیست، متن، تاپل و دیکشنری چیزی برداشت.",
      why: "احتمالاً متغیر یک عدد یا None است، نه لیست.",
      fix: "با print(type(x)) ببین نوع متغیر چیست.",
      example: "",
    },
    {
      type: "TypeError", msg: /object is not iterable/,
      title: "حلقه روی چیزی که قابل پیمایش نیست",
      short: "for فقط روی لیست، متن، range و مانند این‌ها می‌چرخد، نه روی یک عدد تنها.",
      why: "مثلاً for i in 5 اشتباه است.",
      fix: "برای تکرار با عدد از range استفاده کن.",
      example: "for i in range(5):\n    print(i)",
    },
    {
      type: "TypeError", msg: /does not support item assignment/,
      title: "تغییر چیزی که قابل تغییر نیست",
      short: "متن و تاپل را نمی‌شود خانه‌به‌خانه عوض کرد.",
      why: "متن (str) و تاپل (tuple) بعد از ساخته شدن ثابت می‌مانند.",
      fix: "یک متن یا تاپل جدید بساز، یا از لیست استفاده کن.",
      example: "colors = [\"قرمز\", \"آبی\"]\ncolors[0] = \"سبز\"   # ← لیست قابل تغییر است",
    },
    {
      type: "TypeError", msg: /'NoneType'/,
      title: "متغیر خالی (None) است",
      short: "یکی از مقدارها None (هیچ‌چیز) است، پس نمی‌شود با آن حساب کرد.",
      why: "معمولاً نتیجه‌ی تابعی را گرفته‌ای که به‌جای return فقط print می‌کند؛ چنین تابعی None برمی‌گرداند.",
      fix: "داخل تابع به‌جای print از return استفاده کن.",
      example: "def add(a, b):\n    return a + b   # ← نه print\n\nresult = add(2, 3)\nprint(result * 10)",
    },
    {
      type: "TypeError",
      title: "نوع داده‌ها با هم نمی‌خوانند (TypeError)",
      short: "روی داده‌ای کاری انجام شده که برای آن نوع داده مجاز نیست.",
      why: "مثلاً عدد و متن با هم قاطی شده‌اند، یا ورودی تابع درست نیست.",
      fix: "با print(type(x)) نوع متغیرها را ببین.",
      example: "",
    },

    // ---------- ValueError ----------
    {
      // empty answer: the student pressed OK (or Cancel) on input() without typing
      type: "ValueError", msg: /invalid literal for int\(\) with base 10: '\s*'$/,
      title: "تبدیل متن به عدد ممکن نشد",
      short: "متن خالی است؛ چیزی تایپ نشده، پس int() چیزی برای تبدیل ندارد.",
      why: "معمولاً در پنجره‌ی input چیزی ننوشته‌ای و تأیید یا Cancel را زده‌ای.",
      fix: "دوباره اجرا کن و این بار یک عدد صحیح، مثلاً 2، تایپ کن.",
      example: "",
    },
    {
      type: "ValueError", msg: /invalid literal for int\(\) with base 10: '(.*)'/,
      title: "تبدیل متن به عدد ممکن نشد",
      short: "متنِ «$1» عدد صحیح نیست، پس int() نمی‌تواند تبدیلش کند.",
      why: "معمولاً کاربر حرف یا عدد اعشاری یا فاصله‌ی اضافه وارد کرده.",
      fix: "عدد صحیح وارد کن. برای اعشار از float() استفاده کن، و برای ورودی کاربر از try/except.",
      example: "try:\n    n = int(input(\"عدد؟ \"))\nexcept ValueError:\n    print(\"لطفاً عدد وارد کن\")",
    },
    {
      type: "ValueError", msg: /could not convert string to float/,
      title: "تبدیل متن به عدد اعشاری ممکن نشد",
      short: "این متن عدد نیست، پس float() نمی‌تواند تبدیلش کند.",
      why: "مثلاً به‌جای نقطه ویرگول تایپ شده (3,5) یا حرف دارد.",
      fix: "برای اعشار از نقطه استفاده کن: 3.5",
      example: "",
    },
    {
      type: "ValueError", msg: /is not in list/,
      title: "چیزی که در لیست نیست",
      short: "دنبال مقداری در لیست گشتی که در آن نیست.",
      why: "index() یا remove() فقط برای مقدارهای موجود در لیست کار می‌کنند.",
      fix: "اول با in چک کن که در لیست هست یا نه.",
      example: "if \"سیب\" in fruits:\n    fruits.remove(\"سیب\")",
    },
    {
      type: "ValueError", msg: /too many values to unpack|not enough values to unpack/,
      title: "تعداد متغیرها و مقدارها برابر نیست",
      short: "سمت چپ = و سمت راست تعدادشان یکی نیست.",
      why: "مثلاً a, b = [1, 2, 3]: دو متغیر و سه مقدار.",
      fix: "تعداد متغیرها را با تعداد مقدارها برابر کن.",
      example: "a, b, c = [1, 2, 3]",
    },

    // ---------- JSON ----------
    {
      type: "JSONDecodeError",
      title: "متن JSON درست نیست",
      short: "این متن قالب درست JSON را ندارد.",
      why: "در JSON: کلیدها و متن‌ها با گیومه‌ی دوتایی \" باشند، ویرگولِ آخرِ اضافه نباشد، و True/False کوچک نوشته شوند (true/false).",
      fix: "گیومه‌ها را \" کن، ویرگول اضافه‌ی آخر را پاک کن.",
      example: "import json\ndata = json.loads('{\"name\": \"علی\", \"age\": 20}')",
    },

    // ---------- lookup errors ----------
    {
      type: "IndexError",
      title: "شماره‌ی خانه بیرون از لیست است",
      short: "خانه‌ای را خواستی که در لیست (یا متن) وجود ندارد.",
      why: "شماره‌گذاری از ۰ شروع می‌شود. لیستِ ۳ عضوی خانه‌های ۰، ۱ و ۲ دارد، نه ۳.",
      fix: "شماره را کمتر از len(لیست) بگیر. برای آخرین عضو از [-1] استفاده کن.",
      example: "fruits = [\"سیب\", \"موز\", \"پرتقال\"]\nprint(fruits[2])    # آخرین\nprint(fruits[-1])   # هم آخرین",
    },
    {
      type: "KeyError",
      title: "کلیدی که در دیکشنری نیست",
      short: "کلید $msg در دیکشنری وجود ندارد.",
      why: "اسم کلید اشتباه تایپ شده، یا هنوز اضافه نشده. کلیدها به حروف حساس‌اند.",
      fix: "اسم کلید را چک کن، یا از get() استفاده کن که به‌جای خطا None برمی‌گرداند.",
      example: "person = {\"name\": \"علی\"}\nprint(person.get(\"age\"))   # None، بدون خطا",
    },
    {
      type: "AttributeError", msg: /'NoneType' object has no attribute/,
      title: "متغیر خالی (None) است",
      short: "متغیری که رویش . زدی مقدار ندارد (None است).",
      why: "اغلب چون نتیجه‌ی تابعی را گرفتی که return ندارد، یا متدی مثل sort() که خودش None برمی‌گرداند.",
      fix: "مطمئن شو تابع return دارد. sort() لیست را درجا مرتب می‌کند؛ نتیجه‌اش را در متغیر نریز.",
      example: "nums = [3, 1, 2]\nnums.sort()      # ← درست\nprint(nums)",
    },
    {
      type: "AttributeError", msg: /has no attribute '(.+?)'(?:\. Did you mean: '(.+?)')?/,
      title: "این نوع داده چنین متدی ندارد",
      short: "چیزی به اسم «$1» برای این نوع داده وجود ندارد.",
      why: "یا اسم متد اشتباه تایپ شده، یا متد مال نوع داده‌ی دیگری است (مثلاً append مال لیست است، نه متن).",
      fix: "اسم متد را چک کن. با dir(x) می‌شود فهرست متدها را دید.",
      example: "",
    },

    // ---------- math ----------
    {
      type: "ZeroDivisionError",
      title: "تقسیم بر صفر",
      short: "هیچ عددی را نمی‌شود بر صفر تقسیم کرد.",
      why: "مقسوم‌علیه صفر است؛ شاید متغیری که فکر می‌کردی عدد دیگری است، صفر شده.",
      fix: "قبل از تقسیم چک کن صفر نباشد، یا با try/except خطا را بگیر.",
      example: "if b != 0:\n    print(a / b)\nelse:\n    print(\"تقسیم بر صفر ممکن نیست\")",
    },
    {
      type: "OverflowError",
      title: "عدد خیلی بزرگ شد",
      short: "نتیجه برای عدد اعشاری بیش از حد بزرگ است.",
      why: "معمولاً توان یا ضربِ تکراری در یک حلقه.",
      fix: "محاسبه یا تعداد تکرار حلقه را چک کن.",
      example: "",
    },
    {
      type: "RecursionError",
      title: "تابع بی‌پایان خودش را صدا زد",
      short: "تابع آن‌قدر خودش را صدا زد که پایتون متوقفش کرد.",
      why: "شرط توقف (حالت پایه) در تابع نیست یا هیچ‌وقت درست نمی‌شود.",
      fix: "یک if بگذار که در یک حالت، تابع بدون صدا زدن خودش return کند.",
      example: "",
    },

    // ---------- files & modules ----------
    {
      type: "FileNotFoundError",
      title: "فایل پیدا نشد",
      short: "فایلی با این اسم در این مسیر وجود ندارد.",
      why: "اسم فایل اشتباه است، یا برنامه از پوشه‌ی دیگری اجرا شده، یا فایل هنوز ساخته نشده.",
      fix: "اسم و پسوند فایل را چک کن. در VS Code پوشه‌ی پروژه را با File > Open Folder باز کن.",
      example: "with open(\"notes.txt\", \"w\") as f:   # اول بساز\n    f.write(\"سلام\")",
    },
    {
      type: "ModuleNotFoundError", msg: /No module named '(.+?)'/,
      title: "کتابخانه نصب نیست",
      short: "کتابخانه‌ی «$1» نصب نیست یا اسمش اشتباه است.",
      why: "کتابخانه‌های بیرونی باید اول با pip نصب شوند.",
      fix: "اول اسم را دقیق چک کن (یک حرف اضافه یا کم کافی است). اگر اسم درست بود، در ترمینال VS Code بزن: pip install و بعد اسم درست کتابخانه.",
      example: "",
    },
    {
      type: "ImportError",
      title: "وارد کردن از کتابخانه ممکن نشد",
      short: "چیزی که خواستی از کتابخانه import کنی پیدا نشد.",
      why: "اسم تابع یا کلاس اشتباه است، یا نسخه‌ی کتابخانه فرق دارد.",
      fix: "اسم را دقیق چک کن.",
      example: "",
    },
  ];

  function fill(str, m, msg) {
    if (!str) return str;
    return str.replace(/\$(\d)/g, function (_, i) { return (m && m[+i]) || ""; })
              .replace(/\$msg/g, msg || "");
  }

  function explain(r) {
    if (!r || r.ok) return null;
    var type = r.type || "", msg = r.msg || "";
    for (var i = 0; i < R.length; i++) {
      var rule = R[i];
      if (rule.type !== type) continue;
      var m = null;
      if (rule.msg) { m = msg.match(rule.msg); if (!m) continue; }
      return {
        title: fill(rule.title, m, msg),
        short: fill(rule.short, m, msg),
        why: fill(rule.why, m, msg),
        fix: fill(rule.fix, m, msg),
        example: fill(rule.example, m, msg),
      };
    }
    return {
      title: "خطای " + type,
      short: "برای این نوع خطا توضیح آماده نداریم. از دکمه‌ی «کپی پرامپت» استفاده کن و از AI بپرس.",
      why: "", fix: "", example: "",
    };
  }

  // Parse a traceback the student pasted (when we can't reproduce it)
  function parseTraceback(text) {
    if (!text) return null;
    var lines = text.trim().split(/\r?\n/);
    var last = lines[lines.length - 1].trim();
    var m = last.match(/^([A-Za-z_][\w.]*(?:Error|Exception|Exit|Interrupt)?):\s*(.*)$/) ||
            last.match(/^([A-Za-z_]\w*Error)$/);
    if (!m) return null;
    var type = m[1].split(".").pop();
    var lineNo = null;
    var all = text.match(/line (\d+)/g);
    if (all) lineNo = +all[all.length - 1].replace("line ", "");
    return { ok: false, type: type, msg: m[2] || "", line: lineNo, tb: text.trim(), stdout: "" };
  }

  window.ErrorsFa = { explain: explain, parseTraceback: parseTraceback };
})();
