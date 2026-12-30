/* ==========================================================================
   Batting Average Calculator — app.js
   AVG = hits ÷ at-bats, rounded to 3 decimals (written .300 style)
   ========================================================================== */
"use strict";

(function () {
  var inputHits = document.getElementById("input-hits");
  var inputAb = document.getElementById("input-ab");
  var playerName = document.getElementById("player-name");
  var periodSelect = document.getElementById("period-select");
  var btnCalc = document.getElementById("btn-calculate");
  var btnReset = document.getElementById("btn-reset");
  var resultAvg = document.getElementById("result-avg");
  var resultTag = document.getElementById("result-tag");
  var statHits = document.getElementById("stat-hits");
  var statAb = document.getElementById("stat-ab");
  var statPer1000 = document.getElementById("stat-per1000");
  var statFormula = document.getElementById("stat-formula");
  var scaleItems = document.querySelectorAll("#avg-scale li");
  var inputHint = document.getElementById("input-hint");

  var DEFAULT_HINT = inputHint.textContent;

  /* ---------- Helpers ---------- */

  function parseCount(el) {
    var raw = el.value.trim();
    if (raw === "") return { empty: true, value: 0 };
    var n = Number(raw);
    if (!Number.isInteger(n) || n < 0) return { empty: false, value: -1 };
    return { empty: false, value: n };
  }

  // AVG band per classic baseball scale
  function bandFor(avg) {
    if (avg >= 0.300) return "elite";
    if (avg >= 0.280) return "above";
    if (avg >= 0.240) return "avg";
    if (avg >= 0.200) return "below";
    return "mendoza";
  }

  function bandLabel(band) {
    return {
      elite: "Elite / All-Star tier",
      above: "Above average hitter",
      avg: "Around league average",
      below: "Below average",
      mendoza: "Below the Mendoza Line"
    }[band];
  }

  /* ---------- Render ---------- */

  function clearScale() {
    scaleItems.forEach(function (li) { li.classList.remove("active"); });
  }

  function render(hits, ab) {
    statHits.textContent = hits.toLocaleString();
    statAb.textContent = ab.toLocaleString();
    statFormula.textContent = hits.toLocaleString() + " ÷ " + ab.toLocaleString() + " = " + hits + "/" + ab;

    if (ab === 0) {
      resultAvg.textContent = ".000";
      resultTag.textContent = "At-bats required to calculate AVG";
      resultTag.className = "avg-result-tag";
      statPer1000.textContent = "—";
      clearScale();
      return;
    }

    var avg = hits / ab;
    var band = bandFor(avg);
    // Baseball notation: three decimals, leading zero dropped (.300)
    resultAvg.textContent = avg.toFixed(3).replace(/^0/, "");
    resultTag.textContent = bandLabel(band);
    resultTag.className = "avg-result-tag band-" + band;
    statPer1000.textContent = Math.round(avg * 1000).toLocaleString();
    scaleItems.forEach(function (li) {
      li.classList.toggle("active", li.getAttribute("data-band") === band);
    });
  }

  function clearResults() {
    resultAvg.textContent = ".000";
    resultTag.textContent = "Enter hits and at-bats";
    resultTag.className = "avg-result-tag";
    statHits.textContent = "—";
    statAb.textContent = "—";
    statPer1000.textContent = "—";
    statFormula.textContent = "H ÷ AB";
    clearScale();
  }

  function recalc() {
    inputHits.classList.remove("err");
    inputAb.classList.remove("err");

    var h = parseCount(inputHits);
    var a = parseCount(inputAb);
    var bad = false;

    if (!h.empty && h.value < 0) { inputHits.classList.add("err"); bad = true; }
    if (!a.empty && a.value < 0) { inputAb.classList.add("err"); bad = true; }

    if (!h.empty && !a.empty && h.value >= 0 && a.value >= 0 && h.value > a.value) {
      inputHits.classList.add("err");
      inputAb.classList.add("err");
      bad = true;
      inputHint.textContent = "Hits can't exceed at-bats — check the numbers.";
    } else {
      inputHint.textContent = DEFAULT_HINT;
    }

    if (bad) { clearResults(); return; }

    render(h.empty ? 0 : h.value, a.empty ? 0 : a.value);
  }

  /* ---------- Wiring ---------- */

  [inputHits, inputAb].forEach(function (inp) {
    inp.addEventListener("input", recalc);
  });

  btnCalc.addEventListener("click", recalc);

  btnReset.addEventListener("click", function () {
    inputHits.value = "";
    inputAb.value = "";
    playerName.value = "";
    periodSelect.value = "Season";
    inputHint.textContent = DEFAULT_HINT;
    clearResults();
    inputHits.focus();
  });

  playerName.addEventListener("input", function () {
    var name = playerName.value.trim();
    var period = periodSelect.value.toLowerCase();
    document.title = (name ? name + " " : "") + period + " batting average AVG | Baseball QuoteSpark";
  });
  periodSelect.addEventListener("change", function () {
    var name = playerName.value.trim();
    var period = periodSelect.value.toLowerCase();
    document.title = (name ? name + " " : "") + period + " batting average AVG | Baseball QuoteSpark";
  });

  recalc();
})();
