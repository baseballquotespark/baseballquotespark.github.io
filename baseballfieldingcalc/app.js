/* ==========================================================================
   Fielding Percentage Calculator — app.js
   FPCT = (PO + A) ÷ (PO + A + E)  →  .987-style three-decimal output
   Bands match the reference scale (perfect / elite / above / below / poor)
   ========================================================================== */
"use strict";

(function () {
  var fields = {
    po: document.getElementById("in-po"),
    a: document.getElementById("in-a"),
    e: document.getElementById("in-e")
  };
  var playerName = document.getElementById("player-name");
  var positionSelect = document.getElementById("position-select");
  var btnCalc = document.getElementById("btn-calculate");
  var btnReset = document.getElementById("btn-reset");
  var inputHint = document.getElementById("input-hint");
  var resultFpct = document.getElementById("result-fpct");
  var resultTag = document.getElementById("result-tag");
  var statTc = document.getElementById("stat-tc");
  var statSp = document.getElementById("stat-sp");
  var statErr = document.getElementById("stat-err");
  var statFormula = document.getElementById("stat-formula");
  var positionNote = document.getElementById("position-note");
  var scaleItems = document.querySelectorAll("#fld-scale li");

  var DEFAULT_HINT = inputHint.textContent;

  // Positions facing generally harder chances (premium defensive spots)
  var PREMIUM_POSITIONS = { C: 1, "2B": 1, "3B": 1, SS: 1, CF: 1 };
  var HIGH_POSITIONS = { "1B": 1, LF: 1, RF: 1, P: 1 };

  /* ---------- Helpers ---------- */

  function parseCount(el) {
    var raw = el.value.trim();
    if (raw === "") return { empty: true, value: 0 };
    var n = Number(raw);
    if (!Number.isInteger(n) || n < 0) return { empty: false, value: -1 };
    return { empty: false, value: n };
  }

  function bandFor(fpct) {
    if (fpct >= 1) return "perfect";
    if (fpct >= 0.990) return "elite";
    if (fpct >= 0.984) return "above";
    if (fpct >= 0.970) return "below";
    return "poor";
  }

  function bandLabel(band) {
    return {
      perfect: "Perfect — zero errors",
      elite: "Elite / Gold Glove caliber",
      above: "Above league average",
      below: "Below league average",
      poor: "Poor fielding performance"
    }[band];
  }

  function positionContext(fpct, pos) {
    if (!pos) return "";
    if (PREMIUM_POSITIONS[pos] && fpct < 0.984) {
      return pos + " faces some of the game’s hardest chances — a ." + Math.round(fpct * 1000) + " here is tougher than the raw number suggests, but still below the usual bar for the spot.";
    }
    if (HIGH_POSITIONS[pos] && fpct >= 0.990) {
      return pos + " is expected to post high percentages — this one is strong for the position.";
    }
    if (PREMIUM_POSITIONS[pos] && fpct >= 0.990) {
      return "Elite mark for " + pos + " — premium positions rarely sustain .990+.";
    }
    return "Position context: " + pos + " — compare this FPCT against others at the same spot.";
  }

  /* ---------- Render ---------- */

  function clearScale() {
    scaleItems.forEach(function (li) { li.classList.remove("active"); });
  }

  function render(po, a, e) {
    var tc = po + a + e;
    var sp = po + a;

    statTc.textContent = tc.toLocaleString();
    statSp.textContent = sp.toLocaleString();
    statErr.textContent = tc > 0 ? ((e / tc) * 100).toFixed(1) + "% of chances" : "—";
    statFormula.textContent = "(" + po + " + " + a + ") ÷ (" + po + " + " + a + " + " + e + ")";

    if (tc === 0) {
      resultFpct.textContent = ".000";
      resultTag.textContent = "No defensive chances recorded";
      resultTag.className = "fld-result-tag";
      clearScale();
      positionNote.hidden = true;
      return;
    }

    var fpct = sp / tc;
    var band = bandFor(fpct);
    resultFpct.textContent = fpct.toFixed(3).replace(/^0/, "");
    resultTag.textContent = bandLabel(band);
    resultTag.className = "fld-result-tag band-" + band;
    scaleItems.forEach(function (li) {
      li.classList.toggle("active", li.getAttribute("data-band") === band);
    });

    var note = positionContext(fpct, positionSelect.value);
    positionNote.hidden = !note;
    positionNote.textContent = note;
  }

  function clearResults() {
    resultFpct.textContent = ".000";
    resultTag.textContent = "Enter putouts, assists, and errors";
    resultTag.className = "fld-result-tag";
    statTc.textContent = "—"; statSp.textContent = "—"; statErr.textContent = "—";
    statFormula.textContent = "—";
    positionNote.hidden = true;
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
    if (bad) { clearResults(); return; }
    render(vals.po, vals.a, vals.e);
  }

  /* ---------- Wiring ---------- */

  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener("input", recalc);
  });
  positionSelect.addEventListener("change", recalc);
  btnCalc.addEventListener("click", recalc);

  btnReset.addEventListener("click", function () {
    Object.keys(fields).forEach(function (k) { fields[k].value = ""; fields[k].classList.remove("err"); });
    playerName.value = "";
    positionSelect.value = "";
    inputHint.textContent = DEFAULT_HINT;
    clearResults();
    fields.po.focus();
  });

  playerName.addEventListener("input", function () {
    var name = playerName.value.trim();
    document.title = (name ? name + " " : "") + "fielding percentage FPCT | Baseball QuoteSpark";
  });

  recalc();
})();
