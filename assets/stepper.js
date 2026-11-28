/* Step-by-step view: runs the code once under a tracer (in the page's Python), then lets
   you walk through it line by line. Three panels in one row: the code with the current
   line, the shelf of labelled jars (variables), and the black output window. Above them,
   a plain-Persian sentence about the last step and "how this line was calculated".
   window.openStepper(code) opens it as a full-screen overlay (used by the editor page).
   window.openStepper(code, {after: element}) opens it inline, right under that element,
   so the presenter never leaves the place they are teaching from. Esc or ✕ closes it. */
(function () {
  "use strict";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  // keeps several Persian strings on one line in their real order (see bidiIso in runner.js)
  const iso = (h) => (window.bidiIso ? window.bidiIso(h) : h);

  // ---------- tiny Python highlighter (enough for teaching snippets)
  const TOKEN = /(#.*$)|(f?"(?:[^"\\]|\\.)*"|f?'(?:[^'\\]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(def|return|if|elif|else|for|while|in|import|from|True|False|None|and|or|not|try|except|finally|break|continue)\b/g;
  function hl(line) {
    let out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(line))) {
      out += esc(line.slice(last, m.index));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : "k";
      out += '<span class="' + cls + '">' + esc(m[0]) + "</span>";
      last = m.index + m[0].length;
    }
    return out + esc(line.slice(last));
  }

  // ---------- values
  const KIND = { str: "متن (str)", int: "عدد صحیح (int)", float: "اعشاری (float)", bool: "درست/غلط (bool)", none: "خالی (None)", list: "لیست (list)", tuple: "تاپل (tuple)", set: "مجموعه (set)", dict: "دیکشنری (dict)" };
  function txt(v) {
    switch (v.t) {
      case "str": return '"' + v.v + '"';
      case "int": case "float": return v.r;
      case "bool": return v.v ? "True" : "False";
      case "none": return "None";
      case "list": return "[" + v.items.map(txt).join(", ") + "]";
      case "tuple": return "(" + v.items.map(txt).join(", ") + ")";
      case "set": return "{" + v.items.map(txt).join(", ") + "}";
      case "dict": return "{" + v.items.map((p) => txt(p[0]) + ": " + txt(p[1])).join(", ") + "}";
      default: return v.r || "";
    }
  }
  const val = (v) => '<span class="v-' + v.t + '">' + iso(esc(txt(v))) + "</span>";
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  function jar(name, v, old) {
    const state = old === undefined ? "new" : same(old, v) ? "" : "changed";
    if (v.t === "list" || v.t === "tuple" || v.t === "set") {
      const oldLen = old && old.items ? old.items.length : (old === undefined ? 0 : -1);
      const cells = v.items.map((it, i) => {
        const fresh = oldLen >= 0 && (i >= oldLen || !same(old.items ? old.items[i] : null, it)) && old !== undefined;
        return '<div class="st-cell' + (fresh ? " new" : "") + '">' + (v.t === "set" ? "" : '<span class="ix">' + i + "</span>") + '<span class="cv">' + val(it) + "</span></div>";
      }).join("");
      return '<div class="jar rail-wrap ' + state + '"><span class="name">' + esc(name) + "</span>" +
        '<div class="rail">' + (cells || '<span class="rail-empty">خالی</span>') + "</div>" +
        '<span class="kind" dir="rtl">' + KIND[v.t] + (v.t === "tuple" ? " 🔒" : "") + "</span></div>";
    }
    if (v.t === "dict") {
      const oldMap = new Map(old && old.items ? old.items.map((p) => [txt(p[0]), p[1]]) : []);
      const rows = v.items.map((p) => {
        const k = txt(p[0]);
        const cls = old === undefined ? "" : !oldMap.has(k) ? " new" : same(oldMap.get(k), p[1]) ? "" : " changed";
        return '<div class="row' + cls + '"><span>' + val(p[0]) + "</span><span>" + val(p[1]) + "</span></div>";
      }).join("");
      return '<div class="jar rail-wrap ' + state + '"><span class="name">' + esc(name) + "</span>" +
        '<div class="st-menu"><div class="hd"><span>کلید</span><span>مقدار</span></div>' + rows + "</div>" +
        '<span class="kind" dir="rtl">' + KIND.dict + "</span></div>";
    }
    return '<div class="jar ' + state + '"><span class="name">' + esc(name) + "</span>" +
      '<div class="body">' + val(v) + "</div>" +
      '<span class="kind">' + (KIND[v.t] || "") + "</span>" +
      '<span class="was">' + (state === "changed" ? iso(esc(txt(old))) : "") + "</span></div>";
  }

  // ---------- narration in plain Persian
  function describe(ex, i) {
    const step = ex.steps[i];
    const prev = i > 0 ? ex.steps[i - 1] : { stack: [], out: "" };
    const src = ex.code.split("\n")[step.line - 1].trim();
    const say = [];
    const cv = (v) => "<code>" + iso(esc(txt(v))) + "</code>";

    // variable changes, frame by frame
    const changes = [];
    step.stack.forEach((fr, d) => {
      const before = prev.stack[d] && prev.stack[d].fn === fr.fn ? prev.stack[d] : null;
      const old = new Map(before ? before.vars.map((x) => [x.name, x.val]) : []);
      fr.vars.forEach((x) => {
        if (x.val.t === "func") return;
        if (!before && fr.fn) return;                // parameters of a just-opened station
        if (!old.has(x.name)) changes.push({ kind: "new", x });
        else if (!same(old.get(x.name), x.val)) changes.push({ kind: "chg", x, old: old.get(x.name) });
      });
    });
    const changeText = () => changes.map((c) => {
      const n = "<code>" + esc(c.x.name) + "</code>";
      if (c.kind === "new") {
        if (c.x.val.t === "list") return "یک ریل (لیست) با برچسب " + n + " ساخته شد و عضوهایش به ترتیب روی آن چیده شدند.";
        if (c.x.val.t === "dict") return "یک جدول (دیکشنری) با برچسب " + n + " ساخته شد؛ هر کلید کنار مقدارش.";
        return "یک ظرف تازه با برچسب " + n + " ساخته شد و " + cv(c.x.val) + " داخلش ریخته شد.";
      }
      if (c.x.val.t === "list" && c.old.t === "list" && c.x.val.items.length > c.old.items.length)
        return "یک عضو تازه (" + cv(c.x.val.items[c.x.val.items.length - 1]) + ") به آخر ریل " + n + " اضافه شد.";
      if (c.x.val.t === "dict" && c.old.t === "dict") {
        return c.x.val.items.length > c.old.items.length
          ? "یک کلید تازه به جدول " + n + " اضافه شد."
          : "مقدار یکی از کلیدهای جدول " + n + " عوض شد.";
      }
      return "محتوای ظرف " + n + " عوض شد: " + cv(c.old) + " بیرون رفت و " + cv(c.x.val) + " جایش نشست.";
    }).join(" ");

    if (step.kind === "return") {
      const fn = "<code>" + esc(step.fn) + "</code>";
      say.push(step.ret.t === "none"
        ? "تابع " + fn + " کارش تمام شد ولی چیزی <b>تحویل نداد</b> (return ندارد)، پس مقدار <code>None</code> یعنی «خالی» برمی‌گردد. ایستگاه کاری‌اش بسته شد."
        : "تابع " + fn + " مقدار " + cv(step.ret) + " را <b>تحویل داد</b> (return) و ایستگاه کاری‌اش بسته شد.");
      if (changes.length) say.push(changeText());
    } else if (/^return\b/.test(src)) {
      say.push("تابع به خط <code>return</code> رسید: مقداری که جلوی آن نوشته شده آماده‌ی تحویل به بیرون از ایستگاه است.");
    } else if (/^def\s/.test(src)) {
      const name = src.replace(/^def\s+(\w+).*/, "$1");
      say.push("دستور پخت <code>" + esc(name) + "</code> در کتاب نوشته شد. هنوز اجرا نشده؛ فقط تعریف شده تا بعداً صدایش بزنیم.");
    } else if (/^(if|elif)\s/.test(src)) {
      say.push(step.cond
        ? "شرط بررسی شد و <b>درست</b> بود ✓ پس خط‌های تورفته‌ی زیرش اجرا می‌شوند."
        : "شرط بررسی شد و <b>غلط</b> بود ✗ پس برنامه از روی این شاخه می‌پرد.");
    } else if (/^while\s/.test(src)) {
      say.push(step.cond ? "شرط حلقه هنوز <b>درست</b> است ✓ پس یک دور دیگر اجرا می‌شود." : "شرط حلقه <b>غلط</b> شد ✗ و حلقه تمام شد.");
    } else if (/^for\s/.test(src)) {
      const round = ex.steps.slice(0, i + 1).filter((s) => s.line === step.line && s.kind === "line").length;
      say.push(changes.length
        ? "دور " + fa(round) + " حلقه: عضو بعدی برداشته شد. " + changeText()
        : "عضو دیگری نمانده، پس حلقه تمام شد و برنامه به خط‌های بعد از حلقه می‌رود.");
    } else if (step.stack.length > prev.stack.length && step.stack.length > 1) {
    const fr = step.stack[step.stack.length - 1];
    const ins = fr.vars.filter((x) => x.val.t !== "func");
    say.push("تابع <code>" + esc(fr.fn) + "</code> صدا زده شد. یک <b>ایستگاه کاری</b> جدا برایش باز شد" + (ins.length
      ? " و ورودی‌ها در ظرف‌های خودش ریخته شدند: " + ins.map((x) => "<code>" + esc(x.name) + " = " + iso(esc(txt(x.val))) + "</code>").join("، ") + "."
      : "؛ این تابع ورودی ندارد."));
    } else {
      if (changes.length) say.push(changeText());
      if (step.out.length > prev.out.length) say.push("یک خط تازه از <b>پنجره‌ی تحویل</b> بیرون آمد (خروجی).");
      if (!say.length && !step.error) say.push("این خط اجرا شد.");
    }
    if (step.error) {
      say.push("<b>این‌جا برنامه متوقف شد.</b> " + esc(ex.errFa || "") + " <code>" + esc(step.error.type) + "</code>");
    }
    return say.join(" ");
  }

  // ---------- "how Python worked it out": source -> names replaced by values -> result
  function calcRow(step) {
    if (!step.calc || step.kind !== "line") return "";
    const last = step.calc.length - 1;
    const parts = step.calc.map((c, i) => c === null
      ? '<code class="fail">این محاسبه شدنی نیست</code>'
      : '<code class="' + (i === last ? "res" : "") + '">' + hl(c) + "</code>");
    return '<div class="calc"><span class="lbl2">محاسبه‌ی این خط:</span><span class="chain">' +
      parts.join('<span class="to">\u2192</span>') + "</span></div>";
  }


  // ------------------------------------------------------------------ overlay
  let current = null;
  let tracerReady = false;

  function errorText(err) {
    if (!err || !window.ErrorsFa) return "";
    const info = window.ErrorsFa.explain({ ok: false, type: err.type, msg: err.msg || "" });
    return info ? info.title + ". " + info.short : "";
  }

  function openStepper(code, opts) {
    opts = opts || {};
    const inline = !!opts.after;
    if (inline) {
      // clicking the button again closes the view that is already open under it
      const open = opts.after.nextElementSibling;
      if (open && open.classList.contains("st-inline")) { open._close(); return null; }
    } else if (current) current.close();

    const root = document.createElement("div");
    root.className = "st-overlay" + (inline ? " st-inline" : "");
    root.tabIndex = -1;
    root.setAttribute("role", inline ? "region" : "dialog");
    root.setAttribute("aria-label", "اجرای قدم‌به‌قدم");
    root.innerHTML =
      '<div class="st-wrap">' +
        '<div class="st-top">' +
          '<h2>اجرای قدم‌به‌قدم</h2>' +
          '<div class="st-bar">' +
            '<button class="st-btn go" data-k="next">قدم بعد ←</button>' +
            '<button class="st-btn" data-k="prev">→ قدم قبل</button>' +
            '<button class="st-btn" data-k="play">▶ پخش خودکار</button>' +
            '<button class="st-btn" data-k="reset">↺ از اول</button>' +
            '<input type="range" class="st-seek" min="0" max="1" value="0" aria-label="جابه‌جایی بین قدم‌ها">' +
            '<span class="st-count"></span>' +
          "</div>" +
          '<button class="st-btn st-close" data-k="close" title="بستن (Esc)">✕ بستن</button>' +
        "</div>" +
        '<div class="st-say" aria-live="polite"><span class="lbl">در حال آماده‌سازی…</span>کد یک بار اجرا و قدم‌به‌قدم ضبط می‌شود.</div>' +
        '<div class="st-grid">' +
          '<section class="st-panel"><h3>دستور پخت <small>کد؛ فلش روی خطی است که همین الان اجرا شد</small></h3><div class="st-code"></div></section>' +
          '<section class="st-panel"><h3>قفسه‌ی ظرف‌ها <small>متغیرها و مقدارشان در این لحظه</small></h3><div class="st-shelf"></div></section>' +
          '<section class="st-panel dark"><h3>پنجره‌ی تحویل <small>خروجی برنامه</small></h3><pre class="st-out"></pre></section>' +
        "</div>" +
        '<div class="st-legend"><span class="l-str">متن (str)</span><span class="l-num">عدد (int / float)</span><span class="l-bool">درست/غلط (bool)</span></div>' +
      "</div>";
    if (inline) {
      opts.after.insertAdjacentElement("afterend", root);
    } else {
      document.body.appendChild(root);
      document.documentElement.classList.add("ed-locked");
    }

    const q = (s) => root.querySelector(s);
    const btn = (k) => root.querySelector('[data-k="' + k + '"]');
    const ex = { code: (code || "").replace(/\s+$/, ""), steps: [], errFa: "" };
    let pos = -1, timer = null, info = null;

    function render() {
      const lines = ex.code.split("\n");
      const step = pos >= 0 ? ex.steps[pos] : null;
      const prev = pos > 0 ? ex.steps[pos - 1] : { stack: [], out: "" };
      const bad = info && info.syntax ? info.syntax.line : null;

      q(".st-code").innerHTML = lines.map((line, i) => {
        const n = i + 1;
        const cur = step && step.line === n;
        let tag = "";
        if (cur && step.kind === "line") {
          const t = line.trim();
          if (step.cond === true) tag = '<span class="tag yes">✓ درست</span>';
          else if (step.cond === false) tag = '<span class="tag">✗ غلط</span>';
          else if (/^for\s/.test(t)) {
            const round = ex.steps.slice(0, pos + 1).filter((s) => s.line === n && s.kind === "line").length;
            tag = '<span class="tag">' + (!same(step.stack, prev.stack) ? "دور " + fa(round) : "پایان حلقه") + "</span>";
          }
        }
        if (cur && step.kind === "return") tag = '<span class="tag">↩ تحویل</span>';
        const isBad = (cur && step.error) || bad === n;
        const cls = "ln" + (isBad ? " bad" : cur ? " cur" : "");
        return '<div class="' + cls + '"><span class="arrow">' + (isBad ? "✗" : "➤") + '</span><span class="no">' + n +
          '</span><span class="tx">' + (line ? hl(line) : " ") + "</span>" + tag + "</div>";
      }).join("");

      const stack = step ? step.stack : [];
      if (!stack.length || stack.every((f) => !f.vars.length)) {
        q(".st-shelf").innerHTML = '<div class="shelf-empty">قفسه هنوز خالی است. با اجرای اولین خط، اولین ظرف ساخته می‌شود.</div>';
      } else {
        q(".st-shelf").innerHTML = stack.map((fr, d) => {
          const before = prev.stack[d] && prev.stack[d].fn === fr.fn ? prev.stack[d] : null;
          const old = new Map(before ? before.vars.map((x) => [x.name, x.val]) : []);
          const data = fr.vars.filter((x) => x.val.t !== "func");
          const funcs = fr.vars.filter((x) => x.val.t === "func");
          const jars = data.map((x) => jar(x.name, x.val, pos === 0 || !before ? undefined : old.get(x.name))).join("");
          return '<div class="frame' + (fr.fn ? " station" : "") + '">' +
            '<div class="frame-title">' + (fr.fn ? "ایستگاه کاری تابع <code>" + esc(fr.fn) + "()</code>" : "آشپزخانه‌ی اصلی") + "</div>" +
            (jars ? '<div class="jars">' + jars + "</div>" : fr.fn ? "" : '<div class="shelf-empty">هنوز ظرفی این‌جا نیست.</div>') +
            (funcs.length ? '<div class="recipes">دستور پخت‌های نوشته‌شده: ' + funcs.map((f) => "<b>" + esc(f.name) + "()</b>").join(" ") + "</div>" : "") +
            "</div>";
        }).join("");
      }

      const out = step ? step.out : "";
      const old = prev.out || "";
      let html = out
        ? iso(esc(out.slice(0, old.length))) + (out.length > old.length ? '<span class="new">' + iso(esc(out.slice(old.length))) + "</span>" : "")
        : '<span class="empty">هنوز چیزی بیرون نیامده.</span>';
      if (step && step.error) html += (out ? "" : "\n") + '<span class="oerr">' + esc(step.error.type + ": " + step.error.msg) + "</span>";
      q(".st-out").innerHTML = html;

      const say = q(".st-say");
      say.className = "st-say" + ((step && step.error) || bad ? " err" : "");
      if (info && info.syntax) {
        say.innerHTML = '<span class="lbl">خط ' + fa(info.syntax.line || 1) + ": این کد اجرا نمی‌شود</span>" +
          "پایتون نتوانست کد را بخواند (خطای نوشتاری)، پس قدمی برای نشان دادن نیست. " + esc(errorText(info.syntax)) +
          " <code>" + esc(info.syntax.type) + "</code>";
      } else if (!ex.steps.length) {
        say.innerHTML = '<span class="lbl">چیزی برای اجرا نیست</span>اول چند خط کد بنویس.';
      } else if (step) {
        let extra = "";
        if (info.truncated && pos === ex.steps.length - 1) {
          extra = " <b>این‌جا ضبط را متوقف کردیم</b>، چون برنامه خیلی طولانی شد (احتمالاً حلقه‌ی بی‌پایان).";
        }
        say.innerHTML = '<span class="lbl">خط ' + fa(step.line) + ": چه اتفاقی افتاد؟</span>" + describe(ex, pos) + extra + calcRow(step);
      } else {
        say.innerHTML = '<span class="lbl">آماده</span>برای دیدن اولین قدم «قدم بعد» را بزن. سرآشپز هر بار یک خط را اجرا می‌کند.';
      }

      const total = ex.steps.length;
      q(".st-count").textContent = pos < 0 ? fa(total) + " قدم" : "قدم " + fa(pos + 1) + " از " + fa(total);
      q(".st-seek").max = total;
      q(".st-seek").value = pos + 1;
      btn("prev").disabled = pos < 0;
      btn("next").disabled = !total || pos >= total - 1;
      btn("play").disabled = !total;
      btn("next").textContent = pos < 0 ? "شروع ←" : pos >= total - 1 ? "پایان" : "قدم بعد ←";
      btn("play").textContent = timer ? "⏸ توقف" : "▶ پخش خودکار";
    }

    function go(p) { pos = Math.max(-1, Math.min(ex.steps.length - 1, p)); render(); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function close() {
      stop();
      root.remove();
      if (inline) { if (opts.onClose) opts.onClose(); return; }
      if (!document.querySelector(".ed-overlay")) document.documentElement.classList.remove("ed-locked");
      document.removeEventListener("keydown", onKey, true);
      current = null;
    }
    root._close = close;
    function onKey(e) {
      if (e.target && e.target.tagName === "INPUT" && e.key !== "Escape") return;
      if (e.key === "Escape") { e.stopPropagation(); close(); }
      else if (e.key === "ArrowLeft" || e.key === " ") { e.preventDefault(); e.stopPropagation(); stop(); go(pos + 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); stop(); go(pos - 1); }
    }
    // inline: keys only while the focus is inside this box, so the page's own arrows keep working
    if (inline) root.addEventListener("keydown", onKey);
    else document.addEventListener("keydown", onKey, true);

    btn("next").onclick = () => { stop(); go(pos + 1); };
    btn("prev").onclick = () => { stop(); go(pos - 1); };
    btn("reset").onclick = () => { stop(); go(-1); };
    btn("close").onclick = close;
    q(".st-seek").oninput = (e) => { stop(); go(+e.target.value - 1); };
    btn("play").onclick = () => {
      if (timer) { stop(); render(); return; }
      if (pos >= ex.steps.length - 1) pos = -1;
      timer = setInterval(() => {
        if (pos >= ex.steps.length - 1) { stop(); render(); return; }
        go(pos + 1);
      }, 1600);
      go(pos + 1);
    };

    // record the run, then show the first step
    render();
    setTimeout(() => {
      window.Py.ready().then((py) => (window.askInputs ? window.askInputs(ex.code) : Promise.resolve()).then(() => py)).then((py) => {
        if (!tracerReady) { py.runPython(window.STEP_TRACER_PY); tracerReady = true; }
        const fn = py.globals.get("_ws_trace");
        const json = fn(ex.code);
        fn.destroy();
        info = JSON.parse(json);
        ex.steps = info.steps || [];
        ex.errFa = errorText(info.error);
        if (ex.steps.length) go(0); else render();
        btn("next").focus({ preventScroll: true });
        if (inline) root.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }).catch((err) => {
        q(".st-say").innerHTML = '<span class="lbl">مشکل</span>پایتون بارگذاری نشد. اینترنت را چک کن و دوباره امتحان کن.';
        console.error(err);
      });
    }, 30);

    if (!inline) current = { close };
    return { close };
  }

  window.openStepper = openStepper;
})();
