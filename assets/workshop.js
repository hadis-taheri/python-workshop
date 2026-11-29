/* Workshop presenter: one section at a time, steps revealed one by one,
   plus the error doctor side panel. */
(function () {
  "use strict";

  // Sections hidden for presentation day; empty this list to bring them back.
  var HIDDEN_SECTIONS = ["practice"];
  // Sections that show only their interactive (live) block for now: the AI section keeps
  // just its prompt builder. Remove a key here to show the whole section again.
  var ONLY_LIVE = ["ai"];
  var keep = window.LESSONS.filter(function (l) { return HIDDEN_SECTIONS.indexOf(l.key) < 0; });
  window.LESSONS.length = 0;
  Array.prototype.push.apply(window.LESSONS, keep);   // in place, so every reader of LESSONS sees the same list

  var L = window.LESSONS;
  // everything happens in place on this page: no full-screen editor button in the code boxes
  window.RUNNER_NO_EDITOR = true;
  var esc = window.escHtml;
  var stage = document.getElementById("stage");
  var counter = document.getElementById("counter");
  var menu = document.getElementById("menu");

  function fa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }

  // ---------------------------------------------------------- font size
  var fs = parseInt(store("ws-fs"), 10) || 22;
  function applyFont() {
    document.documentElement.style.setProperty("--fs", fs + "px");
    store("ws-fs", String(fs));
    refreshEditors();
  }
  document.getElementById("btn-font-up").onclick = function () { fs = Math.min(36, fs + 2); applyFont(); };
  document.getElementById("btn-font-down").onclick = function () { fs = Math.max(16, fs - 2); applyFont(); };

  function refreshEditors() {
    document.querySelectorAll(".runner").forEach(function (r) { if (r._cm) r._cm.refresh(); });
  }

  // ---------------------------------------------------------- blocks
  function runnerBlock(el, code, predict, title, variant) {
    var host = document.createElement("div");
    el.appendChild(host);
    var r = window.makeRunner(host, { code: code, predict: predict, title: title, variant: variant });
    // send this code to the doctor
    var b = document.createElement("button");
    b.className = "btn btn-doc";
    b.title = "بفرست به خطایاب";
    b.textContent = "🩺";
    b.onclick = function () { Doctor.open(r.cm.getValue()); };
    host.querySelector(".runner-bar").appendChild(b);
    return r;
  }

  function buildStep(block) {
    var el = document.createElement("div");
    el.className = "step hidden";
    if (block.optional) {
      el.innerHTML = '<span class="badge-optional">اگر وقت نبود، رد شو</span>';
    }
    var inner = document.createElement("div");
    el.appendChild(inner);
    el._build = function () {
      switch (block.t) {
        case "hook": inner.className = "hook"; inner.innerHTML = block.html; break;
        case "text": inner.innerHTML = "<p>" + block.html + "</p>"; break;
        case "tip": inner.className = "tip"; inner.innerHTML = block.html; break;
        case "rules":
          inner.innerHTML = '<ol class="rules">' + block.items.map(function (it) {
            return "<li><b>" + esc(it.t) + "</b><span>" + esc(it.d) + "</span></li>";
          }).join("") + "</ol>";
          break;
        case "compare":
          inner.className = "compare";
          inner.innerHTML =
            '<div class="bad"><span class="lbl">❌ سؤال ضعیف</span>' + esc(block.bad) + "</div>" +
            '<div class="good"><span class="lbl">✅ سؤال خوب</span>' + esc(block.good) + "</div>";
          break;
        case "code": runnerBlock(inner, block.code, false); break;
        case "predict":
          inner.innerHTML = '<div class="predict-q">' + esc(block.q) + "</div>";
          runnerBlock(inner, block.code, true, "حدس بزنید، بعد اجرا کنید");
          break;
        case "errors":
          inner.innerHTML = '<div class="errors-title">خطاهای رایج: اجرا کنید و پیغام را با هم بخوانیم</div>';
          block.items.forEach(function (it) {
            runnerBlock(inner, it.code, false, "مثال خطا: " + it.note, "error");
          });
          break;
        case "pip": buildTerminal(inner, block.cmd); break;
        case "live": window.buildLive(inner, block.spec); break;
        case "lines": case "tiles": case "quiz": window.Explore.render(inner, block); break;
        case "c-intro": case "concept": window.Concepts.render(inner, block); break;
        case "subhead": inner.className = "sub-head"; inner.innerHTML = "<h2>" + block.html + "</h2>"; break;
        case "prompt":
          inner.className = "prompt-card";
          inner.innerHTML =
            '<div class="pc-head"><b>🤖 این را از AI بپرسید</b><button class="btn btn-primary">📋 کپی</button></div>' +
            '<pre class="pc-text">' + esc(block.text) + "</pre>";
          inner.querySelector("button").onclick = function () { window.copyText(block.text); };
          break;
      }
    };
    return el;
  }

  function buildTerminal(el, cmd) {
    el.className = "term";
    el.innerHTML =
      '<div class="term-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span>Terminal</span></div>' +
      '<div class="term-line"><span class="ps">PS C:\\Users\\student&gt;</span><input spellcheck="false" autocomplete="off"><button class="btn btn-sun">Enter</button></div>' +
      '<pre class="term-out"></pre>';
    var input = el.querySelector("input");
    var out = el.querySelector(".term-out");
    var btn = el.querySelector("button");
    input.value = cmd || "";
    function go() {
      var c = input.value.trim();
      if (!c) return;
      btn.disabled = true;
      out.innerHTML = '<span class="dim">' + esc(c) + "\n…</span>";
      window.Py.pip(c).then(function (r) {
        out.innerHTML = '<span class="dim">&gt; ' + esc(c) + "</span>\n" +
          '<span class="' + (r.ok ? "ok" : "bad") + '">' + esc(r.text) + "</span>";
      }).catch(function (e) {
        out.innerHTML = '<span class="bad">' + esc(String(e && e.message || e)) + "</span>";
      }).then(function () { btn.disabled = false; });
    }
    btn.onclick = go;
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  }

  // ---------------------------------------------------------- navigation
  var sec = 0;
  var mode = store("ws-mode") || "scroll";
  var steps = [];
  var shown = 0;

  function renderSection(i, revealAll) {
    sec = Math.max(0, Math.min(L.length - 1, i));
    var s = L[sec];
    stage.innerHTML = "";
    var head = document.createElement("div");
    head.innerHTML =
      '<div class="sec-head"><span class="kicker">بخش ' + fa(sec) + "</span>" +
      '<h1 class="grad">' + esc(s.title) + "</h1>" +
      (s.topics.length ? '<div class="topics"><span class="topics-label">کلیدواژه‌ها:</span>' +
        s.topics.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") + "</div>" : "") +
      "</div>";
    stage.appendChild(head);
    // put the live exercise right before the "common errors" block (or before the prompt card)
    // the opening analogy («تشبیه») box was removed on request; hook blocks stay in the data, unused
    var blocks = s.blocks.filter(function (b) { return b.t !== "hook"; });
    // order there: click-to-learn (lines/tiles) -> live exercise -> quiz
    var key = s.key;   // data in live/explore/concepts is keyed by lesson key, not position
    // lessons 1-10 and the practice section set noExtras: their exercises live in the practice section
    var extra = (!s.noExtras && window.EXTRA && window.EXTRA[key]) || [];
    var insert = extra.filter(function (b) { return b.t !== "quiz"; });
    if (!s.noExtras && window.LIVE && window.LIVE[key]) insert.push({ t: "live", spec: window.LIVE[key] });
    insert = insert.concat(extra.filter(function (b) { return b.t === "quiz"; }));
    if (insert.length) {
      var at = blocks.findIndex(function (b) { return b.t === "errors"; });
      if (at < 0) at = blocks.findIndex(function (b) { return b.t === "prompt"; });
      if (at < 0) at = blocks.length;
      Array.prototype.splice.apply(blocks, [at, 0].concat(insert));
    }
    if (ONLY_LIVE.indexOf(key) >= 0 && window.LIVE && window.LIVE[key]) {
      blocks = [{ t: "live", spec: window.LIVE[key] }];
    } else if (window.Concepts) {
      // concept-first: big-picture intro + one card per idea, right after the opening analogy
      var cBlocks = window.Concepts.blocks(key);
      var cAt = blocks[0] && blocks[0].t === "hook" ? 1 : 0;
      Array.prototype.splice.apply(blocks, [cAt, 0].concat(cBlocks));
    }
    steps = blocks.map(buildStep);
    steps.forEach(function (st) { stage.appendChild(st); });

    var foot = document.createElement("div");
    foot.className = "sec-foot step hidden";
    foot.innerHTML =
      (sec < L.length - 1 ? '<button class="btn btn-primary" data-go="' + (sec + 1) + '">بخش بعد: ' + esc(L[sec + 1].title) + " ←</button>" : '<a class="btn btn-primary btn-finale" href="finale.html">🏁 پایان ماموریت</a>') +
      (sec > 0 ? '<button class="btn" data-go="' + (sec - 1) + '">→ بخش قبل</button>' : "<span></span>");
    foot._build = function () {};
    foot.querySelectorAll("[data-go]").forEach(function (b) {
      b.onclick = function () { go(+b.getAttribute("data-go")); };
    });
    stage.appendChild(foot);
    steps.push(foot);

    shown = 0;
    var target = (revealAll || mode === "scroll") ? steps.length : 1;
    while (shown < target) reveal(false);
    if (location.hash !== "#" + sec) history.replaceState(null, "", "#" + sec);
    window.scrollTo(0, 0);
    updateCounter();
    buildMenu();
    Doctor.syncSection(sec);
  }

  function reveal(scroll) {
    var st = steps[shown];
    if (!st) return;
    if (!st._built) { st._build(); st._built = true; }
    st.classList.remove("hidden");
    if (scroll) {
      st.classList.add("fresh");
      setTimeout(function () { st.classList.remove("fresh"); }, 400);
    }
    st.querySelectorAll(".runner").forEach(function (r) { if (r._cm) r._cm.refresh(); });
    shown++;
    if (scroll) {
      var top = st.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: "smooth" });
    }
  }

  // index of the step currently at the top of the screen (scroll mode)
  function barH() { return document.querySelector(".topbar").offsetHeight + 16; }
  function currentStep() {
    var idx = 0, lim = barH() + 30;
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].getBoundingClientRect().top <= lim) idx = i; else break;
    }
    return idx;
  }
  function scrollToStep(i) {
    var top = steps[i].getBoundingClientRect().top + window.scrollY - barH();
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function next() {
    if (mode === "scroll") {
      var atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      var i = currentStep();
      if (window.scrollY < 10 && steps[0].getBoundingClientRect().top > barH() + 30) i = -1;
      if (i + 1 < steps.length && !atEnd) scrollToStep(i + 1);
      else if (sec < L.length - 1) go(sec + 1);
      return;
    }
    if (shown < steps.length) { reveal(true); updateCounter(); }
    else if (sec < L.length - 1) go(sec + 1);
  }
  function prev() {
    if (mode === "scroll") {
      var i = currentStep();
      if (window.scrollY > 10 && i > 0) scrollToStep(i - 1);
      else if (window.scrollY > 10) window.scrollTo({ top: 0, behavior: "smooth" });
      else if (sec > 0) go(sec - 1);
      return;
    }
    if (shown > 1) {
      shown--;
      steps[shown].classList.add("hidden");
      var last = steps[shown - 1];
      window.scrollTo({ top: last.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
      updateCounter();
    } else if (sec > 0) {
      renderSection(sec - 1, true);
      window.scrollTo(0, document.body.scrollHeight);
    }
  }
  function go(i) { renderSection(i, false); }

  function updateCounter() {
    var n = mode === "scroll" ? currentStep() + 1 : Math.min(shown, steps.length);
    counter.textContent = "بخش " + fa(sec) + " از " + fa(L.length - 1) + " · مرحله " + fa(n) + "/" + fa(steps.length);
  }

  function buildMenu() {
    menu.innerHTML = L.map(function (s, i) {
      return '<button data-i="' + i + '" class="' + (i === sec ? "current" : "") + '"><span class="num">' + fa(i) + "</span>" + esc(s.title) + "</button>";
    }).join("");
    menu.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { menu.hidden = true; go(+b.getAttribute("data-i")); };
    });
  }

  document.getElementById("btn-next").onclick = next;
  document.getElementById("btn-prev").onclick = prev;
  // two ways to present: "scroll" (whole section visible, scroll freely) or
  // "step" (one block at a time with ←). The button switches between them.
  var modeBtn = document.getElementById("btn-all");
  function paintModeBtn() {
    modeBtn.textContent = mode === "scroll" ? "حالت مرحله‌ای" : "حالت اسکرول";
    modeBtn.title = mode === "scroll" ? "بخش‌ها یکی‌یکی با ← باز شوند" : "کل بخش یک‌جا نمایش داده شود و اسکرول کنی";
  }
  modeBtn.onclick = function () {
    mode = mode === "scroll" ? "step" : "scroll";
    store("ws-mode", mode);
    paintModeBtn();
    renderSection(sec, false);
  };
  var scrollTick = null;
  window.addEventListener("scroll", function () {
    if (mode !== "scroll" || scrollTick) return;
    scrollTick = setTimeout(function () { scrollTick = null; updateCounter(); }, 120);
  }, { passive: true });
  document.getElementById("btn-menu").onclick = function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener("click", function (e) { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { menu.hidden = true; Doctor.close(); return; }
    var t = e.target;
    // typing places keep their keys; arrows elsewhere always move the presentation
    if (t.closest && (t.closest(".CodeMirror") || t.closest(".doctor") || t.closest(".ed") || t.closest(".st-overlay") || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    if (e.key === " " && /BUTTON|LABEL/.test(t.tagName)) return;   // let Space press the focused button
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowLeft" || e.key === " " || e.key === "PageDown") { e.preventDefault(); next(); }
    else if (e.key === "ArrowRight" || e.key === "PageUp") { e.preventDefault(); prev(); }
  });

  window.addEventListener("hashchange", function () {
    var i = parseInt(location.hash.slice(1), 10);
    if (!isNaN(i) && i !== sec) go(i);
  });

  // ---------------------------------------------------------- error doctor
  var Doctor = (function () {
    var panel = document.getElementById("doctor");
    var sel = document.getElementById("doc-section");
    var errBox = document.getElementById("doc-err");
    var errWrap = document.getElementById("doc-err-wrap");
    var explainEl = document.getElementById("doc-explain");
    var promptEl = document.getElementById("doc-prompt");
    var last = null;      // last result (run or parsed)
    var userPicked = false;

    sel.innerHTML = L.map(function (s, i) { return '<option value="' + i + '">' + fa(i) + ". " + esc(s.title) + "</option>"; }).join("");
    sel.onchange = function () { userPicked = true; updatePrompt(); };

    var runner = window.makeRunner(document.getElementById("doc-runner"), {
      code: "",
      file: "student.py", title: "کد شاگرد",
      onResult: function (r) {
        if (r.ok && errBox.value.trim()) {
          var parsed = window.ErrorsFa.parseTraceback(errBox.value);
          if (parsed) { parsed.ranOk = true; parsed.stdout = r.stdout; show(parsed); return; }
        }
        show(r);
      },
    });
    runner.cm.setOption("placeholder", "# کد شاگرد را اینجا بچسبان");

    function show(r) {
      last = r;
      explainEl.hidden = false;
      if (r.ok) {
        explainEl.className = "explain ok";
        explainEl.innerHTML =
          "<h3>✅ این کد اینجا بدون خطا اجرا شد</h3>" +
          '<div class="row">اگر شاگرد روی کامپیوتر خودش خطا گرفته، احتمالاً به ورودی‌هایی که داده، فایل‌هایش یا نصب پایتونش مربوط است. ' +
          "پیغام خطایش را در کادر «پیغام خطایی که شاگرد فرستاد» بچسبان.</div>";
        errWrap.open = true;
      } else {
        var info = window.ErrorsFa.explain(r) || {};
        explainEl.className = "explain";
        explainEl.innerHTML =
          "<h3>💡 " + esc(info.title || r.type) + "</h3>" +
          (r.line ? '<div class="where">خط ' + fa(r.line) + "</div>" : "") +
          (r.ranOk ? '<div class="row"><b>توجه:</b> کد اینجا اجرا شد؛ این توضیح از روی پیغامی است که شاگرد فرستاد.</div>' : "") +
          (info.short ? '<div class="row"><b>یعنی:</b> ' + esc(info.short) + "</div>" : "") +
          (info.why ? '<div class="row"><b>چرا:</b> ' + esc(info.why) + "</div>" : "") +
          (info.fix ? '<div class="row"><b>راه‌حل:</b> ' + esc(info.fix) + "</div>" : "") +
          (info.example ? '<pre class="code">' + esc(info.example) + "</pre>" : "");
      }
      updatePrompt();
    }

    function buildPrompt() {
      var code = runner.cm.getValue().trim();
      var s = L[+sel.value];
      var tb = last && !last.ok ? last.tb : errBox.value.trim();
      var p = "تو یک مدرس صبور پایتون هستی. من مدرس یک کارگاه برای آدم‌های کاملاً مبتدی‌ام و یکی از شاگردهایم در بخش «" + s.title + "» به مشکل خورده.\n\n";
      p += "کد شاگرد:\n```python\n" + (code || "[کد شاگرد]") + "\n```\n\n";
      if (tb) {
        p += "پیغام خطا:\n```\n" + tb + "\n```\n\n";
      } else if (last && last.ok) {
        p += "این کد خطا نمی‌دهد ولی شاگرد می‌گوید درست کار نمی‌کند. خروجی‌اش این است:\n```\n" + (last.stdout || "(بدون خروجی)") + "\n```\n\n";
      }
      p += "لطفاً به فارسی ساده جواب بده:\n";
      p += "۱. مشکل دقیقاً چیست و در کدام خط است.\n";
      p += "۲. چرا پیش آمده؛ طوری توضیح بده که بتوانم همین را برای یک مبتدی بگویم، با یک مثال ساده.\n";
      p += "۳. کد کامل درست‌شده را بنویس و کنار هر خطی که تغییر کرده کامنت `# ← تغییر` بگذار.\n";
      p += "۴. در یک جمله بگو دفعه‌ی بعد چطور از این خطا جلوگیری کند.";
      return p;
    }
    function updatePrompt() { promptEl.textContent = buildPrompt(); }

    document.getElementById("doc-copy").onclick = function () {
      if (!runner.cm.getValue().trim()) { window.toast("اول کد شاگرد را بچسبان"); return; }
      window.copyText(buildPrompt());
    };
    document.getElementById("doc-err-explain").onclick = function () {
      var parsed = window.ErrorsFa.parseTraceback(errBox.value);
      if (!parsed) { window.toast("خط آخرِ پیغام خطا پیدا نشد"); return; }
      show(parsed);
    };
    errBox.addEventListener("input", updatePrompt);
    runner.cm.on("change", function () { updatePrompt(); });
    document.getElementById("doc-clear").onclick = function () {
      runner.cm.setValue("");
      runner.out.innerHTML = "";
      errBox.value = "";
      explainEl.hidden = true;
      last = null;
      updatePrompt();
    };

    function open(code) {
      panel.classList.add("open");
      panel.setAttribute("aria-hidden", "false");
      if (typeof code === "string") {
        runner.cm.setValue(code);
        runner.out.innerHTML = "";
        explainEl.hidden = true;
        last = null;
      }
      setTimeout(function () { runner.cm.refresh(); runner.cm.focus(); }, 280);
      updatePrompt();
    }
    function close() { panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); }

    document.getElementById("btn-doctor").onclick = function () {
      if (panel.classList.contains("open")) close(); else open();
    };
    document.getElementById("btn-doctor-close").onclick = close;

    return {
      open: open,
      close: close,
      syncSection: function (i) { if (!userPicked) sel.value = String(i); updatePrompt(); },
    };
  })();

  // ---------------------------------------------------------- start
  applyFont();
  paintModeBtn();
  var start = parseInt(location.hash.slice(1), 10);
  renderSection(isNaN(start) ? 0 : start, false);
})();
