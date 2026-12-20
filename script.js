/*
 * Behaviour of every page. The HTML itself comes from render.js (content from data.js).
 *
 * Every page arrives finished: tools/prerender.mjs writes it in English (/, projects/*.html) or German (/de/).
 * Here the page only switches language in place when the visitor wants the other one, and wires up
 * the interactive parts: section menu, pixel companion, GitHub card, copying the email address, chapter nav.
 *
 * Language: the choice from the DE/EN switch (kept in localStorage), otherwise the page's own language on /de/,
 * otherwise the browser's language. Switching never changes the URL.
 */
(function () {
  "use strict";

  const app = document.getElementById("app");
  if (!app || typeof Render === "undefined") return;
  const root = document.body.dataset.root || "";
  const home = document.body.dataset.home || "../";
  const caseKey = document.body.dataset.caseStudy || "";
  const pageLang = document.documentElement.lang === "de" ? "de" : "en";
  const LANG_KEY = "lang";

  function startLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "de" || saved === "en") return saved;
    } catch {}
    if (pageLang === "de") return "de";
    // the English pages are also the default for search engines; visitors whose browser prefers German get German
    const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
    const first = prefs.find((l) => /^(de|en)\b/i.test(l)) || "en";
    return first.toLowerCase().startsWith("de") ? "de" : "en";
  }

  let lang = pageLang;
  let cleanup = [];

  function render(next) {
    lang = next;
    cleanup.forEach((fn) => fn());
    cleanup = [];
    app.innerHTML = caseKey ? Render.caseStudy(caseKey, lang, root, home) : Render.home(lang, root);
    document.documentElement.lang = lang;
    const t = (v) => Render.tr(v, lang);
    document.title = Render.title(caseKey, lang);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = caseKey ? t(CASE_STUDIES[caseKey].seo?.description) || desc.content : t(SITE.description);
    init();
  }

  function init() {
    if (caseKey) chapters(); else { companion(); github(); }
    decks();
  }

  /* ---------- clicks, handled once for the whole page ---------- */
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) {
      const next = langBtn.dataset.setLang;
      try { localStorage.setItem(LANG_KEY, next); } catch {}
      if (next !== lang) {
        const y = scrollY;
        render(next);
        scrollTo({ top: y, behavior: "instant" });
        document.querySelector(`[data-set-lang="${next}"]`)?.focus();
      }
      return;
    }

    // phones: unfold the parts of a project card that are hidden there
    const more = e.target.closest(".m-more");
    if (more) {
      const card = more.closest("article");
      const open = !card.classList.contains("open");
      card.classList.toggle("open", open);
      more.setAttribute("aria-expanded", String(open));
      more.textContent = open ? more.dataset.less : more.dataset.more;
      return;
    }

    // mobile section menu
    const mtop = document.querySelector(".mtop");
    const menuBtn = e.target.closest(".mmenu");
    if (menuBtn && mtop) {
      const open = !mtop.classList.contains("open");
      mtop.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      return;
    }
    if (mtop?.classList.contains("open") && (e.target.closest(".mnav a") || !e.target.closest(".mtop"))) closeMenu();

    // the email address: one click copies it (the link still opens the mail app if copying isn't possible)
    const mail = e.target.closest("[data-copy]");
    if (mail && navigator.clipboard && window.isSecureContext) {
      e.preventDefault();
      navigator.clipboard.writeText(mail.dataset.copy).then(
        () => toast(lang === "de" ? "E-Mail-Adresse kopiert" : "Email address copied"),
        () => { location.href = mail.href; },
      );
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(true); });

  function closeMenu(focus) {
    const mtop = document.querySelector(".mtop.open");
    if (!mtop) return;
    mtop.classList.remove("open");
    const btn = mtop.querySelector(".mmenu");
    btn?.setAttribute("aria-expanded", "false");
    if (focus) btn?.focus();
  }

  let toastTimer;
  function toast(text) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.append(el);
    }
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------- home: the pixel companion and the section list follow the reader ---------- */
  const SHAPES = {
    person:   [".PPPPPPPP.", "PddddddddP", "PdWWdWWWdP", "PddddddddP", "PdWWWWdddP", "PddddddddP", ".PPPPPPPP.", "..PP......"],
    computer: ["PPPPPPPPPP", "PddddddddP", "PdGddddddP", "PddGdWWddP", "PdGddddddP", "PPPPPPPPPP", "....PP....", "..PPPPPP.."],
    cap:      ["..........", "....PP....", "..PPPPPP..", "PPPPPPPPPP", "..PPPPPPYY", "..PddddP.Y", "..PPPPPP.Y", "........YY"],
    server:   ["PPPPPPPPPP", "PddddddGdP", "PPPPPPPPPP", "PddddddGdP", "PPPPPPPPPP", "PddddddGdP", "PPPPPPPPPP", "...P..P..."],
    paper:    [".WWWWWW...", ".WddddWW..", ".WWWWWWWW.", ".WddddddW.", ".WWWWWWWW.", ".WddddddW.", ".WWWWWWWW.", ".........."],
    toolbox:  ["...PPPP...", "...P..P...", "PPPPPPPPPP", "PddddddddP", "PPPPGGPPPP", "PddddddddP", "PddddddddP", "PPPPPPPPPP"],
    mail:     ["..........", "PPPPPPPPPP", "PPddddddPP", "PdPddddPdP", "PddPPPPddP", "PddddddddP", "PPPPPPPPPP", ".........."],
  };
  const COLORS = { P: "#9d6bff", d: "#1b1b21", G: "#34d399", W: "#ededf0", Y: "#fbbf24", ".": "transparent" };

  function companion() {
    const box = document.getElementById("companion");
    const sections = [...document.querySelectorAll("main section[id]")];
    const links = [...document.querySelectorAll(".toc a")];
    if (!sections.length) return;
    const cells = box ? Array.from({ length: 80 }, () => box.appendChild(document.createElement("i"))) : [];
    let current = "";
    const activate = (section) => {
      if (section.id === current) return;
      current = section.id;
      const shape = SHAPES[section.dataset.shape];
      if (shape) shape.join("").split("").forEach((c, i) => { cells[i] && (cells[i].style.background = COLORS[c]); });
      links.forEach((a) => a.classList.toggle("on", a.dataset.for === section.id));
    };
    const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const last = sections[sections.length - 1];
    const io = new IntersectionObserver((entries) => {
      if (atBottom()) return activate(last);
      entries.forEach((e) => { if (e.isIntersecting) activate(e.target); });
    }, { rootMargin: "-35% 0px -60% 0px" });
    sections.forEach((s) => io.observe(s));
    // the last section is short: it becomes active once the page is scrolled to the bottom
    const onScroll = () => { if (atBottom()) activate(last); };
    addEventListener("scroll", onScroll, { passive: true });
    const first = sections.find((s) => s.getBoundingClientRect().bottom > innerHeight * .35) || sections[0];
    activate(atBottom() ? last : first);
    cleanup.push(() => { io.disconnect(); removeEventListener("scroll", onScroll); });
  }

  /* ---------- home: GitHub card with live numbers, cached in the browser for 6 hours ---------- */
  const GH_KEY = "gh-profile-v5";
  let ghData = null;
  let ghLoading = null;

  async function loadGithub(user) {
    try {
      const c = JSON.parse(localStorage.getItem(GH_KEY));
      if (c && c.user === user && Date.now() - c.ts < 216e5) return c.d;
    } catch {}
    const j = (r) => (r.ok ? r.json() : null);
    const [u, repos, contrib] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`).then(j).catch(() => null),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`).then(j).catch(() => null),
      fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`).then(j).catch(() => null),
    ]);
    const own = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
    const count = {};
    own.forEach((r) => { if (r.language) count[r.language] = (count[r.language] || 0) + 1; });
    const total = Object.values(count).reduce((a, b) => a + b, 0);
    const d = {
      repos: Math.max(u?.public_repos ?? 0, own.length) || null,
      since: u?.created_at ? new Date(u.created_at).getFullYear() : null,
      contrib: contrib?.total?.lastYear ?? null,
      push: own.map((r) => r.pushed_at).filter(Boolean).sort().pop() || null,
      langs: Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, c]) => [n, c / total]),
    };
    // only keep a complete answer, so a rate-limited visit tries again next time
    if (u && repos) { try { localStorage.setItem(GH_KEY, JSON.stringify({ user, ts: Date.now(), d })); } catch {} }
    return d;
  }

  function github() {
    const card = document.querySelector("[data-gh-user]");
    if (!card) return;
    if (!ghLoading) ghLoading = loadGithub(card.dataset.ghUser).then((d) => (ghData = d)).catch(() => null);
    ghLoading.then(() => { if (ghData && card.isConnected) fillGithub(card, ghData); });
  }

  const LANG_COLORS = { JavaScript: "#f1e05a", Python: "#3572A5", Rust: "#dea584", Lua: "#6b6bd6", HTML: "#e34c26", CSS: "#663399", Shell: "#89e051", Java: "#b07219", "C++": "#f34b7d", C: "#555555", GDScript: "#355570", TypeScript: "#3178c6" };

  function fillGithub(card, d) {
    const locale = lang === "de" ? "de-DE" : "en-US";
    const ago = (iso) => {
      const days = Math.max(0, Math.round((Date.now() - new Date(iso)) / 864e5));
      const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
      if (days < 7) return rtf.format(-days, "day");
      if (days < 60) return rtf.format(-Math.round(days / 7), "week");
      return rtf.format(-Math.round(days / 30), "month");
    };
    const set = (k, v) => {
      const el = card.querySelector(`[data-gh="${k}"]`);
      if (!el) return;
      if (v == null) el.parentElement.remove(); else el.textContent = v;
    };
    set("repos", d.repos);
    set("contrib", d.contrib == null ? null : d.contrib.toLocaleString(locale));
    set("since", d.since);
    set("push", d.push ? ago(d.push) : null);
    const box = card.querySelector(".gh-langs");
    if (box && d.langs?.length && !box.childElementCount) {
      const bar = document.createElement("span");
      bar.className = "gh-bar";
      d.langs.forEach(([name, share]) => {
        const c = LANG_COLORS[name] || "#8b8b94";
        const seg = document.createElement("i");
        seg.style.cssText = `flex:${share};background:${c}`;
        bar.append(seg);
        const label = document.createElement("span");
        const dot = document.createElement("span");
        dot.className = "dot";
        dot.style.background = c;
        label.append(dot, `${name} ${Math.round(share * 100)}%`);
        box.append(label);
      });
      box.prepend(bar);
    }
  }

  /* ---------- phones: rows of cards are swiped sideways, with dots that show and pick the card ---------- */
  function decks() {
    document.querySelectorAll(".deck").forEach((deck) => {
      const cards = [...deck.children];
      if (cards.length < 2) return;
      // only phones scroll the row sideways, so only there is it a keyboard stop
      if (matchMedia("(max-width: 860px)").matches) deck.tabIndex = 0;
      deck.setAttribute("role", "region");
      const label = deck.closest("section, .block")?.querySelector("h2, h3")?.textContent;
      if (label) deck.setAttribute("aria-label", label);
      const dots = document.createElement("div");
      dots.className = "deck-dots";
      const buttons = cards.map((card, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", Render.UI.deck[lang](i + 1, cards.length));
        b.addEventListener("click", () => deck.scrollTo({ left: card.offsetLeft - deck.offsetLeft - parseFloat(getComputedStyle(deck).scrollPaddingLeft || 0), behavior: "smooth" }));
        dots.append(b);
        return b;
      });
      (deck.closest(".table-wrap") || deck).after(dots); // a table row of cards gets its dots below the table
      const mark = () => {
        // the card closest to the left edge is the current one; at the very end, the last one
        const end = deck.scrollLeft + deck.clientWidth >= deck.scrollWidth - 4;
        let i = end ? cards.length - 1 : 0;
        if (!end) {
          let best = Infinity;
          cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft - deck.offsetLeft - 20 - deck.scrollLeft); if (d < best) { best = d; i = k; } });
        }
        buttons.forEach((b, k) => b.setAttribute("aria-current", String(k === i)));
      };
      deck.addEventListener("scroll", mark, { passive: true });
      mark();
      cleanup.push(() => { deck.removeEventListener("scroll", mark); dots.remove(); });
    });
  }

  /* ---------- case studies: the chapter bar follows the reader ---------- */
  function chapters() {
    const nav = document.querySelector(".phases");
    const tabs = [...document.querySelectorAll(".phases a")];
    const phases = [...document.querySelectorAll(".phase")];
    if (!nav || !phases.length) return;
    const activate = (id) => {
      tabs.forEach((a) => a.classList.toggle("on", a.hash === "#" + id));
      const on = nav.querySelector("a.on");
      if (on) {
        // keep the active chapter visible in the bar without moving the page
        const l = on.offsetLeft - nav.offsetLeft, r = l + on.offsetWidth;
        if (l < nav.scrollLeft) nav.scrollTo({ left: l - 16 });
        else if (r > nav.scrollLeft + nav.clientWidth) nav.scrollTo({ left: r - nav.clientWidth + 16 });
      }
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) activate(e.target.id); });
    }, { rootMargin: "-30% 0px -65% 0px" });
    phases.forEach((p) => io.observe(p));
    const onScroll = () => {
      if (scrollY < phases[0].offsetTop - innerHeight * .3) tabs.forEach((a) => a.classList.remove("on"));
    };
    addEventListener("scroll", onScroll, { passive: true });
    cleanup.push(() => { io.disconnect(); removeEventListener("scroll", onScroll); });
  }

  /* ---------- start ---------- */
  const want = startLang();
  if (want !== pageLang) render(want); else init();

  // links from the previous version of the site (e.g. pharelljay.me/#projects) land on the matching section
  const OLD_ANCHORS = { projects: "work", "projects-all": "work", "projects-spotlight": "work", research: "paper", stack: "skills", education: "path", top: "about" };
  const moved = !caseKey && OLD_ANCHORS[location.hash.slice(1)];
  if (moved) {
    history.replaceState(null, "", "#" + moved);
    document.getElementById(moved)?.scrollIntoView({ behavior: "instant" });
  }
})();
