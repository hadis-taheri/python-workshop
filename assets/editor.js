/* Full-screen "try it" editor: code on the left, black output panel on the right.
   window.openEditor(code)            -> opens as an overlay on the current page (Esc / ✕ closes)
   window.openEditor(code, {page:1})  -> fills the page (editor.html), no close button
   Uses the same in-browser Python as the code boxes (window.Py), so it opens instantly. */
(function () {
  "use strict";

  var DEFAULT_CODE = 'if 5 > 2:\n    print("پنج از دو بزرگ‌تر است!")\n';

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }

  var current = null;   // open overlay, if any

  function openEditor(code, opts) {
    opts = opts || {};
    if (current) current.close();

    var dark = store("ed-dark") === "1";
    var stack = store("ed-stack") === "1";
    var size = parseInt(store("ed-size"), 10) || 22;

    var root = document.createElement("div");
    root.className = "ed" + (opts.page ? " ed-page" : " ed-overlay");
    root.innerHTML =
      '<div class="ed-top">' +
        (opts.page
          ? '<a class="ed-icon" href="playground.html" title="زمین تمرین">⌂</a>'
          : '<button class="ed-icon ed-close" title="بستن (Esc)">✕</button>') +
        '<button class="ed-icon ed-layout" title="کنار هم / زیر هم">⇆</button>' +
        '<button class="ed-icon ed-theme" title="تم روشن / تیره">◐</button>' +
        '<button class="ed-icon ed-smaller" title="کوچک‌تر">A−</button>' +
        '<button class="ed-icon ed-bigger" title="بزرگ‌تر">A+</button>' +
        '<button class="ed-run">اجرا کن ❯</button>' +
        '<button class="ed-icon ed-reset" title="برگرداندن کد اولیه">↺</button>' +
        (window.openStepper ? '<button class="ed-icon ed-step" title="اجرای خط‌به‌خط">👁 قدم‌به‌قدم</button>' : "") +
        '<span class="ed-spacer"></span>' +
        '<span class="ed-title">🐍 ادیتور پایتون</span>' +
      "</div>" +
      '<div class="ed-main">' +
        '<div class="ed-code"></div>' +
        '<pre class="ed-out"><span class="ed-hint">برای دیدن خروجی «اجرا کن ❯» را بزن (یا Ctrl+Enter).</span></pre>' +
      "</div>";
    document.body.appendChild(root);
    if (!opts.page) document.documentElement.classList.add("ed-locked");

    var original = (code == null ? DEFAULT_CODE : code).replace(/\s+$/, "") + "\n";
    var cm = window.CodeMirror(root.querySelector(".ed-code"), {
      value: original,
      mode: "python",
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      direction: "ltr",
      autofocus: true,
      extraKeys: {
        Tab: function (c) { c.replaceSelection("    "); },
        "Ctrl-Enter": function () { doRun(); },
        "Cmd-Enter": function () { doRun(); },
        Esc: function () { if (!opts.page) close(); },
      },
    });
    var out = root.querySelector(".ed-out");
    var runBtn = root.querySelector(".ed-run");

    function apply() {
      root.classList.toggle("dark", dark);
      root.classList.toggle("stack", stack);
      root.style.setProperty("--ed-size", size + "px");
      store("ed-dark", dark ? "1" : "0");
      store("ed-stack", stack ? "1" : "0");
      store("ed-size", String(size));
      setTimeout(function () { cm.refresh(); }, 0);
    }
    apply();

    var marked = null;
    cm.on("change", function () {
      if (marked !== null) { cm.removeLineClass(marked, "background", "cm-error-line"); marked = null; }
      if (opts.page) store("ed-code", cm.getValue());
    });

    function doRun() {
      if (marked !== null) { cm.removeLineClass(marked, "background", "cm-error-line"); marked = null; }
      runBtn.disabled = true;
      out.innerHTML = '<span class="dim">در حال اجرا…</span>';
      setTimeout(function () {
        window.Py.run(cm.getValue()).then(function (r) {
          window.renderPyResult(out, r);
          if (!r.ok && r.line) {
            marked = Math.min(r.line - 1, cm.lineCount() - 1);
            cm.addLineClass(marked, "background", "cm-error-line");
          }
        }).catch(function () {
          out.innerHTML = '<span class="err">پایتون بارگذاری نشد. اینترنت را چک کن.</span>';
        }).then(function () { runBtn.disabled = false; });
      }, 30);
    }

    function close() {
      root.remove();
      document.documentElement.classList.remove("ed-locked");
      document.removeEventListener("keydown", onKey, true);
      current = null;
    }
    function onKey(e) {
      if (document.querySelector(".st-overlay")) return;   // the step-by-step view on top handles its own keys
      if (e.key === "Escape" && !opts.page) { e.stopPropagation(); close(); }
    }
    document.addEventListener("keydown", onKey, true);

    runBtn.onclick = doRun;
    root.querySelector(".ed-reset").onclick = function () { cm.setValue(original); out.innerHTML = ""; };
    root.querySelector(".ed-layout").onclick = function () { stack = !stack; apply(); };
    root.querySelector(".ed-theme").onclick = function () { dark = !dark; apply(); };
    root.querySelector(".ed-smaller").onclick = function () { size = Math.max(14, size - 2); apply(); };
    root.querySelector(".ed-bigger").onclick = function () { size = Math.min(40, size + 2); apply(); };
    var stepBtn = root.querySelector(".ed-step");
    if (stepBtn) stepBtn.onclick = function () { window.openStepper(cm.getValue()); };
    var closeBtn = root.querySelector(".ed-close");
    if (closeBtn) closeBtn.onclick = close;

    current = { close: close, cm: cm };
    // run right away so the output panel is never empty when the editor opens
    window.Py.ready().then(doRun, function () {});
    return current;
  }

  // ---- links: editor.html#code=<base64url of utf-8>
  function encode(code) {
    var b = btoa(unescape(encodeURIComponent(code)));
    return b.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decode(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return decodeURIComponent(escape(atob(s)));
  }

  window.openEditor = openEditor;
  window.EditorLink = { encode: encode, decode: decode };
  window.editorSaved = function () { return store("ed-code"); };
})();
