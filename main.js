(() => {
  "use strict";

  if (window.__revealFallback) {
    clearTimeout(window.__revealFallback);
    window.__revealFallback = null;
  }

  /* -------------------------------------------------------
     Animated word-rain background
     ------------------------------------------------------- */
  const WORDS = [
    "EiiBOX", "Mobile", "Indie", "Level Up", "Spawn", "Quest", "Combo",
    "Pixel", "Arcade", "Loading", "Boss", "Loot", "Respawn", "Solo",
    "Prototype", "Ship It", "Alpha", "Build", "Game Over", "New Game",
    "One Touch", "Playtest", "Retro", "Coins", "Jump", "Vector", "Skins",
    "Idle", "Runner", "Puzzle", "Dungeon", "Turbo", "Press Start",
  ];

  const bg = document.getElementById("text-bg");

  if (bg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const w = window.innerWidth;
    const colCount = w < 700 ? 3 : w < 1100 ? 4 : 6;
    const perCol = 7;

    for (let c = 0; c < colCount; c++) {
      const col = document.createElement("div");
      col.className = "tb-col";

      const items = [];
      for (let i = 0; i < perCol; i++) {
        const r = Math.random();
        items.push({
          text: WORDS[Math.floor(Math.random() * WORDS.length)],
          cls: r < 0.16 ? "tb-word hot" : r < 0.42 ? "tb-word fill" : "tb-word",
        });
      }

      for (let pass = 0; pass < 2; pass++) {
        items.forEach((it) => {
          const el = document.createElement("span");
          el.className = it.cls;
          el.textContent = it.text;
          col.appendChild(el);
        });
      }

      col.style.animationDuration = (30 + Math.random() * 34).toFixed(1) + "s";
      col.style.animationDelay = "-" + (Math.random() * 30).toFixed(1) + "s";
      if (c % 2 === 1) col.style.animationDirection = "reverse";
      bg.appendChild(col);
    }
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* -------------------------------------------------------
     Mobile nav
     ------------------------------------------------------- */
  const nav = document.getElementById("site-nav");
  const toggle = document.getElementById("nav-toggle");

  if (toggle && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* -------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------- */
  const revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();
