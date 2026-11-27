/* Live interactive exercises: controls on one side, code on the other.
   Changing a control rewrites the code (changed lines glow) and re-runs it.
   window.LIVE[lessonKey] = spec; window.buildLive(el, spec)
   Control types: range, text, select, seg (segmented buttons), check, checks (multi). */
(function () {
  "use strict";

  // Python string literal from user text
  function py(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"'; }
  function pyList(arr) { return "[" + arr.map(py).join(", ") + "]"; }
  function pyBool(b) { return b ? "True" : "False"; }

  var LIVE = {
    // ---------------------------------------------------------------- ai (last section)
    ai: {
      mode: "text",
      title: "پرامپت‌ساز",
      desc: "گزینه‌ها را عوض کن و ببین سؤالِ خوب از AI چطور ساخته می‌شود.",
      controls: [
        { type: "select", key: "level", label: "سطح تو", options: ["کاملاً مبتدی‌ام", "کمی پایتون بلدم"], value: "کاملاً مبتدی‌ام" },
        { type: "select", key: "topic", label: "موضوع", options: ["متغیر", "رشته", "شرط (if)", "حلقه", "لیست", "دیکشنری", "تابع", "خطاها", "فایل و JSON", "ماژول"], value: "حلقه" },
        { type: "seg", key: "goal", label: "چه می‌خواهی؟", options: ["توضیح", "تمرین", "بررسی کدم", "رفع خطا"], value: "تمرین" },
        { type: "checks", key: "extra", label: "قاعده‌ها", options: ["فارسی ساده", "مثال روزمره", "جواب را نگو", "قدم‌به‌قدم"], value: ["فارسی ساده", "جواب را نگو"] },
      ],
      gen: function (s) {
        var lines = ["من در پایتون " + s.level + " و دارم «" + s.topic + "» را یاد می‌گیرم."];
        if (s.goal === "توضیح") lines.push("«" + s.topic + "» را برایم توضیح بده.");
        if (s.goal === "تمرین") lines.push("۳ تمرین درباره‌ی «" + s.topic + "» بده، از آسان به سخت.");
        if (s.goal === "بررسی کدم") lines.push("این کد را نوشته‌ام. بررسی‌اش کن و بگو کجایش را می‌شود بهتر کرد:\n[کدت را اینجا بچسبان]");
        if (s.goal === "رفع خطا") lines.push("این کد خطا می‌دهد:\n[کدت را اینجا بچسبان]\n\nپیغام خطا:\n[متن کامل خطا را اینجا بچسبان]\n\nبگو مشکل دقیقاً چیست و در کدام خط است.");
        var ex = s.extra;
        if (ex.indexOf("فارسی ساده") >= 0) lines.push("به فارسی ساده و بدون اصطلاح سخت جواب بده.");
        if (ex.indexOf("مثال روزمره") >= 0) lines.push("با یک مثال از زندگی روزمره توضیح بده.");
        if (ex.indexOf("قدم‌به‌قدم") >= 0) lines.push("قدم‌به‌قدم جلو برو و بعد از هر قدم منتظر من بمان.");
        if (ex.indexOf("جواب را نگو") >= 0) lines.push("جواب کامل را نگو؛ اول راهنمایی کن تا خودم حل کنم.");
        return lines.join("\n");
      },
    },

    // ---------------------------------------------------------------- 1
    1: {
      title: "ماشین‌حساب زنده",
      desc: "مثلاً a را قیمت و b را تعداد فرض کن. عددها و عملگر را عوض کن و به / و // و % دقت کن. b را صفر کن و تقسیم را امتحان کن!",
      controls: [
        { type: "range", key: "a", label: "a", min: 0, max: 20, step: 1, value: 7 },
        { type: "seg", key: "op", label: "عملگر", options: ["+", "-", "*", "/", "//", "%", "**"], value: "+" },
        { type: "range", key: "b", label: "b", min: 0, max: 10, step: 1, value: 3 },
      ],
      gen: function (s) {
        return "a = " + s.a + "\nb = " + s.b + "\n\nresult = a " + s.op + " b\n" +
          'print("نتیجه:", result)\nprint("نوع:", type(result))';
      },
    },

    // ---------------------------------------------------------------- 2
    2: {
      title: "آزمایشگاه رشته",
      desc: "متن را عوض کن، شروع و پایان برش را کم و زیاد کن و یک متد انتخاب کن.",
      controls: [
        { type: "text", key: "text", label: "اسم غذا", value: "Pizza" },
        { type: "range", key: "start", label: "شروع برش", min: 0, max: 10, step: 1, value: 0 },
        { type: "range", key: "end", label: "پایان برش", min: 0, max: 10, step: 1, value: 3 },
        { type: "seg", key: "method", label: "متد", options: ["upper()", "lower()", "title()", "strip()"], value: "upper()" },
        { type: "range", key: "bang", label: "تعداد !", min: 0, max: 5, step: 1, value: 3 },
      ],
      gen: function (s) {
        return "dish = " + py(s.text) + "\n\n" +
          "print(dish[" + s.start + ":" + s.end + "])\n" +
          "print(dish." + s.method + ")\n" +
          "print(len(dish))\n" +
          'print(dish + "!" * ' + s.bang + ")";
      },
    },

    // ---------------------------------------------------------------- 3
    3: {
      title: "فر پیتزا",
      desc: "دمای فر و زمان پخت را کم و زیاد کن و ببین کدام شاخه‌ی if اجرا می‌شود.",
      controls: [
        { type: "range", key: "temp", label: "دمای فر (temp)", min: 50, max: 300, step: 10, value: 200 },
        { type: "range", key: "minutes", label: "دقیقه‌ی پخت (minutes)", min: 0, max: 30, step: 1, value: 12 },
      ],
      gen: function (s) {
        return "temp = " + s.temp + "\nminutes = " + s.minutes + "\n\n" +
          "if temp < 150:\n" +
          '    print("فر هنوز داغ نشده 🥶")\n' +
          "elif minutes < 10:\n" +
          '    print("پیتزا هنوز خام است ⏳")\n' +
          "elif minutes <= 15:\n" +
          '    print("پیتزا آماده است 🍕")\n' +
          "else:\n" +
          '    print("پیتزا سوخت! 🔥")';
      },
    },

    // ---------------------------------------------------------------- 4
    4: {
      title: "ماشین تکرار آشپزخانه",
      desc: "شروع، پایان و گام range را عوض کن. شروع را از پایان بزرگ‌تر کن و ببین چه می‌شود.",
      controls: [
        { type: "seg", key: "kind", label: "نوع حلقه", options: ["for", "while"], value: "for" },
        { type: "range", key: "start", label: "اولین سفارش", min: 0, max: 10, step: 1, value: 1 },
        { type: "range", key: "stop", label: "پایان (خودش نیست)", min: 0, max: 20, step: 1, value: 6 },
        { type: "range", key: "step", label: "گام", min: 1, max: 5, step: 1, value: 1 },
      ],
      gen: function (s) {
        if (s.kind === "for") {
          return "count = 0\n\nfor n in range(" + s.start + ", " + s.stop + ", " + s.step + "):\n" +
            '    print("سفارش", n, "آماده شد")\n    count = count + 1\n\nprint("تعداد سفارش‌ها:", count)';
        }
        return "count = 0\nn = " + s.start + "\n\nwhile n < " + s.stop + ":\n" +
          '    print("سفارش", n, "آماده شد")\n    count = count + 1\n    n = n + ' + s.step + '\n\nprint("تعداد سفارش‌ها:", count)';
      },
    },

    // ---------------------------------------------------------------- 5
    5: {
      title: "منوی امروز",
      desc: "غذاها را به منو اضافه و کم کن، یک متد انتخاب کن و شماره‌ی خانه را تغییر بده. شماره‌ی خیلی بزرگ را هم امتحان کن.",
      controls: [
        { type: "checks", key: "items", label: "غذاهای منو", options: ["پیتزا", "پاستا", "سالاد", "سوپ", "کباب"], value: ["پیتزا", "پاستا", "سالاد"] },
        { type: "seg", key: "action", label: "متد", options: ["append", "insert", "reverse", "pop", "—"], value: "append" },
        { type: "range", key: "idx", label: "شماره‌ی خانه", min: -3, max: 6, step: 1, value: 0 },
      ],
      gen: function (s) {
        var line = { append: 'menu.append("دسر")', insert: 'menu.insert(0, "سوپ")', reverse: "menu.reverse()", pop: "menu.pop()", "—": "" }[s.action];
        return "menu = " + pyList(s.items) + "\n" + (line ? line + "\n" : "") + "\n" +
          "print(menu)\n" +
          'print("تعداد غذاها:", len(menu))\n' +
          "print(menu[" + s.idx + "])";
      },
    },

    // ---------------------------------------------------------------- 6
    6: {
      title: "خودت فیش سفارش بساز",
      desc: "فرم سفارش را پر کن و ببین دیکشنری همان لحظه چطور ساخته می‌شود.",
      controls: [
        { type: "range", key: "table", label: "شماره‌ی میز (int)", min: 1, max: 20, step: 1, value: 5 },
        { type: "select", key: "dish", label: "غذا (str)", options: ["پیتزا", "پاستا", "سالاد", "کباب", "سوپ"], value: "پیتزا" },
        { type: "range", key: "count", label: "تعداد (int)", min: 1, max: 6, step: 1, value: 2 },
        { type: "check", key: "paid", label: "پرداخت شده (bool)", value: false },
        { type: "checks", key: "extras", label: "کنار غذا (list)", options: ["دوغ", "نوشابه", "سالاد", "دسر"], value: ["دوغ"] },
      ],
      gen: function (s) {
        return "order = {\n" +
          '    "table": ' + s.table + ",\n" +
          '    "dish": ' + py(s.dish) + ",\n" +
          '    "count": ' + s.count + ",\n" +
          '    "paid": ' + pyBool(s.paid) + ",\n" +
          '    "extras": ' + pyList(s.extras) + ",\n" +
          "}\n\n" +
          "for key, value in order.items():\n" +
          '    print(key, "→", value)';
      },
    },

    // ---------------------------------------------------------------- 7
    7: {
      title: "return یا print؟",
      desc: "قیمت و تعداد را عوض کن. بعد return را به print تغییر بده و ببین چرا خطا می‌گیریم: آشپز فقط داد زد، بشقاب را تحویل نداد.",
      controls: [
        { type: "range", key: "price", label: "قیمت هر پرس (price)", min: 50000, max: 300000, step: 5000, value: 185000 },
        { type: "range", key: "count", label: "تعداد (count)", min: 1, max: 10, step: 1, value: 2 },
        { type: "seg", key: "mode", label: "داخل تابع", options: ["return", "print"], value: "return" },
      ],
      gen: function (s) {
        var body = s.mode === "return" ? "    return price * count" : "    print(price * count)";
        return "def bill(price, count):\n" + body + "\n\n" +
          "total = bill(" + s.price + ", " + s.count + ")\n" +
          'print("جمع:", total)\n' +
          'print("با هزینه‌ی ارسال:", total + 20000)';
      },
    },

    // ---------------------------------------------------------------- 8
    8: {
      title: "دُنگ صورت‌حساب",
      desc: "صورت‌حساب ۴۰۰ هزار تومانی را بین چند نفر تقسیم کن. ورودی را «4»، «چهار» یا «0» بگذار. بعد try/except را خاموش کن و فرقش را ببین.",
      controls: [
        { type: "seg", key: "preset", label: "مشتری تایپ کرده", options: ["4", "چهار", "0", "2.5"], value: "4" },
        { type: "check", key: "safe", label: "با try/except", value: true },
      ],
      gen: function (s) {
        var head = "text = " + py(s.preset) + "   # فرض کنید مشتری این را تایپ کرده\n\n";
        if (!s.safe) {
          return head + 'people = int(text)\nprint("تعداد نفر:", people)\nprint("سهم هر نفر:", 400000 / people)';
        }
        return head +
          "try:\n" +
          "    people = int(text)\n" +
          '    print("تعداد نفر:", people)\n' +
          '    print("سهم هر نفر:", 400000 / people)\n' +
          "except ValueError:\n" +
          '    print("تعداد نفر باید عدد صحیح باشد!")\n' +
          "except ZeroDivisionError:\n" +
          '    print("صورت‌حساب را بین صفر نفر نمی‌شود تقسیم کرد!")';
      },
    },

    // ---------------------------------------------------------------- 9
    9: {
      title: "خودت سفارش آنلاین (JSON) بساز",
      desc: "فرم سفارش را عوض کن و ببین دیکشنری پایتون چطور به JSON تبدیل می‌شود؛ همان چیزی که اپ‌های سفارش غذا می‌فرستند. indent و ensure_ascii را هم امتحان کن.",
      controls: [
        { type: "select", key: "dish", label: "غذا", options: ["پیتزا", "پاستا", "سالاد", "کباب"], value: "پیتزا" },
        { type: "range", key: "count", label: "تعداد", min: 1, max: 6, step: 1, value: 2 },
        { type: "check", key: "paid", label: "پرداخت آنلاین", value: true },
        { type: "checks", key: "extras", label: "کنار غذا", options: ["دوغ", "نوشابه", "دسر"], value: ["دوغ"] },
        { type: "range", key: "indent", label: "indent", min: 0, max: 4, step: 1, value: 2 },
        { type: "check", key: "fa", label: "ensure_ascii=False (فارسی خوانا)", value: true },
      ],
      gen: function (s) {
        var args = ["order"];
        args.push(s.fa ? "ensure_ascii=False" : "ensure_ascii=True");
        if (s.indent > 0) args.push("indent=" + s.indent);
        return "import json\n\n" +
          "order = {\n" +
          '    "dish": ' + py(s.dish) + ",\n" +
          '    "count": ' + s.count + ",\n" +
          '    "paid": ' + pyBool(s.paid) + ",\n" +
          '    "extras": ' + pyList(s.extras) + ",\n" +
          "}\n\n" +
          "text = json.dumps(" + args.join(", ") + ")\n" +
          "print(text)";
      },
    },

    // ---------------------------------------------------------------- 10
    10: {
      title: "جعبه‌ابزار math",
      desc: "یک تابع از ماژول math انتخاب کن و عدد را کم و زیاد کن. قرعه‌ی غذای روز را هم روشن کن.",
      controls: [
        { type: "seg", key: "fn", label: "تابع", options: ["sqrt", "ceil", "floor", "factorial"], value: "ceil" },
        { type: "range", key: "x", label: "x", min: 0, max: 20, step: 0.5, value: 7.5 },
        { type: "check", key: "dice", label: "قرعه‌ی غذای روز (random)", value: false },
      ],
      gen: function (s) {
        var call = s.fn === "factorial" ? "math.factorial(int(x))" : "math." + s.fn + "(x)";
        return "import math\n" + (s.dice ? "import random\n" : "") + "\n" +
          "x = " + s.x + "\n" +
          'print("' + s.fn + ':", ' + call + ")\n" +
          'print("pi:", round(math.pi, 4))' +
          (s.dice ? '\nprint("غذای روز:", random.choice(["پیتزا", "پاستا", "سوپ"]))' : "");
      },
    },
  };

  function fa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }

  function buildLive(el, spec) {
    var esc = window.escHtml;
    var state = {};
    spec.controls.forEach(function (c) { state[c.key] = Array.isArray(c.value) ? c.value.slice() : c.value; });

    el.className = "live";
    el.innerHTML =
      '<div class="live-pill">⚡ تمرین تعاملی · ' + (spec.mode === "text" ? "گزینه‌ها را عوض کن" : "مقدارها را عوض کن و کد را تماشا کن") + "</div>" +
      "<h3>" + esc(spec.title) + "</h3>" +
      '<p class="live-desc">' + esc(spec.desc) + "</p>" +
      '<div class="live-grid"><div class="live-controls"></div><div class="live-code"></div></div>';
    var ctlBox = el.querySelector(".live-controls");
    var codeBox = el.querySelector(".live-code");

    spec.controls.forEach(function (c) {
      var w = document.createElement("div");
      w.className = "ctl";
      var lbl = '<div class="lbl"><span>' + esc(c.label) + "</span>" +
        (c.type === "range" ? '<span class="val"></span>' : "") + "</div>";
      if (c.type === "range") {
        w.innerHTML = lbl + '<input type="range" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + c.value + '">';
        var inp = w.querySelector("input"), val = w.querySelector(".val");
        val.textContent = c.value;
        inp.addEventListener("input", function () { state[c.key] = +inp.value; val.textContent = inp.value; update(); });
      } else if (c.type === "text") {
        w.innerHTML = lbl + '<input type="text" value="' + esc(c.value) + '">';
        var t = w.querySelector("input");
        t.addEventListener("input", function () { state[c.key] = t.value; update(); });
      } else if (c.type === "select") {
        w.innerHTML = lbl + "<select>" + c.options.map(function (o) {
          return '<option' + (o === c.value ? " selected" : "") + ">" + esc(o) + "</option>";
        }).join("") + "</select>";
        var sel = w.querySelector("select");
        sel.addEventListener("change", function () { state[c.key] = sel.value; update(); });
      } else if (c.type === "seg") {
        w.innerHTML = lbl + '<div class="seg">' + c.options.map(function (o) {
          return '<button type="button" class="' + (o === c.value ? "on" : "") + '">' + esc(o) + "</button>";
        }).join("") + "</div>";
        w.querySelectorAll(".seg button").forEach(function (b, i) {
          b.addEventListener("click", function () {
            w.querySelectorAll(".seg button").forEach(function (x) { x.classList.remove("on"); });
            b.classList.add("on");
            state[c.key] = c.options[i];
            update();
          });
        });
      } else if (c.type === "check") {
        w.innerHTML = '<label class="chip"><input type="checkbox"' + (c.value ? " checked" : "") + "> " + esc(c.label) + "</label>";
        var cb = w.querySelector("input");
        cb.addEventListener("change", function () { state[c.key] = cb.checked; update(); });
      } else if (c.type === "checks") {
        w.innerHTML = lbl + '<div class="checks">' + c.options.map(function (o) {
          return '<label class="chip"><input type="checkbox" value="' + esc(o) + '"' + (c.value.indexOf(o) >= 0 ? " checked" : "") + "> " + esc(o) + "</label>";
        }).join("") + "</div>";
        w.querySelectorAll("input").forEach(function (cb2) {
          cb2.addEventListener("change", function () {
            state[c.key] = c.options.filter(function (o, i) { return w.querySelectorAll("input")[i].checked; });
            update();
          });
        });
      }
      ctlBox.appendChild(w);
    });

    // ---- text mode (prompt builder)
    if (spec.mode === "text") {
      codeBox.innerHTML = '<pre class="live-text"></pre><button class="btn btn-primary">📋 کپی پرامپت</button>';
      var out = codeBox.querySelector(".live-text");
      codeBox.querySelector("button").onclick = function () { window.copyText(spec.gen(state)); };
      var update = function () { out.textContent = spec.gen(state); };
      update();
      return;
    }

    // ---- code mode
    var host = document.createElement("div");
    codeBox.appendChild(host);
    var runner = window.makeRunner(host, { code: spec.gen(state), file: "live.py", title: "کد زنده" });
    var hint = document.createElement("div");
    hint.className = "live-hint";
    hint.textContent = "کد با هر تغییر خودش دوباره اجرا می‌شود. خط‌هایی که عوض شده‌اند لحظه‌ای رنگی می‌شوند.";
    codeBox.appendChild(hint);
    host._cm = runner.cm;

    var timer = null, glow = [];
    function update() {
      var cm = runner.cm;
      var oldLines = cm.getValue().split("\n");
      var code = spec.gen(state);
      if (code === cm.getValue()) return;
      cm.setValue(code);
      glow.forEach(function (l) { cm.removeLineClass(l, "background", "cm-changed"); });
      glow = [];
      code.split("\n").forEach(function (line, i) {
        if (line !== oldLines[i]) { cm.addLineClass(i, "background", "cm-changed"); glow.push(i); }
      });
      clearTimeout(timer);
      timer = setTimeout(function () {
        runner.run();
        setTimeout(function () {
          glow.forEach(function (l) { cm.removeLineClass(l, "background", "cm-changed"); });
          glow = [];
        }, 900);
      }, 220);
    }
    // first run as soon as Python is ready
    window.Py.ready().then(function () { runner.run(); }, function () {});
  }

  window.LIVE = LIVE;
  window.buildLive = buildLive;
})();
