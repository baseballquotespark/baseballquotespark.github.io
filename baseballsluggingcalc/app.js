/* ==========================================================================
   Slugging Percentage Calculator — app.js
   TB = 1B×1 + 2B×2 + 3B×3 + HR×4 ;  SLG = TB ÷ AB
   Bonus: AVG = H ÷ AB, ISO = SLG − AVG, XBH% = extra-base hits ÷ hits
   ========================================================================== */
"use strict";

(function () {
  var fields = {
    b1: document.getElementById("in-1b"),
    b2: document.getElementById("in-2b"),
    b3: document.getElementById("in-3b"),
    hr: document.getElementById("in-hr"),
    ab: document.getElementById("in-ab")
  };
  var playerName = document.getElementById("player-name");
  var periodSelect = document.getElementById("period-select");
  var btnCalc = document.getElementById("btn-calculate");
  var btnReset = document.getElementById("btn-reset");
  var inputHint = document.getElementById("input-hint");
  var resultSlg = document.getElementById("result-slg");
  var resultTag = document.getElementById("result-tag");
  var statTb = document.getElementById("stat-tb");
  var statHits = document.getElementById("stat-hits");
  var statAvg = document.getElementById("stat-avg");
  var statFormula = document.getElementById("stat-formula");
  var isoBlock = document.getElementById("iso-block");
  var statIso = document.getElementById("stat-iso");
  var statXpb = document.getElementById("stat-xpb");
  var scaleItems = document.querySelectorAll("#slg-scale li");

  var DEFAULT_HINT = inputHint.textContent;

  /* ---------- Helpers ---------- */

  function parseCount(el) {
    var raw = el.value.trim();
    if (raw === "") return { empty: true, value: 0 };
    var n = Number(raw);
    if (!Number.isInteger(n) || n < 0) return { empty: false, value: -1 };
    return { empty: false, value: n };
  }

  function bandFor(slg) {
    if (slg >= 0.550) return "elite";
    if (slg >= 0.450) return "excellent";
    if (slg >= 0.400) return "above";
    if (slg >= 0.350) return "avg";
    return "below";
  }

  function bandLabel(band) {
    return {
      elite: "Elite power",
      excellent: "Excellent",
      above: "Above average power",
      avg: "Around average power",
      below: "Below average power"
    }[band];
  }

  /* ---------- Render ---------- */

  function clearScale() {
    scaleItems.forEach(function (li) { li.classList.remove("active"); });
  }

  function render(b1, b2, b3, hr, ab) {
    var hits = b1 + b2 + b3 + hr;
    var tb = b1 + 2 * b2 + 3 * b3 + 4 * hr;

    statTb.textContent = tb.toLocaleString();
    statHits.textContent = hits.toLocaleString();
    statAvg.textContent = ab > 0 ? (hits / ab).toFixed(3).replace(/^0/, "") : "—";
    statFormula.textContent = tb.toLocaleString() + " ÷ " + ab.toLocaleString() + " = " + tb + "/" + ab;

    if (ab === 0) {
      resultSlg.textContent = ".000";
      resultTag.textContent = "At-bats required to calculate SLG";
      resultTag.className = "slg-result-tag";
      clearScale();
      isoBlock.hidden = true;
      return;
    }

    var slg = tb / ab;
    var band = bandFor(slg);
    resultSlg.textContent = slg.toFixed(3).replace(/^0/, "");
    resultTag.textContent = bandLabel(band);
    resultTag.className = "slg-result-tag band-" + band;
    scaleItems.forEach(function (li) {
      li.classList.toggle("active", li.getAttribute("data-band") === band);
    });

    // Power breakdown: ISO and extra-base hit share (always meaningful when AB > 0)
    var avg = hits / ab;
    isoBlock.hidden = false;
    statIso.textContent = (slg - avg).toFixed(3).replace(/^0/, "");
    statXpb.textContent = hits > 0 ? Math.round(((b2 + b3 + hr) / hits) * 100) + "%" : "—";
  }

  function clearResults() {
    resultSlg.textContent = ".000";
    resultTag.textContent = "Enter hitting stats";
    resultTag.className = "slg-result-tag";
    statTb.textContent = "—"; statHits.textContent = "—"; statAvg.textContent = "—";
    statFormula.textContent = "—";
    isoBlock.hidden = true;
    clearScale();
  }

  function recalc() {
    var bad = false;
    var vals = {};
    Object.keys(fields).forEach(function (k) {
      var p = parseCount(fields[k]);
      fields[k].classList.remove("err");
      if (!p.empty && p.value < 0) { fields[k].classList.add("err"); bad = true; }
      vals[k] = p.empty ? 0 : Math.max(p.value, 0);
    });

    // Total hits can't exceed at-bats
    var hits = vals.b1 + vals.b2 + vals.b3 + vals.hr;
    if (vals.ab > 0 && hits > vals.ab) {
      [fields.b1, fields.b2, fields.b3, fields.hr].forEach(function (f) { f.classList.add("err"); });
      fields.ab.classList.add("err");
      inputHint.textContent = "Total hits can't exceed at-bats — check the breakdown.";
      bad = true;
    } else {
      inputHint.textContent = DEFAULT_HINT;
    }

    if (bad) { clearResults(); return; }
    render(vals.b1, vals.b2, vals.b3, vals.hr, vals.ab);
  }

  /* ---------- Wiring ---------- */

  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener("input", recalc);
  });
  btnCalc.addEventListener("click", recalc);

  btnReset.addEventListener("click", function () {
    Object.keys(fields).forEach(function (k) { fields[k].value = ""; fields[k].classList.remove("err"); });
    playerName.value = "";
    periodSelect.value = "Season";
    inputHint.textContent = DEFAULT_HINT;
    clearResults();
    fields.b1.focus();
  });

  function updateTitle() {
    var name = playerName.value.trim();
    var period = periodSelect.value.toLowerCase();
    document.title = (name ? name + " " : "") + period + " slugging percentage SLG | Baseball QuoteSpark";
  }
  playerName.addEventListener("input", updateTitle);
  periodSelect.addEventListener("change", updateTitle);

  recalc();
})();
