/* Practice section: the optional examples («اگر وقت نبود، رد شو»), all "guess the output",
   interactive exercises, common-error blocks and the «این را از AI بپرسید» cards are taken
   out of lessons 1-10 and gathered here, grouped by lesson, in one section that comes after
   lesson 10 and before the AI section. Lessons themselves keep only the opening analogy and
   the concept cards.
   Must load after lessons.js, live.js, explore.js and concepts.js, and before workshop.js. */
(function () {
  "use strict";

  var L = window.LESSONS;
  var LIVE = window.LIVE || {};
  var EXTRA = window.EXTRA || {};

  // the operators tip of lesson 1 explains the "guess" block, so it travels with it
  function isOperatorTip(b) { return b.t === "tip" && /تقسیم معمولی/.test(b.html || ""); }
  function moves(b) {
    return b.optional || b.t === "predict" || b.t === "errors" || b.t === "prompt" || isOperatorTip(b);
  }

  // interactive exercises that stay in the practice section (by title)
  var STAY_IN_PRACTICE = {
    8: ["دُنگ صورت‌حساب با try/except، خط‌به‌خط", "دُنگ صورت‌حساب"],
  };

  function fa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }

  var blocks = [{
    t: "text",
    html: "حالا که همه‌ی مفهوم‌ها را دیدیم، وقت تمرین است. برای هر درس، به همان ترتیب کارگاه: " +
      "<b>مثال‌های بیشتر</b>، <b>کلیک روی خط‌ها و کارت‌ها</b>، <b>حدس بزنید</b>، <b>کد زنده</b>، " +
      "<b>درست است یا خطا؟</b>، <b>خطاهای رایج</b> و در آخر جمله‌ای که بعد از کلاس <b>از AI بپرسید</b>.",
  }];

  L.forEach(function (lesson) {
    if (typeof lesson.key !== "number") return;   // intro and ai keep their own blocks
    var key = lesson.key;
    var moved = lesson.blocks.filter(moves);
    // the lesson itself keeps only its opening analogy; the concept cards (added by workshop.js)
    // carry the examples. The plain example blocks were removed on request and stay unused in lessons.js.
    // Lesson 10's pip terminal stays: the pip card's emoji code needs the package it installs.
    lesson.blocks = lesson.blocks.filter(function (b) { return b.t === "hook" || b.t === "pip"; });
    lesson.noExtras = true;                        // workshop.js: do not add live/explore blocks here

    // interactive exercises (click-to-learn lines/tiles and the live code block) are shown again
    // at the end of the lesson; the quizzes stay in the practice section. A few stay in practice
    // because they use cards that only live there (lesson 8's try/except bill-splitting).
    var extra = EXTRA[key] || [];
    var stays = STAY_IN_PRACTICE[key] || [];
    function inLesson(b) { return stays.indexOf(b.t === "live" ? b.spec.title : b.title) < 0; }
    var interactive = extra.filter(function (b) { return b.t !== "quiz"; });
    if (LIVE[key]) interactive.push({ t: "live", spec: LIVE[key] });
    lesson.blocks = lesson.blocks.concat(interactive.filter(inLesson));
    var leftover = interactive.filter(function (b) { return !inLesson(b); });

    var group = [];
    if (window.Concepts && window.Concepts.practiceBlocks) {                           // extra concept cards
      group = group.concat(window.Concepts.practiceBlocks(key));
    }
    moved.forEach(function (b) { if (b.optional) group.push(b); });                  // more examples
    leftover.forEach(function (b) { if (b.t !== "live") group.push(b); });           // lines / tiles kept here
    moved.forEach(function (b) { if (b.t === "predict" || isOperatorTip(b)) group.push(b); });  // guess (+ its tip)
    leftover.forEach(function (b) { if (b.t === "live") group.push(b); });           // live code kept here
    extra.forEach(function (b) { if (b.t === "quiz") group.push(b); });              // right or wrong?
    moved.forEach(function (b) { if (b.t === "errors") group.push(b); });            // common errors
    moved.forEach(function (b) { if (b.t === "prompt") group.push(b); });            // ask AI
    if (!group.length) return;

    blocks.push({ t: "subhead", html: "درس " + fa(key) + ": " + lesson.title });
    blocks = blocks.concat(group);
  });

  var practice = {
    key: "practice",
    title: "تمرین و خطاهای رایج",
    topics: [],
    noExtras: true,
    blocks: blocks,
  };

  // goes after lesson 10, right before the AI section
  var at = L.findIndex(function (l) { return l.key === "ai"; });
  L.splice(at < 0 ? L.length : at, 0, practice);
})();
