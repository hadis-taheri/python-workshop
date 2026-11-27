/* Click-to-learn blocks modelled on the reference course:
     lines  {title, code, notes:{lineNo(1-based): [title, html]}}   click a code line -> explanation below
     tiles  {title, items:[{icon, label, title, html, example}]}     click a card -> explanation below
     quiz   {title, labels:[yes,no], items:[{code|text, ok, why}]}   right or wrong? -> feedback
   window.EXTRA[lessonKey] = [blocks]; window.Explore.render(el, block) */
(function () {
  "use strict";
  var C = String.raw;

  function esc(s) { return window.escHtml(s); }

  // static syntax highlight via CodeMirror runMode
  function hl(code) {
    var out = "";
    if (window.CodeMirror && window.CodeMirror.runMode) {
      window.CodeMirror.runMode(code, "python", function (text, style) {
        out += style ? '<span class="cm-' + style.split(" ").join(" cm-") + '">' + esc(text) + "</span>" : esc(text);
      });
      return out;
    }
    return esc(code);
  }

  function pill(text) { return '<div class="live-pill">👆 تمرین تعاملی · ' + esc(text) + "</div>"; }

  // ---------------------------------------------------------------- lines
  function renderLines(el, b) {
    el.className = "explore";
    var lines = b.code.split("\n");
    el.innerHTML = pill("روی خط‌ها کلیک کن") +
      (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") +
      '<div class="code-lines hl"></div>' +
      '<div class="ex-card"><div class="ex-empty">👆 روی یکی از خط‌های رنگی کلیک کن تا توضیحش این‌جا بیاید.</div></div>';
    var box = el.querySelector(".code-lines");
    var card = el.querySelector(".ex-card");
    lines.forEach(function (line, i) {
      var n = i + 1;
      var d = document.createElement("div");
      d.className = "ln" + (b.notes[n] ? " has" : "");
      d.innerHTML = '<span class="no">' + n + "</span><span class=\"tx\">" + (line ? hl(line) : "&nbsp;") + "</span>";
      if (b.notes[n]) {
        d.tabIndex = 0;
        var pick = function () {
          box.querySelectorAll(".ln").forEach(function (x) { x.classList.remove("on"); });
          d.classList.add("on");
          var note = b.notes[n];
          card.innerHTML = '<h4><span class="tag">خط ' + fa(n) + "</span> " + esc(note[0]) + "</h4><p>" + note[1] + "</p>";
          card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
        };
        d.addEventListener("click", pick);
        d.addEventListener("keydown", function (e) { if (e.key === "Enter") pick(); });
      }
      box.appendChild(d);
    });
  }

  // ---------------------------------------------------------------- tiles
  function renderTiles(el, b) {
    el.className = "explore";
    el.innerHTML = pill("روی هر کارت کلیک کن") +
      (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") +
      '<div class="tiles"></div><div class="ex-card"></div>';
    var grid = el.querySelector(".tiles");
    var card = el.querySelector(".ex-card");
    b.items.forEach(function (it, i) {
      var t = document.createElement("button");
      t.type = "button";
      t.className = "tile";
      t.innerHTML = '<span class="ic">' + esc(it.icon) + '</span><span class="lb">' + esc(it.label) + "</span>";
      t.addEventListener("click", function () {
        grid.querySelectorAll(".tile").forEach(function (x) { x.classList.remove("on"); });
        t.classList.add("on");
        card.innerHTML = "<h4>" + esc(it.title) + "</h4><p>" + it.html + "</p>" +
          (it.example ? '<pre class="code hl">' + hl(it.example) + "</pre>" : "");
        card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
      });
      grid.appendChild(t);
      if (i === 0) setTimeout(function () { t.click(); }, 0);
    });
  }

  // ---------------------------------------------------------------- quiz
  function renderQuiz(el, b) {
    el.className = "explore";
    var labels = b.labels || ["✅ درست کار می‌کند", "❌ خطا می‌دهد"];
    el.innerHTML = pill(b.pill || "درست است یا خطا؟") +
      (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + '<div class="quiz"></div>' +
      '<div class="quiz-score"></div>';
    var box = el.querySelector(".quiz");
    var scoreEl = el.querySelector(".quiz-score");
    var answered = 0, right = 0;
    b.items.forEach(function (it) {
      var q = document.createElement("div");
      q.className = "q";
      q.innerHTML =
        (it.code ? '<pre class="code hl">' + hl(it.code) + "</pre>" : '<div class="q-text">' + esc(it.text) + "</div>") +
        '<div class="q-btns"><button type="button" class="btn" data-a="1">' + esc(labels[0]) + '</button>' +
        '<button type="button" class="btn" data-a="0">' + esc(labels[1]) + "</button></div>" +
        '<div class="q-fb" hidden></div>';
      var fb = q.querySelector(".q-fb");
      q.querySelectorAll(".q-btns .btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (q.classList.contains("done")) return;
          var said = btn.getAttribute("data-a") === "1";
          var good = said === it.ok;
          q.classList.add("done", good ? "good" : "bad");
          btn.classList.add("picked");
          fb.hidden = false;
          fb.innerHTML = "<b>" + (good ? "✓ آفرین، درست گفتی." : "✗ نه.") + "</b> " +
            (it.ok ? "این " + (b.okWord || "درست است") + ". " : "این " + (b.badWord || "خطا می‌دهد") + ". ") + it.why;
          answered++; if (good) right++;
          if (answered === b.items.length) scoreEl.textContent = "نتیجه: " + fa(right) + " از " + fa(answered);
        });
      });
      box.appendChild(q);
    });
  }

  function fa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }

  function render(el, b) {
    if (b.t === "lines") renderLines(el, b);
    else if (b.t === "tiles") renderTiles(el, b);
    else if (b.t === "quiz") renderQuiz(el, b);
  }

  // ================================================================= content
  var EXTRA = {
    // ---------------------------------------------------------------- 0
    ai: [
      { t: "quiz", title: "این سؤال از AI خوب است یا ضعیف؟", pill: "خوب یا ضعیف؟",
        labels: ["👍 سؤال خوب", "👎 سؤال ضعیف"], okWord: "سؤال خوبی است", badWord: "سؤال ضعیفی است",
        items: [
          { text: "کدم کار نمی‌کنه", ok: false, why: "نه کد دارد، نه خطا، نه سطح تو. AI مجبور است حدس بزند." },
          { text: "من مبتدی‌ام. این کد خطا می‌دهد: [کد] و پیغامش این است: [خطا]. به فارسی ساده بگو مشکل چیست.", ok: true, why: "سطح، کد و متن کامل خطا را دارد و نوع جواب را هم مشخص کرده." },
          { text: "یک برنامه‌ی ماشین‌حساب کامل برایم بنویس", ok: false, why: "برای یاد گرفتن، کد آماده چیزی یاد نمی‌دهد. بهتر است بگویی «قدم‌به‌قدم راهنمایی‌ام کن تا خودم بنویسم»." },
          { text: "سه تمرین درباره‌ی حلقه بده، از آسان به سخت، و جواب را نگو.", ok: true, why: "تمرین می‌خواهد و جلوی کپی کردن جواب را می‌گیرد؛ یاد گرفتن همین‌جا اتفاق می‌افتد." },
        ] },
    ],

    // ---------------------------------------------------------------- 1
    1: [
      { t: "tiles", title: "شش نوع داده‌ی پرکاربرد در رستوران",
        items: [
          { icon: '"…"', label: "متن (str)", title: "str: هر چیزی داخل گیومه", html: "اسم غذا، اسم مشتری، پیام. حتی <code>\"25\"</code> هم با گیومه <b>متن</b> است، نه عدد.", example: C`dish = "پیتزا"
customer = 'سارا'` },
          { icon: "42", label: "عدد صحیح (int)", title: "int: عدد بدون اعشار", html: "تعداد پرس، شماره‌ی میز. بدون گیومه می‌نویسیم و می‌شود با آن حساب کرد.", example: C`count = 2
print(count + 1)` },
          { icon: "3.14", label: "اعشاری (float)", title: "float: عدد اعشاری", html: "وزن گوشت، لیتر روغن. برای اعشار از <b>نقطه</b> استفاده کن، نه ویرگول.", example: C`weight = 0.5
oil = 1.5` },
          { icon: "T/F", label: "درست/غلط (bool)", title: "bool: فقط True یا False", html: "«غذا آماده است؟» «پرداخت شده؟». حرف اول بزرگ است و نتیجه‌ی هر مقایسه یک bool است.", example: C`is_ready = True
print(2 > 5)` },
          { icon: "[ ]", label: "لیست (list)", title: "list: چند چیز پشت سر هم", html: "مثل منوی روی تخته. داخل کروشه و با ویرگول جدا می‌شوند. در بخش ۵ کامل می‌بینیم.", example: C`menu = ["پیتزا", "پاستا", "سالاد"]` },
          { icon: "{ }", label: "دیکشنری (dict)", title: "dict: کلید و مقدار", html: "مثل منوی قیمت: با اسم غذا دنبال قیمتش می‌گردی. در بخش ۶ کامل می‌بینیم.", example: C`prices = {"پیتزا": 185000, "دوغ": 25000}` },
        ] },
      { t: "quiz", title: "این خط درست کار می‌کند؟",
        items: [
          { code: C`my_name = "علی"`, ok: true, why: "حروف انگلیسی، عدد و _ در اسم متغیر مجازند." },
          { code: C`2name = "علی"`, ok: false, why: "اسم متغیر نمی‌تواند با عدد شروع شود. name2 درست است." },
          { code: C`my-name = "علی"`, ok: false, why: "خط تیره (-) یعنی منها. به‌جایش _ بگذار: my_name" },
          { code: C`print("سن من", 25)`, ok: true, why: "print می‌تواند چند چیز را با ویرگول جدا بگیرد و بینشان فاصله می‌گذارد." },
        ] },
    ],

    // ---------------------------------------------------------------- 2
    2: [
      { t: "lines", title: "سفارش گرفتن، خط‌به‌خط",
        code: C`dish = input("چی میل دارید؟ ")
count = int(input("چند پرس؟ "))
total = count * 185000
message = f"{count} پرس {dish}، جمع: {total} تومان"
print(message)
print("طول اسم غذا:", len(dish))`,
        notes: {
          1: ["input: سفارش گرفتن", "گارسون سؤال را می‌پرسد، مشتری جواب را تایپ می‌کند و جوابش در <code>dish</code> می‌رود. جواب همیشه <b>متن</b> است."],
          2: ["int(...): تبدیل به عدد", "چون جواب input متن است، با <code>int()</code> آن را به عدد تبدیل می‌کنیم تا صندوق‌دار بتواند با آن حساب کند. اگر مشتری بنویسد «دو»، این‌جا خطای ValueError می‌گیریم."],
          3: ["حساب کردن", "حالا که <code>count</code> عدد است، می‌شود آن را در قیمت هر پرس ضرب کرد."],
          4: ["f-string: نوشتن فیش", "یک <code>f</code> قبل از گیومه، و هر متغیری داخل <code>{ }</code> با مقدارش جایگزین می‌شود؛ مثل فیش چاپی که فقط جاهای خالی‌اش پر می‌شود."],
          5: ["اعلام سفارش", "متنی که در خط قبل ساختیم را نشان می‌دهد."],
          6: ["len: تعداد حروف", "<code>len()</code> طول متن (یا لیست) را می‌دهد. print هم چند چیز را با ویرگول جدا می‌گیرد."],
        } },
      { t: "quiz", title: "درست کار می‌کند یا خطا می‌دهد؟",
        items: [
          { code: C`print("سلام" + " " + "دنیا")`, ok: true, why: "با + می‌شود متن‌ها را به هم چسباند." },
          { code: C`print("سن: " + 20)`, ok: false, why: "متن و عدد را نمی‌شود با + چسباند. str(20) یا f-string لازم است." },
          { code: C`print("ha" * 3)`, ok: true, why: "ضرب متن در عدد، تکرارش می‌کند: hahaha" },
          { code: C`word = "Python"
print(word[10])`, ok: false, why: "Python فقط ۶ حرف دارد؛ خانه‌ی ۱۰ وجود ندارد (IndexError)." },
        ] },
    ],

    // ---------------------------------------------------------------- 3
    3: [
      { t: "lines", title: "هزینه‌ی ارسال، خط‌به‌خط",
        code: C`total = 300000

if total >= 500000:
    print("ارسال رایگان")
elif total >= 200000:
    print("ارسال نصف قیمت")
else:
    print("هزینه‌ی کامل ارسال")
print("سفارش ثبت شد")`,
        notes: {
          1: ["مقدار اولیه", "جمع سفارش را در متغیر <code>total</code> می‌گذاریم."],
          3: ["if: اگر", "شرط را بررسی می‌کند. اگر True باشد، خط‌های تورفته‌ی زیرش اجرا می‌شوند. <b>دو نقطه‌ی آخر خط</b> را فراموش نکن."],
          4: ["تورفتگی = داخل شرط", "این چهار فاصله نشان می‌دهد این خط مال if است. بدون آن، IndentationError می‌گیریم."],
          5: ["elif: وگرنه اگر", "فقط وقتی بررسی می‌شود که شرط بالایی False بوده. با جمع ۳۰۰ هزار تومان، این شرط True است."],
          7: ["else: وگرنه", "اگر هیچ‌کدام از شرط‌های بالا درست نبود، این اجرا می‌شود. else شرط ندارد."],
          9: ["بیرون از شرط", "این خط تورفتگی ندارد، پس مال if نیست و <b>همیشه</b> اجرا می‌شود؛ سفارش در هر حال ثبت می‌شود."],
        } },
      { t: "quiz", title: "درست کار می‌کند یا خطا می‌دهد؟",
        items: [
          { code: C`x = 8
if x > 5
    print("بزرگ")`, ok: false, why: "دو نقطه‌ی آخر خط if جا افتاده (SyntaxError)." },
          { code: C`x = 5
if x == 5:
    print("پنج")`, ok: true, why: "برای مقایسه == درست است." },
          { code: C`x = 5
if x = 5:
    print("پنج")`, ok: false, why: "یک = یعنی «مقدار بده»؛ برای مقایسه == لازم است." },
          { code: C`x = 8
if x > 5:
print("بزرگ")`, ok: false, why: "خط داخل if تورفتگی ندارد (IndentationError)." },
        ] },
    ],

    // ---------------------------------------------------------------- 4
    4: [
      { t: "lines", title: "پختن سفارش‌ها با while، خط‌به‌خط",
        code: C`orders = ["پیتزا", "سالاد", "سوپ"]
done = 0

while done < len(orders):
    print("پخت:", orders[done])
    done = done + 1

print(f"همه‌ی {done} سفارش آماده شد")`,
        notes: {
          1: ["سفارش‌های روی ریل", "سه فیش سفارش داریم که باید یکی‌یکی پخته شوند."],
          2: ["شمارنده", "تعداد سفارش‌های پخته‌شده را از صفر می‌شمریم."],
          4: ["while: تا وقتی", "تا وقتی تعداد پخته‌شده‌ها کمتر از کل سفارش‌هاست، خط‌های زیرش تکرار می‌شوند."],
          5: ["پختن سفارش بعدی", "<code>orders[done]</code> فیشی است که نوبتش رسیده: اول خانه‌ی ۰، بعد ۱، بعد ۲."],
          6: ["زیاد کردن شمارنده", "هر دور یکی به done اضافه می‌شود. اگر این خط نبود، شرط هیچ‌وقت عوض نمی‌شد و آشپز تا ابد همان پیتزای اول را می‌پخت."],
          8: ["بعد از حلقه", "وقتی همه‌ی سفارش‌ها پخته شد، حلقه تمام می‌شود و این خط اجرا می‌شود."],
        } },
      { t: "quiz", title: "درست کار می‌کند یا خطا می‌دهد؟",
        items: [
          { code: C`for i in range(3):
    print(i)`, ok: true, why: "۰، ۱ و ۲ را چاپ می‌کند. range از صفر شروع می‌شود و خودِ ۳ را شامل نمی‌شود." },
          { code: C`for i in range(3)
    print(i)`, ok: false, why: "دو نقطه‌ی آخر خط for جا افتاده." },
          { code: C`for i in 3:
    print(i)`, ok: false, why: "for روی یک عدد تنها نمی‌چرخد؛ range(3) لازم است." },
          { code: C`for ch in "سلام":
    print(ch)`, ok: true, why: "for روی متن هم می‌چرخد و حرف‌به‌حرف جلو می‌رود." },
        ] },
    ],

    // ---------------------------------------------------------------- 5
    5: [
      { t: "tiles", title: "لیست، تاپل و شماره‌ی خانه‌ها",
        items: [
          { icon: "[ ]", label: "لیست (list)", title: "list: قابل تغییر", html: "مثل منوی روی تخته: می‌شود اضافه، حذف و عوض کرد. پرکاربردترین ظرف پایتون.", example: C`menu = ["پیتزا", "پاستا"]
menu.append("سوپ")` },
          { icon: "( )", label: "تاپل (tuple)", title: "tuple: ثابت", html: "مثل لیست، ولی بعد از ساخته شدن عوض نمی‌شود. برای چیزهای ثابت مثل ساعت کاری رستوران.", example: C`hours = (12, 23)` },
          { icon: "{a, b}", label: "مجموعه (set)", title: "set: بدون تکرار", html: "عضو تکراری را خودش حذف می‌کند و ترتیب ندارد؛ مثل لیست خرید مواد.", example: C`needs = {"پیاز", "گوجه", "پیاز"}
print(len(needs))   # 2` },
          { icon: "[0]", label: "اولین خانه", title: "شماره‌ها از صفر", html: "اولین فیش روی ریل در خانه‌ی <b>صفر</b> است، نه یک.", example: C`menu = ["پیتزا", "پاستا", "سالاد"]
print(menu[0])   # پیتزا` },
          { icon: "[-1]", label: "آخرین خانه", title: "شماره‌ی منفی: از آخر", html: "<code>-1</code> یعنی آخرین، <code>-2</code> یکی مانده به آخر.", example: C`print(menu[-1])   # سالاد` },
          { icon: "[1:3]", label: "برش (slice)", title: "برش: یک تکه از لیست", html: "از خانه‌ی اول تا <b>قبل از</b> خانه‌ی دوم.", example: C`print(menu[1:3])   # ['پاستا', 'سالاد']` },
        ] },
      { t: "quiz", title: "درست کار می‌کند یا خطا می‌دهد؟",
        items: [
          { code: C`menu = ["پیتزا", "پاستا"]
print(menu[2])`, ok: false, why: "لیست دوعضوی فقط خانه‌های ۰ و ۱ را دارد (IndexError)." },
          { code: C`menu = ["پیتزا", "پاستا"]
print(menu[-1])`, ok: true, why: "‎-1 یعنی آخرین عضو: پاستا." },
          { code: C`hours = (12, 23)
hours[0] = 10`, ok: false, why: "تاپل قابل تغییر نیست (TypeError)." },
          { code: C`nums = [3, 1, 2]
nums.sort()
print(nums)`, ok: true, why: "sort لیست را مرتب می‌کند: [1, 2, 3]" },
        ] },
    ],

    // ---------------------------------------------------------------- 6
    6: [
      { t: "lines", title: "یک سفارش واقعی، خط‌به‌خط",
        code: C`order = {
    "id": 1452,
    "customer": "سارا محمدی",
    "dishes": ["پیتزا", "دوغ"],
    "total": 210000,
    "paid": True,
}
print(order["customer"])
order["paid"] = False
print(order.get("discount", 0))`,
        notes: {
          1: ["شروع دیکشنری", "با <code>{</code> شروع می‌شود. هر خط یک «کلید: مقدار» است؛ مثل خط‌های فیش سفارش."],
          2: ["عدد", "شماره‌ی سفارش؛ عدد است، پس بدون گیومه."],
          3: ["متن", "اسم مشتری؛ متن است، پس داخل گیومه."],
          4: ["لیست داخل دیکشنری", "مقدار می‌تواند خودش یک لیست باشد: غذاهای این سفارش. سینی داخلش بشقاب دارد."],
          6: ["bool", "پرداخت شده یا نه: True یا False. با این می‌شود if نوشت: «اگر پرداخت نشده، صورت‌حساب بیاور»."],
          8: ["خواندن با کلید", "با اسم کلید داخل کروشه، مقدارش را می‌گیریم."],
          9: ["عوض کردن مقدار", "با = به یک کلید مقدار جدید می‌دهیم. اگر کلید نبود، اضافه می‌شود."],
          10: ["get: خواندن امن", "اگر کلید نباشد (این سفارش تخفیف ندارد)، به‌جای خطای KeyError مقدار پیش‌فرض (این‌جا ۰) را می‌دهد."],
        } },
      { t: "quiz", title: "درست کار می‌کند یا خطا می‌دهد؟",
        items: [
          { code: C`order = {"dish": "پیتزا"}
print(order["dish"])`, ok: true, why: "کلید dish وجود دارد: پیتزا" },
          { code: C`order = {"dish": "پیتزا"}
print(order["count"])`, ok: false, why: "کلید count وجود ندارد (KeyError)." },
          { code: C`order = {"dish": "پیتزا"}
print(order.get("count"))`, ok: true, why: "get خطا نمی‌دهد و None برمی‌گرداند." },
          { code: C`order = {dish: "پیتزا"}`, ok: false, why: "کلید متنی گیومه می‌خواهد؛ بدون گیومه پایتون دنبال متغیری به اسم dish می‌گردد (NameError)." },
        ] },
    ],

    // ---------------------------------------------------------------- 7
    7: [
      { t: "lines", title: "یک تابع، خط‌به‌خط",
        code: C`def price_with_tax(price, tax=0.1):
    total = price + price * tax
    return round(total)

p1 = price_with_tax(100000)
p2 = price_with_tax(50000, 0.2)
print(p1, p2)`,
        notes: {
          1: ["def: تعریف تابع", "اسم تابع و ورودی‌هایش. <code>tax=0.1</code> یعنی اگر مالیات را ندهی، ۱۰٪ حساب می‌شود."],
          2: ["کار تابع", "خط‌های تورفته بدنه‌ی تابع‌اند و فقط وقتی تابع صدا زده شود اجرا می‌شوند."],
          3: ["return: تحویل نتیجه", "نتیجه را برمی‌گرداند تا بیرون از تابع بشود از آن استفاده کرد."],
          5: ["صدا زدن با یک ورودی", "tax داده نشده، پس 0.1 استفاده می‌شود. نتیجه در p1 می‌رود: 110000"],
          6: ["صدا زدن با دو ورودی", "این بار مالیات ۲۰٪ است: 60000"],
          7: ["استفاده از نتیجه‌ها", "چون تابع return دارد، نتیجه‌ها در متغیرها هستند و می‌شود چاپشان کرد."],
        } },
      { t: "quiz", title: "درست کار می‌کند یا خطا می‌دهد؟",
        items: [
          { code: C`def hi():
    print("سلام")

hi()`, ok: true, why: "اول تعریف، بعد صدا زدن." },
          { code: C`hi()

def hi():
    print("سلام")`, ok: false, why: "قبل از تعریف تابع صدایش زده‌ایم (NameError)." },
          { code: C`def add(a, b):
    return a + b

print(add(2))`, ok: false, why: "تابع دو ورودی می‌خواهد ولی یکی داده‌ایم (TypeError)." },
          { code: C`def add(a, b):
    return a + b

print(add(2, 3) * 2)`, ok: true, why: "add(2, 3) می‌شود ۵ و ضرب در ۲: ۱۰" },
        ] },
    ],

    // ---------------------------------------------------------------- 8
    8: [
      { t: "tiles", title: "شش خطای رایج مبتدی‌ها",
        items: [
          { icon: "SyntaxError", label: "نوشتن اشتباه", title: "SyntaxError: پایتون جمله را نفهمید", html: "معمولاً دو نقطه، پرانتز یا گیومه جا افتاده.", example: C`if x > 5      # ← : جا افتاده` },
          { icon: "NameError", label: "اسم ناشناس", title: "NameError: این اسم را نمی‌شناسم", html: "متغیر تعریف نشده یا اسمش اشتباه تایپ شده.", example: C`print(nmae)   # ← name` },
          { icon: "TypeError", label: "نوع نامناسب", title: "TypeError: این دو با هم جور نیستند", html: "مثل چسباندن متن و عدد.", example: C`"تعداد: " + 2` },
          { icon: "ValueError", label: "مقدار نامناسب", title: "ValueError: نوع درست، مقدار غلط", html: "مثل تبدیل کلمه به عدد.", example: C`int("دو")` },
          { icon: "IndexError", label: "خانه‌ی ناموجود", title: "IndexError / KeyError: چنین خانه‌ای نیست", html: "شماره‌ی خانه از لیست بیرون است، یا کلید در دیکشنری نیست.", example: C`[1, 2][5]` },
          { icon: "ZeroDivision", label: "تقسیم بر صفر", title: "ZeroDivisionError", html: "هیچ عددی را نمی‌شود بر صفر تقسیم کرد.", example: C`10 / 0` },
        ] },
      { t: "lines", title: "دُنگ صورت‌حساب با try/except، خط‌به‌خط",
        code: C`try:
    people = int(input("چند نفرید؟ "))
    print("سهم هر نفر:", 400000 / people)
except ValueError:
    print("تعداد را با عدد بنویسید!")
except ZeroDivisionError:
    print("بین صفر نفر نمی‌شود تقسیم کرد!")
finally:
    print("صورت‌حساب بسته شد")`,
        notes: {
          1: ["try: امتحان کن", "کدی که ممکن است خطا بدهد را داخل try می‌گذاریم."],
          2: ["خطای احتمالی اول", "اگر مشتری بنویسد «چهار»، int خطای ValueError می‌دهد."],
          3: ["خطای احتمالی دوم", "اگر مشتری 0 بنویسد، تقسیم خطای ZeroDivisionError می‌دهد."],
          4: ["except: اگر این خطا شد", "به‌جای از کار افتادن برنامه، این بخش اجرا می‌شود؛ مثل نقشه‌ی جایگزین آشپزخانه."],
          6: ["یک except دیگر", "برای هر نوع خطا می‌شود جواب جدا نوشت."],
          8: ["finally: در هر حال", "چه خطا بشود چه نشود، این بخش آخر کار اجرا می‌شود."],
        } },
    ],

    // ---------------------------------------------------------------- 9
    9: [
      { t: "lines", title: "دفتر سفارش‌ها، خط‌به‌خط",
        code: C`with open("orders.txt", "w", encoding="utf-8") as f:
    f.write("میز ۵: پیتزا\n")

with open("orders.txt", encoding="utf-8") as f:
    text = f.read()

print(text)`,
        notes: {
          1: ["باز کردن دفتر برای نوشتن", "<code>\"w\"</code> یعنی نوشتن (اگر فایل باشد، پاک و از نو نوشته می‌شود). <code>encoding=\"utf-8\"</code> برای این‌که فارسی درست ذخیره شود. <code>with</code> دفتر را آخر کار خودش می‌بندد."],
          2: ["نوشتن سفارش", "<code>\\n</code> یعنی برو خط بعد، تا سفارش بعدی در خط تازه نوشته شود."],
          4: ["باز کردن برای خواندن", "بدون \"w\" یعنی فقط خواندن. اگر فایل نباشد، FileNotFoundError می‌گیریم."],
          5: ["خواندن همه‌ی دفتر", "<code>read()</code> کل فایل را به‌صورت یک متن می‌دهد."],
          7: ["نمایش", "متنی که از دفتر خواندیم را چاپ می‌کنیم."],
        } },
      { t: "quiz", title: "این JSON معتبر است؟", pill: "معتبر یا نامعتبر؟",
        labels: ["✅ معتبر", "❌ نامعتبر"], okWord: "JSON معتبر است", badWord: "JSON نامعتبر است",
        items: [
          { code: C`{"name": "سارا"}`, ok: true, why: "کلید و متن با گیومه‌ی دوتایی." },
          { code: C`{'name': 'سارا'}`, ok: false, why: "JSON فقط گیومه‌ی دوتایی \" قبول می‌کند." },
          { code: C`{"price": 250000,}`, ok: false, why: "ویرگول بعد از آخرین مقدار مجاز نیست." },
          { code: C`{"paid": True}`, ok: false, why: "در JSON باید true با حرف کوچک باشد (True مال پایتون است)." },
          { code: C`{"tags": ["جدید"], "discount": null}`, ok: true, why: "لیست و null در JSON مجازند." },
        ] },
    ],

    // ---------------------------------------------------------------- 10
    10: [
      { t: "tiles", title: "جعبه‌ابزارهای آماده‌ی پایتون",
        items: [
          { icon: "math", label: "ریاضی", title: "math: محاسبات ریاضی", html: "جذر، توان، گرد کردن، عدد پی.", example: C`import math
print(math.sqrt(25))` },
          { icon: "random", label: "تصادفی", title: "random: عدد و انتخاب تصادفی", html: "تاس، قرعه‌کشی، بازی.", example: C`import random
print(random.randint(1, 6))` },
          { icon: "datetime", label: "تاریخ و ساعت", title: "datetime: تاریخ و زمان", html: "امروز چندم است، ساعت چند است.", example: C`from datetime import date
print(date.today())` },
          { icon: "json", label: "داده", title: "json: خواندن و نوشتن JSON", html: "تبدیل دیکشنری به JSON و برعکس (بخش ۹).", example: C`import json
print(json.dumps({"a": 1}))` },
          { icon: "os", label: "فایل‌ها", title: "os: کار با فایل و پوشه", html: "ببین فایل هست یا نه، حذفش کن، پوشه بساز.", example: C`import os
print(os.path.exists("orders.txt"))` },
          { icon: "pip", label: "بیرونی", title: "pip: نصب کتابخانه‌های دیگران", html: "هزاران کتابخانه در pypi.org هست. اول نصب، بعد import.", example: C`# در ترمینال: pip install emoji
import emoji` },
        ] },
    ],
  };

  window.EXTRA = EXTRA;
  window.Explore = { render: render, hl: hl };
})();
