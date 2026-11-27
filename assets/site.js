(function () {
  const QUOTES = [
    {
      id: "winfield-complete-player",
      author: "Dave Winfield",
      era: "",
      theme: "Legends",
      badge: "Complete player",
      bg: "images/BaseballSmashBack2.jpeg",
      quote: "I always wanted to be considered a complete player. A guy who could run, hit, throw and play defense."
    },
    {
      id: "ruth-never-gives-up",
      author: "Babe Ruth",
      era: "Hall of Fame Legend",
      theme: "Grit",
      badge: "Keep swinging",
      bg: "images/BaseballSmashBack2.jpeg",
      quote: "It’s hard to beat a person who never gives up."
    },
    {
      id: "aaron-seize-moment",
      author: "Hank Aaron",
      era: "755 Home Runs • Hall of Fame",
      theme: "Clutch",
      badge: "Clutch moment",
      bg: "images/field2.jpg",
      quote: "In playing ball, and in life, a person occasionally gets the opportunity to do something great. When that time comes, only two things matter: being prepared to seize the moment and having the courage to take your best swing."
    },
    {
      id: "jeter-work-harder",
      author: "Derek Jeter",
      era: "5x World Series Champion",
      theme: "Grit",
      badge: "Daily drive",
      bg: "images/field8.jpg",
      quote: "There may be people who have more talent than you, but there’s no excuse for anyone to work harder than you do — and I believe that."
    },
    {
      id: "larkin-leader",
      author: "Barry Larkin",
      era: "NL MVP • Hall of Fame",
      theme: "Leadership",
      badge: "Lead first",
      bg: "images/field12.jpg",
      quote: "To be a leader, you have to be willing to do the things that you are asking others to do."
    },
    {
      id: "robinson-impact",
      author: "Jackie Robinson",
      era: "#42 • Hall of Fame",
      theme: "Legends",
      badge: "Bigger than ball",
      bg: "images/BaseballSmashBack2.jpeg",
      quote: "A life is not important except in the impact it has on other lives."
    },
    {
      id: "clemente-difference",
      author: "Roberto Clemente",
      era: "3,000 Hits • Hall of Fame",
      theme: "Leadership",
      badge: "Play with heart",
      bg: "images/field2.jpg",
      quote: "Any time you have an opportunity to make a difference in this world and you don’t, then you are wasting your time on Earth."
    },
    {
      id: "stargell-play-ball",
      author: "Willie Stargell",
      era: "Pirates Captain • Hall of Fame",
      theme: "Humor",
      badge: "Joy of the game",
      bg: "images/field8.jpg",
      quote: "The umpire says ‘Play ball.’ He doesn’t say ‘Work ball.’"
    },
    {
      id: "paige-dont-look-back",
      author: "Satchel Paige",
      era: "Pitching Icon • Hall of Fame",
      theme: "Humor",
      badge: "Stay ahead",
      bg: "images/field12.jpg",
      quote: "Don’t look back. Something might be gaining on you."
    },
    {
      id: "stengel-managing",
      author: "Casey Stengel",
      era: "7x World Series Manager",
      theme: "Humor",
      badge: "Dugout wit",
      bg: "images/BaseballSmashBack2.jpeg",
      quote: "The secret of successful managing is to keep the five guys who hate you away from the four guys who haven’t made up their minds."
    },
    {
      id: "gibson-pressure",
      author: "Barry Larkin",
      era: "Gold Glove Shortstop",
      theme: "Clutch",
      badge: "Want the ball",
      bg: "images/field2.jpg",
      quote: "Defensively, you have to want the ball hit to you in the most pressure-packed situations."
    },
    {
      id: "lasorda-determination",
      author: "Tommy Lasorda",
      era: "2x World Series Manager",
      theme: "Grit",
      badge: "Pure grit",
      bg: "images/field8.jpg",
      quote: "The difference between the impossible and the possible lies in a man’s determination."
    },
    {
      id: "griffey-fun",
      author: "Ken Griffey Jr.",
      era: "630 Home Runs • Hall of Fame",
      theme: "Legends",
      badge: "Natural swing",
      bg: "images/field12.jpg",
      quote: "As long as I have fun playing, the stats will take care of themselves."
    }
  ];

  const FAV_KEY = "bqs_favorites_v1";
  const SIGNUP_KEY = "bqs_email_signups_v1";
  const FEEDBACK_KEY = "bqs_feedback_v1";

  function resolveAsset(relPath) {
    const prefix = document.body.getAttribute("data-root") || "";
    return prefix + relPath;
  }

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch (_) {}
  }

  function showToast(msg) {
    let toast = document.getElementById("spark-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "spark-toast";
      toast.className = "spark-toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__bqsToastTimer);
    window.__bqsToastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById("nav-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (navToggle && mobileMenu) {
      navToggle.addEventListener("click", () => {
        const open = mobileMenu.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => mobileMenu.classList.remove("open"));
      });
    }

    // Interactive Quote Hero Deck
    const quoteTextEl = document.getElementById("hero-quote-text");
    const quoteAuthorEl = document.getElementById("hero-quote-author");
    const quoteThemeEl = document.getElementById("hero-quote-theme");
    const quoteBadgeEl = document.getElementById("hero-quote-badge");
    const quoteBgEl = document.getElementById("hero-quote-bg");
    const quoteCountEl = document.getElementById("hero-quote-counter");
    const favBtn = document.getElementById("btn-fav-quote");
    const favCountSpan = document.getElementById("saved-sparks-count");
    const copyBtn = document.getElementById("btn-copy-quote");
    const shareBtn = document.getElementById("btn-share-quote");
    const prevBtn = document.getElementById("btn-prev-quote");
    const nextBtn = document.getElementById("btn-next-quote");
    const sparkCta = document.getElementById("btn-spark-shuffle");
    const chips = document.querySelectorAll("[data-theme-filter]");

    const favorites = loadSet(FAV_KEY);
    let activeTheme = "All";
    let pool = QUOTES.slice();
    const quoteStageEl = document.getElementById("quote");
    const explicitDefaultId = quoteStageEl ? quoteStageEl.getAttribute("data-default-quote") : null;
    let idx = 0;
    if (explicitDefaultId) {
      const foundIdx = pool.findIndex((q) => q.id === explicitDefaultId);
      if (foundIdx >= 0) idx = foundIdx;
    } else if (quoteAuthorEl && quoteAuthorEl.textContent.includes("Babe Ruth")) {
      const ruthIdx = pool.findIndex((q) => q.id === "ruth-never-gives-up");
      if (ruthIdx >= 0) idx = ruthIdx;
    }

    function filteredQuotes() {
      if (activeTheme === "All") return QUOTES.slice();
      if (activeTheme === "Saved") {
        const saved = QUOTES.filter((q) => favorites.has(q.id));
        return saved.length ? saved : QUOTES.slice(0, 1);
      }
      return QUOTES.filter((q) => q.theme === activeTheme);
    }

    function renderHeroQuote() {
      if (!quoteTextEl || !pool.length) return;
      const item = pool[idx % pool.length];
      quoteTextEl.textContent = "“" + item.quote + "”";
      if (quoteAuthorEl) {
        quoteAuthorEl.textContent = item.era ? "— " + item.author + " · " + item.era : "— " + item.author;
      }
      if (quoteThemeEl) quoteThemeEl.textContent = "Today’s Spark · " + item.theme;
      if (quoteBadgeEl) quoteBadgeEl.textContent = item.badge;
      if (quoteBgEl) quoteBgEl.src = resolveAsset(item.bg);
      if (quoteCountEl) quoteCountEl.textContent = (idx + 1) + " / " + pool.length;
      if (favBtn) {
        const isFav = favorites.has(item.id);
        favBtn.classList.toggle("favorited", isFav);
        favBtn.setAttribute("aria-pressed", String(isFav));
        const label = favBtn.querySelector(".fav-label");
        if (label) label.textContent = isFav ? "Saved" : "Save";
      }
      if (favCountSpan) {
        favCountSpan.textContent = (2400 + favorites.size).toLocaleString() + "+";
      }
    }

    if (quoteTextEl) {
      renderHeroQuote();

      chips.forEach((chip) => {
        chip.addEventListener("click", () => {
          const requested = chip.getAttribute("data-theme-filter") || "All";
          if (requested === "Saved" && favorites.size === 0) {
            showToast("Save a quote first with the Save button!");
            return;
          }
          activeTheme = requested;
          chips.forEach((c) => c.classList.toggle("active", c === chip));
          pool = filteredQuotes();
          idx = 0;
          renderHeroQuote();
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          idx = (idx + 1) % pool.length;
          renderHeroQuote();
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          idx = (idx - 1 + pool.length) % pool.length;
          renderHeroQuote();
        });
      }
      if (sparkCta) {
        sparkCta.addEventListener("click", (e) => {
          e.preventDefault();
          idx = (idx + 1) % pool.length;
          renderHeroQuote();
          showToast("New baseball spark loaded!");
        });
      }
      if (favBtn) {
        favBtn.addEventListener("click", () => {
          const item = pool[idx % pool.length];
          if (favorites.has(item.id)) {
            favorites.delete(item.id);
            showToast("Removed from saved sparks");
          } else {
            favorites.add(item.id);
            showToast("Saved to your QuoteSpark deck");
          }
          saveSet(FAV_KEY, favorites);
          renderHeroQuote();
        });
      }
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const item = pool[idx % pool.length];
          const text = `“${item.quote}” — ${item.author} (Baseball QuoteSpark)`;
          try {
            await navigator.clipboard.writeText(text);
          } catch (_) {}
          showToast("Quote copied to clipboard!");
        });
      }
      if (shareBtn) {
        shareBtn.addEventListener("click", async () => {
          const item = pool[idx % pool.length];
          const text = `“${item.quote}” — ${item.author}`;
          if (navigator.share) {
            try {
              await navigator.share({ title: "Baseball QuoteSpark", text, url: window.location.href });
              return;
            } catch (_) {}
          }
          try {
            await navigator.clipboard.writeText(text + " " + window.location.href);
          } catch (_) {}
          showToast("Share link & quote copied!");
        });
      }
    }

    // Middle Email Updates Signup (Landing & Overview if present)
    const openSignupBtn = document.getElementById("btn-open-email-signup");
    const signupWrap = document.getElementById("email-signup-wrap");
    const signupForm = document.getElementById("email-signup-form");
    const signupInput = document.getElementById("email-signup-input");
    const signupStatus = document.getElementById("email-signup-status");

    if (openSignupBtn && signupWrap) {
      openSignupBtn.addEventListener("click", () => {
        signupWrap.classList.add("open");
        openSignupBtn.style.display = "none";
        if (signupInput) signupInput.focus();
      });
    }

    if (signupForm && signupInput && signupStatus) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = signupInput.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!valid) {
          signupStatus.textContent = "Please enter a valid email address to get QuoteSpark updates.";
          signupStatus.className = "status-msg show err";
          return;
        }
        const list = loadSet(SIGNUP_KEY);
        list.add(email.toLowerCase());
        saveSet(SIGNUP_KEY, list);
        signupStatus.textContent = "You’re on the list! We’ll send Baseball QuoteSpark Flutter launch & quote pack updates to " + email + ".";
        signupStatus.className = "status-msg show ok";
        signupForm.reset();
      });
    }

    // Floating Bottom-Right Feedback Modal
    const fabBtn = document.getElementById("btn-feedback-fab");
    const modal = document.getElementById("feedback-modal");
    const closeModalBtn = document.getElementById("btn-close-feedback");
    const feedbackForm = document.getElementById("feedback-form");
    const feedbackMsg = document.getElementById("feedback-message");
    const feedbackEmail = document.getElementById("feedback-email");
    const feedbackStatus = document.getElementById("feedback-status");
    const rateButtons = document.querySelectorAll("[data-rating]");
    let selectedRating = "5";

    rateButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRating = btn.getAttribute("data-rating") || "5";
        rateButtons.forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    function setModal(open) {
      if (!modal) return;
      modal.classList.toggle("open", open);
      modal.setAttribute("aria-hidden", String(!open));
      if (open && feedbackMsg) feedbackMsg.focus();
    }

    if (fabBtn && modal) {
      fabBtn.addEventListener("click", () => setModal(true));
      if (closeModalBtn) closeModalBtn.addEventListener("click", () => setModal(false));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) setModal(false);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) setModal(false);
      });
    }

    if (feedbackForm && feedbackMsg && feedbackStatus) {
      feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = feedbackMsg.value.trim();
        if (text.length < 3) {
          feedbackStatus.textContent = "Please add a short note before submitting feedback.";
          feedbackStatus.className = "status-msg show err";
          return;
        }
        try {
          const existing = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || "[]");
          existing.unshift({
            rating: selectedRating,
            email: feedbackEmail ? feedbackEmail.value.trim() : "",
            message: text,
            at: new Date().toISOString()
          });
          localStorage.setItem(FEEDBACK_KEY, JSON.stringify(existing.slice(0, 30)));
        } catch (_) {}
        feedbackStatus.textContent = "Appreciate your feedback! Your note (" + selectedRating + "/5) has been recorded for the Baseball QuoteSpark team.";
        feedbackStatus.className = "status-msg show ok";
        feedbackForm.reset();
      });
    }

    // Baseball Stats Top 30 Directory Filtering & Search
    const statsCards = Array.from(document.querySelectorAll(".stat-card[data-category]"));
    const statsChips = document.querySelectorAll("[data-stats-cat]");
    const statsSearch = document.getElementById("stats-search-input");
    const statsCounter = document.getElementById("stats-results-counter");
    const statsEmpty = document.getElementById("stats-empty-state");
    const statsReset = document.getElementById("btn-reset-stats");

    if (statsCards.length) {
      let currentCat = "All";

      function applyStatsFilter() {
        const q = (statsSearch ? statsSearch.value : "").trim().toLowerCase();
        let shown = 0;
        statsCards.forEach((card) => {
          const cat = card.getAttribute("data-category") || "";
          const hay = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
          const catOk = currentCat === "All" || cat === currentCat;
          const qOk = !q || hay.includes(q);
          const match = catOk && qOk;
          card.style.display = match ? "" : "none";
          if (match) shown++;
        });
        if (statsCounter) {
          statsCounter.textContent = `Showing ${shown} of ${statsCards.length} curated resources`;
        }
        if (statsEmpty) {
          statsEmpty.style.display = shown === 0 ? "block" : "none";
        }
      }

      statsChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          currentCat = chip.getAttribute("data-stats-cat") || "All";
          statsChips.forEach((c) => c.classList.toggle("active", c === chip));
          applyStatsFilter();
        });
      });

      if (statsSearch) {
        statsSearch.addEventListener("input", applyStatsFilter);
      }

      if (statsReset) {
        statsReset.addEventListener("click", () => {
          currentCat = "All";
          if (statsSearch) statsSearch.value = "";
          statsChips.forEach((c) => c.classList.toggle("active", c.getAttribute("data-stats-cat") === "All"));
          applyStatsFilter();
        });
      }
    }
  });
})();
