/* Workshop content: 11 sections (0..10).
   Block types:
     hook    {html}                analogy box
     text    {html}
     tip     {html}
     rules   {items:[{t, d}]}      numbered rules (section 0)
     compare {bad, good}           weak vs strong prompt
     code    {code, file?}         runnable example
     predict {q, code}             "guess the output" then run
     errors  {items:[{code, note}]} common mistakes, each runnable
     pip     {cmd}                 fake terminal backed by micropip
     prompt  {text}                copy-ready prompt card
   Any block may have optional:true -> shown with a "skip if short on time" badge.
   Code uses String.raw so backslashes like \n stay as typed. */
(function () {
  "use strict";
  var C = String.raw;

  window.LESSONS = [
    // ------------------------------------------------------------------ intro (first)
    {
      key: "intro",
      title: "برنامه‌نویسی یعنی چه؟",
      topics: ["Intro", "Get Started"],
      blocks: [
        { t: "hook", html: "در این کارگاه همه‌چیز در یک <b>رستوران</b> اتفاق می‌افتد 🍽️ کامپیوتر <b>سرآشپز</b> است، برنامه <b>دستور پخت</b>، و خروجی <b>بشقابی که سر میز می‌رسد</b>. هر مفهوم تازه را هم با یکی از کارهای همین رستوران یاد می‌گیریم." },
        { t: "text", html: "حالا اولین دستور پختمان را اجرا کنیم. روی «اجرا کن» بزن:" },
        { t: "code", code: C`print("به رستوران پایتون خوش آمدید!")
print("منوی امروز: پیتزا، پاستا، سالاد")` },
      ],
    },

    // ------------------------------------------------------------------ 1
    {
      key: 1,
      title: "print، متغیر و انواع داده",
      topics: ["Syntax", "Output", "Comments", "Variables", "Data Types", "Numbers", "Casting", "Booleans", "Operators"],
      blocks: [
        { t: "hook", html: "به آشپزخانه‌ی رستوران پایتون خوش آمدی 👨‍🍳 امروز با <b>ظرف‌های برچسب‌دار</b> آشپزخانه (متغیرها)، <b>نوع</b> مواد (انواع داده) و <b>پنجره‌ی تحویل</b> (print) آشنا می‌شویم." },
        { t: "text", html: "اولین دستور: <code>print</code> هر چه داخل پرانتزش باشد را نشان می‌دهد. متن داخل گیومه، عدد بدون گیومه." },
        { t: "code", code: C`print("سلام دنیا!")
print(2 + 3)
print("2 + 3")` },
        { t: "code", code: C`# این یک توضیح است و اجرا نمی‌شود
dish = "پیتزا"       # متن (str)
count = 2            # عدد صحیح (int)
weight = 0.5         # عدد اعشاری (float)
is_ready = True      # درست یا غلط (bool)

print(dish, count)
print(type(dish), type(count), type(weight), type(is_ready))` },
        { t: "predict", q: "خروجی هر خط چیست؟ مخصوصاً به / و // و % دقت کنید.", code: C`x = 10
y = 3
print(x + y)
print(x / y)
print(x // y)
print(x % y)
print(x ** 2)` },
        { t: "tip", html: "<code>/</code> تقسیم معمولی، <code>//</code> تقسیم بدون اعشار، <code>%</code> باقی‌مانده، <code>**</code> توان." },
        { t: "text", html: "<b>تبدیل نوع (Casting):</b> با <code>int()</code>، <code>float()</code> و <code>str()</code> یک نوع داده را به نوع دیگر تبدیل می‌کنیم." },
        { t: "code", code: C`print(int("5") + 1)      # متن به عدد
print(str(10) + "5")     # عدد به متن
print(float("2.5") * 2)` },
        { t: "code", optional: true, code: C`# مقایسه همیشه True یا False می‌دهد
print(5 > 3)
print(5 == 3)
print(5 != 3)
print(10 > 5 and 2 > 8)` },
        { t: "errors", items: [
          { code: C`print("سلام)`, note: "گیومه بسته نشده" },
          { code: C`Print("سلام")`, note: "پایتون به بزرگی و کوچکی حروف حساس است" },
          { code: C`message = "سلام"
print(mesage)`, note: "اسم متغیر اشتباه تایپ شده" },
        ] },
        { t: "prompt", text: "من تازه متغیر و انواع داده را در پایتون یاد گرفته‌ام.\nفرق int، float، str و bool را با مثال از زندگی روزمره توضیح بده.\nبعد ۳ تمرین کوچک بده (از آسان به سخت) و جواب را نگو." },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      key: 2,
      title: "رشته‌ها و input",
      topics: ["Strings", "String Formatting", "User Input"],
      blocks: [
        { t: "hook", html: "گارسون سر میز می‌رود، <b>سفارش می‌گیرد</b> (input) و اسم غذا را روی فیش می‌نویسد (رشته). امروز با متن کار می‌کنیم." },
        { t: "code", code: C`dish = "Pizza"
print(dish[0])      # اولین حرف
print(dish[-1])     # آخرین حرف
print(dish[0:3])    # از ۰ تا قبل از ۳
print(len(dish))    # تعداد حروف` },
        { t: "code", code: C`dish = "  margherita  "
print(dish.strip())             # حذف فاصله‌های اضافه
print(dish.strip().upper())     # حروف بزرگ
print("Pizza Pepperoni".replace("Pepperoni", "Margherita"))
print("zz" in "Pizza")          # آیا داخلش هست؟` },
        { t: "text", html: "<b>f-string:</b> یک <code>f</code> قبل از گیومه بگذار و متغیرها را داخل <code>{ }</code> بنویس. ساده‌ترین راه ساختن جمله با متغیرهاست." },
        { t: "code", code: C`customer = "علی"
count = 2
print(f"{customer} {count} پرس سفارش داد.")
print(f"اگر یکی دیگر هم بخواهد، می‌شود {count + 1} پرس.")` },
        { t: "predict", q: "این کد چه چاپ می‌کند؟", code: C`dish = "pasta"
print(dish.upper() + "!" * 3)
print(dish[1:4])` },
        { t: "text", html: "<b>input</b> از کاربر چیزی می‌پرسد و جوابش را برمی‌گرداند. اجرا کنید؛ یک پنجره برای تایپ باز می‌شود." },
        { t: "code", code: C`dish = input("چی میل دارید؟ ")
print(f"یک {dish} برای شما، الان آماده می‌شود!")` },
        { t: "tip", html: "⚠️ خروجی <code>input</code> <b>همیشه متن است</b>، حتی اگر کاربر عدد تایپ کند. برای حساب کردن، با <code>int()</code> تبدیلش کن." },
        { t: "code", code: C`count = int(input("چند پرس؟ "))
print(f"جمع صورت‌حساب: {count * 185000} تومان")` },
        { t: "errors", items: [
          { code: C`count = 2
print("تعداد: " + count)`, note: "چسباندن متن و عدد با +" },
          { code: C`count = "5"      # فرض کنید از input آمده
print(count + 1)`, note: "ورودی متن است، نه عدد" },
          { code: C`dish = "Pizza"
print(dish[7])`, note: "شماره‌ی خانه بیشتر از طول متن" },
        ] },
        { t: "prompt", text: "من رشته‌ها، f-string و input را در پایتون یاد گرفته‌ام.\n۵ تمرین کوچک بده که با input از کاربر چیزی بپرسد و با f-string جواب بدهد.\nاز آسان به سخت، و جواب را نگو." },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      key: 3,
      title: "شرط (if)",
      topics: ["If...Else"],
      blocks: [
        { t: "hook", html: "گارسون مدام تصمیم می‌گیرد: <i>اگر</i> میز خالی است مشتری را بنشان، <i>وگرنه</i> در صف انتظار بگذار. امروز به برنامه قدرت تصمیم‌گیری می‌دهیم." },
        { t: "code", code: C`guests = 6

if guests <= 4:
    print("یک میز چهارنفره کافی است")
else:
    print("دو میز را کنار هم بچینید")` },
        { t: "tip", html: "دو چیز را هیچ‌وقت فراموش نکن: <b>دو نقطه</b> <code>:</code> آخر خط شرط، و <b>چهار فاصله</b> تورفتگی برای خط‌های داخل شرط." },
        { t: "code", code: C`rating = 4   # امتیاز مشتری، از ۵

if rating >= 5:
    print("عالی!")
elif rating >= 4:
    print("خوب")
elif rating >= 3:
    print("متوسط")
else:
    print("باید بهتر شویم")` },
        { t: "code", code: C`total = 250000
has_coupon = True

if total >= 200000 and has_coupon:
    print("۲۰ درصد تخفیف گرفتید")
if not has_coupon or total < 200000:
    print("تخفیف شامل این سفارش نمی‌شود")` },
        { t: "predict", q: "پیتزا ۱۲ دقیقه در فر بوده. کدام خط چاپ می‌شود؟", code: C`minutes = 12

if minutes > 15:
    print("پیتزا سوخت!")
elif minutes > 10:
    print("پیتزا آماده است")
else:
    print("هنوز خام است")` },
        { t: "code", optional: true, code: C`table = int(input("شماره‌ی میز؟ "))

if table % 2 == 0:
    print("میز در سمت راست سالن است")
else:
    print("میز در سمت چپ سالن است")` },
        { t: "errors", items: [
          { code: C`guests = 6
if guests > 4
    print("میز بزرگ لازم است")`, note: "دو نقطه جا افتاده" },
          { code: C`guests = 6
if guests > 4:
print("میز بزرگ لازم است")`, note: "تورفتگی جا افتاده" },
          { code: C`table = 5
if table = 5:
    print("میز پنج")`, note: "= به‌جای ==" },
        ] },
        { t: "prompt", text: "من if، elif و else را در پایتون یاد گرفته‌ام.\nیک برنامه‌ی کوچک پیشنهاد بده که از کاربر جمع سفارش را بگیرد و بگوید ارسال رایگان است، نصف قیمت، یا هزینه‌ی کامل.\nاول فقط راهنمایی کن؛ وقتی کدم را فرستادم بررسی‌اش کن." },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      key: 4,
      title: "حلقه (for و while)",
      topics: ["For Loops", "While Loops", "Range"],
      blocks: [
        { t: "hook", html: "سرآشپز می‌گوید «۵۰ همبرگر کباب کن». آشپز کار را یک بار یاد می‌گیرد و ۵۰ بار تکرار می‌کند. امروز <b>ماشین تکرار</b> آشپزخانه را می‌سازیم." },
        { t: "code", code: C`for i in range(5):
    print("پیتزای شماره", i, "آماده شد")` },
        { t: "code", code: C`print(list(range(1, 6)))       # از ۱ تا قبل از ۶
print(list(range(0, 20, 5)))   # با گام ۵

for ch in "Pizza":
    print(ch)` },
        { t: "text", html: "<b>while</b> تا وقتی شرطش درست است تکرار می‌کند. برای وقتی که از قبل نمی‌دانی چند بار." },
        { t: "code", code: C`minutes = 5
while minutes > 0:
    print("دقیقه‌ی مانده:", minutes)
    minutes = minutes - 1
print("دینگ! پیتزا آماده است 🍕")` },
        { t: "predict", q: "آخرش چه عددی چاپ می‌شود؟", code: C`total = 0
for price in [40000, 25000, 15000]:
    total = total + price
print(total)` },
        { t: "code", optional: true, code: C`# break: بیرون پریدن از حلقه / continue: رفتن به دور بعد
for table in range(1, 10):
    if table == 7:
        break
    if table % 2 == 0:
        continue
    print("سفارش میز", table)` },
        { t: "errors", items: [
          { code: C`orders = 0
while orders < 3:
    print("سفارش", orders)`, note: "حلقه‌ی بی‌پایان: orders هیچ‌وقت زیاد نمی‌شود" },
          { code: C`for dish in 5:
    print(dish)`, note: "حلقه روی یک عدد تنها" },
        ] },
        { t: "prompt", text: "من حلقه‌ی for، while و range را در پایتون یاد گرفته‌ام.\nسه تمرین ساده بده، از آسان به سخت. جواب را نگو.\nاول خودم حل می‌کنم و کدم را برایت می‌فرستم تا بررسی‌اش کنی." },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      key: 5,
      title: "لیست و تاپل",
      topics: ["Lists", "Tuples", "Sets"],
      blocks: [
        { t: "hook", html: "ریل سفارش‌های آشپزخانه: فیش‌ها <b>به ترتیب</b> پشت سر هم آویزان‌اند. امروز یاد می‌گیریم چند چیز را با هم در یک لیست نگه داریم." },
        { t: "code", code: C`menu = ["پیتزا", "پاستا", "سالاد"]
print(menu)
print(menu[0])      # اولی
print(menu[-1])     # آخری
print(len(menu))    # تعداد` },
        { t: "code", code: C`menu = ["پیتزا", "پاستا", "سالاد"]
menu.append("سوپ")          # اضافه به آخر
menu[1] = "لازانیا"          # عوض کردن
menu.remove("پیتزا")        # حذف
print(menu)

prices = [185000, 95000, 140000, 40000]
prices.sort()
print(prices, "گران‌ترین:", max(prices), "جمع:", sum(prices))` },
        { t: "code", code: C`menu = ["پیتزا", "پاستا", "سالاد"]

for dish in menu:
    print("امروز", dish, "داریم")

if "پاستا" in menu:
    print("پاستا هم داریم!")` },
        { t: "predict", q: "خروجی خط آخر چیست؟", code: C`nums = [3, 1, 2]
nums.append(5)
print(nums)
print(nums[1:3])` },
        { t: "text", html: "<b>تاپل (tuple)</b> مثل لیست است ولی با پرانتز، و <b>بعد از ساخته شدن عوض نمی‌شود</b>. برای چیزهایی که ثابت‌اند، مثل ساعت کاری رستوران." },
        { t: "code", code: C`hours = (12, 23)
open_at, close_at = hours     # باز کردن تاپل در دو متغیر
print("باز از ساعت", open_at, "تا", close_at)` },
        { t: "code", optional: true, code: C`# set: مجموعه‌ای بدون تکرار
needs = {"پیاز", "گوجه", "پیاز", "پنیر"}
print(sorted(needs))
print(len(needs))` },
        { t: "errors", items: [
          { code: C`menu = ["پیتزا", "پاستا", "سالاد"]
print(menu[3])`, note: "لیست ۳ عضوی خانه‌ی شماره‌ی ۳ ندارد" },
          { code: C`hours = (12, 23)
hours[0] = 10`, note: "تاپل قابل تغییر نیست" },
        ] },
        { t: "prompt", text: "من لیست و تاپل را در پایتون یاد گرفته‌ام.\nفرق لیست و تاپل را با یک مثال روزمره بگو.\nبعد یک تمرین بده که یک لیست از قیمت غذاها بسازم و میانگین و گران‌ترین را حساب کنم. جواب را نگو." },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      key: 6,
      title: "دیکشنری",
      topics: ["Dictionaries"],
      blocks: [
        { t: "hook", html: "مشتری می‌پرسد «پیتزا چند است؟» و تو در <b>منو</b>، کنار اسم غذا، قیمتش را پیدا می‌کنی. امروز با دیکشنری کار می‌کنیم: اسم ← مقدار." },
        { t: "code", code: C`order = {
    "table": 5,
    "dish": "پیتزا",
    "count": 2,
}
print(order["dish"])
print(order["count"])` },
        { t: "code", code: C`order = {"dish": "پیتزا", "count": 2}
order["count"] = 3           # عوض کردن
order["drink"] = "دوغ"       # اضافه کردن
print(order)
print(order.get("dessert"))  # اگر نباشد None می‌دهد، نه خطا` },
        { t: "code", code: C`menu = {"پیتزا": 185000, "پاستا": 140000, "سالاد": 95000}

for dish, price in menu.items():
    print(dish, "→", price)` },
        { t: "code", optional: true, code: C`# لیستی از دیکشنری‌ها: شبیه یک جدول
orders = [
    {"table": 1, "total": 210000},
    {"table": 2, "total": 95000},
    {"table": 3, "total": 340000},
]
for o in orders:
    print(f"میز {o['table']}: {o['total']} تومان")` },
        { t: "predict", q: "عدد چاپ‌شده چیست؟", code: C`menu = {"دوغ": 25000, "سالاد": 95000}
menu["دوغ"] = menu["دوغ"] + 5000
print(menu["دوغ"] + menu["سالاد"])` },
        { t: "errors", items: [
          { code: C`order = {"dish": "پیتزا", "count": 2}
print(order["dessert"])`, note: "کلیدی که وجود ندارد" },
        ] },
        { t: "prompt", text: "من دیکشنری را در پایتون یاد گرفته‌ام.\nیک تمرین بده: یک منوی رستوران کوچک با دیکشنری بسازم که اسم غذا بگیرد و قیمتش را نشان دهد، و اگر آن غذا در منو نبود پیغام مناسب بدهد.\nاول فقط راهنمایی کن." },
      ],
    },

    // ------------------------------------------------------------------ 7
    {
      key: 7,
      title: "تابع",
      topics: ["Functions"],
      blocks: [
        { t: "hook", html: "کتاب دستور پخت رستوران: هر دستور یک <b>اسم</b> دارد. یک بار نوشته می‌شود و هر بار سفارشش آمد، از رویش می‌پزی. امروز تابع می‌سازیم." },
        { t: "code", code: C`def welcome():
    print("سلام، به رستوران پایتون خوش آمدید!")
    print("بفرمایید، این منوی امروز است.")

welcome()
welcome()` },
        { t: "code", code: C`def serve(dish):
    print(f"یک {dish} برای شما!")

serve("پیتزا")
serve("سالاد")` },
        { t: "text", html: "<b>return</b> نتیجه را <i>برمی‌گرداند</i> تا بشود در یک متغیر نگهش داشت یا با آن حساب کرد. <code>print</code> فقط نشان می‌دهد و چیزی برنمی‌گرداند." },
        { t: "code", code: C`def bill(price, count):
    return price * count

table5 = bill(185000, 2)
print("میز ۵:", table5)
print("دو میز با هم:", bill(185000, 2) + bill(95000, 3))` },
        { t: "code", optional: true, code: C`def greet(name, greeting="خوش آمدید"):
    print(f"{name} عزیز، {greeting}")

greet("علی")
greet("سارا", "عصر بخیر")` },
        { t: "predict", q: "عدد چاپ‌شده چیست؟", code: C`def double(n):
    return n * 2

print(double(double(3)))` },
        { t: "errors", items: [
          { code: C`def serve(dish):
    print("یک", dish, "برای شما")

serve()`, note: "ورودی تابع داده نشده" },
          { code: C`def bill(price, count):
    print(price * count)

total = bill(185000, 2)
print(total + 20000)`, note: "تابع return ندارد، پس نتیجه None است" },
        ] },
        { t: "prompt", text: "من تابع (def، ورودی و return) را در پایتون یاد گرفته‌ام.\nفرق تابعی که return دارد با تابعی که فقط print می‌کند را با مثال توضیح بده.\nبعد دو تمرین بده که خودم تابع بنویسم. جواب را نگو." },
      ],
    },

    // ------------------------------------------------------------------ 8
    {
      key: 8,
      title: "خطاها",
      topics: ["Errors", "Traceback"],
      blocks: [
        { t: "hook", html: "در هر آشپزخانه‌ای اتفاق پیش می‌آید: ماده‌ای تمام می‌شود، فیشی بدخط است. مهم این است که بفهمی <b>چه شده</b> و <b>کجا</b>." },
        { t: "text", html: "پیغام خطا را <b>از پایین بخوان</b>: خط آخر نوع خطا و توضیحش است، و <code>line</code> می‌گوید کدام خط." },
        { t: "code", code: C`count = int("دو")
print(count)` },
        { t: "text", html: "<b>try/except</b> مثل <b>نقشه‌ی جایگزین آشپزخانه</b> است: «این را امتحان کن؛ اگر خطا داد، به‌جای تعطیل کردن آشپزخانه، این کار را بکن.»" },
        { t: "code", code: C`text = "دو"
try:
    count = int(text)
    print("تعداد:", count)
except ValueError:
    print("لطفاً تعداد را با عدد بنویسید، مثلاً 2")` },
        { t: "code", code: C`def share(total, people):
    try:
        return total / people
    except ZeroDivisionError:
        print("بین صفر نفر نمی‌شود تقسیم کرد!")
        return None

print(share(400000, 4))
print(share(400000, 0))` },
        { t: "code", optional: true, code: C`try:
    count = int(input("چند پرس؟ "))
except ValueError:
    print("این عدد نبود!")
else:
    print("جمع:", count * 185000)
finally:
    print("سفارش بسته شد.")` },
        { t: "text", html: "<b>None</b> یعنی «هیچ‌چیز». تابعی که <code>return</code> ندارد، None برمی‌گرداند." },
        { t: "code", code: C`result = print("سفارش ثبت شد")
print(result)
print(result is None)` },
        { t: "tip", html: "🩺 حالا یک خطای واقعی از شما می‌گیریم و با <b>خطایاب</b> و AI بررسی‌اش می‌کنیم." },
        { t: "prompt", text: "این کد من خطا می‌دهد. من مبتدی‌ام.\n\nکد:\n[کدت را اینجا بچسبان]\n\nپیغام خطا:\n[متن کامل خطا را اینجا بچسبان]\n\nبه فارسی ساده بگو مشکل دقیقاً چیست و در کدام خط است، و چطور درستش کنم." },
      ],
    },

    // ------------------------------------------------------------------ 9
    {
      key: 9,
      title: "فایل و JSON",
      topics: ["File Handling", "Read Files", "Write/Create Files", "Delete Files", "JSON"],
      blocks: [
        { t: "hook", html: "آخر شب حافظه‌ی گارسون خالی می‌شود، ولی <b>دفتر سفارش‌ها</b> فردا هم سر جایش است. امروز یاد می‌گیریم داده را در فایل نگه داریم." },
        { t: "tip", html: "در این صفحه فایل‌ها در حافظه‌ی مرورگر ساخته می‌شوند و با بستن صفحه پاک می‌شوند. روی کامپیوتر خودتان (VS Code) فایل واقعی کنار برنامه ساخته می‌شود." },
        { t: "code", code: C`with open("orders.txt", "w", encoding="utf-8") as f:
    f.write("میز ۵: پیتزا\n")
    f.write("میز ۲: سالاد\n")
print("دفتر سفارش‌ها ساخته شد")` },
        { t: "code", code: C`with open("orders.txt", "r", encoding="utf-8") as f:
    content = f.read()
print(content)` },
        { t: "code", optional: true, code: C`# "a" یعنی اضافه کردن به آخر فایل، بدون پاک کردن قبلی‌ها
with open("orders.txt", "a", encoding="utf-8") as f:
    f.write("میز ۷: سوپ\n")

with open("orders.txt", encoding="utf-8") as f:
    for line in f:
        print("→", line.strip())` },
        { t: "code", optional: true, code: C`import os

print(os.path.exists("orders.txt"))
os.remove("orders.txt")
print(os.path.exists("orders.txt"))` },
        { t: "text", html: "<b>JSON:</b> <code>json.dumps</code> دیکشنری را به متن JSON تبدیل می‌کند، و <code>json.loads</code> متن JSON را به دیکشنری." },
        { t: "code", code: C`import json

order = {"table": 5, "dishes": ["پیتزا", "دوغ"], "paid": False}
text = json.dumps(order, ensure_ascii=False, indent=2)
print(text)` },
        { t: "code", code: C`import json

text = '{"dish": "پاستا", "count": 2, "paid": true}'
order = json.loads(text)
print(order["dish"], order["count"], order["paid"])` },
        { t: "code", optional: true, code: C`import json

# ذخیره و بازخوانی JSON در فایل: لیست خرید آشپزخانه
shopping = [{"item": "آرد", "bought": False}, {"item": "پنیر", "bought": True}]
with open("shopping.json", "w", encoding="utf-8") as f:
    json.dump(shopping, f, ensure_ascii=False)

with open("shopping.json", encoding="utf-8") as f:
    loaded = json.load(f)
for row in loaded:
    print("✅" if row["bought"] else "⬜", row["item"])` },
        { t: "errors", items: [
          { code: C`with open("menu.txt", encoding="utf-8") as f:
    print(f.read())`, note: "فایلی که وجود ندارد" },
          { code: C`import json
order = json.loads("{'dish': 'پیتزا'}")`, note: "JSON گیومه‌ی دوتایی \" می‌خواهد" },
        ] },
        { t: "prompt", text: "من کار با فایل و JSON را در پایتون یاد گرفته‌ام.\nیک تمرین بده: یک برنامه‌ی «لیست کارها» که کارها را در یک فایل JSON ذخیره کند و دفعه‌ی بعد دوباره بخواند.\nقدم‌به‌قدم راهنمایی کن، کد کامل را نده." },
      ],
    },

    // ------------------------------------------------------------------ 10
    {
      key: 10,
      title: "ماژول و pip",
      topics: ["Modules", "Math", "Dates", "PIP"],
      blocks: [
        { t: "hook", html: "هیچ رستورانی همزن و چرخ‌گوشتش را خودش نمی‌سازد. امروز با <b>جعبه‌ابزارهای آماده</b> (ماژول‌ها) و فروشگاه ابزار (pip) آشنا می‌شویم." },
        { t: "code", code: C`import math

print(math.ceil(25 / 6))       # ۲۵ مهمان، میزهای ۶ نفره: چند میز؟
print(math.pi)                 # عدد پی
print(math.floor(92500.75))    # گرد کردن به پایین` },
        { t: "code", code: C`import random

print(random.randint(1, 20))                        # شماره‌ی میز برنده‌ی دسر رایگان
print(random.choice(["پیتزا", "پاستا", "سوپ"]))      # غذای روز` },
        { t: "code", code: C`from datetime import date, datetime

print("امروز:", date.today())
now = datetime.now()
print("ساعت ثبت سفارش:", now.strftime("%H:%M"))` },
        { t: "text", html: "<b>pip</b> برای نصب جعبه‌ابزارهای <i>بیرونی</i> است، کتابخانه‌هایی که آدم‌های دیگر ساخته‌اند و در <a href=\"https://pypi.org\" target=\"_blank\" rel=\"noopener\">pypi.org</a> گذاشته‌اند. این دستور را در ترمینال می‌زنیم:" },
        { t: "pip", cmd: "pip install emoji" },
        { t: "code", code: C`import emoji

print(emoji.emojize("Pizza is ready :pizza: :fire:"))` },
        { t: "tip", html: "روی کامپیوتر خودتان: در VS Code ترمینال را با <kbd>Ctrl</kbd> + <kbd>`</kbd> باز کنید و همان <code>pip install emoji</code> را بزنید. در مک: <code>pip3 install emoji</code>." },
        { t: "code", optional: true, code: C`# جمع‌بندی: بازی «قیمت پیتزا را حدس بزن» (متغیر، input، شرط، حلقه، ماژول، try)
import random

price = random.randint(1, 20)   # قیمت، به هزار تومان
tries = 0
while True:
    try:
        guess = int(input("قیمت پیتزا چند هزار تومان است؟ (۱ تا ۲۰) "))
    except ValueError:
        print("عدد وارد کن!")
        continue
    tries = tries + 1
    if guess < price:
        print("گران‌تر است")
    elif guess > price:
        print("ارزان‌تر است")
    else:
        print(f"آفرین! با {tries} حدس پیدا کردی 🎉")
        break` },
        { t: "errors", items: [
          { code: C`import emojii`, note: "اسم کتابخانه اشتباه است یا نصب نیست" },
        ] },
        { t: "prompt", text: "من مبانی پایتون را یاد گرفته‌ام: متغیر، شرط، حلقه، لیست، دیکشنری، تابع، فایل و ماژول.\n۵ پروژه‌ی کوچک و جذاب برای تمرین پیشنهاد بده که با همین‌ها ساخته شود.\nبرای هر کدام بگو از کدام مفهوم‌ها استفاده می‌کند. بعد در اولی قدم‌به‌قدم راهنمایی‌ام کن." },
      ],
    },

    // ------------------------------------------------------------------ 11 (project)
    {
      key: 11,
      title: "پروژه: دفترچه‌ی خرج هفته",
      topics: ["Project", "Putting it together"],
      blocks: [
        { t: "hook", html: "تا حالا هر مفهوم را جدا دیدیم؛ مثل آشپزی که مواد را یکی‌یکی شناخته. حالا وقت پختن یک غذای کامل است: با <b>همین چیزهایی که امروز یاد گرفتیم</b>، یک برنامه‌ی واقعی می‌سازیم. یک دفترچه که خرج‌های هفته را جمع می‌زند و با بودجه مقایسه می‌کند." },
      ],
    },

    // ------------------------------------------------------------------ ai (last)
    {
      key: "ai",
      title: "چطور با هوش مصنوعی یاد بگیریم",
      topics: [],
      blocks: [
        { t: "hook", html: "یک کارآموز آشپزی که <b>سرآشپز باتجربه‌ای کنار دستش</b> دارد، خیلی سریع‌تر یاد می‌گیرد. از این به بعد، سرآشپز مشاور تو Claude یا ChatGPT است." },
        { t: "text", html: "تا این‌جا پایتون را با هم مرور کردیم. از بعد از کلاس، سرآشپز مشاورت Claude یا ChatGPT است؛ نسخه‌ی رایگانِ هر دو کافی است. کارت‌های «این را از AI بپرسید» که در بخش تمرین، آخر هر درس، دیدی، از همین شش قاعده ساخته شده‌اند:" },
        { t: "rules", items: [
          { t: "بگو کی هستی", d: "«من کاملاً مبتدی‌ام» یا «تازه حلقه را یاد گرفته‌ام». AI جوابش را به سطح تو تنظیم می‌کند." },
          { t: "دقیق بپرس", d: "کد را کامل بفرست، به‌اضافه‌ی متن کامل خطا. «کار نمی‌کنه» به‌تنهایی یعنی AI باید حدس بزند." },
          { t: "ساده و فارسی بخواه", d: "«به فارسی ساده و با یک مثال روزمره توضیح بده.»" },
          { t: "تمرین بخواه، نه فقط جواب", d: "«سه تمرین بده و جواب را نگو تا خودم حل کنم.» یاد گرفتن همین‌جا اتفاق می‌افتد." },
          { t: "کپی نکن، بپرس چرا", d: "اگر AI کد درست را داد، بپرس «چرا این خط این‌طوری است؟» و بعد خودت دوباره بنویس." },
          { t: "شک کن و اجرا کن", d: "AI هم اشتباه می‌کند. هر کدی که داد را اجرا کن و خروجی را ببین." },
        ] },
        { t: "compare",
          bad: "کدم کار نمی‌کنه، درستش کن",
          good: "من تازه پایتون را شروع کرده‌ام. این کد را نوشتم که تعداد پرس را بگیرد و یکی به آن اضافه کند، ولی خطا می‌دهد.\n\nکد:\ncount = input(\"چند پرس؟ \")\nprint(count + 1)\n\nخطا:\nTypeError: can only concatenate str (not \"int\") to str\n\nبه فارسی ساده بگو مشکل چیست. کد درست را نگو، فقط راهنمایی کن تا خودم درستش کنم." },
        { t: "prompt", text: "تو معلم پایتون من هستی. من کاملاً مبتدی‌ام و فارسی‌زبانم.\nهمیشه ساده و با یک مثال از زندگی روزمره توضیح بده.\nبعد از هر توضیح یک تمرین کوچک به من بده و جوابش را تا وقتی خودم راه‌حلم را نفرستاده‌ام نگو.\nاگر کدم خطا داشت، اول راهنمایی کن، نه این‌که کد درست را مستقیم بدهی." },
      ],
    },
  ];
})();
