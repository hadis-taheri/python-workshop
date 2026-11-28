/* In-browser Python (Pyodide) + CodeMirror code boxes.
   Classic script (no modules) so pages also work when opened from file://.
   Exposes: window.Py.{ready, run, pip}, window.makeRunner(el, opts), window.toast(msg) */
(function () {
  "use strict";

  var PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

  // Python-side helper: runs user code as "main.py", captures output,
  // replaces input() with a browser prompt, stops runaway loops, and
  // returns a JSON result with a beginner-friendly traceback.
  var PY_HELPER = [
    "import sys, io, json, traceback, builtins, linecache",
    "import js",
    "",
    "_MAX_STEPS = 300000",
    "",
    "class _StepLimit(BaseException):",
    "    pass",
    "",
    "def _ws_input(prompt=''):",
    "    prompt = str(prompt)",
    "    print(prompt, end='')",
    "    s = js.window.wsTakeInput(prompt)",
    "    if s is None:",
    "        s = ''",
    "    print(s)",
    "    return s",
    "",
    "def _ws_run(src):",
    "    out = io.StringIO()",
    "    old_out, old_err, old_input = sys.stdout, sys.stderr, builtins.input",
    "    sys.stdout = out",
    "    sys.stderr = out",
    "    builtins.input = _ws_input",
    "    linecache.cache['main.py'] = (len(src), None, src.splitlines(True), 'main.py')",
    "    steps = [0]",
    "    def _local(frame, event, arg):",
    "        if event == 'line':",
    "            steps[0] += 1",
    "            if steps[0] > _MAX_STEPS:",
    "                raise _StepLimit()",
    "        return _local",
    "    def _global(frame, event, arg):",
    "        if frame.f_code.co_filename == 'main.py':",
    "            return _local",
    "        return None",
    "    res = {'ok': True, 'type': None, 'msg': '', 'line': None, 'tb': ''}",
    "    try:",
    "        code = compile(src, 'main.py', 'exec')",
    "        sys.settrace(_global)",
    "        try:",
    "            exec(code, {'__name__': '__main__'})",
    "        finally:",
    "            sys.settrace(None)",
    "    except _StepLimit:",
    "        res = {'ok': False, 'type': 'StepLimit', 'msg': '', 'line': None,",
    "               'tb': 'Stopped: the program ran more than %d steps (infinite loop?)' % _MAX_STEPS}",
    "    except SyntaxError as e:",
    "        res = {'ok': False, 'type': type(e).__name__, 'msg': str(e.msg), 'line': e.lineno,",
    "               'tb': ''.join(traceback.format_exception_only(type(e), e)).rstrip()}",
    "    except BaseException as e:",
    "        lines = ['Traceback (most recent call last):']",
    "        last = None",
    "        for fs in traceback.extract_tb(e.__traceback__):",
    "            if fs.filename == 'main.py':",
    "                last = fs.lineno",
    "                lines.append('  File \"main.py\", line %d, in %s' % (fs.lineno, fs.name))",
    "                if fs.line:",
    "                    lines.append('    ' + fs.line.strip())",
    "        # from_exception keeps the traceback, so NameError gets 'Did you mean' hints",
    "        only = ''.join(traceback.TracebackException.from_exception(e).format_exception_only()).rstrip()",
    "        lines.append(only)",
    "        tail = only.split('\\n')[-1]",
    "        msg = tail.split(': ', 1)[1] if ': ' in tail else str(e)",
    "        res = {'ok': False, 'type': type(e).__name__, 'msg': msg, 'line': last,",
    "               'tb': '\\n'.join(lines)}",
    "    finally:",
    "        sys.stdout, sys.stderr, builtins.input = old_out, old_err, old_input",
    "    res['stdout'] = out.getvalue()",
    "    return json.dumps(res)",
  ].join("\n");

  var statusEl = null;
  function setStatus(text, cls) {
    if (!statusEl) {
      statusEl = document.createElement("div");
      statusEl.className = "py-status";
      document.body.appendChild(statusEl);
    }
    statusEl.textContent = text;
    statusEl.className = "py-status" + (cls ? " " + cls : "");
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("load failed: " + src)); };
      document.head.appendChild(s);
    });
  }

  var pyPromise = null;
  function ensurePy() {
    if (pyPromise) return pyPromise;
    setStatus("⏳ در حال آماده‌سازی پایتون…");
    pyPromise = loadScript(PYODIDE_URL + "pyodide.js")
      .then(function () { return window.loadPyodide({ indexURL: PYODIDE_URL }); })
      .then(function (py) {
        py.runPython(PY_HELPER);
        setStatus("✅ پایتون آماده است", "ready");
        setTimeout(function () { statusEl.classList.add("hide"); }, 50);
        setTimeout(function () { statusEl.style.display = "none"; }, 1800);
        return py;
      })
      .catch(function (err) {
        setStatus("❌ پایتون بارگذاری نشد. اینترنت را چک کن و صفحه را دوباره باز کن", "fail");
        pyPromise = null;
        throw err;
      });
    return pyPromise;
  }

  // ---- input(): answers are asked in-page BEFORE the run (a browser prompt can be blocked,
  // or unsupported in embedded browsers), then handed to Python one by one.
  var inputQueue = [];
  window.wsTakeInput = function (promptText) {
    if (inputQueue.length) return inputQueue.shift();
    // more input() calls than answers (e.g. inside a loop): fall back to the browser prompt
    try {
      var s = window.prompt(promptText && promptText.trim() ? promptText : "input():");
      return s == null ? "" : s;
    } catch (e) { return ""; }
  };

  // prompt texts of the input() calls in the code, in order ("" when not a plain literal)
  function findInputs(code) {
    var out = [];
    code.split("\n").forEach(function (line) {
      if (/^\s*#/.test(line)) return;
      var re = /\binput\s*\(\s*(?:f?(["'])((?:\.|(?!\1).)*)\1)?/g, m;
      while ((m = re.exec(line))) out.push(m[2] || "");
    });
    return out;
  }

  function askInputs(code) {
    var prompts = findInputs(code || "");
    inputQueue = [];
    if (!prompts.length) return Promise.resolve();
    return new Promise(function (resolve) {
      var ov = document.createElement("div");
      ov.className = "ask-overlay";
      ov.innerHTML =
        '<form class="ask-box" role="dialog" aria-modal="true" aria-label="ورودی برنامه">' +
          "<h3>🐍 برنامه از تو می‌پرسد</h3>" +
          prompts.map(function (p, i) {
            return '<label><span>' + esc(p.trim() || "ورودی " + (i + 1)) + "</span>" +
              '<input type="text" dir="auto" autocomplete="off" spellcheck="false"></label>';
          }).join("") +
          '<div class="ask-actions"><button type="submit" class="btn btn-primary">تأیید و اجرا</button>' +
          '<button type="button" class="btn ask-cancel">لغو</button></div>' +
        "</form>";
      document.body.appendChild(ov);
      var inputs = ov.querySelectorAll("input");
      function done(values) {
        ov.remove();
        inputQueue = values;
        resolve();
      }
      ov.querySelector("form").onsubmit = function (e) {
        e.preventDefault();
        done(Array.prototype.map.call(inputs, function (x) { return x.value; }));
      };
      // cancel behaves like cancelling a browser prompt: empty answers
      ov.querySelector(".ask-cancel").onclick = function () { done(prompts.map(function () { return ""; })); };
      ov.addEventListener("keydown", function (e) {
        e.stopPropagation();   // keep the page / editor / stepper shortcuts out of this box
        if (e.key === "Escape") { e.preventDefault(); ov.querySelector(".ask-cancel").click(); }
        else if (e.key === "Enter" && e.target.tagName === "INPUT") {
          var i = Array.prototype.indexOf.call(inputs, e.target);
          if (i < inputs.length - 1) { e.preventDefault(); inputs[i + 1].focus(); }
        }
      });
      setTimeout(function () { inputs[0].focus(); }, 0);
    });
  }
  window.askInputs = askInputs;

  function run(code) {
    return askInputs(code).then(ensurePy).then(function (py) {
      var fn = py.globals.get("_ws_run");
      var json = fn(code);
      fn.destroy();
      inputQueue = [];
      return JSON.parse(json);
    });
  }

  // Fake terminal: "pip install x" -> micropip.install("x")
  function pip(cmdline) {
    var parts = cmdline.trim().split(/\s+/);
    if (parts[0] === "python" || parts[0] === "python3" || parts[0] === "py") {
      if (parts[1] === "--version" || parts[1] === "-V") {
        return ensurePy().then(function (py) {
          return { ok: true, text: "Python " + py.runPython("import sys; sys.version.split()[0]") };
        });
      }
    }
    if (parts[0] === "pip" || parts[0] === "pip3") parts.shift();
    else if (parts[0] === "python" && parts[1] === "-m" && parts[2] === "pip") parts.splice(0, 3);
    else return Promise.resolve({ ok: false, text: "این ترمینال فقط دستورهای pip را می‌شناسد. مثال: pip install emoji" });

    return ensurePy().then(function (py) {
      return py.loadPackage("micropip").then(function () {
        var micropip = py.pyimport("micropip");
        if (parts[0] === "install" && parts.length > 1) {
          var names = parts.slice(1).filter(function (p) { return p[0] !== "-"; });
          var lines = names.map(function (n) { return "Collecting " + n; });
          return micropip.install(names).then(function () {
            lines.push("Successfully installed " + names.join(" "));
            return { ok: true, text: lines.join("\n") };
          }, function (e) {
            var msg = String(e && e.message || e).split("\n").filter(Boolean).pop();
            lines.push("ERROR: " + msg);
            return { ok: false, text: lines.join("\n") };
          });
        }
        if (parts[0] === "list") {
          var txt = py.runPython(
            "import micropip\n" +
            "'\\n'.join(sorted('%-20s %s' % (k, v.version) for k, v in micropip.list().items()))"
          );
          return { ok: true, text: "Package              Version\n-------------------- -------\n" + txt };
        }
        return { ok: false, text: "دستورهای قابل اجرا: pip install <name> ، pip list" };
      });
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // Several Persian strings on one left-to-right line ("['پیتزا', 'پاستا']") get merged by the
  // browser into one right-to-left run and shown in reverse order. Wrapping each quoted Persian
  // text in its own isolated span keeps the items where they really are. Input: escaped HTML text.
  function bidiIso(html) {
    return String(html).replace(/(&quot;|"|')((?:(?!&quot;|"|')[^\n<])*)\1/g, function (all, q, inner) {
      return /[\u0600-\u06FF]/.test(inner) ? '<span class="bidi">' + all + "</span>" : all;
    });
  }
  window.bidiIso = bidiIso;

  function renderResult(outEl, r) {
    var html = '<span class="out-label">خروجی:</span>';
    var MAX_CHARS = 3000, MAX_LINES = 30;
    var outLines = r.stdout ? r.stdout.split("\n") : [];
    if (r.stdout && (r.stdout.length > MAX_CHARS || outLines.length > MAX_LINES + 1)) {
      var cut = outLines.slice(0, MAX_LINES).join("\n").slice(0, MAX_CHARS);
      html += bidiIso(esc(cut)) + '\n<span class="dim">… (بقیه‌ی خروجی نشان داده نشد)</span>\n';
    } else if (r.stdout) html += bidiIso(esc(r.stdout));
    else if (r.ok) html += '<span class="dim">(این کد چیزی چاپ نکرد)</span>';
    if (!r.ok) {
      if (r.stdout && !/\n$/.test(r.stdout)) html += "\n";
      html += '<span class="err">' + esc(r.tb) + "</span>";
      var info = window.ErrorsFa ? window.ErrorsFa.explain(r) : null;
      if (info) {
        html += '<span class="fa note">💡 ' + esc(info.title) + "</span>";
        html += '<span class="fa">' + esc(info.short) + "</span>";
      }
    }
    outEl.innerHTML = html;
  }

  // opts: { code, file, predict, onResult(r, cm), minLines }
  function makeRunner(host, opts) {
    opts = opts || {};
    var original = (opts.code || "").replace(/^\n+|\s+$/g, "");
    host.classList.add("runner");
    if (opts.variant) host.classList.add("runner-" + opts.variant);
    host.innerHTML =
      '<div class="runner-head"><span class="rt">' + esc(opts.title || "مثال") + "</span>" +
      '<span class="spacer"></span><span class="file">' + esc(opts.file || "main.py") + "</span></div>" +
      '<div class="runner-editor"></div>' +
      '<div class="runner-bar">' +
      '<button class="btn btn-run">' + (opts.predict ? "اجرا کن و ببین »" : "اجرا کن »") + "</button>" +
      '<button class="btn btn-reset" title="برگرداندن کد اولیه">↺</button>' +
      (window.openStepper && !opts.noStepper ? '<button class="btn btn-step" title="اجرای خط‌به‌خط: ببین پشت هر خط چه اتفاقی می‌افتد">👁 قدم‌به‌قدم</button>' : "") +
      (window.openEditor && !opts.noEditor && !window.RUNNER_NO_EDITOR ? '<button class="btn btn-editor" title="باز کردن در ادیتور تمام‌صفحه">⛶ ادیتور</button>' : "") +
      "</div>" +
      '<pre class="runner-out"></pre>';
    var edHost = host.querySelector(".runner-editor");
    var outEl = host.querySelector(".runner-out");
    var runBtn = host.querySelector(".btn-run");

    var cm = window.CodeMirror(edHost, {
      value: original,
      mode: "python",
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      direction: "ltr",
      viewportMargin: Infinity,
      extraKeys: {
        Tab: function (c) { c.replaceSelection("    "); },
        "Ctrl-Enter": function () { doRun(); },
        "Cmd-Enter": function () { doRun(); },
      },
    });
    var marked = null;
    function clearMark() {
      if (marked !== null) { cm.removeLineClass(marked, "background", "cm-error-line"); marked = null; }
    }
    cm.on("change", clearMark);

    function doRun() {
      clearMark();
      runBtn.disabled = true;
      outEl.innerHTML = '<span class="dim">در حال اجرا…</span>';
      // let the browser paint before a synchronous run
      setTimeout(function () {
        run(cm.getValue()).then(function (r) {
          renderResult(outEl, r);
          if (!r.ok && r.line) {
            marked = Math.min(r.line - 1, cm.lineCount() - 1);
            cm.addLineClass(marked, "background", "cm-error-line");
          }
          if (opts.onResult) opts.onResult(r, cm);
        }).catch(function () {
          outEl.innerHTML = '<span class="err fa">پایتون بارگذاری نشد. اینترنت را چک کن.</span>';
        }).then(function () { runBtn.disabled = false; });
      }, 30);
    }
    runBtn.addEventListener("click", doRun);
    var edBtn = host.querySelector(".btn-editor");
    if (edBtn) edBtn.addEventListener("click", function () { window.openEditor(cm.getValue()); });
    var stBtn = host.querySelector(".btn-step");
    // the step-by-step view opens right under this box, not on a separate screen
    if (stBtn) stBtn.addEventListener("click", function () { window.openStepper(cm.getValue(), { after: host }); });
    host.querySelector(".btn-reset").addEventListener("click", function () {
      cm.setValue(original);
      outEl.innerHTML = "";
    });
    // CodeMirror measures wrong while hidden; refresh when shown
    host._cm = cm;
    return { cm: cm, run: doRun, out: outEl };
  }

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1600);
  }

  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(fallback);
    } else fallback();
    toast("کپی شد ✓");
  }

  window.Py = { ready: ensurePy, run: run, pip: pip };
  window.renderPyResult = renderResult;
  window.makeRunner = makeRunner;
  window.toast = toast;
  window.copyText = copyText;
  window.escHtml = esc;

  // start loading in the background so the first ▶ is fast
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensurePy);
  else ensurePy();
})();
