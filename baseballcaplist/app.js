/* ==========================================================================
   CapFinder — app.js
   Vanilla ES6+ shopping compass: weighted match scoring, autocomplete,
   side-by-side comparison, localStorage + URL persistence.
   ========================================================================== */
"use strict";

/* --------------------------------------------------------------------------
   1. DATA MODEL
   -------------------------------------------------------------------------- */

// League / fit / edition option catalogs (order = display order)
const LEAGUES = ["MLB", "Minor League (MiLB)", "NCAA", "Negro Leagues", "International"];
const FITS = ["59FIFTY Fitted", "Unstructured Dad Hat", "Snapback", "Strapback", "Low-Profile Crown"];
const EDITIONS = ["On-Field Authentic", "Cooperstown Throwback", "Limited Side-Patch Exclusive", "Wool Flannel", "Corduroy"];
const PERKS = [
  { id: "sale", label: "On Sale" },
  { id: "ship", label: "Free Shipping" },
  { id: "loyalty", label: "Loyalty Rewards" },
];

const GROUP_LABELS = {
  league: "League",
  fit: "Fit & Crown",
  edition: "Edition & Material",
  perk: "Perks",
};

// strength scores are 0–10 per option; higher = stronger specialization
const RETAILERS = [
  {
    id: "lids", name: "Lids", url: "https://www.lids.com",
    tagline: "The mall staple with every team, every style, same-day local pickup.",
    priceTier: "$$", freeShippingThreshold: 99, hasLoyaltyRewards: true,
    activePromo: "Free shipping on orders $99+",
    stockReliabilityScore: 9,
    strengths: {
      leagues:   { MLB: 9, "Minor League (MiLB)": 8, NCAA: 8, "Negro Leagues": 2, International: 5 },
      fits:      { "59FIFTY Fitted": 9, "Unstructured Dad Hat": 9, Snapback: 8, Strapback: 7, "Low-Profile Crown": 6 },
      editions:  { "On-Field Authentic": 8, "Cooperstown Throwback": 7, "Limited Side-Patch Exclusive": 7, "Wool Flannel": 4, Corduroy: 3 },
    },
  },
  {
    id: "new-era", name: "New Era Cap", url: "https://www.neweracap.com",
    tagline: "The official MLB cap maker — where 59FIFTY was born.",
    priceTier: "$$", freeShippingThreshold: 75, hasLoyaltyRewards: true,
    activePromo: "Seasonal team cap sales up to 40% off",
    stockReliabilityScore: 10,
    strengths: {
      leagues:   { MLB: 10, "Minor League (MiLB)": 7, NCAA: 6, "Negro Leagues": 5, International: 6 },
      fits:      { "59FIFTY Fitted": 10, "Unstructured Dad Hat": 6, Snapback: 7, Strapback: 5, "Low-Profile Crown": 7 },
      editions:  { "On-Field Authentic": 10, "Cooperstown Throwback": 8, "Limited Side-Patch Exclusive": 9, "Wool Flannel": 3, Corduroy: 2 },
    },
  },
  {
    id: "mlb-shop", name: "MLB Shop", url: "https://www.mlbshop.com",
    tagline: "The league's own store — authentic on-field product and exclusives.",
    priceTier: "$$$", freeShippingThreshold: 150, hasLoyaltyRewards: true,
    activePromo: "MLB Rewards members earn points on every order",
    stockReliabilityScore: 10,
    strengths: {
      leagues:   { MLB: 10, "Minor League (MiLB)": 6, NCAA: 3, "Negro Leagues": 7, International: 4 },
      fits:      { "59FIFTY Fitted": 9, "Unstructured Dad Hat": 7, Snapback: 6, Strapback: 4, "Low-Profile Crown": 8 },
      editions:  { "On-Field Authentic": 10, "Cooperstown Throwback": 7, "Limited Side-Patch Exclusive": 10, "Wool Flannel": 4, Corduroy: 3 },
    },
  },
  {
    id: "hat-club", name: "Hat Club", url: "https://www.hatclub.com",
    tagline: "The headwear superstore — massive selection across every sport.",
    priceTier: "$", freeShippingThreshold: null, hasLoyaltyRewards: false,
    activePromo: "Frequent sitewide sales and clearance rack",
    stockReliabilityScore: 8,
    strengths: {
      leagues:   { MLB: 8, "Minor League (MiLB)": 7, NCAA: 7, "Negro Leagues": 3, International: 7 },
      fits:      { "59FIFTY Fitted": 7, "Unstructured Dad Hat": 9, Snapback: 8, Strapback: 6, "Low-Profile Crown": 6 },
      editions:  { "On-Field Authentic": 6, "Cooperstown Throwback": 6, "Limited Side-Patch Exclusive": 6, "Wool Flannel": 5, Corduroy: 5 },
    },
  },
  {
    id: "fanatics", name: "Fanatics", url: "https://www.fanatics.com",
    tagline: "Mega-retailer with huge inventory, fast shipping, and app deals.",
    priceTier: "$$", freeShippingThreshold: 35, hasLoyaltyRewards: true,
    activePromo: "Code WELCOME10 for 10% off first app order",
    stockReliabilityScore: 9,
    strengths: {
      leagues:   { MLB: 9, "Minor League (MiLB)": 7, NCAA: 8, "Negro Leagues": 4, International: 6 },
      fits:      { "59FIFTY Fitted": 8, "Unstructured Dad Hat": 8, Snapback: 8, Strapback: 6, "Low-Profile Crown": 6 },
      editions:  { "On-Field Authentic": 7, "Cooperstown Throwback": 6, "Limited Side-Patch Exclusive": 6, "Wool Flannel": 5, Corduroy: 5 },
    },
  },
  {
    id: "47-brand", name: "'47 Brand", url: "https://www.47brand.com",
    tagline: "Officially licensed caps for MLB, college, and international leagues.",
    priceTier: "$", freeShippingThreshold: 49, hasLoyaltyRewards: false,
    activePromo: "Kids and toddler caps often discounted",
    stockReliabilityScore: 8,
    strengths: {
      leagues:   { MLB: 8, "Minor League (MiLB)": 6, NCAA: 8, "Negro Leagues": 3, International: 8 },
      fits:      { "59FIFTY Fitted": 6, "Unstructured Dad Hat": 8, Snapback: 7, Strapback: 6, "Low-Profile Crown": 7 },
      editions:  { "On-Field Authentic": 5, "Cooperstown Throwback": 6, "Limited Side-Patch Exclusive": 5, "Wool Flannel": 4, Corduroy: 4 },
    },
  },
  {
    id: "mitchell-ness", name: "Mitchell & Ness", url: "https://www.mitchellandness.com",
    tagline: "Vintage throwbacks and throwback wool — the heritage collector's pick.",
    priceTier: "$$$", freeShippingThreshold: 99, hasLoyaltyRewards: true,
    activePromo: "New throwback drops sell out fast — join the list",
    stockReliabilityScore: 7,
    strengths: {
      leagues:   { MLB: 7, "Minor League (MiLB)": 4, NCAA: 2, "Negro Leagues": 9, International: 3 },
      fits:      { "59FIFTY Fitted": 6, "Unstructured Dad Hat": 6, Snapback: 4, Strapback: 3, "Low-Profile Crown": 5 },
      editions:  { "On-Field Authentic": 8, "Cooperstown Throwback": 10, "Limited Side-Patch Exclusive": 8, "Wool Flannel": 10, Corduroy: 7 },
    },
  },
  {
    id: "topperzstore", name: "Topperzstore USA", url: "https://www.topperzstore.com",
    tagline: "Retro-inspired wool and corduroy caps with serious vintage flair.",
    priceTier: "$$", freeShippingThreshold: 75, hasLoyaltyRewards: false,
    activePromo: "Free returns within 30 days",
    stockReliabilityScore: 6,
    strengths: {
      leagues:   { MLB: 6, "Minor League (MiLB)": 4, NCAA: 3, "Negro Leagues": 7, International: 5 },
      fits:      { "59FIFTY Fitted": 4, "Unstructured Dad Hat": 6, Snapback: 3, Strapback: 4, "Low-Profile Crown": 4 },
      editions:  { "On-Field Authentic": 4, "Cooperstown Throwback": 9, "Limited Side-Patch Exclusive": 6, "Wool Flannel": 10, Corduroy: 9 },
    },
  },
  {
    id: "ebbetts", name: "Ebbets Field Flannels", url: "https://www.ebbets.com",
    tagline: "Classic wool flannel and corduroy — old-school ballpark style.",
    priceTier: "$$", freeShippingThreshold: 60, hasLoyaltyRewards: false,
    activePromo: "Bundle deals on flannel + cap combos",
    stockReliabilityScore: 6,
    strengths: {
      leagues:   { MLB: 6, "Minor League (MiLB)": 5, NCAA: 3, "Negro Leagues": 8, International: 4 },
      fits:      { "59FIFTY Fitted": 4, "Unstructured Dad Hat": 7, Snapback: 3, Strapback: 4, "Low-Profile Crown": 5 },
      editions:  { "On-Field Authentic": 3, "Cooperstown Throwback": 9, "Limited Side-Patch Exclusive": 5, "Wool Flannel": 10, Corduroy: 9 },
    },
  },
  {
    id: "pro-image", name: "Pro Image Sports", url: "https://www.proimagesports.com",
    tagline: "Licensed sports apparel giant — deep team inventory, outlet pricing.",
    priceTier: "$", freeShippingThreshold: 45, hasLoyaltyRewards: true,
    activePromo: "Outlet section up to 60% off past-season caps",
    stockReliabilityScore: 7,
    strengths: {
      leagues:   { MLB: 8, "Minor League (MiLB)": 6, NCAA: 7, "Negro Leagues": 3, International: 5 },
      fits:      { "59FIFTY Fitted": 7, "Unstructured Dad Hat": 8, Snapback: 8, Strapback: 6, "Low-Profile Crown": 6 },
      editions:  { "On-Field Authentic": 5, "Cooperstown Throwback": 5, "Limited Side-Patch Exclusive": 5, "Wool Flannel": 4, Corduroy: 4 },
    },
  },
];

/* --------------------------------------------------------------------------
   2. AUTOCOMPLETE INDEX
   Maps free-text queries → filter actions. `kind` drives the suggestion chip.
   -------------------------------------------------------------------------- */

const SUGGESTIONS = [
  // Team names → MLB league (sample of popular clubs)
  ...["Yankees", "Dodgers", "Red Sox", "Cubs", "Astros", "Braves", "Mets", "Phillies",
      "Giants", "Cardinals", "Rangers", "Mariners", "Orioles", "Padres", "Royals",
      "Brewers", "Guardians", "Rays", "Twins", "Angels"].map((t) => ({
    label: `${t} cap`, kind: "team", group: "league", value: "MLB", keywords: t.toLowerCase(),
  })),
  // College / amateur
  { label: "College baseball caps", kind: "team", group: "league", value: "NCAA", keywords: "ncaa college cws omaha" },
  { label: "Minor league caps", kind: "team", group: "league", value: "Minor League (MiLB)", keywords: "milb minor league affiliate" },
  { label: "Negro Leagues heritage caps", kind: "team", group: "league", value: "Negro Leagues", keywords: "negro leagues heritage negro league baseball" },
  // Fit styles
  { label: "59FIFTY fitted", kind: "style", group: "fit", value: "59FIFTY Fitted", keywords: "59fifty fitted new era fitted snapback flat" },
  { label: "Unstructured dad hat", kind: "style", group: "fit", value: "Unstructured Dad Hat", keywords: "dad hat unstructured casual" },
  { label: "Snapback", kind: "style", group: "fit", value: "Snapback", keywords: "snapback adjustable" },
  { label: "Strapback", kind: "style", group: "fit", value: "Strapback", keywords: "strapback" },
  { label: "Low-profile crown", kind: "style", group: "fit", value: "Low-Profile Crown", keywords: "low profile crown fitted low crown" },
  // Editions / materials
  { label: "On-field authentic", kind: "style", group: "edition", value: "On-Field Authentic", keywords: "authentic on field on-field mlb authentic" },
  { label: "Cooperstown throwback", kind: "style", group: "edition", value: "Cooperstown Throwback", keywords: "cooperstown throwback throwback retro vintage" },
  { label: "Limited side-patch exclusive", kind: "style", group: "edition", value: "Limited Side-Patch Exclusive", keywords: "side patch exclusive limited patch mlb patch" },
  { label: "Wool flannel", kind: "style", group: "edition", value: "Wool Flannel", keywords: "wool flannel wool cap" },
  { label: "Corduroy", kind: "style", group: "edition", value: "Corduroy", keywords: "corduroy cord" },
  // Perks
  { label: "On sale caps", kind: "perk", group: "perk", value: "sale", keywords: "sale discount cheap deal promo" },
  { label: "Free shipping", kind: "perk", group: "perk", value: "ship", keywords: "free shipping" },
  { label: "Loyalty rewards", kind: "perk", group: "perk", value: "loyalty", keywords: "loyalty rewards points rewards program" },
  // Store names
  ...RETAILERS.map((r) => ({
    label: r.name, kind: "store", retailerId: r.id, keywords: `${r.name} ${r.name.toLowerCase()}`,
  })),
];

const PRESETS = {
  "side-patch": { league: ["MLB"], fit: ["59FIFTY Fitted"], edition: ["Limited Side-Patch Exclusive"], perk: [] },
  "dad-hat":    { league: [], fit: ["Unstructured Dad Hat"], edition: ["Wool Flannel"], perk: ["sale"] },
  "wool":       { league: ["Negro Leagues"], fit: ["Unstructured Dad Hat"], edition: ["Wool Flannel", "Cooperstown Throwback"], perk: [] },
};

/* --------------------------------------------------------------------------
   3. STATE + PERSISTENCE
   -------------------------------------------------------------------------- */

const STORE_KEY = "capfinder-filters-v1";
const PRICE_ORDER = { $: 1, $$: 2, $$$: 3 };

const state = {
  league: new Set(),
  fit: new Set(),
  edition: new Set(),
  perk: new Set(),
  query: "",
  sort: "match",
  compare: new Set(),
};

function stateToParams() {
  const p = new URLSearchParams();
  for (const g of ["league", "fit", "edition", "perk"]) {
    if (state[g].size) p.set(g[0], [...state[g]].join(","));
  }
  if (state.query) p.set("q", state.query);
  if (state.sort !== "match") p.set("sort", state.sort);
  return p;
}

function stateFromParams(params) {
  const st = { league: new Set(), fit: new Set(), edition: new Set(), perk: new Set(), query: "", sort: "match" };
  const map = { l: "league", f: "fit", e: "edition", p: "perk" };
  for (const [param, group] of Object.entries(map)) {
    const raw = params.get(param);
    if (!raw) continue;
    const valid = group === "perk" ? PERKS.map((x) => x.id) : group === "league" ? LEAGUES : group === "fit" ? FITS : EDITIONS;
    raw.split(",").forEach((v) => { if (valid.includes(v)) st[group].add(v); });
  }
  const q = params.get("q"); if (q) st.query = q.slice(0, 80);
  const s = params.get("sort"); if (["match", "name", "price", "reliability"].includes(s)) st.sort = s;
  return st;
}

function stateFromStorage() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return {
      league: new Set(obj.league || []), fit: new Set(obj.fit || []),
      edition: new Set(obj.edition || []), perk: new Set(obj.perk || []),
      query: obj.query || "", sort: obj.sort || "match",
    };
  } catch { return null; }
}

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      league: [...state.league], fit: [...state.fit],
      edition: [...state.edition], perk: [...state.perk],
      query: state.query, sort: state.sort,
    }));
  } catch { /* storage unavailable — URL params still work */ }
  const params = stateToParams();
  const qs = params.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

/* --------------------------------------------------------------------------
   4. SCORING ENGINE
   -------------------------------------------------------------------------- */

const GROUP_WEIGHTS = { league: 0.34, fit: 0.30, edition: 0.22, perk: 0.14 };
// State group names → retailer.strengths keys (plural in the data model)
const STRENGTH_KEY = { league: "leagues", fit: "fits", edition: "editions" };

function perkSatisfied(retailer, perkId) {
  if (perkId === "sale") return Boolean(retailer.activePromo);
  if (perkId === "ship") return retailer.freeShippingThreshold != null;
  if (perkId === "loyalty") return retailer.hasLoyaltyRewards;
  return false;
}

// Average strength for a group: selected options only, or whole catalog if none selected
function groupScore(retailer, group) {
  const sel = state[group];
  const strengths = retailer.strengths[STRENGTH_KEY[group]];
  if (!strengths) return null; // perk handled separately
  const values = sel.size ? [...sel] : Object.keys(strengths);
  const avg = values.reduce((sum, v) => sum + (strengths[v] || 0), 0) / values.length;
  return Math.round((avg / 10) * 100);
}

function perkScore(retailer) {
  if (!state.perk.size) {
    // No perk filter: baseline = how many perks the store offers
    const offered = [retailer.activePromo, retailer.freeShippingThreshold != null, retailer.hasLoyaltyRewards].filter(Boolean).length;
    return Math.round((offered / 3) * 100);
  }
  const hits = [...state.perk].filter((p) => perkSatisfied(retailer, p)).length;
  return Math.round((hits / state.perk.size) * 100);
}

function computeScore(retailer) {
  const parts = [
    { w: GROUP_WEIGHTS.league, s: groupScore(retailer, "league") },
    { w: GROUP_WEIGHTS.fit, s: groupScore(retailer, "fit") },
    { w: GROUP_WEIGHTS.edition, s: groupScore(retailer, "edition") },
    { w: GROUP_WEIGHTS.perk, s: perkScore(retailer) },
  ];
  const totalW = parts.reduce((a, p) => a + p.w, 0);
  return Math.round(parts.reduce((a, p) => a + p.w * p.s, 0) / totalW);
}

// Build human-readable "Why It's a Match" reasons from active selections
function matchReasons(retailer, score) {
  const reasons = [];
  const groups = [
    ["league", LEAGUES], ["fit", FITS], ["edition", EDITIONS],
  ];
  for (const [group, options] of groups) {
    const strengths = retailer.strengths[STRENGTH_KEY[group]] || {};
    for (const opt of state[group]) {
      const s = strengths[opt] || 0;
      if (s >= 8) reasons.push({ text: `Top pick for ${GROUP_LABELS[group]}: ${opt}`, pts: s });
      else if (s >= 6) reasons.push({ text: `Carries ${opt}`, pts: s });
    }
  }
  for (const p of state.perk) {
    if (perkSatisfied(retailer, p)) {
      reasons.push({ text: PERKS.find((x) => x.id === p).label + " included", pts: 8 });
    }
  }
  reasons.sort((a, b) => b.pts - a.pts);
  const top = reasons.slice(0, 4).map((r) => r.text);
  if (!top.length) {
    top.push(score >= 70 ? "Broad catalog coverage across your picks" : "Decent coverage — worth a look");
  }
  return top;
}

/* --------------------------------------------------------------------------
   5. RENDERING
   -------------------------------------------------------------------------- */

const gridEl = document.getElementById("cf-grid");
const emptyEl = document.getElementById("cf-empty");
const countEl = document.getElementById("cf-results-count");
const compareBar = document.getElementById("cf-compare-bar");
const compareLabel = document.getElementById("cf-compare-label");
const compareOpenBtn = document.getElementById("cf-compare-open");

function matchesQuery(retailer) {
  if (!state.query) return true;
  const q = state.query.toLowerCase();
  return (retailer.name + " " + retailer.tagline + " " + retailer.url).toLowerCase().includes(q);
}

function renderPills() {
  // Build pills inside each fieldset
  document.querySelectorAll(".cf-group").forEach((fieldset) => {
    const group = fieldset.dataset.group;
    const wrap = fieldset.querySelector(".cf-pills");
    wrap.innerHTML = "";
    const options = group === "perk" ? PERKS.map((p) => ({ id: p.id, label: p.label })) : null;
    const list = group === "perk" ? options : (group === "league" ? LEAGUES : group === "fit" ? FITS : EDITIONS)
      .map((v) => ({ id: v, label: v }));
    for (const opt of list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cf-pill";
      btn.textContent = opt.label;
      btn.setAttribute("aria-pressed", state[group].has(opt.id) ? "true" : "false");
      btn.addEventListener("click", () => toggleFilter(group, opt.id));
      wrap.appendChild(btn);
    }
  });
}

function toggleFilter(group, value) {
  if (state[group].has(value)) state[group].delete(value);
  else state[group].add(value);
  persist(); renderAll();
}

function renderCards() {
  const scored = RETAILERS
    .map((r) => { const score = computeScore(r); return { r, score, reasons: matchReasons(r, score) }; })
    .filter(({ r }) => matchesQuery(r))
    .sort((a, b) => {
      switch (state.sort) {
        case "name": return a.r.name.localeCompare(b.r.name);
        case "price": return PRICE_ORDER[a.r.priceTier] - PRICE_ORDER[b.r.priceTier];
        case "reliability": return b.r.stockReliabilityScore - a.r.stockReliabilityScore;
        default: return b.score - a.score;
      }
    });

  gridEl.innerHTML = "";
  emptyEl.hidden = scored.length > 0;
  countEl.textContent = scored.length === RETAILERS.length
    ? `Showing all ${RETAILERS.length} retailers`
    : `Showing ${scored.length} of ${RETAILERS.length} retailers`;

  for (const { r, score, reasons } of scored) {
    const card = document.createElement("article");
    card.className = "cf-card";

    const badges = [
      `<span class="cf-badge price">${r.priceTier}</span>`,
      r.activePromo ? `<span class="cf-badge promo">${escapeHtml(r.activePromo)}</span>` : "",
      r.freeShippingThreshold != null ? `<span class="cf-badge ship">Free ship $${r.freeShippingThreshold}+</span>` : "",
      r.hasLoyaltyRewards ? `<span class="cf-badge loyalty">Loyalty rewards</span>` : "",
    ].join("");

    const dots = Array.from({ length: 10 }, (_, i) =>
      `<i class="${i < r.stockReliabilityScore ? "on" : ""}"></i>`).join("");

    const checked = state.compare.has(r.id);
    const compareDisabled = !checked && state.compare.size >= 3;

    card.innerHTML = `
      <div class="cf-card-top">
        <div>
          <h3 class="cf-card-name">${escapeHtml(r.name)}</h3>
          <p class="cf-card-tagline">${escapeHtml(r.tagline)}</p>
        </div>
      </div>
      <div class="cf-badges">${badges}</div>
      <div class="cf-match" aria-label="Match score ${score} percent">
        <div class="cf-match-ring" style="--pct:${score}">
          <span class="cf-match-val">${score}%</span>
        </div>
        <div>
          <div class="cf-match-label">Match score</div>
          <div class="cf-reliability">Stock reliability <span class="cf-dots">${dots}</span> ${r.stockReliabilityScore}/10</div>
        </div>
      </div>
      <div class="cf-why"><strong>Why it's a match</strong><ul>${reasons.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
      <div class="cf-card-foot">
        <label class="cf-compare-check">
          <input type="checkbox" data-compare="${r.id}" ${checked ? "checked" : ""} ${compareDisabled ? "disabled" : ""} />
          Compare
        </label>
        <a class="cf-visit" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Visit →</a>
      </div>`;

    card.querySelector("[data-compare]").addEventListener("change", (e) => {
      if (e.target.checked) {
        if (state.compare.size >= 3) { e.target.checked = false; return; }
        state.compare.add(r.id);
      } else state.compare.delete(r.id);
      renderCards(); renderCompareBar();
    });
    gridEl.appendChild(card);
  }
}

function renderCompareBar() {
  const n = state.compare.size;
  compareBar.hidden = n === 0;
  compareLabel.textContent = `${n} of 3 selected`;
  compareOpenBtn.disabled = n === 0;
  compareOpenBtn.textContent = n > 0 ? `Compare Retailers (${n})` : "Compare Retailers";
}

/* ------------------------- Compare modal ------------------------- */

const modalEl = document.getElementById("cf-compare-modal");
const theadEl = document.getElementById("cf-compare-thead");
const tbodyEl = document.getElementById("cf-compare-tbody");

function topStrengths(retailer, group, n = 3) {
  return Object.entries(retailer.strengths[group])
    .sort((a, b) => b[1] - a[1]).slice(0, n)
    .map(([k]) => k);
}

function openCompare() {
  const picks = RETAILERS.filter((r) => state.compare.has(r.id));
  if (!picks.length) return;
  theadEl.innerHTML = `<tr><th scope="col">Attribute</th>${picks.map((r) => `<th scope="col">${escapeHtml(r.name)}</th>`).join("")}</tr>`;

  const rows = [];
  rows.push(["Price tier", (r) => `<span class="cf-badge price">${r.priceTier}</span>`]);
  rows.push(["Active promo", (r) => r.activePromo ? escapeHtml(r.activePromo) : "—"]);
  rows.push(["Free shipping", (r) => r.freeShippingThreshold != null ? `Orders $${r.freeShippingThreshold}+` : "No free-shipping threshold"]);
  rows.push(["Loyalty rewards", (r) => r.hasLoyaltyRewards ? "Yes" : "No"]);
  rows.push(["Stock reliability", (r) => `<span class="cf-match-mini">${r.stockReliabilityScore}/10</span>`]);
  rows.push(["Match score (current filters)", (r) => `<span class="cf-match-mini">${computeScore(r)}%</span>`]);
  rows.push(["Top leagues", (r) => topStrengths(r, "leagues").map(escapeHtml).join(", ")]);
  rows.push(["Top fits & crowns", (r) => topStrengths(r, "fits").join(", ")]);
  rows.push(["Top editions", (r) => topStrengths(r, "editions").join(", ")]);

  tbodyEl.innerHTML = rows.map(([label, fn]) =>
    `<tr><th scope="row">${label}</th>${picks.map((r) => `<td>${fn(r)}</td>`).join("")}</tr>`).join("");

  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("cf-compare-close").focus();
}

function closeCompare() {
  modalEl.hidden = true;
  document.body.style.overflow = "";
  compareOpenBtn.focus();
}

/* ------------------------- Autocomplete ------------------------- */

const searchInput = document.getElementById("cf-search");
const suggestionsEl = document.getElementById("cf-suggestions");
const searchClearBtn = document.getElementById("cf-search-clear");
let activeSuggestion = -1;
let currentSuggestions = [];

function getSuggestions(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const out = [];
  for (const s of SUGGESTIONS) {
    const hay = `${s.label} ${s.keywords}`.toLowerCase();
    if (hay.includes(q)) out.push(s);
    if (out.length >= 8) break;
  }
  return out;
}

function renderSuggestions() {
  const q = searchInput.value;
  searchClearBtn.hidden = !q;
  currentSuggestions = getSuggestions(q);
  activeSuggestion = -1;
  suggestionsEl.innerHTML = "";
  suggestionsEl.hidden = currentSuggestions.length === 0;
  searchInput.setAttribute("aria-expanded", String(!suggestionsEl.hidden));

  currentSuggestions.forEach((s, i) => {
    const li = document.createElement("li");
    li.setAttribute("role", "option");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cf-suggestion";
    btn.id = `cf-sug-${i}`;
    const kindLabel = s.kind === "store" ? "Store" : s.kind === "team" ? "Team / League" : "Style";
    btn.innerHTML = `<span class="sug-label">${escapeHtml(s.label)}</span><span class="sug-kind ${s.kind}">${kindLabel}</span>`;
    btn.addEventListener("mousedown", (e) => { e.preventDefault(); applySuggestion(s); });
    li.appendChild(btn);
    suggestionsEl.appendChild(li);
  });
}

function applySuggestion(s) {
  if (s.retailerId) {
    // Store pick: filter the grid by store name/tagline
    state.query = RETAILERS.find((r) => r.id === s.retailerId).name;
    searchInput.value = state.query;
  } else if (s.group) {
    state[s.group].add(s.value);
  }
  suggestionsEl.hidden = true;
  persist(); renderAll();
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value.trim();
  persist();
  renderSuggestions();
  renderCards(); renderCompareBar();
});
searchInput.addEventListener("focus", renderSuggestions);
searchInput.addEventListener("blur", () => setTimeout(() => { suggestionsEl.hidden = true; }, 150));
searchClearBtn.addEventListener("click", () => {
  searchInput.value = ""; state.query = "";
  persist(); renderSuggestions(); renderAll(); searchInput.focus();
});

searchInput.addEventListener("keydown", (e) => {
  if (suggestionsEl.hidden) return;
  const items = [...suggestionsEl.querySelectorAll(".cf-suggestion")];
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    activeSuggestion = e.key === "ArrowDown"
      ? Math.min(activeSuggestion + 1, items.length - 1)
      : Math.max(activeSuggestion - 1, 0);
    items.forEach((el, i) => el.classList.toggle("active", i === activeSuggestion));
    items[activeSuggestion]?.scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter" && activeSuggestion >= 0 && currentSuggestions[activeSuggestion]) {
    e.preventDefault();
    applySuggestion(currentSuggestions[activeSuggestion]);
  } else if (e.key === "Escape") {
    suggestionsEl.hidden = true;
  }
});

/* ------------------------- Filters UI wiring ------------------------- */

const filtersEl = document.getElementById("cf-filters");
const filtersToggle = document.getElementById("cf-filters-toggle");
const activeCountEl = document.getElementById("cf-active-count");
const sortEl = document.getElementById("cf-sort");

document.getElementById("cf-reset").addEventListener("click", () => {
  state.league.clear(); state.fit.clear(); state.edition.clear(); state.perk.clear();
  state.query = ""; searchInput.value = "";
  persist(); renderAll();
});

filtersToggle.addEventListener("click", () => {
  const open = filtersEl.classList.toggle("open");
  filtersToggle.setAttribute("aria-expanded", String(open));
});

sortEl.addEventListener("change", () => { state.sort = sortEl.value; persist(); renderCards(); });

document.querySelectorAll(".cf-preset").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = PRESETS[btn.dataset.preset];
    const active = btn.getAttribute("aria-pressed") === "true";
    state.league = new Set(active ? [] : preset.league);
    state.fit = new Set(active ? [] : preset.fit);
    state.edition = new Set(active ? [] : preset.edition);
    state.perk = new Set(active ? [] : preset.perk);
    persist(); renderAll();
  });
});

compareOpenBtn.addEventListener("click", openCompare);
document.getElementById("cf-compare-close").addEventListener("click", closeCompare);
modalEl.addEventListener("click", (e) => { if (e.target === modalEl) closeCompare(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modalEl.hidden) closeCompare(); });

function activeFilterCount() {
  return state.league.size + state.fit.size + state.edition.size + state.perk.size;
}

function updatePresetStates() {
  document.querySelectorAll(".cf-preset").forEach((btn) => {
    const p = PRESETS[btn.dataset.preset];
    const same = ["league", "fit", "edition", "perk"].every((g) =>
      state[g].size === p[g].length && p[g].every((v) => state[g].has(v)));
    btn.setAttribute("aria-pressed", String(same));
  });
}

function renderAll() {
  renderPills();
  renderCards();
  renderCompareBar();
  updatePresetStates();
  const n = activeFilterCount();
  activeCountEl.hidden = n === 0;
  activeCountEl.textContent = n;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

/* --------------------------------------------------------------------------
   6. INIT — restore state: URL params win, then localStorage, then defaults
   -------------------------------------------------------------------------- */

(function init() {
  const params = new URLSearchParams(location.search);
  const hasParams = [...params.keys()].length > 0;
  const saved = hasParams ? stateFromParams(params) : stateFromStorage();

  if (saved) {
    state.league = saved.league; state.fit = saved.fit;
    state.edition = saved.edition; state.perk = saved.perk;
    state.query = saved.query || "";
    state.sort = saved.sort || "match";
  }
  searchInput.value = state.query;
  sortEl.value = state.sort;
  renderAll();
})();
