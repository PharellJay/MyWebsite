/*
 * Turns the content of data.js into HTML, in English or German.
 * Pure functions with no DOM access, so the same code runs in the browser (script.js, when the language
 * is switched) and in Node (tools/prerender.mjs, which writes the finished pages for search engines).
 *
 *   Render.home(lang, root)                  the whole home page inside #app
 *   Render.caseStudy(key, lang, root, home)  a case-study page inside #app
 *
 * root = path from the page back to the site root, for files (images, PDFs, legal pages):
 *        "" for index.html, "../" for de/index.html and projects/*.html, "../../" for de/projects/*.html.
 * home = path from a case study to the home page of its language ("../": projects/ sits next to it).
 * Links between pages stay in the page's language tree: /de/ links to /de/projects/…
 */
var Render = (function () {
  "use strict";

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const isText = (v) => v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "de" in v);
  // one value in the current language: { en, de } or a plain string for both
  const tr = (v, lang) => (isText(v) ? v[lang] ?? v.en : v ?? "");
  const rel = (path, root) => (!path || /^([a-z]+:|\/|#)/i.test(path) ? path : root + path);
  const ext = (href) => (/^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : "");
  const stars = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");

  /* ---------- interface words (content lives in data.js) ---------- */
  const UI = {
    skip: { en: "Skip to content", de: "Zum Inhalt springen" },
    sections: { en: "Sections", de: "Abschnitte" },
    language: { en: "Language", de: "Sprache" },
    menu: { en: "Menu", de: "Menü" },
    email: "E-Mail",
    cv: { en: "CV", de: "Lebenslauf" },
    nav: {
      about: { en: "About", de: "Über mich" },
      work: { en: "Work", de: "Projekte" },
      coursework: { en: "Coursework", de: "Studium" },
      path: { en: "Experience", de: "Werdegang" },
      paper: { en: "Paper", de: "Facharbeit" },
      skills: "Skills",
      contact: { en: "Contact", de: "Kontakt" },
    },
    head: {
      about: { en: "About", de: "Über mich" },
      work: { en: "Selected work", de: "Ausgewählte Projekte" },
      coursework: { en: "Coursework", de: "Aus dem Studium" },
      path: { en: "Experience & education", de: "Werdegang" },
      paper: { en: "Scientific work", de: "Wissenschaftliche Arbeit" },
      skills: "Skills",
      contact: { en: "Let's talk", de: "Lass uns reden" },
    },
    of: { en: (a, b) => `${a} of ${b}`, de: (a, b) => `${a} von ${b}` },
    readCase: { en: "Read case study", de: "Case Study lesen" },
    caseShort: { en: "Case study", de: "Case Study" },
    viewCode: { en: "View code", de: "Code ansehen" },
    built: { en: "What I built", de: "Was ich gebaut habe" },
    learned: { en: "What it taught me", de: "Was ich dabei gelernt habe" },
    devDetails: { en: "Technical details for developers", de: "Technische Details für Entwickler" },
    details: { en: "Technical details", de: "Technische Details" },
    moreDetails: { en: "More details", de: "Mehr Details" },
    lessDetails: { en: "Fewer details", de: "Weniger Details" },
    deck: { en: (n, total) => `Card ${n} of ${total}`, de: (n, total) => `Karte ${n} von ${total}` },
    result: { en: "Result", de: "Ergebnis" },
    more: { en: (n) => `${n} more projects`, de: (n) => `Weitere ${n} Projekte` },
    moreHint: { en: "Side projects, tools and experiments", de: "Nebenprojekte, Tools und Experimente" },
    gh: {
      repos: { en: "Public repos", de: "Öffentliche Repos" },
      contrib: { en: "Contributions (12 mo)", de: "Beiträge (12 Mon.)" },
      since: { en: "On GitHub since", de: "Auf GitHub seit" },
      push: { en: "Last push", de: "Letzter Push" },
      cta: { en: "View profile", de: "Profil ansehen" },
    },
    grade: { en: "Grade", de: "Note" },
    grew: { en: "Grew in:", de: "Daran gewachsen:" },
    fullCv: { en: "View full CV", de: "Vollständigen Lebenslauf ansehen" },
    readPaper: { en: "Read the paper (PDF)", de: "Arbeit lesen (PDF)" },
    skillsSub: { en: "What I can do, and with what", de: "Was ich kann, und womit" },
    technologies: { en: "Technologies", de: "Technologien" },
    copy: { en: "click to copy", de: "Klick kopiert" },
    imprint: { en: "Imprint", de: "Impressum" },
    privacy: { en: "Privacy", de: "Datenschutz" },
    // case studies
    chapters: { en: "Chapters", de: "Kapitel" },
    role: { en: "Role", de: "Rolle" },
    question: { en: "The question behind it", de: "Die Frage dahinter" },
    openPdf: { en: "Open the PDF", de: "PDF öffnen" },
    decisions: { en: "Key decisions", de: "Wichtige Entscheidungen" },
    decisionsLead: { en: "Choices that shaped the result, and why.", de: "Entscheidungen, die das Ergebnis geprägt haben, und warum." },
    next: { en: "What's next", de: "Wie es weitergeht" },
    nextLead: { en: "Where the project goes from here.", de: "Wohin das Projekt von hier aus geht." },
    endDefault: { en: "Questions about this project? Happy to tell you more.", de: "Fragen zu diesem Projekt? Ich erzähle gern mehr." },
    getInTouch: { en: "Get in touch", de: "Kontakt" },
    allWork: { en: "All projects", de: "Alle Projekte" },
    allCoursework: { en: "All coursework", de: "Alle Studienprojekte" },
    home: { en: "Back to the home page", de: "Zurück zur Startseite" },
    vs: "vs.",
  };

  /* ---------- icons and the pixel </> mark ---------- */
  const MARK = '<svg class="mark" viewBox="0 0 18 12" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 2h2v1H3zM2 3h2v1H2zM1 4h2v1H1zM0 5h2v2H0zM1 7h2v1H1zM2 8h2v1H2zM3 9h2v1H3zM10 0h2v2h-2zM9 2h2v2H9zM8 4h2v2H8zM7 6h2v2H7zM6 8h2v2H6zM5 10h2v2H5zM13 2h2v1h-2zM14 3h2v1h-2zM15 4h2v1h-2zM16 5h2v2h-2zM15 7h2v1h-2zM14 8h2v1h-2zM13 9h2v1h-2z"/></svg>';
  const ICON = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>',
    github: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>',
  };

  /* ---------- shared pieces ---------- */
  function langSwitch(lang) {
    return `<div class="lang" role="group" aria-label="${esc(tr(UI.language, lang))}">` +
      ["de", "en"].map((l) => `<button type="button" data-set-lang="${l}" lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("") + "</div>";
  }

  // E-Mail (to the contact section), CV, GitHub, LinkedIn: label hidden on small screens, icon stays
  function contactButtons(lang, root, contactHref) {
    const t = (v) => tr(v, lang);
    const btn = (href, icon, label, cls = "") =>
      `<a class="btn${cls}" href="${esc(href)}"${ext(href)} aria-label="${esc(label)}">${icon}<span class="t">${esc(label)}</span></a>`;
    return `<div class="tb-actions">` +
      btn(contactHref, ICON.mail, t(UI.email), " accent") +
      (PROFILE.cv ? btn(rel(PROFILE.cv, root), ICON.cv, t(UI.cv)) : "") +
      (PROFILE.github ? btn(PROFILE.github, ICON.github, "GitHub") : "") +
      (PROFILE.linkedin ? btn(PROFILE.linkedin, ICON.linkedin, "LinkedIn") : "") +
      "</div>";
  }

  function footer(lang, root) {
    const t = (v) => tr(v, lang);
    return `<footer class="foot"><span>© ${new Date().getFullYear()} ${esc(PROFILE.name)}</span>` +
      `<nav aria-label="Legal"><a href="${root}imprint.html">${esc(t(UI.imprint))}</a><a href="${root}privacy.html">${esc(t(UI.privacy))}</a>` +
      (PROFILE.kofi ? `<a href="${esc(PROFILE.kofi)}" target="_blank" rel="noopener">Ko-fi</a>` : "") + "</nav></footer>";
  }

  const chips = (items, lang) => (items?.length ? `<div class="chips">${items.map((c) => `<span class="chip">${esc(tr(c, lang))}</span>`).join("")}</div>` : "");
  const dots = (items, lang) => `<ul class="dots">${items.map((i) => `<li>${esc(tr(i, lang))}</li>`).join("")}</ul>`;

  function projectLinks(p, lang, root, { primaryCase = true } = {}) {
    const t = (v) => tr(v, lang);
    const links = [];
    if (p.caseStudy && primaryCase) links.push(`<a class="btn accent" href="${esc(p.caseStudy)}">${esc(t(p.kind === "coursework" ? UI.caseShort : UI.readCase))}</a>`);
    if (p.demo) links.push(`<a class="btn${links.length ? "" : " accent"}" href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(t(p.demoLabel) || "Demo")}</a>`);
    if (p.repo && p.kind !== "coursework") links.push(`<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(p.kind === "flagship" ? t(UI.viewCode) : "GitHub")}</a>`);
    return links.length ? `<div class="links">${links.join("")}</div>` : "";
  }

  // phones only: the button that unfolds what a project card hides on small screens
  const mMore = (lang) => `<button class="m-more" type="button" aria-expanded="false" data-more="${esc(tr(UI.moreDetails, lang))}" data-less="${esc(tr(UI.lessDetails, lang))}">${esc(tr(UI.moreDetails, lang))}</button>`;

  /* ---------- home page ---------- */
  const SECTIONS = [
    { id: "about", shape: "person" },
    { id: "work", shape: "computer" },
    { id: "coursework", shape: "cap" },
    { id: "path", shape: "server" },
    { id: "paper", shape: "paper" },
    { id: "skills", shape: "toolbox" },
    { id: "contact", shape: "mail" },
  ];

  function home(lang, root = "") {
    const t = (v) => tr(v, lang);
    const navLinks = SECTIONS.map((s) => `<a href="#${s.id}" data-for="${s.id}">${esc(t(UI.nav[s.id]))}</a>`).join("");

    const top = `<header class="mtop">` +
      `<a class="mbrand" href="#about">${MARK}<span class="name">${esc(PROFILE.name)}</span></a>` +
      contactButtons(lang, root, "#contact") + langSwitch(lang) +
      `<button class="mmenu" type="button" aria-expanded="false" aria-controls="mnav" aria-label="${esc(t(UI.menu))}"><i></i><i></i></button>` +
      `<nav class="mnav" id="mnav" aria-label="${esc(t(UI.sections))}">${navLinks}</nav></header>`;

    const [first, ...rest] = PROFILE.name.split(" ");
    const aside = `<aside>` +
      (t(PROFILE.status) ? `<p class="status">${esc(t(PROFILE.status))}</p>` : "") +
      `<h1>${esc(first)} ${esc(rest.slice(0, -1).join(" "))}<br>${esc(rest.slice(-1)[0] || "")}</h1>` +
      `<p class="role">${esc(t(PROFILE.role))}</p>` +
      `<p class="intro">${esc(t(PROFILE.intro))}</p>` +
      `<p class="where">${esc([PROFILE.location, t(PROFILE.languages)].filter(Boolean).join(" · "))}</p>` +
      `<nav class="toc" aria-label="${esc(t(UI.sections))}">${navLinks}</nav>` +
      `<div class="side-bottom"><div class="companion" id="companion" aria-hidden="true"></div></div></aside>`;

    const head = (id, meta) => `<div class="sec-head"><h2>${esc(t(UI.head[id]))}</h2>${meta ? `<p>${esc(meta)}</p>` : ""}</div>`;
    const section = (id, body) => {
      const s = SECTIONS.find((x) => x.id === id);
      return `<section id="${id}" data-shape="${s.shape}">${body}</section>`;
    };

    /* about */
    const about = section("about", head("about") +
      `<p class="lead">${stars(t(ABOUT.lead))}</p>` +
      (ABOUT.paragraphs || []).map((p) => `<p class="about-p">${esc(t(p))}</p>`).join("") +
      `<div class="about-cards deck">${(ABOUT.cards || []).map((c) =>
        `<article${c.wide ? ' class="wide"' : ""}><h3>${esc(t(c.title))}</h3><p>${esc(t(c.text))}</p>` +
        (c.link ? `<a href="${esc(rel(c.link.href, root))}">${esc(t(c.link.text))} →</a>` : "") + "</article>").join("")}</div>`);

    /* work */
    const flagship = PROJECTS.find((p) => p.kind === "flagship");
    const features = PROJECTS.filter((p) => p.kind === "feature");
    const more = PROJECTS.filter((p) => p.kind === "more");
    const shown = (flagship ? 1 : 0) + features.length;

    const flagHtml = flagship ? `<article class="flagship">` +
      `<div class="flag-top">` +
      (flagship.how ? `<figure class="how"><figcaption class="how-cap">${esc(t(flagship.how.caption))}</figcaption><ol>${flagship.how.steps.map((s, i) =>
        `<li${s.kind ? ` class="${s.kind}"` : ""}><b>${String(i + 1).padStart(2, "0")}</b><span>${esc(t(s.text))}</span>` +
        (s.ids ? `<span class="ids">${s.ids.map((id) => `<i>${esc(id)}</i>`).join("")}</span>` : "") + "</li>").join("")}</ol></figure>` : "") +
      `<div class="flag-intro"><div class="meta"><span class="tag">${esc(t(flagship.tag))}</span>${flagship.years ? `<span class="tag">${esc(flagship.years)}</span>` : ""}</div>` +
      `<h3>${esc(flagship.title)}</h3><p class="plain">${esc(t(flagship.plain))}</p>` +
      (flagship.stats ? `<div class="stats">${flagship.stats.map((s) => `<div><b>${esc(t(s.value))}</b><span>${esc(t(s.label))}</span></div>`).join("")}</div>` : "") +
      projectLinks(flagship, lang, root) + mMore(lang) + `</div></div>` +
      `<div class="flag-cols">` +
      [[UI.built, flagship.built], [UI.learned, flagship.learned]].filter(([, l]) => l?.length).map(([h, l]) =>
        `<div><h4>${esc(t(h))}</h4><ul class="kv">${l.map((r) => `<li><b>${esc(t(r.k))}</b><span>${esc(t(r.v))}</span></li>`).join("")}</ul></div>`).join("") +
      `</div>` +
      (flagship.details?.length ? `<details class="tech"><summary>${esc(t(UI.devDetails))}</summary>${dots(flagship.details, lang)}${chips(flagship.tech, lang)}</details>` : "") +
      `</article>` : "";

    const featureHtml = features.map((p, i) => `<article class="feature${i % 2 ? " flip" : ""}">` +
      (p.shot ? `<figure class="shot"><img${p.shot.pixel ? ' class="pixel"' : ""} src="${esc(rel(p.shot.src, root))}" alt="${esc(t(p.shot.alt))}" width="${p.shot.width}" height="${p.shot.height}" loading="lazy" decoding="async"></figure>` : "") +
      `<div class="txt"><div class="meta"><span class="tag">${esc(t(p.tag))}</span></div><h3>${esc(p.title)}</h3><p class="plain">${esc(t(p.plain))}</p>` +
      (p.result ? `<p class="result"><b>${esc(t(UI.result))}</b><span>${esc(t(p.result))}</span></p>` : "") +
      (p.points?.length ? dots(p.points, lang) : "") +
      (p.details?.length ? `<details><summary>${esc(t(UI.details))}</summary>${dots(p.details, lang)}${chips(p.tech, lang)}</details>` : "") +
      projectLinks(p, lang, root) + mMore(lang) + `</div></article>`).join("");

    const moreHtml = more.length ? `<details class="more"><summary><div><b>${esc(UI.more[lang](more.length))}</b><br><span class="hint">${esc(t(UI.moreHint))}</span></div></summary><div class="more-body">` +
      PROJECT_GROUPS.map((g) => {
        const list = more.filter((p) => p.group === g.id);
        if (!list.length) return "";
        return `<div class="group"><h4>${esc(t(g.name))}</h4><div>${list.map((p) =>
          `<div class="row">${p.repo || p.demo ? `<a class="name" href="${esc(p.repo || p.demo)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : `<span class="name">${esc(p.title)}</span>`}` +
          `<span class="stack">${esc(p.stack || (p.tech || []).slice(0, 3).join(" · "))}</span><p>${esc(t(p.short))}</p></div>`).join("")}</div></div>`;
      }).join("") + `</div></details>` : "";

    const ghHtml = PROFILE.github && PROFILE.githubStats ? (() => {
      const user = PROFILE.github.replace(/\/+$/, "").split("/").pop();
      return `<a class="gh" href="${esc(PROFILE.github)}" target="_blank" rel="noopener" data-gh-user="${esc(user)}">` +
        `<span class="gh-id"><img class="gh-av" src="https://github.com/${esc(user)}.png?size=96" alt="" width="44" height="44" loading="lazy"><span><b>${esc(PROFILE.name)}</b><span class="gh-handle">@${esc(user)}</span></span></span>` +
        `<dl class="gh-stats">${["repos", "contrib", "since", "push"].map((k) => `<div><dt>${esc(t(UI.gh[k]))}</dt><dd data-gh="${k}">—</dd></div>`).join("")}</dl>` +
        `<span class="gh-langs" aria-hidden="true"></span><span class="gh-cta">${esc(t(UI.gh.cta))} ↗</span></a>`;
    })() : "";

    const work = section("work", head("work", UI.of[lang](shown, PROJECTS.length)) +
      // flagship and features in one row of cards: stacked on wide screens, swiped through on phones
      `<div class="work-deck deck">${flagHtml}${featureHtml}</div>` + moreHtml + ghHtml);

    /* coursework */
    const course = PROJECTS.filter((p) => p.kind === "coursework");
    const coursework = course.length ? section("coursework", head("coursework", "Hochschule Heilbronn · SEB") +
      `<div class="course">${course.map((p) => `<article>` +
        (p.shot ? `<img src="${esc(rel(p.shot.src, root))}" alt="${esc(t(p.shot.alt))}" width="${p.shot.width}" height="${p.shot.height}" loading="lazy" decoding="async">` : "") +
        `<div class="txt"><p class="label">${esc(t(p.course))}</p><h3>${esc(p.title)}</h3><p>${esc(t(p.plain))}</p>${projectLinks(p, lang, root)}</div></article>`).join("")}</div>`) : "";

    /* experience & education */
    const path = section("path", head("path") + EDUCATION.map((e) => `<div class="entry"><p class="when">${esc(t(e.when))}</p><div>` +
      (e.grade ? `<span class="grade">${esc(t(UI.grade))}<b>${esc(e.grade)}</b></span>` : "") +
      `<h3>${esc(t(e.title))} <span class="at">· ${esc(t(e.at))}</span></h3>` +
      (e.desc ? `<p class="desc">${esc(t(e.desc))}</p>` : "") +
      (e.grew ? `<p class="grew"><b>${esc(t(UI.grew))}</b> ${esc(t(e.grew))}</p>` : "") +
      chips(e.chips, lang) + `</div></div>`).join("") +
      (PROFILE.cv ? `<a class="cv-link" href="${esc(rel(PROFILE.cv, root))}" target="_blank" rel="noopener">${esc(t(UI.fullCv))} <span aria-hidden="true">→</span></a>` : ""));

    /* paper */
    const paper = PAPERS.length ? section("paper", head("paper") + PAPERS.map((pa) => `<article class="paper">` +
      `<div class="paper-cover" aria-hidden="true"><span>${esc(pa.type)} · ${esc(pa.year)}</span><b>${esc(pa.title)}</b><i></i><i></i><i style="width:70%"></i><i></i><i style="width:85%"></i></div>` +
      `<div><h3>${esc(pa.title)}</h3><p class="sub">${esc([pa.type, t(pa.subject), pa.year, t(pa.grade)].filter(Boolean).join(" · "))}</p>` +
      `<p class="abs">${esc(t(pa.abstract))}</p>` +
      (pa.pdf ? `<div class="links"><a class="btn accent" href="${esc(rel(pa.pdf, root))}" target="_blank" rel="noopener">${esc(t(UI.readPaper))}</a></div>` : "") +
      `</div></article>`).join("")) : "";

    /* skills */
    const skills = section("skills", head("skills", t(UI.skillsSub)) +
      `<div class="caps deck">${SKILLS.caps.map((c) => `<div class="cap"><h3>${esc(t(c.title))}</h3><p class="used">${esc(c.used)}</p><p>${esc(t(c.text))}</p>${chips(c.chips, lang)}</div>`).join("")}</div>` +
      `<div class="techs"><h4>${esc(t(UI.technologies))}</h4>${SKILLS.tech.map((g) => `<div class="trow"><b>${esc(t(g.group))}</b>${chips(g.items, lang)}</div>`).join("")}</div>`);

    /* contact */
    const contact = section("contact", `<div class="contact"><h2>${esc(t(UI.head.contact))}</h2><p>${esc(t(CONTACT.text))}</p>` +
      `<a class="mail" href="mailto:${esc(PROFILE.email)}" data-copy="${esc(PROFILE.email)}">${esc(PROFILE.email)} <small>${esc(t(UI.copy))}</small></a>` +
      `<div class="links">` +
      (PROFILE.cv ? `<a class="btn" href="${esc(rel(PROFILE.cv, root))}" target="_blank" rel="noopener">${esc(t(UI.cv))}</a>` : "") +
      (PROFILE.github ? `<a class="btn" href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub</a>` : "") +
      (PROFILE.linkedin ? `<a class="btn" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : "") +
      `</div></div>`);

    return `<a class="skip" href="#main">${esc(t(UI.skip))}</a>` + top +
      `<div class="layout">${aside}<main id="main" tabindex="-1">` +
      about + work + coursework + path + paper + skills + contact + footer(lang, root) +
      `</main></div>`;
  }

  /* ---------- case studies ---------- */
  // Lua colouring for code blocks: keywords, booleans, numbers, strings, comments
  function highlightLua(line) {
    const out = [];
    const re = /(--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(true|false|nil)\b|\b(local|function|end|if|then|else|elseif|for|in|do|while|return|and|or|not)\b|\b(\d+(?:\.\d+)?)\b|(\bConfig\b)/g;
    let last = 0, m;
    while ((m = re.exec(line))) {
      out.push(esc(line.slice(last, m.index)));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "t" : m[4] || m[6] ? "k" : "num";
      out.push(`<span class="${cls}">${esc(m[0])}</span>`);
      last = m.index + m[0].length;
    }
    out.push(esc(line.slice(last)));
    return out.join("");
  }

  function block(b, lang, root) {
    const t = (v) => tr(v, lang);
    const title = b.title ? `<h3>${esc(t(b.title))}</h3>` : "";
    const wrap = (inner) => `<div class="block">${title}${inner}</div>`;
    switch (b.type) {
      case "text":
        return wrap(`<div class="text">${(b.paragraphs || []).map((p) => `<p>${esc(t(p))}</p>`).join("")}${b.leadIn ? `<p class="lead-in">${esc(t(b.leadIn))}</p>` : ""}</div>`);
      case "stats":
        return wrap(`<div class="cstats">${b.items.map((s) => `<div><b>${esc(t(s.value))}</b><span>${esc(t(s.label))}</span></div>`).join("")}</div>`);
      case "cards":
        return wrap(`<div class="cards deck${b.layout ? ` ${b.layout}` : ""}">${b.items.map((c) =>
          `<div class="card${c.badge ? " hl" : ""}">${c.badge ? `<span class="badge">${esc(t(c.badge))}</span>` : ""}` +
          `${c.tag ? `<p class="tag">${esc(t(c.tag))}</p>` : ""}<h4>${esc(t(c.title))}</h4><p>${esc(t(c.text))}</p></div>`).join("")}</div>`);
      case "quote":
        return wrap(`<blockquote class="quote">${b.label ? `<p class="label">${esc(t(b.label))}</p>` : ""}<p>${esc(t(b.text))}</p></blockquote>`);
      case "list":
        return wrap(`${b.intro ? `<p class="intro-line">${esc(t(b.intro))}</p>` : ""}<ol class="numbered">${b.items.map((i) => `<li>${esc(t(i))}</li>`).join("")}</ol>`);
      case "flow":
        return wrap(`<ol class="flow">${b.items.map((i) => {
          const item = isText(i) || typeof i === "string" ? { text: i } : i;
          return `<li${item.kind ? ` class="${item.kind}"` : ""}><span class="box">${esc(t(item.text))}</span></li>`;
        }).join("")}</ol>` + (b.note ? `<p class="side-note"><b>${esc(t(b.note.label))}</b> ${esc(t(b.note.text))}</p>` : ""));
      case "steps":
        return wrap(`<ol class="steps deck">${b.items.map((s) => `<li><h4>${esc(t(s.title))}</h4><p>${esc(t(s.text))}</p></li>`).join("")}</ol>`);
      case "figure": {
        const href = b.pdf ? rel(b.pdf, root) : b.href;
        const img = `<img src="${esc(rel(b.src, root))}" alt="${esc(t(b.alt))}" loading="lazy" decoding="async">`;
        return wrap(`<figure class="doc">${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${img}<span class="open">${esc(t(UI.openPdf))} ↗</span></a>` : img}` +
          `${b.caption ? `<figcaption>${esc(t(b.caption))}</figcaption>` : ""}</figure>`);
      }
      case "gallery":
        return wrap(`<div class="gallery deck">${b.items.map((it) => {
          const href = b.pdf ? rel(b.pdf, root) : it.href;
          const img = `<img src="${esc(rel(it.src, root))}" alt="${esc(t(it.alt))}" loading="lazy" decoding="async">`;
          return href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${img}</a>` : `<span>${img}</span>`;
        }).join("")}</div>${b.caption ? `<p class="caption">${esc(t(b.caption))}</p>` : ""}`);
      case "table": {
        const table = `<div class="table-wrap"><table><thead><tr>${b.head.map((h) => `<th>${esc(t(h))}</th>`).join("")}</tr></thead>` +
          `<tbody class="deck">${b.rows.map((r) => `<tr>${r.map((c, i) => `<td data-label="${esc(t(b.head[i]))}">${esc(t(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        return b.collapsed ? `<div class="block"><details class="fold"><summary>${esc(t(b.title))}</summary>${table}</details></div>` : wrap(table);
      }
      case "code": {
        const first = b.firstLine || 1;
        const lines = String(b.code).split("\n").map((l, i) => `<span class="n">${first + i}</span>${highlightLua(l)}`).join("\n");
        return wrap(`<figure class="editor" role="img" aria-label="${esc(t(b.alt))}"><div class="editor-bar"><i></i><i></i><i></i><span>${esc(b.file)}</span></div><pre aria-hidden="true">${lines}</pre></figure>`);
      }
      case "dilemma":
        return wrap(`<div class="dilemma">${b.sides.map((s, i) => (i ? `<span class="vs">${UI.vs}</span>` : "") +
          `<div class="side${s.chosen ? " chosen" : ""}">${s.badge ? `<span class="badge">${esc(t(s.badge))}</span>` : ""}<h4>${esc(t(s.title))}</h4><ul>` +
          s.items.map((it) => (it.pro ? `<li class="pro">${esc(t(it.pro))}</li>` : `<li class="con">${esc(t(it.con))}</li>`)).join("") + "</ul></div>").join("")}</div>`);
      default:
        return "";
    }
  }

  function caseStudy(key, lang, root = "../", home = "../") {
    const t = (v) => tr(v, lang);
    const cs = CASE_STUDIES[key];
    if (!cs) return "";
    const back = cs.section === "coursework" ? "coursework" : "work";
    const chapters = [...cs.phases];
    if (cs.decisions?.length) chapters.push({ id: "decisions", name: UI.decisions, lead: UI.decisionsLead, blocks: [{ type: "cards", layout: "two", items: cs.decisions }] });
    if (cs.next?.length) chapters.push({ id: "next", name: UI.next, lead: UI.nextLead, blocks: [{ type: "cards", layout: "two", items: cs.next }] });
    const num = (i) => String(i + 1).padStart(2, "0");

    const top = `<header class="top"><div class="bar">` +
      `<a class="back" href="${home}#${back}" aria-label="${esc(t(UI.home))}"><span class="arrow" aria-hidden="true">←</span>${MARK}<span class="name">${esc(PROFILE.name)}</span></a>` +
      `<a class="btn accent" href="${home}#contact">${esc(t(UI.email))}</a>` +
      (cs.repo ? `<a class="btn" href="${esc(cs.repo)}" target="_blank" rel="noopener">Code</a>` : "") +
      langSwitch(lang) + `</div>` +
      `<nav class="phases" aria-label="${esc(t(UI.chapters))}">${chapters.map((ph, i) =>
        `<a href="#${ph.id}"><b>${num(i)}</b>${esc(t(ph.nav || ph.name))}</a>`).join("")}</nav></header>`;

    // the code link sits in the top bar; the hero only links to something to try
    const links = cs.live ? [`<a class="btn accent" href="${esc(cs.live)}" target="_blank" rel="noopener">${esc(t(cs.liveLabel) || "Live")} ↗</a>`] : [];

    const hero = `<section class="hero"><div class="wrap">` +
      `<p class="label">${esc(t(cs.label))}</p><h1>${esc(t(cs.title))}</h1>` +
      `<p class="pitch">${esc(t(cs.pitch))}</p>${cs.intro ? `<p class="intro">${esc(t(cs.intro))}</p>` : ""}` +
      (links.length ? `<div class="links hero-links">${links.join("")}</div>` : "") +
      (cs.facts?.length ? `<dl class="facts">${cs.facts.map((f) => `<div><dt>${esc(t(f.k))}</dt><dd>${esc(t(f.v))}</dd></div>`).join("")}</dl>` : "") +
      (cs.screenshot ? `<figure class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>${esc((cs.live || "").replace(/^https?:\/\//, ""))}</span></div>` +
        `${cs.live ? `<a href="${esc(cs.live)}" target="_blank" rel="noopener">` : ""}<img src="${esc(rel(cs.screenshot.src, root))}" alt="${esc(t(cs.screenshot.alt))}" width="${cs.screenshot.width}" height="${cs.screenshot.height}" decoding="async">${cs.live ? "</a>" : ""}</figure>` : "") +
      (cs.stats?.length ? `<div class="cstats">${cs.stats.map((s) => `<div><b>${esc(t(s.value))}</b><span>${esc(t(s.label))}</span></div>`).join("")}</div>` : "") +
      (cs.challenge ? `<div class="challenge"><p class="label">${esc(t(UI.question))}</p><p>${esc(t(cs.challenge))}</p></div>` : "") +
      `</div></section>`;

    const phases = chapters.map((ph, i) => `<section class="phase" id="${ph.id}"><div class="wrap">` +
      `<div class="ph-head"><span class="ph-num">${num(i)}</span><div><h2>${esc(t(ph.name))}${ph.when ? ` <span class="when${ph.status === "next" ? " soon" : ""}">${esc(t(ph.when))}</span>` : ""}</h2>` +
      `${ph.lead ? `<p class="ph-lead">${esc(t(ph.lead))}</p>` : ""}</div></div>` +
      `<div class="body">${(ph.blocks || []).map((b) => block(b, lang, root)).join("")}</div></div></section>`).join("");

    const end = `<div class="wrap"><div class="end"><p>${esc(t(cs.end || UI.endDefault))}</p><div class="links">` +
      `<a class="btn accent" href="${home}#contact">${esc(t(UI.getInTouch))}</a><a class="btn" href="${home}#${back}">${esc(t(back === "coursework" ? UI.allCoursework : UI.allWork))}</a></div></div>` +
      footer(lang, root) + `</div>`;

    return `<a class="skip" href="#main">${esc(t(UI.skip))}</a>` + top + `<main id="main" tabindex="-1">` + hero + phases + end + `</main>`;
  }

  // <title> of each page
  function title(key, lang) {
    if (!key) return tr(SITE.title, lang);
    const cs = CASE_STUDIES[key];
    return `${tr(cs.seo?.title || cs.seo?.ogTitle || cs.title, lang)} · ${PROFILE.name}`;
  }

  return { home, caseStudy, title, tr, esc, rel, UI };
})();
