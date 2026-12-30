/* ==========================================================================
   On-Base Percentage Calculator — app.js
   OBP = (H + BB + HBP) ÷ (AB + BB + HBP + SF)
   Optional TB → SLG = TB ÷ AB, OPS = OBP + SLG, ISO = SLG − AVG
   ========================================================================== */
"use strict";

(function () {
  var fields = {
    hits: document.getElementById("in-hits"),
    bb: document.getElementById("in-bb"),
    hbp: document.getElementById("in-hbp"),
    ab: document.getElementById("in-ab"),
    sf: document.getElementById("in-sf"),
    tb: document.getElementById("in-tb")
  };
  var btnCalc = document.getElementById("btn-calculate");
  var btnReset = document.getElementById("btn-reset");
  var inputHint = document.getElementById("input-hint");
  var resultObp = document.getElementById("result-obp");
  var resultTag = document.getElementById("result-tag");
  var statTob = document.getElementById("stat-tob");
  var statDen = document.getElementById("stat-den");
  var statAvg = document.getElementById("stat-avg");
  var statFormula = document.getElementById("stat-formula");
  var opsBlock = document.getElementById("ops-block");
  var statSlg = document.getElementById("stat-slg");
  var statOps = document.getElementById("stat-ops");
  var statIso = document.getElementById("stat-iso");
  var scaleItems = document.querySelectorAll("#obp-scale li");

  var DEFAULT_HINT = inputHint.textContent;

  /* ---------- Helpers ---------- */

  function parseCount(el) {
    var raw = el.value.trim();
    if (raw === "") return { empty: true, value: 0 };
    var n = Number(raw);
    if (!Number.isInteger(n) || n < 0) return { empty: false, value: -1 };
    return { empty: false, value: n };
  }

  function fmt3(n) { return n.toFixed(3); }

  // OBP band per classic baseball scale
  function bandFor(obp) {
    if (obp >= 0.400) return "elite";
    if (obp >= 0.370) return "excellent";
    if (obp >= 0.340) return "good";
    if (obp >= 0.310) return "avg";
    return "below";
  }

  function bandLabel(band) {
    return { elite: "Elite — top-of-lineup OBP", excellent: "Excellent", good: "Very good", avg: "Around average", below: "Below average" }[band];
  }

  /* ---------- Render ---------- */

  function clearScale() {
    scaleItems.forEach(function (li) { li.classList.remove("active"); });
  }

  function render(h, bb, hbp, ab, sf, tb) {
    var tob = h + bb + hbp;
    var den = ab + bb + hbp + sf;

    statTob.textContent = tob.toLocaleString();
    statDen.textContent = den.toLocaleString();
    statAvg.textContent = ab > 0 ? fmt3(h / ab).replace(/^0/, "") : "—";
    statFormula.textContent = "(" + h + " + " + bb + " + " + hbp + ") ÷ (" + ab + " + " + bb + " + " + hbp + " + " + sf + ")";

    if (den === 0) {
      resultObp.textContent = ".000";
      resultTag.textContent = "No plate appearances counted yet";
      resultTag.className = "obp-result-tag";
      clearScale();
      opsBlock.hidden = true;
      return;
    }

    var obp = tob / den;
    var band = bandFor(obp);
    resultObp.textContent = fmt3(obp).replace(/^0/, "");
    resultTag.textContent = bandLabel(band);
    resultTag.className = "obp-result-tag band-" + band;
    scaleItems.forEach(function (li) {
      li.classList.toggle("active", li.getAttribute("data-band") === band);
    });

    // Optional power stats when Total Bases provided
    if (tb > 0 && ab > 0) {
      var slg = tb / ab;
      var avg = h / ab;
      opsBlock.hidden = false;
      statSlg.textContent = fmt3(slg).replace(/^0/, "");
      statOps.textContent = fmt3(obp + slg);
      statIso.textContent = fmt3(slg - avg);
    } else {
      opsBlock.hidden = true;
    }
  }

  function clearResults() {
    resultObp.textContent = ".000";
    resultTag.textContent = "Enter hitting stats";
    resultTag.className = "obp-result-tag";
    statTob.textContent = "—"; statDen.textContent = "—"; statAvg.textContent = "—";
    statFormula.textContent = "—";
    opsBlock.hidden = true;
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

    // Sanity: hits can't exceed AB + BB + HBP + SF meaningfully; warn only if H > AB + BB + HBP (impossible-ish)
    if (vals.hits > vals.ab + vals.bb + vals.hbp && vals.ab + vals.bb + vals.hbp > 0) {
      fields.hits.classList.add("err");
      inputHint.textContent = "Hits exceed possible plate appearances — check the numbers.";
      bad = true;
    } else {
      inputHint.textContent = DEFAULT_HINT;
    }

    if (bad) { clearResults(); return; }
    render(vals.hits, vals.bb, vals.hbp, vals.ab, vals.sf, vals.tb);
  }

  /* ---------- Wiring ---------- */

  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener("input", recalc);
  });
  btnCalc.addEventListener("click", recalc);

  btnReset.addEventListener("click", function () {
    Object.keys(fields).forEach(function (k) { fields[k].value = ""; fields[k].classList.remove("err"); });
    inputHint.textContent = DEFAULT_HINT;
    clearResults();
    fields.hits.focus();
  });

  recalc();
})();
