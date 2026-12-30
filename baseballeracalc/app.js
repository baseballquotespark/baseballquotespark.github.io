/* ==========================================================================
   ERA Calculator — app.js
   ERA = earned runs × 9 ÷ innings pitched  (= 27 × ER ÷ outs)
   Innings use baseball notation: 5.2 = 5⅔ (digit after decimal = outs 0–2)
   ========================================================================== */
"use strict";

(function () {
  /* ---------- DOM refs ---------- */
  var gameRowsEl = document.getElementById("game-rows");
  var btnAddGame = document.getElementById("btn-add-game");
  var tabLog = document.getElementById("tab-log");
  var tabTotals = document.getElementById("tab-totals");
  var modeLog = document.getElementById("mode-log");
  var modeTotals = document.getElementById("mode-totals");
  var totalEr = document.getElementById("total-er");
  var totalIp = document.getElementById("total-ip");
  var totalsHint = document.getElementById("totals-hint");
  var btnCalc = document.getElementById("btn-calculate");
  var btnReset = document.getElementById("btn-reset");
  var pitcherName = document.getElementById("pitcher-name");
  var seasonLabel = document.getElementById("season-label");
  var resultEra = document.getElementById("result-era");
  var resultTag = document.getElementById("result-tag");
  var statEr = document.getElementById("stat-er");
  var statIp = document.getElementById("stat-ip");
  var statOuts = document.getElementById("stat-outs");
  var statGames = document.getElementById("stat-games");
  var scaleItems = document.querySelectorAll("#era-scale li");
  var logWrap = document.getElementById("game-log-table-wrap");
  var logBody = document.getElementById("game-log-body");

  var mode = "log";

  /* ---------- Helpers ---------- */

  // Parse baseball innings notation → outs recorded.
  // "5" / "5.0" → 15 outs, "5.1" → 16, "5.2" → 17. Returns -1 if invalid.
  function ipToOuts(raw) {
    var s = String(raw).trim();
    if (!s) return 0; // blank row = no outing
    if (!/^\d+(\.\d)?$/.test(s)) return -1;
    var parts = s.split(".");
    var whole = parseInt(parts[0], 10);
    var frac = parts.length === 2 ? parseInt(parts[1], 10) : 0;
    if (frac > 2) return -1; // 5.3+ is not valid baseball notation
    return whole * 3 + frac;
  }

  function outsToIp(outs) {
    var whole = Math.floor(outs / 3);
    var rem = outs % 3;
    return rem === 0 ? String(whole) + ".0" : String(whole) + "." + rem;
  }

  function formatIp(outs) {
    var whole = Math.floor(outs / 3);
    var rem = outs % 3;
    var fracStr = rem === 1 ? "⅓" : rem === 2 ? "⅔" : "";
    return whole + fracStr;
  }

  function eraFrom(earnedRuns, outs) {
    if (outs <= 0) return null;
    return (27 * earnedRuns) / outs;
  }

  // Performance band per the reference scale
  function bandFor(era) {
    if (era < 1.8) return "elite";
    if (era < 3.2) return "excellent";
    if (era < 4.5) return "good";
    if (era < 6.0) return "below";
    return "poor";
  }

  function bandLabel(band) {
    return { elite: "Elite", excellent: "Excellent", good: "Good", below: "Below Average", poor: "Poor" }[band];
  }

  /* ---------- Game log rows ---------- */

  function addGameRow(erVal, ipVal) {
    var row = document.createElement("div");
    row.className = "era-game-row";
    var numRows = gameRowsEl.querySelectorAll(".era-game-row").length + 1;
    row.innerHTML =
      '<span class="g-num">' + numRows + "</span>" +
      '<input type="number" class="g-er" min="0" step="1" inputmode="numeric" placeholder="ER" aria-label="Earned runs game ' + numRows + '" />' +
      '<input type="text" class="g-ip" inputmode="decimal" placeholder="IP (e.g. 5.2)" aria-label="Innings pitched game ' + numRows + '" />' +
      '<button type="button" class="era-row-del" aria-label="Remove game ' + numRows + '">×</button>';
    if (erVal !== undefined && erVal !== "") row.querySelector(".g-er").value = erVal;
    if (ipVal !== undefined && ipVal !== "") row.querySelector(".g-ip").value = ipVal;
    row.querySelector(".era-row-del").addEventListener("click", function () {
      var rows = gameRowsEl.querySelectorAll(".era-game-row");
      if (rows.length > 1) row.remove();
      else { row.querySelector(".g-er").value = ""; row.querySelector(".g-ip").value = ""; }
      renumberRows();
      recalc();
    });
    row.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", recalc);
    });
    gameRowsEl.appendChild(row);
    return row;
  }

  function renumberRows() {
    gameRowsEl.querySelectorAll(".era-game-row .g-num").forEach(function (el, i) {
      el.textContent = i + 1;
    });
  }

  function collectGames() {
    var games = [];
    var hasError = false;
    gameRowsEl.querySelectorAll(".era-game-row").forEach(function (row) {
      var erRaw = row.querySelector(".g-er").value.trim();
      var ipRaw = row.querySelector(".g-ip").value.trim();
      var erInput = row.querySelector(".g-er");
      var ipInput = row.querySelector(".g-ip");
      erInput.classList.remove("err");
      ipInput.classList.remove("err");

      if (!erRaw && !ipRaw) return; // untouched row

      var er = erRaw === "" ? 0 : parseInt(erRaw, 10);
      var outs = ipToOuts(ipRaw);

      if (isNaN(er) || er < 0 || outs < 0) {
        erInput.classList.toggle("err", isNaN(er) || er < 0);
        ipInput.classList.toggle("err", outs < 0);
        hasError = true;
        games.push({ er: isNaN(er) ? 0 : er, outs: Math.max(outs, 0), valid: false });
        return;
      }
      games.push({ er: er, outs: outs, valid: true });
    });
    return { games: games, hasError: hasError };
  }

  /* ---------- Rendering ---------- */

  function renderResults(earnedRuns, outs, gamesCount, gameEras) {
    statEr.textContent = earnedRuns;
    statIp.textContent = formatIp(outs);
    statOuts.textContent = outs;
    statGames.textContent = gamesCount;

    if (outs <= 0) {
      resultEra.textContent = "—";
      resultTag.textContent = "Pitcher has recorded no outs yet";
      resultTag.className = "era-result-tag";
      clearScale();
      return;
    }

    var era = eraFrom(earnedRuns, outs);
    var rounded = era.toFixed(2);
    var band = bandFor(era);
    resultEra.textContent = rounded;
    resultTag.textContent = bandLabel(band) + " ERA";
    resultTag.className = "era-result-tag band-" + band;
    highlightScale(band);

    // Running ERA table (game log mode only)
    if (mode === "log" && gameEras && gameEras.length) {
      logWrap.hidden = false;
      logBody.innerHTML = "";
      var cumEr = 0, cumOuts = 0;
      gameEras.forEach(function (g, i) {
        cumEr += g.er; cumOuts += g.outs;
        var tr = document.createElement("tr");
        if (!g.valid) tr.className = "invalid";
        var runEra = cumOuts > 0 ? (27 * cumEr / cumOuts).toFixed(2) : "—";
        tr.innerHTML =
          "<td>" + (i + 1) + "</td>" +
          "<td class='num'>" + (g.erRaw !== undefined ? g.erRaw : g.er) + "</td>" +
          "<td class='num'>" + g.ipRaw + "</td>" +
          "<td class='num'>" + runEra + "</td>" +
          "<td></td>";
        logBody.appendChild(tr);
      });
    } else {
      logWrap.hidden = true;
    }
  }

  function clearResults() {
    resultEra.textContent = "—";
    resultTag.textContent = "Enter game data to calculate";
    resultTag.className = "era-result-tag";
    statEr.textContent = "—"; statIp.textContent = "—"; statOuts.textContent = "—"; statGames.textContent = "—";
    clearScale();
    logWrap.hidden = true;
    logBody.innerHTML = "";
  }

  function clearScale() {
    scaleItems.forEach(function (li) { li.classList.remove("active"); });
  }

  function highlightScale(band) {
    scaleItems.forEach(function (li) {
      li.classList.toggle("active", li.getAttribute("data-band") === band);
    });
  }

  function recalc() {
    if (mode === "log") {
      var collected = collectGames();
      var validGames = collected.games.filter(function (g) { return g.valid && (g.er > 0 || g.outs > 0); });
      var totalErRuns = 0, totalOuts = 0;
      collected.games.forEach(function (g) { if (g.valid) { totalErRuns += g.er; totalOuts += g.outs; } });
      // Build per-game ERA rows matching entered rows
      var gameEras = [];
      gameRowsEl.querySelectorAll(".era-game-row").forEach(function (row, i) {
        var g = collected.games[i];
        if (!g) return;
        gameEras.push({
          er: g.er, outs: g.outs, valid: g.valid,
          erRaw: row.querySelector(".g-er").value.trim() || "0",
          ipRaw: row.querySelector(".g-ip").value.trim() || "—"
        });
      });
      renderResults(totalErRuns, totalOuts, validGames.length, gameEras);
    } else {
      // Totals mode
      totalEr.classList.remove("err");
      totalIp.classList.remove("err");
      var er = parseInt(totalEr.value, 10);
      var outs = ipToOuts(totalIp.value);
      var bad = false;
      if (totalEr.value.trim() !== "" && (isNaN(er) || er < 0)) { totalEr.classList.add("err"); bad = true; }
      if (totalIp.value.trim() !== "" && outs < 0) { totalIp.classList.add("err"); bad = true; }
      totalsHint.textContent = outs < 0 && totalIp.value.trim() !== ""
        ? "Invalid innings — use baseball notation (e.g., 5.2 = 5⅔). Digit after the dot must be 0, 1, or 2."
        : "Enter innings in baseball notation: whole innings plus outs (0–2). Example: 5.2 = 5⅔ innings.";
      if (bad) { clearResults(); return; }
      renderResults(isNaN(er) || er < 0 ? 0 : er, Math.max(outs, 0), 1, null);
      // In totals mode show games as 1 combined line
      if (outs > 0) statGames.textContent = "—";
    }
  }

  /* ---------- Mode tabs ---------- */

  function setMode(next) {
    mode = next;
    tabLog.classList.toggle("active", next === "log");
    tabTotals.classList.toggle("active", next === "totals");
    tabLog.setAttribute("aria-selected", String(next === "log"));
    tabTotals.setAttribute("aria-selected", String(next === "totals"));
    modeLog.hidden = next !== "log";
    modeTotals.hidden = next !== "totals";
    recalc();
  }

  tabLog.addEventListener("click", function () { setMode("log"); });
  tabTotals.addEventListener("click", function () { setMode("totals"); });

  /* ---------- Buttons ---------- */

  btnAddGame.addEventListener("click", function () {
    var row = addGameRow("", "");
    row.querySelector(".g-er").focus();
  });

  [totalEr, totalIp].forEach(function (inp) { inp.addEventListener("input", recalc); });

  btnCalc.addEventListener("click", recalc);

  btnReset.addEventListener("click", function () {
    gameRowsEl.innerHTML = "";
    addGameRow("", "");
    pitcherName.value = "";
    seasonLabel.value = "";
    totalEr.value = "0";
    totalIp.value = "";
    totalsHint.textContent = "Enter innings in baseball notation: whole innings plus outs (0–2). Example: 5.2 = 5⅔ innings.";
    setMode("log");
    clearResults();
  });

  /* ---------- Live updates for name/label ---------- */
  [pitcherName, seasonLabel].forEach(function (inp) {
    inp.addEventListener("input", function () {
      var name = pitcherName.value.trim();
      var label = seasonLabel.value.trim();
      document.title = (name || "Pitcher") + (label ? " — " + label : "") + " ERA | Baseball QuoteSpark";
    });
  });

  /* ---------- Init ---------- */
  addGameRow("", "");
  addGameRow("", "");
})();
