/* PM Practice — app engine.
 * Data files define globals: MCQ_FOUNDATION, MCQ_PRACTITIONER, MCQ_EXPERT,
 * SCENARIOS, INTERVIEW_QUESTIONS.
 */

(function () {
  "use strict";

  var app = document.getElementById("app");

  var STORE_KEY = "pmpractice.v1";

  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveStore(store) {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }

  var store = loadStore();
  store.scores = store.scores || {};
  store.ratings = store.ratings || {};
  store.results = store.results || {};

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  /* Stable per-question key derived from the question text, so tracking
   * survives reordering or adding questions to the banks. */
  function qKey(q) {
    var h = 0;
    for (var i = 0; i < q.question.length; i++) {
      h = (h * 31 + q.question.charCodeAt(i)) | 0;
    }
    return "q" + (h >>> 0).toString(36);
  }

  /* Mastery rule: a question you have ever missed stays "in review" until
   * answered correctly twice in a row. */
  function recordResult(q, correct) {
    var r = store.results[qKey(q)] || { attempts: 0, misses: 0, streak: 0 };
    r.attempts++;
    if (correct) {
      r.streak++;
    } else {
      r.misses++;
      r.streak = 0;
    }
    r.topic = q.topic || "General";
    store.results[qKey(q)] = r;
    saveStore(store);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else if (k.indexOf("on") === 0) node.addEventListener(k.slice(2), attrs[k]);
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }

  function render(nodes) {
    app.innerHTML = "";
    nodes.forEach(function (n) { app.appendChild(n); });
    window.scrollTo(0, 0);
  }

  /* ---------------- Quiz sets ---------------- */

  var QUIZ_SETS = {
    foundation: {
      label: "Foundation MCQ",
      desc: "Core PM vocabulary and concepts: scope, schedule, risk, stakeholders. Start here to fill knowledge gaps fast.",
      questions: function () { return MCQ_FOUNDATION; }
    },
    practitioner: {
      label: "Practitioner MCQ",
      desc: "Day-to-day judgment calls: change requests, escalations, vendor issues, competing priorities.",
      questions: function () { return MCQ_PRACTITIONER; }
    },
    expert: {
      label: "Expert MCQ",
      desc: "Messy, ambiguous situations with several defensible answers. Learn to pick the one a seasoned PM picks.",
      questions: function () { return MCQ_EXPERT; }
    },
    scenarios: {
      label: "Scenario Mode",
      desc: "Situational judgment: a realistic situation, four plausible actions — choose what a PM does FIRST. This is where engineers and PMs think differently.",
      questions: function () { return SCENARIOS; }
    }
  };

  /* Every question ever missed, across all banks, not yet mastered. */
  function reviewPool() {
    var pool = [];
    Object.keys(QUIZ_SETS).forEach(function (key) {
      QUIZ_SETS[key].questions().forEach(function (q) {
        var r = store.results[qKey(q)];
        if (r && r.misses > 0 && r.streak < 2) pool.push(q);
      });
    });
    return pool;
  }

  function startReview() {
    var pool = reviewPool();
    if (!pool.length) return;
    showQuestion({
      key: "review",
      label: "Review Mistakes",
      questions: shuffle(pool),
      index: 0,
      correct: 0,
      review: true
    });
  }

  /* Per-topic accuracy across all recorded answers, weakest first. */
  function topicRows() {
    var byTopic = {};
    Object.keys(store.results).forEach(function (k) {
      var r = store.results[k];
      var t = byTopic[r.topic] || { topic: r.topic, attempts: 0, misses: 0 };
      t.attempts += r.attempts;
      t.misses += r.misses;
      byTopic[r.topic] = t;
    });
    return Object.keys(byTopic).map(function (k) { return byTopic[k]; })
      .sort(function (a, b) {
        return (a.attempts - a.misses) / a.attempts - (b.attempts - b.misses) / b.attempts;
      });
  }

  function showStats() {
    var back = el("button", { class: "back-link", text: "← Back to menu", onclick: showHome });
    var rows = topicRows();

    if (!rows.length) {
      render([back, el("div", { class: "card" }, [
        el("h2", { text: "Your Stats" }),
        el("p", { class: "hint", text: "No answers recorded yet. Take any quiz and your per-topic accuracy will show up here." })
      ])]);
      return;
    }

    var totalAttempts = 0, totalMisses = 0, mastered = 0, missedEver = 0;
    Object.keys(store.results).forEach(function (k) {
      var r = store.results[k];
      totalAttempts += r.attempts;
      totalMisses += r.misses;
      if (r.misses > 0) {
        missedEver++;
        if (r.streak >= 2) mastered++;
      }
    });

    var card = el("div", { class: "card" });
    card.appendChild(el("h2", { text: "Your Stats" }));
    card.appendChild(el("p", { class: "hint", text: totalAttempts + " answers recorded · " + Math.round((totalAttempts - totalMisses) / totalAttempts * 100) + "% correct overall · " + mastered + " of " + missedEver + " missed questions mastered" }));

    rows.forEach(function (t) {
      var acc = Math.round((t.attempts - t.misses) / t.attempts * 100);
      var cls = acc >= 80 ? "stat-good" : acc >= 60 ? "stat-mid" : "stat-bad";
      card.appendChild(el("div", { class: "stat-row" }, [
        el("span", { class: "stat-topic", text: t.topic }),
        el("span", { class: "stat-acc " + cls, text: acc + "%" }),
        el("span", { class: "stat-n", text: t.attempts + " answer" + (t.attempts === 1 ? "" : "s") })
      ]));
    });

    card.appendChild(el("p", { class: "hint", text: "Weakest topics first, counting every answer ever given (review reps included). Low-accuracy topics tell you what to study — the explanations in those questions are the syllabus." }));

    render([back, card]);
  }

  /* ---------------- Home ---------------- */

  function bestScoreLine(key) {
    var s = store.scores[key];
    if (!s) return "Not attempted yet";
    return "Best: " + s.best + "/" + s.total + " · Attempts: " + s.attempts;
  }

  function interviewStatsLine() {
    var qs = INTERVIEW_QUESTIONS;
    var rated = 0, confident = 0;
    qs.forEach(function (q) {
      var r = store.ratings[q.id];
      if (r) rated++;
      if (r === "confident") confident++;
    });
    return rated + "/" + qs.length + " reviewed · " + confident + " marked confident";
  }

  function showHome() {
    var nodes = [];

    Object.keys(QUIZ_SETS).forEach(function (key) {
      var set = QUIZ_SETS[key];
      nodes.push(el("div", { class: "card menu-card", onclick: function () { startQuiz(key); } }, [
        el("h2", { text: set.label }),
        el("p", { text: set.desc }),
        el("div", { class: "menu-stats", text: bestScoreLine(key) })
      ]));
    });

    var pool = reviewPool();
    nodes.push(el("div", { class: "card menu-card", onclick: function () { startReview(); } }, [
      el("h2", { text: "Review Mistakes" }),
      el("p", { text: pool.length
        ? "Everything you've missed, from every mode, until you answer each correctly twice in a row."
        : "Empty for now — miss a question anywhere and it lands here until you've mastered it." }),
      el("div", { class: "menu-stats", text: pool.length + " question" + (pool.length === 1 ? "" : "s") + " waiting" })
    ]));

    var rows = topicRows();
    var weakest = rows.length ? rows[0] : null;
    nodes.push(el("div", { class: "card menu-card", onclick: showStats }, [
      el("h2", { text: "Your Stats" }),
      el("p", { text: "Per-topic accuracy across everything you've answered — see where the gaps actually are." }),
      el("div", { class: "menu-stats", text: weakest
        ? "Weakest topic: " + weakest.topic + " (" + Math.round((weakest.attempts - weakest.misses) / weakest.attempts * 100) + "%)"
        : "No answers recorded yet" })
    ]));

    nodes.push(el("div", { class: "card menu-card", onclick: function () { startInterview(0); } }, [
      el("h2", { text: "Interview Prep" }),
      el("p", { text: "Behavioral and situational interview questions. Answer out loud, reveal a model answer with STAR framing, then rate yourself. Includes Singapore-market notes." }),
      el("div", { class: "menu-stats", text: interviewStatsLine() })
    ]));

    render(nodes);
  }

  /* ---------------- MCQ / Scenario quiz ---------------- */

  function startQuiz(key) {
    var set = QUIZ_SETS[key];
    var state = {
      key: key,
      label: set.label,
      questions: shuffle(set.questions()),
      index: 0,
      correct: 0
    };
    showQuestion(state);
  }

  function showQuestion(state) {
    var q = state.questions[state.index];
    var answered = false;

    var meta = el("div", { class: "quiz-meta" }, [
      el("span", { text: state.label }),
      el("span", { text: "Question " + (state.index + 1) + " of " + state.questions.length + " · Score " + state.correct })
    ]);

    var track = el("div", { class: "progress-track" }, [
      el("div", { class: "progress-fill", style: "width:" + (state.index / state.questions.length * 100) + "%" })
    ]);

    var card = el("div", { class: "card" });
    if (q.topic) card.appendChild(el("span", { class: "tag", text: q.topic }));
    card.appendChild(el("div", { class: "question-text", text: q.question }));

    var list = el("ul", { class: "options" });
    var optionBtns = [];

    var nextBtn = el("button", {
      class: "primary",
      text: state.index + 1 < state.questions.length ? "Next question" : "See results",
      onclick: function () {
        state.index++;
        if (state.index < state.questions.length) showQuestion(state);
        else showResults(state);
      }
    });
    nextBtn.style.display = "none";

    var explanationBox = el("div", { class: "explanation" });
    explanationBox.style.display = "none";

    // Shuffle display order so the correct answer never sits at a memorizable position.
    var order = shuffle(q.options.map(function (_, i) { return i; }));

    order.forEach(function (origIdx, displayIdx) {
      var btn = el("button", {
        class: "option-btn",
        text: String.fromCharCode(65 + displayIdx) + ". " + q.options[origIdx],
        onclick: function () {
          if (answered) return;
          answered = true;
          var correct = origIdx === q.answer;
          if (correct) state.correct++;
          recordResult(q, correct);
          optionBtns.forEach(function (b, j) {
            if (order[j] === q.answer) b.classList.add("correct");
            else if (j === displayIdx) b.classList.add("wrong");
            else b.classList.add("dimmed");
          });
          explanationBox.innerHTML = "";
          explanationBox.appendChild(el("strong", { text: correct ? "Correct — here's the PM thinking:" : "Not quite — here's the PM thinking:" }));
          explanationBox.appendChild(document.createTextNode(q.explanation));
          explanationBox.style.display = "block";
          nextBtn.style.display = "inline-block";
          meta.lastChild.textContent = "Question " + (state.index + 1) + " of " + state.questions.length + " · Score " + state.correct;
        }
      });
      optionBtns.push(btn);
      list.appendChild(el("li", {}, [btn]));
    });

    card.appendChild(list);
    card.appendChild(explanationBox);
    card.appendChild(el("div", { class: "btn-row" }, [nextBtn]));

    var back = el("button", { class: "back-link", text: "← Back to menu", onclick: showHome });

    render([back, meta, track, card]);
  }

  function showResults(state) {
    var total = state.questions.length;
    var pct = Math.round(state.correct / total * 100);

    var msg;
    if (state.review) {
      var remaining = reviewPool().length;
      msg = remaining
        ? remaining + " question" + (remaining === 1 ? "" : "s") + " still in review — a question leaves once you answer it correctly twice in a row."
        : "Review pool cleared — every question you'd missed is now mastered. It refills whenever you miss something new.";
    } else {
      var prev = store.scores[state.key];
      store.scores[state.key] = {
        best: prev ? Math.max(prev.best, state.correct) : state.correct,
        total: total,
        attempts: (prev ? prev.attempts : 0) + 1
      };
      saveStore(store);

      if (pct >= 90) msg = "Excellent — you're thinking like a seasoned PM. Try the next difficulty.";
      else if (pct >= 70) msg = "Solid. Reread the explanations for the ones you missed — the reasoning matters more than the score.";
      else if (pct >= 50) msg = "Good start. The gaps are normal coming from engineering; the explanations are the actual lesson.";
      else msg = "Plenty of room to grow — retake this set and focus on WHY each answer is what a PM would choose.";
    }

    var buttons = [];
    if (state.review) {
      if (reviewPool().length) buttons.push(el("button", { class: "primary", text: "Review again", onclick: startReview }));
    } else {
      buttons.push(el("button", { class: "primary", text: "Retake", onclick: function () { startQuiz(state.key); } }));
    }
    buttons.push(el("button", { text: "Back to menu", onclick: showHome }));

    var card = el("div", { class: "card" }, [
      el("h2", { text: state.label + " — Results", style: "text-align:center" }),
      el("div", { class: "score-big", text: state.correct + " / " + total + "  (" + pct + "%)" }),
      el("p", { class: "score-msg", text: msg }),
      el("div", { class: "btn-row", style: "justify-content:center" }, buttons)
    ]);

    render([card]);
  }

  /* ---------------- Interview prep ---------------- */

  function startInterview(index) {
    var qs = INTERVIEW_QUESTIONS;
    var q = qs[index];
    var revealed = false;

    var meta = el("div", { class: "quiz-meta" }, [
      el("span", { text: "Interview Prep" }),
      el("span", { text: (index + 1) + " of " + qs.length })
    ]);

    var track = el("div", { class: "progress-track" }, [
      el("div", { class: "progress-fill", style: "width:" + (index / qs.length * 100) + "%" })
    ]);

    var card = el("div", { class: "card" });
    card.appendChild(el("span", { class: "tag", text: q.category }));
    card.appendChild(el("div", { class: "question-text", text: q.question }));
    card.appendChild(el("p", { class: "hint", text: "Answer this out loud (or write it down) before revealing. Interviewers hear structure, not just content." }));

    var answerBox = el("div", { class: "model-answer" });
    answerBox.style.display = "none";

    var cvBox = null;
    if (q.cvHook) {
      cvBox = el("div", { class: "cv-note" });
      cvBox.style.display = "none";
    }

    var sgBox = null;
    if (q.sgNote) {
      sgBox = el("div", { class: "sg-note" });
      sgBox.style.display = "none";
    }

    var ratingRow = el("div", { class: "rating-row" });
    ratingRow.style.display = "none";

    var ratings = [
      { key: "needs-work", label: "Needs work" },
      { key: "okay", label: "Okay" },
      { key: "confident", label: "Confident" }
    ];

    ratings.forEach(function (r) {
      var btn = el("button", {
        text: r.label,
        onclick: function () {
          store.ratings[q.id] = r.key;
          saveStore(store);
          Array.prototype.forEach.call(ratingRow.children, function (b) { b.classList.remove("selected"); });
          btn.classList.add("selected");
        }
      });
      if (store.ratings[q.id] === r.key) btn.classList.add("selected");
      ratingRow.appendChild(btn);
    });

    var revealBtn = el("button", {
      class: "primary",
      text: "Reveal model answer",
      onclick: function () {
        if (revealed) return;
        revealed = true;
        answerBox.innerHTML = "";
        answerBox.appendChild(el("strong", { text: "Model answer approach:" }));
        answerBox.appendChild(document.createTextNode(q.modelAnswer));
        answerBox.style.display = "block";
        if (cvBox) {
          cvBox.innerHTML = "";
          cvBox.appendChild(el("strong", { text: "From your background:" }));
          cvBox.appendChild(document.createTextNode(q.cvHook));
          cvBox.style.display = "block";
        }
        if (sgBox) {
          sgBox.innerHTML = "";
          sgBox.appendChild(el("strong", { text: "Singapore note: " }));
          sgBox.appendChild(document.createTextNode(q.sgNote));
          sgBox.style.display = "block";
        }
        ratingRow.style.display = "flex";
        revealBtn.style.display = "none";
      }
    });

    var nav = el("div", { class: "btn-row" });
    if (index > 0) {
      nav.appendChild(el("button", { text: "← Previous", onclick: function () { startInterview(index - 1); } }));
    }
    if (index + 1 < qs.length) {
      nav.appendChild(el("button", { text: "Next →", onclick: function () { startInterview(index + 1); } }));
    } else {
      nav.appendChild(el("button", { text: "Finish", onclick: showHome }));
    }

    card.appendChild(el("div", { class: "btn-row" }, [revealBtn]));
    card.appendChild(answerBox);
    if (cvBox) card.appendChild(cvBox);
    if (sgBox) card.appendChild(sgBox);
    card.appendChild(ratingRow);
    card.appendChild(nav);

    var back = el("button", { class: "back-link", text: "← Back to menu", onclick: showHome });

    render([back, meta, track, card]);
  }

  /* ---------------- Boot ---------------- */

  document.getElementById("home-link").addEventListener("click", showHome);
  showHome();
})();
