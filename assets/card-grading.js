(function () {
  const CASE_STUDIES = [
    {
      id: 1,
      category: "Junk Wax (1986–1994)",
      verdict: "Skip Grading",
      title: "400 Cards from 1984–1992 Scanned at $1,200 on an App",
      setup: "A collector scans a shoebox of late-1980s Topps, Donruss, and Fleer base cards on a phone app, which totals $3.00 per card into a $1,200 portfolio.",
      reality: "Phone apps often pull unverified active asking prices or minimum shipping floors ($0.99 + $1.99 shipping). Bulk 1986–1992 commons realistically sell as $5–$15 whole-box lots locally. Cherry-pick iconic Hall of Fame rookies (like 1984 Fleer Update or 1989 Upper Deck #1) and keep the rest ungraded.",
      redditLabel: "r/SportCardValue · Scanner App Totals",
      redditUrl: "https://www.reddit.com/r/SportCardValue/search/?q=scanner+app+junk+wax+worth&restrict_sr=1"
    },
    {
      id: 2,
      category: "Vintage (Pre-1980)",
      verdict: "Worth Grading",
      title: "1963 Pete Rose Rookie Found in an Inherited Box",
      setup: "An ungraded 1963 Topps #537 multi-player rookie Star Card turns up in a grandfather's cigar box with soft corners and 65/35 centering.",
      reality: "Iconic 1960s rookie cards are heavily counterfeited and frequently trimmed. Even in technical Good (2) to VG-EX (4) condition, slabbing with PSA or SGC authenticates the card stock and unlocks four-figure buyer confidence that raw eBay listings rarely achieve.",
      redditLabel: "r/baseballcards · 1963 Topps #537 Grading",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1963+Topps+Pete+Rose+grade&restrict_sr=1"
    },
    {
      id: 3,
      category: "Modern Parallels & Errors",
      verdict: "Skip Grading",
      title: "2026 Topps Wrong-Back Misprint",
      setup: "A collector pulls a flagship base card printed with a different player's bio and stats on the reverse and wonders if it is a rare '1/1 error' worth slabbing.",
      reality: "Modern uncut sheet flip-errors and miscuts are treated by major grading companies as factory printing defects rather than cataloged errors like the 1990 Topps Frank Thomas NNOF. Most sell raw to player or oddball collectors for $5–$25; grading fees erase any profit.",
      redditLabel: "r/baseballcards · Wrong Back Misprint Value",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=wrong+back+misprint+worth&restrict_sr=1"
    },
    {
      id: 4,
      category: "Modern Parallels & Errors",
      verdict: "Skip Grading",
      title: "1/1 Patch Auto With No Exact Sales Comps",
      setup: "A lucky hobby-box rip yields a 1/1 Superfractor or Platinum thick-stock patch autograph, and zero exact sold comps exist anywhere online.",
      reality: "You don't price a 1/1 in a vacuum—triangulate using sold /5 Red and /10 Gold autos of the same player (typically 2.2x–3.5x the /5 price) plus 1/1 sales of comparable tier stars. Thick 130pt+ patch cards rarely gem due to corner softness, and a 1/1 already owns total scarcity without needing a PSA 10 multiplier.",
      redditLabel: "r/baseballcards · Pricing 1/1 Superfractors",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=how+to+comp+1%2F1+patch+auto&restrict_sr=1"
    },
    {
      id: 5,
      category: "Junk Wax (1986–1994)",
      verdict: "Worth Grading",
      title: "1989 Upper Deck Ken Griffey Jr. Raw vs. PSA 10",
      setup: "A clean pack-pulled 1989 Upper Deck #1 rookie looks sharp to the naked eye, and the owner debates selling raw for ~$60 or chasing a $2,000+ PSA 10.",
      reality: "Over 100,000 copies have been graded by PSA, yet under 5% earn a Gem Mint 10 because graders scrutinize the diamond hologram on the reverse—any nick, flaking, or off-center stamp caps the grade at 8 or 9. Only submit if centered 50/50 with a flawless full hologram under 10x magnification.",
      redditLabel: "r/baseballcards · 1989 Upper Deck #1 Hologram",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1989+Upper+Deck+Griffey+hologram+PSA&restrict_sr=1"
    },
    {
      id: 6,
      category: "Inherited & Attic Lots",
      verdict: "Worth Grading",
      title: "1950s Shoebox Stars With Light Creases & Rounded Corners",
      setup: "An attic shoebox holds 1954–1958 Topps Hank Aaron, Willie Mays, and Roberto Clemente cards with honest wear and no modern sleeves.",
      reality: "Mid-1950s Hall of Famers carry strong collector demand in PSA/SGC 1.5 through 4. Place them carefully in fresh penny sleeves and Card Savers without attempting chemical cleaning; authenticating key stars adds immediate liquidity and protects heirs from underpricing.",
      redditLabel: "r/baseballcards · Inherited 1950s Topps Shoebox",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=inherited+1950s+Topps+box&restrict_sr=1"
    },
    {
      id: 7,
      category: "Inherited & Attic Lots",
      verdict: "Skip Grading",
      title: "3-Ring Binder Pages With Ring Dents & PVC Film Haze",
      setup: "Thirty years in a heavy D-ring album left subtle vertical indentation lines on the inner column of cards and a sticky vinyl residue.",
      reality: "Any binder ring indentation is automatically scored as a surface crease by graders, dropping an otherwise Mint-looking card straight to a PSA 4 or 5. Sell clean mid-tier cards raw with honest angled-light photos rather than paying $25+ per slab.",
      redditLabel: "r/SportCardValue · Binder Ring Dent Grading",
      redditUrl: "https://www.reddit.com/r/SportCardValue/search/?q=binder+dent+grading&restrict_sr=1"
    },
    {
      id: 8,
      category: "Inherited & Attic Lots",
      verdict: "Skip Grading",
      title: "1990–1992 Factory Sealed Sets Stored in a Humid Basement",
      setup: "Five shrink-wrapped Topps and Score complete factory sets from an uncle's basement feel heavy and rigid inside the box.",
      reality: "High-gloss UV coatings from the early 1990s 'brick' (fuse together) in damp storage. Opening bricked sets peels paper from card faces, ruining surface grades. Sell sealed sets intact with clear disclosure or check a test common before submitting anything.",
      redditLabel: "r/baseballcards · Bricked Factory Set",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=bricked+factory+set+1991&restrict_sr=1"
    },
    {
      id: 9,
      category: "Inherited & Attic Lots",
      verdict: "Worth Grading",
      title: "Inherited In-Person Autographed Hall of Fame Cards Without COAs",
      setup: "An album of 1960s–1970s cards signed in blue ballpoint at spring training has family stories attached, but zero paperwork.",
      reality: "Local shop 'certificates' carry little market weight, whereas PSA/DNA or Beckett Authentication (BAS) autograph encapsulation turns unverified family heirlooms into liquid collectibles. Choose 'Auto Auth Only' if the card itself has thumbtack or pocket wear.",
      redditLabel: "r/baseballcards · PSA DNA Inherited Autos",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=inherited+autographs+PSA+DNA&restrict_sr=1"
    },
    {
      id: 10,
      category: "Inherited & Attic Lots",
      verdict: "Skip Grading",
      title: "Estate Sale 'Unsearched' 5,000-Count Monster Box",
      setup: "An estate auction advertises a 5,000-count corrugated box topped with two 1978 stars on top of rows of unsorted late-1980s commons.",
      reality: "Experienced dealers call this 'salting'—placing two $5 vintage cards atop 4,990 common base cards already picked clean of rookies. Never assume bulk monster boxes hold gradeable gems; value unsorted white boxes at $10–$25 flat unless you inspect the interior rows.",
      redditLabel: "r/baseballcards · Estate Sale Unsearched Box",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=estate+sale+unsearched+box&restrict_sr=1"
    },
    {
      id: 11,
      category: "Junk Wax (1986–1994)",
      verdict: "Skip Grading",
      title: "1990 Donruss 'No Dot After INC' Myth",
      setup: "A seller sees $500 active eBay listings for 1990 Donruss cards missing the period after 'INC' on the copyright line and pulls 30 matching cards.",
      reality: "Missing periods after 'INC' on 1989–1991 Donruss cards are a routine printing-plate variation found on roughly half the print run—not a recognized scarce error. Verified sold comps on 130point sit around $0.25–$1.00; never pay grading fees on 'no dot' listings.",
      redditLabel: "r/SportCardValue · 1990 Donruss No Dot Myth",
      redditUrl: "https://www.reddit.com/r/SportCardValue/search/?q=1990+Donruss+no+dot+error&restrict_sr=1"
    },
    {
      id: 12,
      category: "Junk Wax (1986–1994)",
      verdict: "Worth Grading",
      title: "1989 Fleer #616 Billy Ripken Bat Knob Variations",
      setup: "Sorting an old 1989 Fleer cello box uncovers the famous unedited bat-knob version alongside a White Scribble correction.",
      reality: "Unlike fake 'no dot' errors, 1989 Fleer #616 variations (especially the elusive Whiteout and Crisp Unedited versions) have passionate variation collectors and counterfeit risks. Sharp centered copies grading PSA/SGC 9 or 10 command strong premiums over raw.",
      redditLabel: "r/baseballcards · 1989 Fleer 616 Variations",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1989+Fleer+Billy+Ripken+616&restrict_sr=1"
    },
    {
      id: 13,
      category: "Junk Wax (1986–1994)",
      verdict: "Worth Grading",
      title: "1990 Topps #414 Frank Thomas NNOF vs. Standard Base",
      setup: "Checking whether a 1990 Topps Frank Thomas rookie is the legendary 'No Name on Front' (NNOF) error or the $2 standard version.",
      reality: "A true NNOF lacks 'FRANK THOMAS' entirely and shows partial black-ink dropout on the upper-right stripe, printed on one early sheet run. Standard copies are worth $1–$3 raw, whereas an authentic NNOF is worth thousands in any grade and must be authenticated immediately.",
      redditLabel: "r/baseballcards · 1990 Topps Frank Thomas NNOF",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=Frank+Thomas+NNOF+1990+Topps&restrict_sr=1"
    },
    {
      id: 14,
      category: "Junk Wax (1986–1994)",
      verdict: "Worth Grading",
      title: "1993 SP #279 Derek Jeter Foil Rookie With Clean Edges",
      setup: "A 1993 Upper Deck SP #279 Premier Prospects card has crisp silver foil surfaces and minimal corner silvering under a 10x loupe.",
      reality: "All-foil 1993 SP stock scratches and chips effortlessly, creating extreme condition scarcity—PSA 8s trade for hundreds and PSA 9s/10s reach four to six figures. Any genuinely clean, uncreased copy is a prime candidate for PSA or BGS encapsulation.",
      redditLabel: "r/baseballcards · 1993 SP Jeter Foil Grading",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1993+SP+Derek+Jeter+279+grade&restrict_sr=1"
    },
    {
      id: 15,
      category: "Vintage (Pre-1980)",
      verdict: "Worth Grading",
      title: "1933 Goudey Lou Gehrig #92 With Back Paper Loss",
      setup: "An heirloom 1933 Goudey card has glue-album paper loss on the reverse bio, making the owner worry it is 'ungradeable.'",
      reality: "Pre-war legends with scrapbook paper loss still receive numerical PSA 1 / SGC 1 ('Poor') or 'Authentic' slabs, selling for substantial four-figure sums once buyers know it isn't a 1980s Nostalgia reprint. Authentication is essential regardless of technical grade.",
      redditLabel: "r/baseballcards · 1933 Goudey Paper Loss Authentic",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1933+Goudey+paper+loss+grade&restrict_sr=1"
    },
    {
      id: 16,
      category: "Vintage (Pre-1980)",
      verdict: "Skip Grading",
      title: "1952 Topps Mickey Mantle 'Aged' Reprint Found at a Flea Market",
      setup: "A flea-market vendor offers an ungraded 1952 Topps #311 in a yellowed screwdown with tea-stained borders and rounded sandpaper corners.",
      reality: "Artificial aging (coffee staining, scuffed corners, bright white core paper under UV light, or fuzzy dot-matrix rosettes under a 10x loupe) is the #1 vintage scam. Never buy high-dollar ungraded pre-1970 grails raw; genuine examples are virtually always slabbed first.",
      redditLabel: "r/baseballcards · Spotting Fake Vintage Reprints",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1952+Mantle+reprint+fake+loupe&restrict_sr=1"
    },
    {
      id: 17,
      category: "Vintage (Pre-1980)",
      verdict: "Worth Grading",
      title: "1971 Topps Black-Border Stars With Sharp Unchipped Edges",
      setup: "A collector finds 1971 Topps Nolan Ryan, Roberto Clemente, and Thurman Munson cards stored untouched in a vending box.",
      reality: "Full-bleed black borders from 1971 Topps show every microscopic speck of white cardboard, making PSA/SGC 7+ grades remarkably scarce. Avoid touching edges with bare fingers—clean 7s and 8s carry dramatic multipliers over typical VG raw copies.",
      redditLabel: "r/baseballcards · 1971 Topps Black Border Grading",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1971+Topps+black+border+grading&restrict_sr=1"
    },
    {
      id: 18,
      category: "Vintage (Pre-1980)",
      verdict: "Skip Grading",
      title: "1955 Bowman Card Flattened Inside a Non-Recessed Screwdown",
      setup: "A vintage card spent 35 years clamped tightly between two flat acrylic plates with four brass corner screws.",
      reality: "Non-recessed 4-screw holders compress cardboard fibers thinner than factory spec and slightly flare the dimensions, frequently returning from PSA/SGC unslabbed as 'N8: Miscut / Altered Stock (Pressed).' Measure against a common before paying grading fees, or sell raw disclosing screwdown storage.",
      redditLabel: "r/baseballcards · Screwdown Altered Stock N8",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=screwdown+holder+altered+PSA&restrict_sr=1"
    },
    {
      id: 19,
      category: "Modern Parallels & Errors",
      verdict: "Worth Grading",
      title: "Bowman 1st Chrome Prospect Refractor Auto (/499) With Clean Surface",
      setup: "A freshly pulled on-card Bowman Chrome 1st Prospect Refractor Autograph shows 50/50 centering and zero roller print lines.",
      reality: "In modern prospect collecting, '1st Bowman Chrome On-Card Auto' is king. A Gem Mint 10 typically commands 2.5x–4x raw value while Mint 9 roughly tracks raw + fee, giving clean copies one of the healthiest risk-reward profiles in modern grading.",
      redditLabel: "r/baseballcards · 1st Bowman Chrome Auto Grading",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=1st+Bowman+Chrome+auto+worth+grading&restrict_sr=1"
    },
    {
      id: 20,
      category: "Modern Parallels & Errors",
      verdict: "Skip Grading",
      title: "Topps Chrome Rookie Refractor With a Faint Horizontal Print Line",
      setup: "A $35 raw Topps Chrome rookie refractor has razor-sharp corners, but tilting it under an LED lamp reveals a factory roller line across the jersey.",
      reality: "Modern ultra-modern buyers treat PSA 9s on $20–$40 Chrome rookies almost identically to raw prices ($35–$45), and a visible chrome roller print line nearly guarantees a 9 (or 8). Once you factor in $20–$28 grading + shipping fees, selling raw nets more cash.",
      redditLabel: "r/baseballcards · Chrome Print Line PSA 9",
      redditUrl: "https://www.reddit.com/r/baseballcards/search/?q=Topps+Chrome+print+line+PSA+9&restrict_sr=1"
    }
  ];

  const GRADING_COMPANIES = [
    { rank: 1, name: "PSA (Professional Sports Authenticator)", category: "Tier-1 Resale Leaders", method: "Human + AI Assist", specialty: "Maximum MLB resale liquidity, Set Registry, modern & vintage flagship standard", features: "Industry-leading auction liquidity, Pop Report, cert scan photos,PSA Vault integration", url: "https://www.psacard.com/" },
    { rank: 2, name: "BGS (Beckett Grading Services)", category: "Tier-1 Resale Leaders", method: "Human", specialty: "Thick patch autos, Chrome/Bowman autos, chasing pristine Black Label 10s", features: "4-category numerical subgrades, inner sleeve protection, Gold 9.5 & Black Label 10 tiers", url: "https://www.beckett.com/grading" },
    { rank: 3, name: "SGC (Sportscard Guaranty Corp.)", category: "Vintage Specialists", method: "Human", specialty: "Pre-1980 vintage baseball, fast turnaround, high-contrast 'Tuxedo' slabs", features: "Iconic black insert frames vintage stock beautifully, consistent strict grading, fast return", url: "https://www.gosgc.com/" },
    { rank: 4, name: "CGC Cards", category: "Tier-1 Resale Leaders", method: "Human + Imaging", specialty: "Crystal-clear archival holders, cost-effective modern & crossover PC slabs", features: "Optical-clarity slab plastic, Pristine 10 label tier, forensic UV/infrared screening", url: "https://www.cgccards.com/" },
    { rank: 5, name: "TAG (Technical Authentication & Grading)", category: "AI / Computer-Vision Graders", method: "3D Laser/AI", specialty: "Objective 1,000-point scoring & transparent Defect Imaging Reports (DIG)", features: "QR-linked photometric map showing exact centering/corner measurements, UV-etched clear slab", url: "https://taggrading.com/" },
    { rank: 6, name: "AGS (Automated Grading Systems)", category: "AI / Computer-Vision Graders", method: "3D Laser/AI", specialty: "Robotic laser-scan consistency for modern chrome and holographic cards", features: "3D topographical surface mapping, 8-subgrade breakdown, tamper-evident holder", url: "https://agscard.com/" },
    { rank: 7, name: "Arena Club", category: "AI / Computer-Vision Graders", method: "Hybrid", specialty: "Computer-vision + human grading paired with instant digital Showroom & vault trading", features: "Transparent subgrade breakdown, optional vaulted trading marketplace without shipping", url: "https://arenaclub.com/" },
    { rank: 8, name: "HGA (Hybrid Grading Approach)", category: "AI / Computer-Vision Graders", method: "Hybrid", specialty: "Color-matched custom display labels for personal collection showcase", features: "Team/card-matched custom label art, hybrid scan + human verification, horizontal slabs", url: "https://hybridgrading.com/" },
    { rank: 9, name: "PSA/DNA", category: "Vintage Specialists", method: "Human", specialty: "In-person, through-the-mail (TTM), and vintage signed baseball cards & cuts", features: "Dual card + autograph grading or 'Auto Auth Only' blue/red flip encapsulation", url: "https://www.psacard.com/services/autographauthentication" },
    { rank: 10, name: "BVG (Beckett Vintage Grading)", category: "Vintage Specialists", method: "Human", specialty: "Pre-1981 vintage baseball cards evaluated without modern-chrome penalties", features: "Single unified vintage grade scale tailored to classic cardboard & tobacco issues", url: "https://www.beckett.com/grading" },
    { rank: 11, name: "BCCG (Beckett Collectors Club Grading)", category: "Budget & Bulk", method: "Human", specialty: "High-volume retail & entry-level protective encapsulation", features: "Broad descriptive tiers (e.g., 10 Mint or Better) geared toward casual bulk protection", url: "https://www.beckett.com/grading" },
    { rank: 12, name: "ISA (International Sports Authentication)", category: "Budget & Bulk", method: "Human", specialty: "Low-cost bulk submissions & local card show dealer inventory", features: "Flat per-card pricing without declared-value upcharges, clean compact holders", url: "https://www.isa-grading.com/" },
    { rank: 13, name: "GMA Grading", category: "Budget & Bulk", method: "Human", specialty: "Economy protection for personal-collection rookies and mid-tier inserts", features: "Low minimum submission cost, quick turnaround for budget PC encapsulation", url: "https://gmagrading.com/" },
    { rank: 14, name: "KSA Certification", category: "International / Regional", method: "Human", specialty: "Long-standing Canadian sports card authentication (est. 1996) avoiding cross-border customs", features: "East & West Coast Canadian offices, vintage & oddball familiarity, CAD pricing", url: "https://ksagrading.com/" },
    { rank: 15, name: "MNT Grading", category: "International / Regional", method: "Human", specialty: "Modern Canadian sports card grading with crisp 4-subgrade flips", features: "Sturdy inner-sleeved holder, strict centering standards, domestic Canadian shipping", url: "https://mntgrading.com/" },
    { rank: 16, name: "Rare Edition", category: "AI / Computer-Vision Graders", method: "3D Laser/AI", specialty: "Glass-like Gorilla Glass slabs with detailed digital surface condition reports", features: "Scratch-resistant glass case, computer-vision corner/surface heatmaps", url: "https://rareedition.com/" },
    { rank: 17, name: "DSG (Diamond Service Grading)", category: "Budget & Bulk", method: "Hybrid", specialty: "Fast-turnaround affordable slabs with QR population lookup", features: "Flat-rate pricing tiers, ultrasonic-welded clear cases, quick return windows", url: "https://diamondservicegrading.com/" },
    { rank: 18, name: "CCA (Collectible Card Authentication)", category: "Budget & Bulk", method: "Human", specialty: "Straightforward encapsulation & authentication for regional collectors", features: "Clean numerical labels, online cert verification, no membership fees", url: "https://ccacard.com/" },
    { rank: 19, name: "MGC (Majesty Grading Company)", category: "International / Regional", method: "Human", specialty: "Leading UK & European domestic grading option for MLB London & international collectors", features: "Saves UK/EU collectors transatlantic shipping & VAT delays, metallic-accent flips", url: "https://majestygrading.com/" },
    { rank: 20, name: "CGA (Card Grading Australia)", category: "International / Regional", method: "Human", specialty: "Premier Australian sports & trading card grading hub for Asia-Pacific collectors", features: "Domestic AUD submissions, UV-protected archival cases, public population registry", url: "https://www.cardgradingaustralia.com/" }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Sticky Header Mobile Drawer
    const menuBtn = document.getElementById("dv-menu-btn");
    const drawer = document.getElementById("dv-mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 1. Interactive Search Query Builder
    const inPlayer = document.getElementById("qb-player");
    const inYear = document.getElementById("qb-year");
    const inBrand = document.getElementById("qb-brand");
    const inNumber = document.getElementById("qb-number");
    const queryCode = document.getElementById("qb-preview-code");
    const copyQueryBtn = document.getElementById("qb-copy-btn");
    const btnEbay = document.getElementById("qb-btn-ebay");
    const btn130 = document.getElementById("qb-btn-130");
    const btnPsa = document.getElementById("qb-btn-psa");
    const presetBtns = document.querySelectorAll("[data-qb-preset]");

    function buildQueryString() {
      const parts = [
        inYear ? inYear.value.trim() : "",
        inBrand ? inBrand.value.trim() : "",
        inPlayer ? inPlayer.value.trim() : "",
        inNumber ? inNumber.value.trim() : ""
      ].filter(Boolean);
      return parts.length ? parts.join(" ") : "1989 Upper Deck Ken Griffey Jr #1";
    }

    function syncQueryBuilder() {
      const q = buildQueryString();
      const enc = encodeURIComponent(q);
      if (queryCode) queryCode.textContent = q;
      if (btnEbay) btnEbay.href = `https://www.ebay.com/sch/i.html?_nkw=${enc}&LH_Sold=1&LH_Complete=1`;
      if (btn130) btn130.href = `https://130point.com/sales/`;
      if (btnPsa) btnPsa.href = `https://www.psacard.com/auctionprices/search?q=${enc}`;
    }

    [inPlayer, inYear, inBrand, inNumber].forEach((el) => {
      if (el) el.addEventListener("input", syncQueryBuilder);
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = btn.getAttribute("data-qb-preset") || "";
        const [year, brand, player, num] = raw.split("|");
        if (inYear) inYear.value = year || "";
        if (inBrand) inBrand.value = brand || "";
        if (inPlayer) inPlayer.value = player || "";
        if (inNumber) inNumber.value = num || "";
        syncQueryBuilder();
      });
    });

    if (copyQueryBtn) {
      copyQueryBtn.addEventListener("click", async () => {
        const q = buildQueryString();
        try { await navigator.clipboard.writeText(q); } catch (_) {}
        copyQueryBtn.textContent = "Copied!";
        setTimeout(() => { copyQueryBtn.textContent = "Copy Query"; }, 1800);
      });
    }
    if (btn130) {
      btn130.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(buildQueryString()); } catch (_) {}
      });
    }
    syncQueryBuilder();

    // 2. Real-World Valuation Case Studies (20 Scenarios)
    const casesGrid = document.getElementById("dv-cases-grid");
    const caseTabs = document.querySelectorAll("[data-case-filter]");
    const casesCount = document.getElementById("dv-cases-count");
    let activeCaseCat = "All Scenarios";

    function renderCases() {
      if (!casesGrid) return;
      const list = activeCaseCat === "All Scenarios"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((c) => c.category === activeCaseCat);

      casesGrid.innerHTML = list.map((c) => {
        const isWorth = c.verdict === "Worth Grading";
        const pillClass = isWorth ? "dv-verdict-worth" : "dv-verdict-skip";
        const icon = isWorth ? "✓" : "✕";
        return `
          <article class="dv-case-card" data-case-category="${escapeHtml(c.category)}">
            <div>
              <div class="dv-case-top">
                <span class="dv-cat-tag">${escapeHtml(c.category)}</span>
                <span class="dv-verdict-pill ${pillClass}">${icon} ${escapeHtml(c.verdict)}</span>
              </div>
              <h3>#${c.id}. ${escapeHtml(c.title)}</h3>
              <p class="dv-case-setup">${escapeHtml(c.setup)}</p>
              <div class="dv-reality-box">
                <strong>Reality Check:</strong> ${escapeHtml(c.reality)}
              </div>
            </div>
            <div class="dv-case-footer">
              <span style="color:#6B7280;font-weight:600;">Community Comp Reference</span>
              <a class="dv-reddit-link" href="${escapeHtml(c.redditUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.redditLabel)} ↗</a>
            </div>
          </article>
        `;
      }).join("");

      if (casesCount) {
        casesCount.textContent = `Showing ${list.length} of ${CASE_STUDIES.length} scenarios`;
      }
    }

    caseTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCaseCat = tab.getAttribute("data-case-filter") || "All Scenarios";
        caseTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderCases();
      });
    });
    renderCases();

    // 3. Pitfalls Accordion (5 Frustrations)
    const accTriggers = document.querySelectorAll(".dv-acc-trigger");
    const expandAllBtn = document.getElementById("dv-acc-expand-all");
    const collapseAllBtn = document.getElementById("dv-acc-collapse-all");

    function setAccordionItem(btn, open) {
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", String(open));
      if (panel) panel.classList.toggle("open", open);
    }

    accTriggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        setAccordionItem(btn, !isOpen);
      });
    });
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => accTriggers.forEach((b) => setAccordionItem(b, true)));
    }
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => accTriggers.forEach((b) => setAccordionItem(b, false)));
    }

    // 4. 4-Point Pre-Grading Inspection Checklist
    const checkInputs = document.querySelectorAll(".dv-inspect-cb");
    const readinessBanner = document.getElementById("dv-readiness-banner");

    function updateInspectionBanner() {
      if (!readinessBanner || !checkInputs.length) return;
      const checked = Array.from(checkInputs).filter((cb) => cb.checked).length;
      if (checked === 4) {
        readinessBanner.className = "dv-readiness-banner ready";
        readinessBanner.textContent = "4 / 4 Inspection Checks Passed — Card passes physical pre-screening! Run the ROI math on the right before submitting.";
      } else {
        readinessBanner.className = "dv-readiness-banner";
        readinessBanner.textContent = `${checked} / 4 Inspection Checks Completed — Complete all 4 physical checks under angled light before paying grading fees.`;
      }
    }
    checkInputs.forEach((cb) => cb.addEventListener("change", updateInspectionBanner));
    updateInspectionBanner();

    // 5. Interactive Grading ROI Calculator
    const roiRaw = document.getElementById("roi-raw");
    const roiMint9 = document.getElementById("roi-mint9");
    const roiGem10 = document.getElementById("roi-gem10");
    const roiFee = document.getElementById("roi-fee");
    const outBasis = document.getElementById("roi-out-basis");
    const outNet9 = document.getElementById("roi-out-net9");
    const outNet10 = document.getElementById("roi-out-net10");
    const outBadgeBox = document.getElementById("roi-badge-box");
    const outBadgeTitle = document.getElementById("roi-badge-title");
    const outBadgeDesc = document.getElementById("roi-badge-desc");

    function fmtMoney(n) {
      const sign = n < 0 ? "-" : (n > 0 ? "+" : "");
      return sign + "$" + Math.abs(n).toFixed(2);
    }

    function updateRoiCalculator() {
      if (!roiRaw || !roiMint9 || !roiGem10 || !roiFee) return;
      const raw = Math.max(0, parseFloat(roiRaw.value) || 0);
      const val9 = Math.max(0, parseFloat(roiMint9.value) || 0);
      const val10 = Math.max(0, parseFloat(roiGem10.value) || 0);
      const fee = Math.max(0, parseFloat(roiFee.value) || 0);

      const basis = raw + fee;
      const net9 = val9 - basis;
      const net10 = val10 - basis;

      if (outBasis) outBasis.textContent = "$" + basis.toFixed(2);
      if (outNet9) {
        outNet9.textContent = fmtMoney(net9);
        outNet9.className = "dv-roi-val " + (net9 >= 0 ? "dv-roi-pos" : "dv-roi-neg");
      }
      if (outNet10) {
        outNet10.textContent = fmtMoney(net10);
        outNet10.className = "dv-roi-val " + (net10 >= 0 ? "dv-roi-pos" : "dv-roi-neg");
      }

      if (outBadgeBox && outBadgeTitle && outBadgeDesc) {
        if (net10 <= 10) {
          outBadgeBox.className = "dv-roi-badge-box sell";
          outBadgeTitle.textContent = "Recommendation: Sell Raw";
          outBadgeDesc.textContent = "Even a Gem Mint 10 leaves little or negative upside after grading & shipping costs. Keep or sell ungraded.";
        } else if (net9 >= 5) {
          outBadgeBox.className = "dv-roi-badge-box strong";
          outBadgeTitle.textContent = "Recommendation: Strong Grading Candidate";
          outBadgeDesc.textContent = "You stay profitable even if the card grades Mint 9, giving you downside protection plus full Gem Mint 10 upside.";
        } else {
          outBadgeBox.className = "dv-roi-badge-box risk";
          outBadgeTitle.textContent = "Recommendation: High Risk / Gem-or-Bust";
          outBadgeDesc.textContent = "A Mint 9 loses money versus selling raw—only submit if your 4-point inspection confirms true 55/45+ Gem Mint 10 quality.";
        }
      }
    }

    [roiRaw, roiMint9, roiGem10, roiFee].forEach((el) => {
      if (el) el.addEventListener("input", updateRoiCalculator);
    });
    updateRoiCalculator();

    // 6. Top 20 Baseball Card Grading Services Directory
    const dirTbody = document.getElementById("dv-dir-tbody");
    const dirCards = document.getElementById("dv-graders-cards");
    const dirTableWrap = document.getElementById("dv-table-wrap");
    const dirSearch = document.getElementById("dv-dir-search-input");
    const dirSort = document.getElementById("dv-dir-sort");
    const dirCatBtns = document.querySelectorAll("[data-dir-cat]");
    const dirCount = document.getElementById("dv-dir-count");
    const btnTableView = document.getElementById("dv-view-table");
    const btnCardView = document.getElementById("dv-view-cards");

    let activeDirCat = "All";

    function renderDirectory() {
      const q = (dirSearch ? dirSearch.value : "").trim().toLowerCase();
      const sortMode = dirSort ? dirSort.value : "rank";

      let rows = GRADING_COMPANIES.filter((g) => {
        const catOk = activeDirCat === "All" || g.category === activeDirCat;
        const hay = `${g.name} ${g.category} ${g.method} ${g.specialty} ${g.features}`.toLowerCase();
        const qOk = !q || hay.includes(q);
        return catOk && qOk;
      });

      rows = rows.slice().sort((a, b) => {
        if (sortMode === "name") return a.name.localeCompare(b.name);
        if (sortMode === "method") return a.method.localeCompare(b.method) || a.rank - b.rank;
        return a.rank - b.rank;
      });

      if (dirTbody) {
        dirTbody.innerHTML = rows.map((g) => `
          <tr>
            <td><span class="dv-rank-pill">#${g.rank}</span></td>
            <td>
              <strong style="color:#14213D;display:block;">${escapeHtml(g.name)}</strong>
              <span class="dv-cat-tag" style="margin-top:0.3rem;display:inline-block;">${escapeHtml(g.category)}</span>
            </td>
            <td><span class="dv-method-badge">${escapeHtml(g.method)}</span></td>
            <td>${escapeHtml(g.specialty)}</td>
            <td style="color:#4B5563;">${escapeHtml(g.features)}</td>
            <td><a class="dv-ext-btn" href="${escapeHtml(g.url)}" target="_blank" rel="noopener noreferrer">Official Site ↗</a></td>
          </tr>
        `).join("");
      }

      if (dirCards) {
        dirCards.innerHTML = rows.map((g) => `
          <article class="dv-grader-card">
            <div>
              <div class="dv-case-top">
                <span class="dv-rank-pill">#${g.rank}</span>
                <span class="dv-cat-tag">${escapeHtml(g.category)}</span>
                <span class="dv-method-badge">${escapeHtml(g.method)}</span>
              </div>
              <h3 style="font-size:1.08rem;margin-bottom:0.4rem;">${escapeHtml(g.name)}</h3>
              <p style="font-size:0.88rem;color:#111827;font-weight:600;margin-bottom:0.35rem;">Best For: ${escapeHtml(g.specialty)}</p>
              <p style="font-size:0.84rem;color:#4B5563;">${escapeHtml(g.features)}</p>
            </div>
            <div style="padding-top:0.65rem;border-top:1px solid #E5E7EB;display:flex;justify-content:flex-end;">
              <a class="dv-ext-btn" href="${escapeHtml(g.url)}" target="_blank" rel="noopener noreferrer">Official Site ↗</a>
            </div>
          </article>
        `).join("");
      }

      if (dirCount) {
        dirCount.textContent = `Showing ${rows.length} of ${GRADING_COMPANIES.length} grading services`;
      }
    }

    dirCatBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDirCat = btn.getAttribute("data-dir-cat") || "All";
        dirCatBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderDirectory();
      });
    });
    if (dirSearch) dirSearch.addEventListener("input", renderDirectory);
    if (dirSort) dirSort.addEventListener("change", renderDirectory);

    if (btnTableView && btnCardView && dirTableWrap && dirCards) {
      btnTableView.addEventListener("click", () => {
        btnTableView.classList.add("active");
        btnCardView.classList.remove("active");
        dirTableWrap.classList.remove("hidden");
        dirCards.classList.remove("active");
      });
      btnCardView.addEventListener("click", () => {
        btnCardView.classList.add("active");
        btnTableView.classList.remove("active");
        dirTableWrap.classList.add("hidden");
        dirCards.classList.add("active");
      });
    }

    renderDirectory();
  });
})();
